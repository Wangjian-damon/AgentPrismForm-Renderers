import React, { useMemo, useRef, useState } from 'react'
import { DEFAULT_CN_REGIONS } from '@agentprismform/render'
import { useFormWebHostHandlers } from '../../hostHandlers'
import { useWebMessages } from '../../i18n'
import BottomPopup, { RightChevron } from './BottomPopup'

interface Opt {
  code: string
  name: string
  child?: Opt[]
  hasChildren?: boolean
  isLeaf?: boolean
}

interface ControlProps {
  item: any
  field?: { value?: any; disabled?: boolean; showValue?: string }
  onChange?: (value: any, eventType?: string) => void
  formCore?: any
}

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

/**
 * 级联选择控件 — TDesign Cell + 底部 Cascader 弹出层
 * 支持三层数据源与每级异步加载：
 * 1. 宿主 loadCascaderChildren / formCore._linkageFetcher（按级异步，支持加载态、缓存与重试）
 * 2. Schema 静态树 item.initOptions（支持静态与混合异步节点）
 * 3. props.dict === 'cn-regions' 时回退内置轻量省市区
 */
export default function CascaderControl({ item, field, onChange, formCore }: ControlProps) {
  const host = useFormWebHostHandlers()
  const msg = useWebMessages()
  const disabled = !!(field && field.disabled) || !!item.disabled || !!item.readonly
  const [open, setOpen] = useState(false)
  const [path, setPath] = useState<Opt[]>([])
  const [levelList, setLevelList] = useState<Opt[]>([])
  const [loading, setLoading] = useState(false)
  const [failedParent, setFailedParent] = useState<{ parent: Opt | null; trail: Opt[] } | null>(null)
  const cacheRef = useRef(new Map<string, Opt[]>())
  const seqRef = useRef(0)

  const url = String(item.props?.linkageUrl || item.props?.asyncUrl || '')
  const maxLevel = Number(item.props?.maxLevel || item.props?.mapLevel || 5)
  const staticRoots = useMemo(() => {
    const init = normalizeOpts(item.initOptions)
    if (init.length) return init
    if (item.props?.dict === 'cn-regions') return normalizeOpts(DEFAULT_CN_REGIONS)
    return []
  }, [item.initOptions, item.props?.dict])

  const asyncLoader = useMemo(() => {
    if (host?.loadCascaderChildren) {
      return async (parent: Opt | null, trail: Opt[]) => {
        const rows = await host.loadCascaderChildren!(
          parent ? { value: parent.code, label: parent.name } : null,
          {
            item,
            url,
            level: trail.length,
            path: trail.map((t) => ({ value: t.code, label: t.name })),
          },
        )
        return normalizeOpts(rows)
      }
    }
    if (item.props?.dict === 'cn-regions' && host?.loadAddressChildren) {
      return async (parent: Opt | null, trail: Opt[]) => {
        const rows = await host.loadAddressChildren!(
          parent ? { value: parent.code, label: parent.name } : null,
          {
            item,
            url: url || 'service/geo_code',
            level: trail.length,
            path: trail.map((t) => ({ value: t.code, label: t.name })),
          },
        )
        return normalizeOpts(rows)
      }
    }
    if (url && formCore?._linkageFetcher) {
      return async (_parent: Opt | null, trail: Opt[]) => {
        const res = await formCore._linkageFetcher(
          {
            province_code: trail[0]?.code || '',
            city_code: trail[1]?.code || '',
            district_code: trail[2]?.code || '',
            town_code: trail[3]?.code || '',
          },
          url,
        )
        if (!res || res.data === null) return []
        return normalizeOpts(res.data)
      }
    }
    return null
  }, [host, formCore, item, url])

  const display = useMemo(() => {
    const val = field?.value
    if (!val) return ''
    if (Array.isArray(val)) {
      return val.map((v: any) => (v && typeof v === 'object' ? v.name : String(v))).join(' / ')
    }
    if (typeof val === 'object' && val !== null) {
      if (Array.isArray((val as any).pathNames)) return (val as any).pathNames.join(' / ')
      if ((val as any).name) return String((val as any).name)
    }
    if (field?.showValue) return String(field.showValue)
    return String(val)
  }, [field?.value, field?.showValue])

  function commitSelection(selectedPath: Opt[]) {
    const leaf = selectedPath[selectedPath.length - 1]
    if (!leaf) return
    onChange?.(
      {
        code: leaf.code,
        name: leaf.name,
        pathCodes: selectedPath.map((n) => n.code),
        pathNames: selectedPath.map((n) => n.name),
      },
      'pickChange',
    )
    seqRef.current++
    setOpen(false)
  }

  async function loadLevel(parent: Opt | null, trail: Opt[], commitOnEmpty: boolean) {
    const cacheKey = parent ? `${trail.length}:${parent.code}` : 'root'
    setFailedParent(null)

    if (!parent && staticRoots.length && (!asyncLoader || item.props?.preferStaticRoot !== false)) {
      setLevelList(staticRoots)
      setLoading(false)
      return
    }
    if (parent?.child?.length) {
      setLevelList(parent.child)
      setLoading(false)
      return
    }
    const cached = cacheRef.current.get(cacheKey)
    if (cached) {
      if (commitOnEmpty && cached.length === 0) {
        commitSelection(trail)
        return
      }
      setLevelList(cached)
      setLoading(false)
      return
    }
    if (!asyncLoader) {
      if (commitOnEmpty && trail.length) {
        commitSelection(trail)
        return
      }
      setLevelList(parent ? [] : staticRoots)
      setLoading(false)
      return
    }

    const reqId = ++seqRef.current
    setLoading(true)
    setLevelList([])
    try {
      const rows = await asyncLoader(parent, trail)
      if (reqId !== seqRef.current) return
      cacheRef.current.set(cacheKey, rows)
      if (commitOnEmpty && rows.length === 0) {
        commitSelection(trail)
        return
      }
      setLevelList(rows)
    } catch {
      if (reqId === seqRef.current) {
        setFailedParent({ parent, trail })
      }
    } finally {
      if (reqId === seqRef.current) setLoading(false)
    }
  }

  function openPanel() {
    if (disabled) return
    setPath([])
    setOpen(true)
    if (asyncLoader && !staticRoots.length) {
      void loadLevel(null, [], false)
    } else {
      setLevelList(staticRoots)
      setFailedParent(null)
      setLoading(false)
    }
  }

  function closePanel() {
    seqRef.current++
    setOpen(false)
  }

  function jumpToCrumb(idx: number) {
    const nextPath = path.slice(0, idx)
    setPath(nextPath)
    const parent = nextPath.length ? nextPath[nextPath.length - 1] : null
    void loadLevel(parent, nextPath, false)
  }

  function handleOptionClick(opt: Opt) {
    if (loading) return
    const next = [...path, opt]
    if (opt.child?.length) {
      setPath(next)
      setLevelList(opt.child)
      setFailedParent(null)
      return
    }
    const canDrillAsync =
      Boolean(asyncLoader) &&
      opt.hasChildren !== false &&
      opt.isLeaf !== true &&
      next.length < maxLevel &&
      (opt.hasChildren === true || !staticRoots.length)
    if (canDrillAsync) {
      setPath(next)
      void loadLevel(opt, next, true)
      return
    }
    commitSelection(next)
  }

  return (
    <div>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={openPanel}
        style={{
          width: '100%',
          minHeight: 'var(--fs-control-height, 24px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'transparent',
          border: 0,
          padding: 0,
          textAlign: 'left',
          fontSize: 'var(--fs-control-font-size, var(--td-font-size-body-large, 16px))',
          lineHeight: '24px',
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
      >
        <span
          style={{
            flex: 1,
            minWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            color: disabled
              ? 'var(--fs-control-disabled-color, var(--td-text-color-disabled, rgba(0, 0, 0, 0.26)))'
              : display
                ? 'var(--fs-control-color, var(--td-text-color-primary, rgba(0, 0, 0, 0.9)))'
                : 'var(--fs-control-placeholder-color, var(--td-text-color-placeholder, rgba(0, 0, 0, 0.4)))',
          }}
        >
          {display || item.placeholder || msg.selectPlaceholder}
        </span>
        <RightChevron disabled={disabled} />
      </button>

      <BottomPopup
        open={open}
        onClose={closePanel}
        title={item.props?.dialogTitle || item.label || msg.selectPlaceholder}
        confirmVisible={false}
        dataTestId="cascader-dropdown-portal"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '8px 16px',
            minHeight: 40,
            borderBottom: '1px solid var(--td-component-stroke, #E7E7E7)',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
          }}
        >
          {path.map((p, idx) => (
            <button
              key={`${idx}-${p.code}`}
              type="button"
              onClick={() => jumpToCrumb(idx)}
              style={{
                border: 0,
                background: 'transparent',
                padding: 0,
                fontSize: 14,
                fontWeight: 500,
                color: 'var(--td-text-color-primary, rgba(0,0,0,0.9))',
                cursor: 'pointer',
              }}
            >
              {p.name}
            </button>
          ))}
          <span
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--td-brand-color, #0052D9)',
              borderBottom: '2px solid var(--td-brand-color, #0052D9)',
              paddingBottom: 4,
            }}
          >
            {msg.selectPlaceholder}
          </span>
        </div>

        <div style={{ overflowY: 'auto', maxHeight: 280, minHeight: 140, position: 'relative', padding: '4px 0' }}>
          {loading && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255,255,255,0.75)',
                color: 'var(--td-brand-color, #0052D9)',
                fontSize: 13,
              }}
            >
              {msg.loading}
            </div>
          )}
          {levelList.map((opt) => {
            const showArrow =
              Boolean(opt.child?.length) ||
              opt.hasChildren === true ||
              (Boolean(asyncLoader) && !staticRoots.length && opt.hasChildren !== false && opt.isLeaf !== true && path.length + 1 < maxLevel)
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => handleOptionClick(opt)}
                style={{
                  display: 'flex',
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'transparent',
                  border: 0,
                  padding: '12px 20px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: 16,
                  lineHeight: '24px',
                  color: 'var(--td-text-color-primary, rgba(0,0,0,0.9))',
                }}
              >
                <span>{opt.name}</span>
                {showArrow && <RightChevron />}
              </button>
            )
          })}
          {failedParent && (
            <div role="alert" style={{ padding: 16, fontSize: 14, color: 'var(--td-error-color, #D54941)' }}>
              {msg.addressLoadFailed}{' '}
              <button
                type="button"
                onClick={() => void loadLevel(failedParent.parent, failedParent.trail, failedParent.trail.length > 0)}
                style={{
                  border: '1px solid var(--td-brand-color, #0052D9)',
                  background: 'transparent',
                  color: 'var(--td-brand-color, #0052D9)',
                  borderRadius: 4,
                  padding: '2px 10px',
                  cursor: 'pointer',
                }}
              >
                {msg.retry}
              </button>
            </div>
          )}
          {!loading && !failedParent && !levelList.length && (
            <div
              style={{
                textAlign: 'center',
                color: 'var(--td-text-color-placeholder, rgba(0,0,0,0.4))',
                fontSize: 14,
                padding: '28px 0',
              }}
            >
              {msg.noOptions}
            </div>
          )}
        </div>
      </BottomPopup>
    </div>
  )
}
