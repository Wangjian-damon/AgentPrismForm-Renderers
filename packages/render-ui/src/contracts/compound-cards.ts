/**
 * 金融复合语义卡片契约（Compound Cards，零框架依赖）。
 *
 * 原则：底层 FormSchema 保持平铺字段（不改 src/types.ts 与后端提交契约），
 * 渲染层通过可选 `group.presentation` 聚合展示证照核验名片与实时月供试算卡。
 */

export type LoanRepayMethod = 'equal_pi' | 'equal_p' | 'interest_only'

export interface CredentialOcrCardConfig {
  type: 'credential-ocr-card'
  nameKey: string
  idcardKey: string
  expiryKey?: string
  imageKey?: string
  title?: string
}

export interface LoanQuoteCardConfig {
  type: 'loan-quote-card'
  amountKey: string
  termKey: string
  repayMethodKey: string
  referenceAnnualRate?: number
  amountUnit?: 'yuan' | 'wan'
  repayMethodMap?: Record<string, LoanRepayMethod>
}

export type GroupPresentationConfig = CredentialOcrCardConfig | LoanQuoteCardConfig

export const LOAN_QUOTE_DISCLAIMER = '参考试算，以实际审批为准'
export const DEFAULT_REFERENCE_ANNUAL_RATE = 0.06

export interface LoanQuoteInput {
  amount: number
  termMonths: number
  annualRate?: number
  method: LoanRepayMethod
}

export interface LoanQuoteResult {
  ok: boolean
  method?: LoanRepayMethod
  principal?: number
  termMonths?: number
  annualRate?: number
  monthlyPayment?: number
  firstMonthPayment?: number
  lastMonthPayment?: number
  totalInterest?: number
  totalPayment?: number
  disclaimer: string
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

/**
 * 解析分组复合呈现声明；缺少必需字段 key 时严格 fail-closed 返回 null。
 */
export function resolveGroupPresentation(group: any): GroupPresentationConfig | null {
  const p = group && group.presentation
  if (!p || typeof p !== 'object') return null

  if (p.type === 'credential-ocr-card') {
    const nameKey = typeof p.nameKey === 'string' ? p.nameKey.trim() : ''
    const idcardKey = typeof p.idcardKey === 'string' ? p.idcardKey.trim() : ''
    if (!nameKey || !idcardKey) return null
    const cfg: CredentialOcrCardConfig = {
      type: 'credential-ocr-card',
      nameKey,
      idcardKey,
    }
    if (typeof p.expiryKey === 'string' && p.expiryKey.trim()) cfg.expiryKey = p.expiryKey.trim()
    if (typeof p.imageKey === 'string' && p.imageKey.trim()) cfg.imageKey = p.imageKey.trim()
    if (typeof p.title === 'string' && p.title.trim()) cfg.title = p.title.trim()
    return cfg
  }

  if (p.type === 'loan-quote-card') {
    const amountKey = typeof p.amountKey === 'string' ? p.amountKey.trim() : ''
    const termKey = typeof p.termKey === 'string' ? p.termKey.trim() : ''
    const repayMethodKey = typeof p.repayMethodKey === 'string' ? p.repayMethodKey.trim() : ''
    if (!amountKey || !termKey || !repayMethodKey) return null
    const rate =
      typeof p.referenceAnnualRate === 'number' && Number.isFinite(p.referenceAnnualRate) && p.referenceAnnualRate >= 0
        ? p.referenceAnnualRate
        : DEFAULT_REFERENCE_ANNUAL_RATE
    const cfg: LoanQuoteCardConfig = {
      type: 'loan-quote-card',
      amountKey,
      termKey,
      repayMethodKey,
      referenceAnnualRate: rate,
      amountUnit: p.amountUnit === 'wan' ? 'wan' : 'yuan',
    }
    if (p.repayMethodMap && typeof p.repayMethodMap === 'object') {
      cfg.repayMethodMap = { ...p.repayMethodMap }
    }
    return cfg
  }

  return null
}

/**
 * 标准贷款参考试算纯函数（支持 equal_pi / equal_p / interest_only）。
 * 非法输入一律返回 `{ ok: false, disclaimer }`，绝不产出 NaN / Infinity。
 */
export function computeLoanQuotePreview(input: LoanQuoteInput): LoanQuoteResult {
  const principal = Number(input?.amount)
  const n = Number(input?.termMonths)
  const annualRate =
    input?.annualRate === undefined ? DEFAULT_REFERENCE_ANNUAL_RATE : Number(input.annualRate)
  const method = input?.method

  if (
    !Number.isFinite(principal) ||
    principal <= 0 ||
    !Number.isFinite(n) ||
    n <= 0 ||
    Math.floor(n) !== n ||
    !Number.isFinite(annualRate) ||
    annualRate < 0
  ) {
    return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
  }

  const r = annualRate / 12

  if (method === 'equal_pi') {
    const rawMonthly =
      r === 0
        ? principal / n
        : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    if (!Number.isFinite(rawMonthly)) return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
    const monthlyPayment = round2(rawMonthly)
    const totalPayment = round2(monthlyPayment * n)
    const totalInterest = round2(Math.max(0, totalPayment - principal))
    return {
      ok: true,
      method,
      principal: round2(principal),
      termMonths: n,
      annualRate,
      monthlyPayment,
      firstMonthPayment: monthlyPayment,
      lastMonthPayment: monthlyPayment,
      totalInterest,
      totalPayment,
      disclaimer: LOAN_QUOTE_DISCLAIMER,
    }
  }

  if (method === 'equal_p') {
    const monthlyPrincipal = principal / n
    const firstMonthPayment = round2(monthlyPrincipal + principal * r)
    const lastMonthPayment = round2(monthlyPrincipal + monthlyPrincipal * r)
    const totalInterest = round2((principal * r * (n + 1)) / 2)
    const totalPayment = round2(principal + totalInterest)
    return {
      ok: true,
      method,
      principal: round2(principal),
      termMonths: n,
      annualRate,
      monthlyPayment: firstMonthPayment,
      firstMonthPayment,
      lastMonthPayment,
      totalInterest,
      totalPayment,
      disclaimer: LOAN_QUOTE_DISCLAIMER,
    }
  }

  if (method === 'interest_only') {
    const monthlyInterest = round2(principal * r)
    const lastMonthPayment = round2(principal + principal * r)
    const totalInterest = round2(principal * r * n)
    const totalPayment = round2(principal + totalInterest)
    return {
      ok: true,
      method,
      principal: round2(principal),
      termMonths: n,
      annualRate,
      monthlyPayment: monthlyInterest,
      firstMonthPayment: monthlyInterest,
      lastMonthPayment,
      totalInterest,
      totalPayment,
      disclaimer: LOAN_QUOTE_DISCLAIMER,
    }
  }

  return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
}

function readRawScalar(field: any): string {
  const v = field && field.value
  if (v && typeof v === 'object') {
    if (v.code !== undefined && v.code !== null) return String(v.code).trim()
    if (v.name !== undefined && v.name !== null) return String(v.name).trim()
    return ''
  }
  return v == null ? '' : String(v).trim()
}

export function resolveLoanQuoteFromFields(
  config: LoanQuoteCardConfig,
  fields: Record<string, any> | undefined,
): LoanQuoteResult {
  if (!config || !fields) return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
  const rawAmt = readRawScalar(fields[config.amountKey]).replace(/,/g, '')
  const parsedAmt = Number(rawAmt)
  const amount =
    config.amountUnit === 'wan' && Number.isFinite(parsedAmt) ? parsedAmt * 10000 : parsedAmt

  const rawTerm = readRawScalar(fields[config.termKey])
  const termMatch = rawTerm.match(/\d+/)
  const termMonths = termMatch ? Number(termMatch[0]) : NaN

  const rawMethod = readRawScalar(fields[config.repayMethodKey])
  const mapped =
    (config.repayMethodMap && config.repayMethodMap[rawMethod]) ||
    (rawMethod === 'equal_pi' || rawMethod === 'equal_p' || rawMethod === 'interest_only'
      ? rawMethod
      : rawMethod.includes('等额本金')
        ? 'equal_p'
        : rawMethod.includes('先息后本')
          ? 'interest_only'
          : rawMethod.includes('等额本息') || rawMethod === ''
            ? 'equal_pi'
            : ('' as LoanRepayMethod))

  if (!mapped) return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
  return computeLoanQuotePreview({
    amount,
    termMonths,
    annualRate: config.referenceAnnualRate,
    method: mapped,
  })
}
