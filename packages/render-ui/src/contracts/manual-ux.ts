/**
 * 传统表单 · 用户自主操作核心纯函数（零框架依赖，供 Vue / React / 小程序 / 离线预览共用）：
 * 1. 粘贴脏数据自动清洗（剥离 +86 / 0086、空格、横杠与中文杂质）
 * 2. 18 位中国居民身份证 Mod-11 校验通过后 0ms 本地确定性推导出生日期与性别
 * 3. 本地草稿安全清洗与版本隔离存取（自动排除验证码、签名等敏感临时项）
 * 4. 传统手填操作策略标准化
 */

import { validateCnIdcardChecksum } from './validators'
import type { ManualOperationPolicies } from './modern-theme'

export interface DerivedCnIdCardInfo {
  /** 18 位标准大写身份证号 */
  normalizedId: string
  /** ISO 日期格式 YYYY-MM-DD */
  birthDate: string
  /** 中文性别：男 | 女 */
  gender: '男' | '女'
  /** 标准编码：M | F */
  genderCode: 'M' | 'F'
}

export interface ManualPolicyDefaults {
  pasteClean: boolean
  deterministicIdCardDerive: boolean
  preserveHiddenDraft: boolean
  localDraft: boolean
  leaveGuard: boolean
  repeatableUndoMs: number
  autoAdvanceSingle: boolean
}

export function normalizeManualPolicies(raw?: ManualOperationPolicies | null): ManualPolicyDefaults {
  return {
    pasteClean: raw?.pasteClean !== false,
    deterministicIdCardDerive: raw?.deterministicIdCardDerive !== false,
    preserveHiddenDraft: raw?.preserveHiddenDraft !== false,
    localDraft: raw?.localDraft === true,
    leaveGuard: raw?.leaveGuard === true,
    repeatableUndoMs:
      typeof raw?.repeatableUndoMs === 'number' && Number.isFinite(raw.repeatableUndoMs)
        ? Math.max(0, Math.min(15000, Math.round(raw.repeatableUndoMs)))
        : 4000,
    autoAdvanceSingle: raw?.autoAdvanceSingle !== false,
  }
}

/**
 * 清洗从微信/短信复制的脏手机号（如 "+86 138-0013 8000（本人）" → "13800138000"）。
 * 不会把中国区号 86 误算进前 11 位而截断真正末两位。
 */
export function cleanPastedPhone(raw: string): string {
  const s = String(raw ?? '').trim()
  if (!s) return ''
  // 先去掉显式国际区号前缀 +86 / 0086 / (+86)
  const strippedPrefix = s.replace(/^[\s(（]*(\+86|0086)[\s)）-]*/i, '')
  let digits = strippedPrefix.replace(/\D/g, '')
  // 兜底：若用户直接粘了 "8613800138000"（13 位且 86 后跟大陆手机号）
  if (digits.length === 13 && digits.startsWith('86') && /^1[3-9]\d{9}$/.test(digits.slice(2))) {
    digits = digits.slice(2)
  }
  return digits.slice(0, 11)
}

/** 清洗银行卡号（剥离空格、横杠与非数字杂质） */
export function cleanPastedBankCard(raw: string, maxLen = 19): string {
  return String(raw ?? '')
    .replace(/\D/g, '')
    .slice(0, Math.max(1, maxLen))
}

/**
 * 仅在 18 位身份证号通过 GB 11643-1999 Mod-11 真实校验位与真实日历日期校验后，
 * 0ms 本地确定性推导出生日期与性别；不合法绝不胡猜。
 */
export function deriveFromCnIdCard(raw: string): DerivedCnIdCardInfo | null {
  const clean = String(raw ?? '')
    .replace(/[^0-9xX]/g, '')
    .toUpperCase()
  if (clean.length !== 18) return null
  const check = validateCnIdcardChecksum(clean)
  if (!check.valid) return null
  const y = clean.slice(6, 10)
  const m = clean.slice(10, 12)
  const d = clean.slice(12, 14)
  const seqDigit = parseInt(clean.charAt(16), 10)
  const isMale = seqDigit % 2 === 1
  return {
    normalizedId: clean,
    birthDate: `${y}-${m}-${d}`,
    gender: isMale ? '男' : '女',
    genderCode: isMale ? 'M' : 'F',
  }
}

export interface SchemaItemMetaLike {
  key: string
  type?: string
  label?: string
  initOptions?: Array<{ code?: string; value?: string; name?: string; label?: string }>
}

/**
 * 根据派生出的性别匹配目标单选/下拉选项的合法枚举码（支持 男/女、M/F、male/female、1/2 等常见码表）。
 */
export function matchGenderOptionValue(
  item: SchemaItemMetaLike,
  info: DerivedCnIdCardInfo,
): string {
  const opts = Array.isArray(item.initOptions) ? item.initOptions : []
  if (!opts.length) return info.gender
  const wantMale = info.genderCode === 'M'
  for (const o of opts) {
    const code = String(o.code ?? o.value ?? '')
    const name = String(o.name ?? o.label ?? '')
    if (wantMale) {
      if (/^(男|male|m)$/i.test(name) || /^(male|m|男)$/i.test(code)) return code || name
    } else {
      if (/^(女|female|f)$/i.test(name) || /^(female|f|女)$/i.test(code)) return code || name
    }
  }
  return ''
}

/**
 * 扫描表单可见字段，找出可由身份证号确定性填充的出生日期与性别目标字段键。
 */
export function findIdCardDeriveTargetKeys(items: readonly SchemaItemMetaLike[]): {
  birthKey: string | null
  genderItem: SchemaItemMetaLike | null
} {
  let birthKey: string | null = null
  let genderItem: SchemaItemMetaLike | null = null
  for (const it of items) {
    if (!it || !it.key) continue
    const sig = `${it.key} ${it.label || ''}`.toLowerCase()
    if (!birthKey && /(birth|birthday|born|出生日期|生日)/.test(sig) && (it.type === 'date' || it.type === 'input')) {
      birthKey = it.key
    }
    if (!genderItem && /(gender|sex|性别)/.test(sig)) {
      genderItem = it
    }
  }
  return { birthKey, genderItem }
}

const DRAFT_EXCLUDED_TYPES = new Set(['verifyCode', 'signature', 'task'])

/**
 * 本地草稿安全清洗：剔除短信验证码、手写签名、外跳任务以及不可序列化的临时对象。
 */
export function sanitizeDraftValues(
  values: Record<string, unknown>,
  items: readonly SchemaItemMetaLike[],
): Record<string, unknown> {
  const excludedKeys = new Set<string>()
  for (const it of items) {
    if (!it?.key) continue
    if (DRAFT_EXCLUDED_TYPES.has(String(it.type || ''))) excludedKeys.add(it.key)
    if (/verify_?code|sms_?code|otp|password|pwd|captcha/i.test(it.key)) excludedKeys.add(it.key)
  }
  const clean: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(values || {})) {
    if (excludedKeys.has(k)) continue
    if (v === undefined || v === null || v === '') continue
    clean[k] = v
  }
  return clean
}

export interface DraftEnvelope {
  schemaVersion: string
  savedAt: string
  values: Record<string, unknown>
}

export interface DraftStorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

export function createLocalDraftStore(opts: {
  storageKey: string
  schemaVersion?: string
  ttlMs?: number
  storage?: DraftStorageLike | null
}) {
  const fullKey = `apf_draft::${opts.storageKey}`
  const version = opts.schemaVersion || '1.0.0'
  const ttlMs = typeof opts.ttlMs === 'number' ? opts.ttlMs : 30 * 60 * 1000
  const store: DraftStorageLike | null =
    opts.storage !== undefined
      ? opts.storage
      : typeof globalThis !== 'undefined' && 'localStorage' in globalThis
        ? (globalThis as unknown as { localStorage: DraftStorageLike }).localStorage
        : null

  return {
    key: fullKey,
    load(allowedKeys?: ReadonlySet<string>): DraftEnvelope | null {
      if (!store) return null
      try {
        const raw = store.getItem(fullKey)
        if (!raw) return null
        const parsed = JSON.parse(raw) as DraftEnvelope
        if (!parsed || typeof parsed !== 'object' || !parsed.values) return null
        if (ttlMs > 0 && parsed.savedAt) {
          const age = Date.now() - Date.parse(parsed.savedAt)
          if (Number.isFinite(age) && age > ttlMs) {
            store.removeItem(fullKey)
            return null
          }
        }
        // 版本变更时只保留仍存在于当前 Schema 的合法字段键
        if (allowedKeys && allowedKeys.size > 0) {
          const filtered: Record<string, unknown> = {}
          for (const [k, v] of Object.entries(parsed.values)) {
            if (allowedKeys.has(k)) filtered[k] = v
          }
          return { ...parsed, values: filtered }
        }
        return parsed
      } catch {
        return null
      }
    },
    save(values: Record<string, unknown>, items: readonly SchemaItemMetaLike[]): boolean {
      if (!store) return false
      try {
        const clean = sanitizeDraftValues(values, items)
        if (Object.keys(clean).length === 0) {
          store.removeItem(fullKey)
          return false
        }
        const env: DraftEnvelope = {
          schemaVersion: version,
          savedAt: new Date().toISOString(),
          values: clean,
        }
        store.setItem(fullKey, JSON.stringify(env))
        return true
      } catch {
        return false
      }
    },
    clear(): void {
      if (!store) return
      try {
        store.removeItem(fullKey)
      } catch {
        /* ignore quota / privacy mode errors */
      }
    },
  }
}
