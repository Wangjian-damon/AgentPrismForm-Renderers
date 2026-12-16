/**
 * 跨端共享的 Modern Render 主题令牌、受控渲染组合单与长表单进度契约（零框架依赖，供 Vue / React / 小程序共用）。
 * 原则：FormSchema 为硬内核，UI-Render 仅允许从以下受控白名单中自由组合，严禁 AI 越界发明散装样式。
 */

export type UnifiedFormSkin =
  | 'warm-paper'
  | 'bank-navy'
  | 'tdesign'
  | 'clean-outline'
  | 'fin-minimal'
  | 'dark-obsidian'

/** 向后兼容旧 ModernShellSkin（包含经典别名 'bank-card'）与统一 6 皮肤 */
export type ModernShellSkin = UnifiedFormSkin | 'bank-card'

export type FormContainerMode = 'inline' | 'sheet' | 'center' | 'full' | 'embedded'
export type FormRenderMode = 'flat' | 'collapsible' | 'step' | 'single'
export type FormFillMode = 'manual' | 'cognitive'
export type FormLabelPosition = 'top' | 'left'

export interface ManualOperationPolicies {
  /** 粘贴手机号/银行卡时自动清洗 +86、空格、横杠与非数字杂质（默认 true） */
  pasteClean?: boolean
  /** 18 位中国身份证校验位通过后 0ms 本地推导出生日期与性别，仅填空白项（默认 true） */
  deterministicIdCardDerive?: boolean
  /** 条件隐藏字段保留草稿值，仅在提交载荷里过滤隐藏键（默认 true） */
  preserveHiddenDraft?: boolean
  /** 开启本地草稿自动暂存与恢复（默认 false，按业务显式开启） */
  localDraft?: boolean
  /** 未提交且有改动时触发防误退轻挽留（默认 false，按业务显式开启） */
  leaveGuard?: boolean
  /** 重复子表单删除后的限时撤销窗口（毫秒，默认 4000，0 表示关闭） */
  repeatableUndoMs?: number
  /** 一屏一项（single）模式下单选命中后停顿 180ms 自动推进下一题（默认 true） */
  autoAdvanceSingle?: boolean
}

export interface ControlledCapabilitiesConfig {
  voice?: boolean
  scan?: boolean
  textAssist?: boolean
  vault?: boolean
  relay?: boolean
  piiToggle?: boolean
}

export interface ControlledRenderConfig {
  version?: string
  skin?: ModernShellSkin
  override?: ModernThemeOverride | null
  container?: FormContainerMode
  formMode?: FormRenderMode
  labelAlign?: FormLabelPosition
  fillMode?: FormFillMode
  showProgressBar?: boolean
  readOnly?: boolean
  keyboardPolicy?: 'auto' | 'always-custom' | 'native' | 'native-only'
  viewportMode?: 'mobile' | 'desktop'
  desktopColumns?: 1 | 2
  submitText?: string
  mode?: 'preview' | 'final'
  locale?: 'zh-CN' | 'en-US'
  capabilities?: ControlledCapabilitiesConfig
  manualPolicies?: ManualOperationPolicies
}

export const CONTROLLED_RENDER_ENUMS = {
  skins: [
    'warm-paper',
    'bank-navy',
    'tdesign',
    'clean-outline',
    'fin-minimal',
    'dark-obsidian',
    'bank-card',
  ] as readonly ModernShellSkin[],
  unifiedSkins: [
    'warm-paper',
    'bank-navy',
    'tdesign',
    'clean-outline',
    'fin-minimal',
    'dark-obsidian',
  ] as readonly UnifiedFormSkin[],
  containers: ['inline', 'sheet', 'center', 'full', 'embedded'] as readonly FormContainerMode[],
  formModes: ['flat', 'collapsible', 'step', 'single'] as readonly FormRenderMode[],
  labelAligns: ['top', 'left'] as readonly FormLabelPosition[],
  fillModes: ['manual', 'cognitive'] as readonly FormFillMode[],
  densities: ['comfortable', 'compact'] as readonly ('comfortable' | 'compact')[],
} as const

export interface ModernThemeOverride {
  /** 覆盖品牌主色（例如合作银行主色 #C41E3A / #0B3D91 / #059669） */
  brandColor?: string
  /** 覆盖品牌浅底色（省略时自动按 brandColor 生成透明浅底） */
  brandSoft?: string
  /** 覆盖卡片圆角（如 '12px' | '16px' | '20px'） */
  cardRadius?: string
  /** 强制显隐银行级加密信任背书条 */
  showTrustBar?: boolean
  /** 布局密度：comfortable（舒适）| compact（紧凑，适合 B 端尽调长表） */
  density?: 'comfortable' | 'compact'
}

export interface ModernSkinDefinition {
  id: ModernShellSkin
  name: string
  shortName: string
  tagline: string
  inspiration: string
  defaultLabelAlign: 'top' | 'left'
  showTrustBar?: boolean
  vars: Record<string, string>
}

export interface BrandThemePreset {
  id: string
  label: string
  brandColor: string
  brandSoft: string
}

export const BRAND_THEME_PRESETS: BrandThemePreset[] = [
  { id: 'default', label: '金融蓝', brandColor: '#0F52BA', brandSoft: '#EEF4FF' },
  { id: 'bank-red', label: '银行红', brandColor: '#C81E32', brandSoft: '#FEF2F2' },
  { id: 'gov-navy', label: '政务深蓝', brandColor: '#1E3A8A', brandSoft: '#EFF6FF' },
  { id: 'emerald', label: '普惠青绿', brandColor: '#047857', brandSoft: '#ECFDF5' },
]

export const MODERN_SKINS: Record<ModernShellSkin, ModernSkinDefinition> = {
  'fin-minimal': {
    id: 'fin-minimal',
    name: 'A · 现代金融极简风',
    shortName: 'A 金融极简',
    tagline: '大留白、微标签上置、零折行、呼吸感卡片与底部抽屉',
    inspiration: 'Apple HIG Inset Grouped + Stripe / Wise',
    defaultLabelAlign: 'top',
    vars: {
      '--fs-page-bg': '#F5F6FA',
      '--fs-card-bg': '#FFFFFF',
      '--fs-card-radius': '16px',
      '--fs-card-border': '1px solid rgba(15, 23, 42, 0.06)',
      '--fs-card-shadow': '0 2px 12px rgba(15, 23, 42, 0.035)',
      '--fs-brand': '#0F52BA',
      '--fs-brand-soft': '#EEF4FF',
      '--fs-brand-ring': 'rgba(15, 82, 186, 0.14)',
      '--fs-error': '#DC2626',
      '--fs-error-soft': '#FEF2F2',
      '--fs-warning': '#D97706',
      '--fs-warning-soft': '#FFFBEB',
      '--fs-success': '#059669',
      '--fs-success-soft': '#ECFDF5',
      '--fs-text': '#0F172A',
      '--fs-text-sub': '#475569',
      '--fs-text-muted': '#94A3B8',
      '--fs-divider': 'rgba(15, 23, 42, 0.07)',
      '--fs-input-bg': 'transparent',
      '--fs-input-border': 'transparent',
      '--fs-input-radius': '0px',
      '--fs-field-py': '14px',
    },
  },
  'clean-outline': {
    id: 'clean-outline',
    name: 'B · 极简线框高效风',
    shortName: 'B 极简线框',
    tagline: '独立细框输入域 + 聚焦蓝环，高信息密度，PC/移动一致',
    inspiration: 'Stripe Elements + shadcn / Linear',
    defaultLabelAlign: 'top',
    vars: {
      '--fs-page-bg': '#F8FAFC',
      '--fs-card-bg': '#FFFFFF',
      '--fs-card-radius': '12px',
      '--fs-card-border': '1px solid #E2E8F0',
      '--fs-card-shadow': '0 1px 2px rgba(15, 23, 42, 0.04)',
      '--fs-brand': '#2563EB',
      '--fs-brand-soft': '#EFF6FF',
      '--fs-brand-ring': 'rgba(37, 99, 235, 0.16)',
      '--fs-error': '#DC2626',
      '--fs-error-soft': '#FEF2F2',
      '--fs-warning': '#D97706',
      '--fs-warning-soft': '#FFFBEB',
      '--fs-success': '#059669',
      '--fs-success-soft': '#ECFDF5',
      '--fs-text': '#09090B',
      '--fs-text-sub': '#3F3F46',
      '--fs-text-muted': '#A1A1AA',
      '--fs-divider': '#F1F5F9',
      '--fs-input-bg': '#FFFFFF',
      '--fs-input-border': '#CBD5E1',
      '--fs-input-radius': '8px',
      '--fs-field-py': '10px',
    },
  },
  'bank-card': {
    id: 'bank-card',
    name: 'C · 国民银行卡片风',
    shortName: 'C 国民银行',
    tagline: '左粗标右对齐、安全加密信任背书、大触控热区、零学习成本',
    inspiration: 'Vant 4 Inset + 招行 / 支付宝金融表单',
    defaultLabelAlign: 'left',
    showTrustBar: true,
    vars: {
      '--fs-page-bg': '#F4F5F7',
      '--fs-card-bg': '#FFFFFF',
      '--fs-card-radius': '14px',
      '--fs-card-border': '1px solid rgba(0, 0, 0, 0.04)',
      '--fs-card-shadow': '0 2px 8px rgba(0, 0, 0, 0.03)',
      '--fs-brand': '#1677FF',
      '--fs-brand-soft': '#E6F4FF',
      '--fs-brand-ring': 'rgba(22, 119, 255, 0.15)',
      '--fs-error': '#FF4D4F',
      '--fs-error-soft': '#FFF2F0',
      '--fs-warning': '#FA8C16',
      '--fs-warning-soft': '#FFF7E6',
      '--fs-success': '#00B578',
      '--fs-success-soft': '#E8FFF3',
      '--fs-text': '#111827',
      '--fs-text-sub': '#4B5563',
      '--fs-text-muted': '#9CA3AF',
      '--fs-divider': '#F0F1F3',
      '--fs-input-bg': 'transparent',
      '--fs-input-border': 'transparent',
      '--fs-input-radius': '0px',
      '--fs-field-py': '14px',
    },
  },
  'warm-paper': {
    id: 'warm-paper',
    name: '暖纸言笺',
    shortName: '暖纸言笺',
    tagline: '克制暖纸与墨色质感，适合通用场景与长表核对',
    inspiration: 'Editorial Paper + AgentPrismForm Default',
    defaultLabelAlign: 'top',
    vars: {
      '--fs-page-bg': '#F7F6F2',
      '--fs-card-bg': '#FFFFFF',
      '--fs-card-radius': '16px',
      '--fs-card-border': '1px solid #E6E1D6',
      '--fs-card-shadow': '0 2px 10px rgba(24, 22, 19, 0.035)',
      '--fs-brand': '#181613',
      '--fs-brand-soft': '#F0F4FF',
      '--fs-brand-ring': 'rgba(35, 71, 166, 0.16)',
      '--fs-error': '#DC2626',
      '--fs-error-soft': '#FEF2F2',
      '--fs-warning': '#B45309',
      '--fs-warning-soft': '#FFFBEB',
      '--fs-success': '#0D6E52',
      '--fs-success-soft': '#EEFAF4',
      '--fs-text': '#181613',
      '--fs-text-sub': '#3F3B36',
      '--fs-text-muted': '#78716C',
      '--fs-divider': '#ECE7DC',
      '--fs-input-bg': '#FFFFFF',
      '--fs-input-border': '#D4CDC0',
      '--fs-input-radius': '10px',
      '--fs-field-py': '13px',
    },
  },
  'bank-navy': {
    id: 'bank-navy',
    name: '银行深蓝',
    shortName: '银行深蓝',
    tagline: '金融授信与政务高频风格，沉稳深海蓝主色配清爽灰白底',
    inspiration: 'Institutional Banking + Trust Header',
    defaultLabelAlign: 'left',
    showTrustBar: true,
    vars: {
      '--fs-page-bg': '#F2F5FA',
      '--fs-card-bg': '#FFFFFF',
      '--fs-card-radius': '14px',
      '--fs-card-border': '1px solid #DDE5F0',
      '--fs-card-shadow': '0 2px 10px rgba(15, 31, 56, 0.04)',
      '--fs-brand': '#163B72',
      '--fs-brand-soft': '#EDF4FF',
      '--fs-brand-ring': 'rgba(22, 59, 114, 0.16)',
      '--fs-error': '#C02626',
      '--fs-error-soft': '#FEF2F2',
      '--fs-warning': '#B45309',
      '--fs-warning-soft': '#FFFBEB',
      '--fs-success': '#0A7A5A',
      '--fs-success-soft': '#EBFAF4',
      '--fs-text': '#0F1F38',
      '--fs-text-sub': '#334866',
      '--fs-text-muted': '#64748B',
      '--fs-divider': '#E6EDF6',
      '--fs-input-bg': '#FFFFFF',
      '--fs-input-border': '#C5D2E4',
      '--fs-input-radius': '8px',
      '--fs-field-py': '13px',
    },
  },
  tdesign: {
    id: 'tdesign',
    name: 'TDesign 蓝',
    shortName: 'TDesign 蓝',
    tagline: '对齐微信/企微生态与 TDesign 视觉语言，腾讯蓝高亮与标准圆角',
    inspiration: 'Tencent TDesign Mobile',
    defaultLabelAlign: 'left',
    vars: {
      '--fs-page-bg': '#F3F4F7',
      '--fs-card-bg': '#FFFFFF',
      '--fs-card-radius': '12px',
      '--fs-card-border': '1px solid #E5E6EB',
      '--fs-card-shadow': '0 1px 4px rgba(31, 35, 41, 0.03)',
      '--fs-brand': '#0052D9',
      '--fs-brand-soft': '#F2F6FF',
      '--fs-brand-ring': 'rgba(0, 82, 217, 0.16)',
      '--fs-error': '#D54941',
      '--fs-error-soft': '#FFF0ED',
      '--fs-warning': '#E37318',
      '--fs-warning-soft': '#FFF1E9',
      '--fs-success': '#00A870',
      '--fs-success-soft': '#E8F8F2',
      '--fs-text': '#1F2329',
      '--fs-text-sub': '#4E5969',
      '--fs-text-muted': '#86909C',
      '--fs-divider': '#ECEEF2',
      '--fs-input-bg': '#FFFFFF',
      '--fs-input-border': '#C9CDD4',
      '--fs-input-radius': '8px',
      '--fs-field-py': '12px',
    },
  },
  'dark-obsidian': {
    id: 'dark-obsidian',
    name: '暗夜黑曜',
    shortName: '暗夜黑曜',
    tagline: '深色模式与开发者/极客宿主原生融合，低眩光高对比',
    inspiration: 'Obsidian Dark Surface',
    defaultLabelAlign: 'top',
    vars: {
      '--fs-page-bg': '#121316',
      '--fs-card-bg': '#1B1D22',
      '--fs-card-radius': '16px',
      '--fs-card-border': '1px solid #2D3139',
      '--fs-card-shadow': '0 4px 16px rgba(0, 0, 0, 0.35)',
      '--fs-brand': '#60A5FA',
      '--fs-brand-soft': 'rgba(96, 165, 250, 0.14)',
      '--fs-brand-ring': 'rgba(96, 165, 250, 0.28)',
      '--fs-error': '#F87171',
      '--fs-error-soft': 'rgba(248, 113, 113, 0.14)',
      '--fs-warning': '#FBBF24',
      '--fs-warning-soft': 'rgba(251, 191, 36, 0.14)',
      '--fs-success': '#34D399',
      '--fs-success-soft': 'rgba(16, 185, 129, 0.14)',
      '--fs-text': '#F3F4F6',
      '--fs-text-sub': '#D1D5DB',
      '--fs-text-muted': '#9CA3AF',
      '--fs-divider': '#262A32',
      '--fs-input-bg': '#22252B',
      '--fs-input-border': '#3F4552',
      '--fs-input-radius': '9px',
      '--fs-field-py': '13px',
    },
  },
}

/** 保持经典 3 皮肤列表向后兼容 */
export const MODERN_SKIN_LIST: ModernSkinDefinition[] = [
  MODERN_SKINS['fin-minimal'],
  MODERN_SKINS['clean-outline'],
  MODERN_SKINS['bank-card'],
]

/** 跨传统渲染与智能填写统一的 6 套标准作用域皮肤 */
export const UNIFIED_SKIN_LIST: ModernSkinDefinition[] = [
  MODERN_SKINS['warm-paper'],
  MODERN_SKINS['bank-navy'],
  MODERN_SKINS['tdesign'],
  MODERN_SKINS['clean-outline'],
  MODERN_SKINS['fin-minimal'],
  MODERN_SKINS['dark-obsidian'],
]

export function normalizeControlledSkin(raw?: string | null): ModernShellSkin {
  const s = String(raw || '').trim().toLowerCase()
  if ((CONTROLLED_RENDER_ENUMS.skins as readonly string[]).includes(s)) {
    return s as ModernShellSkin
  }
  return 'fin-minimal'
}

function hexToRgba(hex: string, alpha: number): string {
  const m = hex.trim().match(/^#([0-9a-fA-F]{6})$/)
  if (!m) return `rgba(15, 82, 186, ${alpha})`
  const n = parseInt(m[1], 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/** 合并皮肤基础令牌与商户级动态覆盖令牌（Theme Config JSON） */
export function resolveModernThemeVars(
  skin: ModernShellSkin,
  override?: ModernThemeOverride | null,
): Record<string, string> {
  const base = MODERN_SKINS[skin] || MODERN_SKINS['fin-minimal']
  const vars: Record<string, string> = { ...base.vars }
  if (!override) return vars
  if (override.brandColor && override.brandColor.trim()) {
    const color = override.brandColor.trim()
    vars['--fs-brand'] = color
    vars['--fs-brand-soft'] = override.brandSoft || hexToRgba(color, 0.09)
    vars['--fs-brand-ring'] = hexToRgba(color, 0.16)
  } else if (override.brandSoft) {
    vars['--fs-brand-soft'] = override.brandSoft
  }
  if (override.cardRadius) {
    vars['--fs-card-radius'] = override.cardRadius
  }
  if (override.density === 'compact') {
    vars['--fs-field-py'] = '9px'
  } else if (override.density === 'comfortable') {
    vars['--fs-field-py'] = '15px'
  }
  return vars
}

export function resolveShowTrustBar(
  skin: ModernShellSkin,
  override?: ModernThemeOverride | null,
): boolean {
  if (typeof override?.showTrustBar === 'boolean') return override.showTrustBar
  return Boolean((MODERN_SKINS[skin] || MODERN_SKINS['fin-minimal']).showTrustBar)
}

export function isFieldFilledValue(v: unknown): boolean {
  if (v === true) return true
  if (Array.isArray(v)) return v.length > 0
  if (v && typeof v === 'object') {
    return Object.values(v as Record<string, unknown>).some(
      (x) => x !== undefined && x !== null && String(x).trim() !== '',
    )
  }
  if (typeof v === 'string') return v.trim() !== ''
  if (typeof v === 'number') return Number.isFinite(v)
  return false
}

export interface GroupProgressSummary {
  groupKey: string
  title: string
  total: number
  filled: number
  requiredTotal: number
  requiredFilled: number
  missingRequiredKeys: string[]
}

export interface FormProgressSummary {
  total: number
  filled: number
  percent: number
  requiredTotal: number
  requiredFilled: number
  missingRequiredKeys: string[]
  firstMissingRequiredKey: string | null
  groups: GroupProgressSummary[]
}

/** 计算长表单整体与各分组填写进度 + 未填必填项定位列表（兼容静态 required 与运行时动态 field.required） */
export function computeFormProgress(
  groups: Array<{ key: string; title?: string; items: Array<{ key: string; required?: boolean; rules?: Array<{ type?: string }> }> }>,
  fields: Record<string, { value?: unknown; visible?: boolean; required?: boolean } | undefined>,
): FormProgressSummary {
  let total = 0
  let filled = 0
  let requiredTotal = 0
  let requiredFilled = 0
  const missingRequiredKeys: string[] = []
  const groupSummaries: GroupProgressSummary[] = []

  for (const g of groups || []) {
    let gTotal = 0
    let gFilled = 0
    let gReqTotal = 0
    let gReqFilled = 0
    const gMissing: string[] = []

    for (const item of g.items || []) {
      const f = fields?.[item.key]
      if (f && f.visible === false) continue
      gTotal += 1
      total += 1
      const ok = isFieldFilledValue(f?.value)
      if (ok) {
        gFilled += 1
        filled += 1
      }
      const isReq =
        typeof f?.required === 'boolean'
          ? f.required
          : item.required === true ||
            (Array.isArray(item.rules) && item.rules.some((r) => r?.type === 'required'))
      if (isReq) {
        gReqTotal += 1
        requiredTotal += 1
        if (ok) {
          gReqFilled += 1
          requiredFilled += 1
        } else {
          gMissing.push(item.key)
          missingRequiredKeys.push(item.key)
        }
      }
    }

    groupSummaries.push({
      groupKey: g.key,
      title: g.title || g.key,
      total: gTotal,
      filled: gFilled,
      requiredTotal: gReqTotal,
      requiredFilled: gReqFilled,
      missingRequiredKeys: gMissing,
    })
  }

  const percent = total > 0 ? Math.round((filled / total) * 100) : 0
  return {
    total,
    filled,
    percent,
    requiredTotal,
    requiredFilled,
    missingRequiredKeys,
    firstMissingRequiredKey: missingRequiredKeys[0] || null,
    groups: groupSummaries,
  }
}

/** 金额/收入类数字预览（千分位 + 轻量万元换算，提升金融填报准确度） */
export function formatFintechNumberPreview(raw: unknown, label?: string): string {
  const str = String(raw ?? '').trim()
  if (!str || !/^-?\d+(\.\d+)?$/.test(str)) return ''
  const num = Number(str)
  if (!Number.isFinite(num) || num <= 0) return ''
  const lbl = String(label || '')
  const isAmountField = /金额|额度|收入|资产|负债|流水|租金|年薪|月薪|估值|房价|贷款|元/.test(lbl)
  if (!isAmountField) return ''
  const formatted = num.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
  if (/万元/.test(lbl)) {
    return `约 ${formatted} 万元`
  }
  if (num >= 10000) {
    const wan = (num / 10000).toLocaleString('zh-CN', { maximumFractionDigits: 2 })
    return `千分位：${formatted}（约 ${wan} 万）`
  }
  return `千分位：${formatted}`
}
