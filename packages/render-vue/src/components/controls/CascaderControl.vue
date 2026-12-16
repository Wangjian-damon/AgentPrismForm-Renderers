<script setup lang="ts">
import { computed, inject, ref, unref } from 'vue'
import type { FormItem } from '@agentprismform/core'
import { DEFAULT_CN_REGIONS } from '@agentprismform/render'
import {
  FORM_UI_HOST_HANDLERS_KEY,
  type FormUiHostHandlers,
} from '@agentprismform/render-ui'

const props = defineProps<{ item: FormItem; field: any; formCore: any }>()
const emit = defineEmits(['change'])

type Opt = {
  code: string
  name: string
  child?: Opt[]
  hasChildren?: boolean
  isLeaf?: boolean
}

const hostHandlersInjected = inject<
  FormUiHostHandlers | null | { value: FormUiHostHandlers | null }
>(FORM_UI_HOST_HANDLERS_KEY, null)

const showPanel = ref(false)
const loading = ref(false)
const loadError = ref('')
const path = ref<Opt[]>([])
const levelOptions = ref<Opt[]>([])
const cache = new Map<string, Opt[]>()
let requestSeq = 0

function normalizeOpts(raw: any[] | undefined): Opt[] {
  if (!Array.isArray(raw)) return []
  return raw
    .map((n: any): Opt | null => {
      if (!n || typeof n !== 'object') return null
      const code = String(n.code ?? n.value ?? n.adcode ?? n.id ?? n.name ?? n.label ?? '')
      const name = String(n.name ?? n.label ?? n.title ?? code)
      if (!code && !name) return null
      const rawChildren = Array.isArray(n.child)
        ? n.child
        : Array.isArray(n.children)
          ? n.children
          : undefined
      const child = rawChildren?.length ? normalizeOpts(rawChildren) : undefined
      const hasChildren =
        child !== undefined
          ? true
          : n.children === true || n.hasChildren === true || n.isLeaf === false
            ? true
            : n.children === false || n.hasChildren === false || n.isLeaf === true
              ? false
              : undefined
      return {
        code,
        name,
        ...(child ? { child } : {}),
        ...(hasChildren !== undefined ? { hasChildren } : {}),
        ...(n.isLeaf !== undefined ? { isLeaf: Boolean(n.isLeaf) } : {}),
      }
    })
    .filter(Boolean) as Opt[]
}

const roots = computed<Opt[]>(() => {
  const init = normalizeOpts(props.item?.initOptions as any[])
  if (init.length) return init
  if (props.item?.props?.dict === 'cn-regions') return normalizeOpts(DEFAULT_CN_REGIONS)
  return []
})

const cascadeUrl = computed(() =>
  String(props.item?.props?.linkageUrl || props.item?.props?.asyncUrl || ''),
)
const maxLevel = computed(() =>
  Number(props.item?.props?.maxLevel || props.item?.props?.mapLevel || 5),
)

function getAsyncLoader() {
  const host = unref(hostHandlersInjected as any) as FormUiHostHandlers | null
  if (host?.loadCascaderChildren) {
    return async (parent: Opt | null, trail: Opt[]) => {
      const rows = await host.loadCascaderChildren!(
        parent ? { value: parent.code, label: parent.name } : null,
        {
          item: props.item,
          url: cascadeUrl.value,
          level: trail.length,
          path: trail.map((t) => ({ value: t.code, label: t.name })),
        },
      )
      return normalizeOpts(rows)
    }
  }
  if (props.item?.props?.dict === 'cn-regions' && host?.loadAddressChildren) {
    return async (parent: Opt | null, trail: Opt[]) => {
      const rows = await host.loadAddressChildren!(
        parent ? { value: parent.code, label: parent.name } : null,
        {
          item: props.item,
          url: cascadeUrl.value || 'service/geo_code',
          level: trail.length,
          path: trail.map((t) => ({ value: t.code, label: t.name })),
        },
      )
      return normalizeOpts(rows)
    }
  }
  if (cascadeUrl.value && (props.formCore as any)?._linkageFetcher) {
    return async (_parent: Opt | null, trail: Opt[]) => {
      const res = await (props.formCore as any)._linkageFetcher(
        {
          province_code: trail[0]?.code || '',
          city_code: trail[1]?.code || '',
          district_code: trail[2]?.code || '',
          town_code: trail[3]?.code || '',
        },
        cascadeUrl.value,
      )
      if (!res || res.data === null) return []
      return normalizeOpts(res.data)
    }
  }
  return null
}

const currentOptions = computed(() => levelOptions.value)

const displayText = computed(() => {
  const val = props.field?.value
  if (!val) return ''
  if (Array.isArray(val)) {
    return val.map((v: any) => (v && typeof v === 'object' ? v.name || v.code : String(v))).join(' / ')
  }
  if (typeof val === 'object' && val !== null) {
    if (Array.isArray((val as any).pathNames)) return (val as any).pathNames.join(' / ')
    if ((val as any).name) return String((val as any).name)
    if ((val as any).showValue) return String((val as any).showValue)
  }
  if (props.field?.showValue) return String(props.field.showValue)
  return String(val)
})

const panelTitle = computed(() => props.item.props?.dialogTitle || props.item.label || '请选择')

function commitSelection(selectedPath: Opt[]) {
  const leaf = selectedPath[selectedPath.length - 1]
  if (!leaf) return
  emit('change', {
    value: {
      code: leaf.code,
      name: leaf.name,
      pathCodes: selectedPath.map((n) => n.code),
      pathNames: selectedPath.map((n) => n.name),
    },
    eventType: 'pickChange',
  })
  requestSeq++
  showPanel.value = false
}

async function loadLevel(parent: Opt | null, trail: Opt[], commitOnEmpty: boolean) {
  loadError.value = ''
  const cacheKey = parent ? `${trail.length}:${parent.code}` : 'root'
  if (!parent && roots.value.length) {
    levelOptions.value = roots.value
    loading.value = false
    return
  }
  if (parent?.child?.length) {
    levelOptions.value = parent.child
    loading.value = false
    return
  }
  const cached = cache.get(cacheKey)
  if (cached) {
    if (commitOnEmpty && !cached.length) {
      commitSelection(trail)
      return
    }
    levelOptions.value = cached
    loading.value = false
    return
  }
  const loader = getAsyncLoader()
  if (!loader) {
    if (commitOnEmpty && trail.length) {
      commitSelection(trail)
      return
    }
    levelOptions.value = parent ? [] : roots.value
    loading.value = false
    return
  }
  const seq = ++requestSeq
  loading.value = true
  levelOptions.value = []
  try {
    const rows = await loader(parent, trail)
    if (seq !== requestSeq) return
    cache.set(cacheKey, rows)
    if (commitOnEmpty && !rows.length) {
      commitSelection(trail)
      return
    }
    levelOptions.value = rows
  } catch {
    if (seq === requestSeq) loadError.value = '加载失败，请重试'
  } finally {
    if (seq === requestSeq) loading.value = false
  }
}

function openPanel() {
  if (props.field?.disabled) return
  path.value = []
  showPanel.value = true
  void loadLevel(null, [], false)
}

function closePanel() {
  requestSeq++
  showPanel.value = false
}

function selectOption(opt: Opt) {
  if (loading.value) return
  const next = [...path.value, opt]
  if (opt.child && opt.child.length > 0) {
    path.value = next
    levelOptions.value = opt.child
    loadError.value = ''
    return
  }
  const loader = getAsyncLoader()
  const canDrillAsync =
    Boolean(loader) &&
    opt.hasChildren !== false &&
    opt.isLeaf !== true &&
    next.length < maxLevel.value &&
    (opt.hasChildren === true || !roots.value.length)
  if (canDrillAsync) {
    path.value = next
    void loadLevel(opt, next, true)
    return
  }
  commitSelection(next)
}

function goBack() {
  const next = path.value.slice(0, -1)
  path.value = next
  const parent = next.length ? next[next.length - 1] : null
  void loadLevel(parent, next, false)
}

function retryLoad() {
  const parent = path.value.length ? path.value[path.value.length - 1] : null
  void loadLevel(parent, path.value, path.value.length > 0)
}
</script>

<template>
  <div class="ctrl-cascader">
    <div
      class="cascader-trigger"
      :class="{ disabled: field?.disabled, placeholder: !displayText }"
      @click="openPanel"
    >
      <span>{{ displayText || item.placeholder || '请选择' }}</span>
    </div>

    <Transition name="panel">
      <div v-if="showPanel" class="cascader-overlay" @click="closePanel">
        <div class="cascader-panel" role="dialog" :aria-label="panelTitle" @click.stop>
          <div class="panel-header">
            <button
              v-if="path.length"
              type="button"
              class="panel-back"
              aria-label="返回上一级"
              @click="goBack"
            >
              ‹
            </button>
            <span class="panel-title">{{ panelTitle }}</span>
            <button type="button" class="panel-close" aria-label="关闭" @click="closePanel">×</button>
          </div>
          <div class="panel-path" v-if="path.length">
            {{ path.map((p) => p.name).join(' / ') }}
          </div>
          <div class="panel-body" role="listbox">
            <div v-if="loading" class="option-empty">加载中...</div>
            <div v-else-if="loadError" class="option-empty">
              {{ loadError }}
              <button type="button" class="panel-retry" @click="retryLoad">重试</button>
            </div>
            <template v-else>
              <div
                v-for="opt in currentOptions"
                :key="opt.code"
                class="option-card"
                role="option"
                @click="selectOption(opt)"
              >
                <span class="option-text">{{ opt.name }}</span>
                <span
                  class="option-arrow"
                  v-if="opt.child?.length || opt.hasChildren === true"
                >›</span>
              </div>
              <div v-if="!currentOptions.length" class="option-empty">暂无选项</div>
            </template>
          </div>
          <div class="safe-area-bottom" />
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.ctrl-cascader { position: relative; }
.cascader-trigger {
  display: flex; align-items: center; justify-content: space-between;
  font-size: 13px; cursor: pointer; color: #333; line-height: 20px;
}
.cascader-trigger.disabled { color: #999; cursor: not-allowed; }
.cascader-trigger.placeholder { color: #bfbfbf; }
.cascader-overlay {
  position: fixed; inset: 0; z-index: 999;
  display: flex; align-items: flex-end; justify-content: center;
  background: rgba(0, 0, 0, 0.3);
}
.cascader-panel {
  width: 100%; max-width: 500px; max-height: 60vh;
  display: flex; flex-direction: column; background: #F7F8FA;
  border-radius: 20px 20px 0 0; overflow: hidden;
}
.panel-header {
  display: flex; align-items: center; gap: 8px; padding: 14px 16px; background: #fff;
}
.panel-title { flex: 1; text-align: center; font-size: 15px; font-weight: 600; color: #333; }
.panel-back, .panel-close {
  width: 28px; height: 28px; border: none; background: transparent; font-size: 22px;
  color: #666; cursor: pointer; line-height: 1;
}
.panel-path {
  padding: 0 16px 8px; font-size: 12px; color: #1989fa; background: #fff;
}
.panel-body { overflow: auto; padding: 8px 12px 16px; }
.option-card {
  display: flex; align-items: center; justify-content: space-between;
  background: #fff; border-radius: 10px; padding: 14px 12px; margin-bottom: 8px; cursor: pointer;
}
.option-text { font-size: 14px; color: #333; }
.option-arrow { color: #bbb; font-size: 18px; }
.option-empty { text-align: center; color: #999; font-size: 13px; padding: 24px 0; }
.safe-area-bottom { height: env(safe-area-inset-bottom, 0); }
.panel-enter-active, .panel-leave-active { transition: opacity .2s ease; }
.panel-enter-active .cascader-panel,
.panel-leave-active .cascader-panel { transition: transform .2s ease; }
.panel-enter-from, .panel-leave-to { opacity: 0; }
.panel-enter-from .cascader-panel, .panel-leave-to .cascader-panel { transform: translateY(40px); }
</style>
