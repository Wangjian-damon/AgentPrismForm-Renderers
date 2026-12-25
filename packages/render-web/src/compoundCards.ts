/**
 * Web 端复合语义卡片与贷款参考试算 helper（零外部依赖，与 form-render-ui/src/contracts/compound-cards.ts 语义一致）
 */

export type WebLoanRepayMethod = 'equal_pi' | 'equal_p' | 'interest_only'

export const WEB_LOAN_QUOTE_DISCLAIMER = '参考试算，以实际审批为准'
export const WEB_DEFAULT_ANNUAL_RATE = 0.06

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

export function resolveWebGroupPresentation(group: any): any | null {
  const p = group && group.presentation
  if (!p || typeof p !== 'object') return null
  if (p.type === 'credential-ocr-card') {
    if (typeof p.nameKey !== 'string' || !p.nameKey.trim()) return null
    if (typeof p.idcardKey !== 'string' || !p.idcardKey.trim()) return null
    return {
      type: 'credential-ocr-card',
      nameKey: p.nameKey.trim(),
      idcardKey: p.idcardKey.trim(),
      expiryKey: typeof p.expiryKey === 'string' && p.expiryKey.trim() ? p.expiryKey.trim() : undefined,
      title: typeof p.title === 'string' && p.title.trim() ? p.title.trim() : undefined,
    }
  }
  if (p.type === 'loan-quote-card') {
    if (typeof p.amountKey !== 'string' || !p.amountKey.trim()) return null
    if (typeof p.termKey !== 'string' || !p.termKey.trim()) return null
    if (typeof p.repayMethodKey !== 'string' || !p.repayMethodKey.trim()) return null
    return {
      type: 'loan-quote-card',
      amountKey: p.amountKey.trim(),
      termKey: p.termKey.trim(),
      repayMethodKey: p.repayMethodKey.trim(),
      referenceAnnualRate:
        typeof p.referenceAnnualRate === 'number' && Number.isFinite(p.referenceAnnualRate) && p.referenceAnnualRate >= 0
          ? p.referenceAnnualRate
          : WEB_DEFAULT_ANNUAL_RATE,
      amountUnit: p.amountUnit === 'wan' ? 'wan' : 'yuan',
      repayMethodMap: p.repayMethodMap && typeof p.repayMethodMap === 'object' ? { ...p.repayMethodMap } : undefined,
    }
  }
  return null
}

export function computeWebLoanQuotePreview(input: {
  amount: number
  termMonths: number
  annualRate?: number
  method: WebLoanRepayMethod
}) {
  const principal = Number(input?.amount)
  const n = Number(input?.termMonths)
  const annualRate = input?.annualRate === undefined ? WEB_DEFAULT_ANNUAL_RATE : Number(input.annualRate)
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
    return { ok: false, disclaimer: WEB_LOAN_QUOTE_DISCLAIMER }
  }
  const r = annualRate / 12
  if (method === 'equal_pi') {
    const rawMonthly = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    if (!Number.isFinite(rawMonthly)) return { ok: false, disclaimer: WEB_LOAN_QUOTE_DISCLAIMER }
    const monthlyPayment = round2(rawMonthly)
    const totalPayment = round2(monthlyPayment * n)
    const totalInterest = round2(Math.max(0, totalPayment - principal))
    return { ok: true, method, principal: round2(principal), termMonths: n, annualRate, monthlyPayment, firstMonthPayment: monthlyPayment, lastMonthPayment: monthlyPayment, totalInterest, totalPayment, disclaimer: WEB_LOAN_QUOTE_DISCLAIMER }
  }
  if (method === 'equal_p') {
    const mp = principal / n
    const firstMonthPayment = round2(mp + principal * r)
    const lastMonthPayment = round2(mp + mp * r)
    const totalInterest = round2((principal * r * (n + 1)) / 2)
    const totalPayment = round2(principal + totalInterest)
    return { ok: true, method, principal: round2(principal), termMonths: n, annualRate, monthlyPayment: firstMonthPayment, firstMonthPayment, lastMonthPayment, totalInterest, totalPayment, disclaimer: WEB_LOAN_QUOTE_DISCLAIMER }
  }
  if (method === 'interest_only') {
    const monthlyPayment = round2(principal * r)
    const lastMonthPayment = round2(principal + principal * r)
    const totalInterest = round2(principal * r * n)
    const totalPayment = round2(principal + totalInterest)
    return { ok: true, method, principal: round2(principal), termMonths: n, annualRate, monthlyPayment, firstMonthPayment: monthlyPayment, lastMonthPayment, totalInterest, totalPayment, disclaimer: WEB_LOAN_QUOTE_DISCLAIMER }
  }
  return { ok: false, disclaimer: WEB_LOAN_QUOTE_DISCLAIMER }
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

export function resolveWebLoanQuoteFromFields(config: any, fields: Record<string, any> | undefined) {
  if (!config || !fields) return { ok: false, disclaimer: WEB_LOAN_QUOTE_DISCLAIMER }
  const rawAmt = readRawScalar(fields[config.amountKey]).replace(/,/g, '')
  const parsedAmt = Number(rawAmt)
  const amount = config.amountUnit === 'wan' && Number.isFinite(parsedAmt) ? parsedAmt * 10000 : parsedAmt
  const termMatch = readRawScalar(fields[config.termKey]).match(/\d+/)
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
            : ('' as WebLoanRepayMethod))
  if (!mapped) return { ok: false, disclaimer: WEB_LOAN_QUOTE_DISCLAIMER }
  return computeWebLoanQuotePreview({ amount, termMonths, annualRate: config.referenceAnnualRate, method: mapped })
}
