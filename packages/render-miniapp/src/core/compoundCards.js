/**
 * 微信小程序端复合语义卡片与贷款参考试算契约（零依赖 CommonJS，与 contracts/compound-cards.ts 对等）
 */

var LOAN_QUOTE_DISCLAIMER = '参考试算，以实际审批为准'
var DEFAULT_REFERENCE_ANNUAL_RATE = 0.06

function round2(n) {
  return Math.round((n + 2.220446049250313e-16) * 100) / 100
}

function resolveGroupPresentation(group) {
  var p = group && group.presentation
  if (!p || typeof p !== 'object') return null

  if (p.type === 'credential-ocr-card') {
    var nameKey = typeof p.nameKey === 'string' ? p.nameKey.trim() : ''
    var idcardKey = typeof p.idcardKey === 'string' ? p.idcardKey.trim() : ''
    if (!nameKey || !idcardKey) return null
    var cfg = {
      type: 'credential-ocr-card',
      nameKey: nameKey,
      idcardKey: idcardKey,
    }
    if (typeof p.expiryKey === 'string' && p.expiryKey.trim()) cfg.expiryKey = p.expiryKey.trim()
    if (typeof p.imageKey === 'string' && p.imageKey.trim()) cfg.imageKey = p.imageKey.trim()
    if (typeof p.title === 'string' && p.title.trim()) cfg.title = p.title.trim()
    return cfg
  }

  if (p.type === 'loan-quote-card') {
    var amountKey = typeof p.amountKey === 'string' ? p.amountKey.trim() : ''
    var termKey = typeof p.termKey === 'string' ? p.termKey.trim() : ''
    var repayMethodKey = typeof p.repayMethodKey === 'string' ? p.repayMethodKey.trim() : ''
    if (!amountKey || !termKey || !repayMethodKey) return null
    var rate =
      typeof p.referenceAnnualRate === 'number' && isFinite(p.referenceAnnualRate) && p.referenceAnnualRate >= 0
        ? p.referenceAnnualRate
        : DEFAULT_REFERENCE_ANNUAL_RATE
    var lCfg = {
      type: 'loan-quote-card',
      amountKey: amountKey,
      termKey: termKey,
      repayMethodKey: repayMethodKey,
      referenceAnnualRate: rate,
      amountUnit: p.amountUnit === 'wan' ? 'wan' : 'yuan',
    }
    if (p.repayMethodMap && typeof p.repayMethodMap === 'object') {
      lCfg.repayMethodMap = Object.assign({}, p.repayMethodMap)
    }
    return lCfg
  }

  return null
}

function computeLoanQuotePreview(input) {
  var principal = Number(input && input.amount)
  var n = Number(input && input.termMonths)
  var annualRate =
    !input || input.annualRate === undefined ? DEFAULT_REFERENCE_ANNUAL_RATE : Number(input.annualRate)
  var method = input && input.method

  if (
    !isFinite(principal) ||
    principal <= 0 ||
    !isFinite(n) ||
    n <= 0 ||
    Math.floor(n) !== n ||
    !isFinite(annualRate) ||
    annualRate < 0
  ) {
    return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
  }

  var r = annualRate / 12

  if (method === 'equal_pi') {
    var rawMonthly =
      r === 0
        ? principal / n
        : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    if (!isFinite(rawMonthly)) return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
    var monthlyPayment = round2(rawMonthly)
    var totalPayment = round2(monthlyPayment * n)
    var totalInterest = round2(Math.max(0, totalPayment - principal))
    return {
      ok: true,
      method: method,
      principal: round2(principal),
      termMonths: n,
      annualRate: annualRate,
      monthlyPayment: monthlyPayment,
      firstMonthPayment: monthlyPayment,
      lastMonthPayment: monthlyPayment,
      totalInterest: totalInterest,
      totalPayment: totalPayment,
      disclaimer: LOAN_QUOTE_DISCLAIMER,
    }
  }

  if (method === 'equal_p') {
    var monthlyPrincipal = principal / n
    var firstMonthPayment = round2(monthlyPrincipal + principal * r)
    var lastMonthPayment = round2(monthlyPrincipal + monthlyPrincipal * r)
    var totalInterestP = round2((principal * r * (n + 1)) / 2)
    var totalPaymentP = round2(principal + totalInterestP)
    return {
      ok: true,
      method: method,
      principal: round2(principal),
      termMonths: n,
      annualRate: annualRate,
      monthlyPayment: firstMonthPayment,
      firstMonthPayment: firstMonthPayment,
      lastMonthPayment: lastMonthPayment,
      totalInterest: totalInterestP,
      totalPayment: totalPaymentP,
      disclaimer: LOAN_QUOTE_DISCLAIMER,
    }
  }

  if (method === 'interest_only') {
    var monthlyInterest = round2(principal * r)
    var lastMonthPaymentIO = round2(principal + principal * r)
    var totalInterestIO = round2(principal * r * n)
    var totalPaymentIO = round2(principal + totalInterestIO)
    return {
      ok: true,
      method: method,
      principal: round2(principal),
      termMonths: n,
      annualRate: annualRate,
      monthlyPayment: monthlyInterest,
      firstMonthPayment: monthlyInterest,
      lastMonthPayment: lastMonthPaymentIO,
      totalInterest: totalInterestIO,
      totalPayment: totalPaymentIO,
      disclaimer: LOAN_QUOTE_DISCLAIMER,
    }
  }

  return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
}

function readRawScalar(field) {
  var v = field && field.value
  if (v && typeof v === 'object') {
    if (v.code !== undefined && v.code !== null) return String(v.code).trim()
    if (v.name !== undefined && v.name !== null) return String(v.name).trim()
    return ''
  }
  return v == null ? '' : String(v).trim()
}

function resolveLoanQuoteFromFields(config, fields) {
  if (!config || !fields) return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
  var rawAmt = readRawScalar(fields[config.amountKey]).replace(/,/g, '')
  var parsedAmt = Number(rawAmt)
  var amount =
    config.amountUnit === 'wan' && isFinite(parsedAmt) ? parsedAmt * 10000 : parsedAmt

  var rawTerm = readRawScalar(fields[config.termKey])
  var termMatch = rawTerm.match(/\d+/)
  var termMonths = termMatch ? Number(termMatch[0]) : NaN

  var rawMethod = readRawScalar(fields[config.repayMethodKey])
  var mapped =
    (config.repayMethodMap && config.repayMethodMap[rawMethod]) ||
    (rawMethod === 'equal_pi' || rawMethod === 'equal_p' || rawMethod === 'interest_only'
      ? rawMethod
      : rawMethod.indexOf('等额本金') !== -1
        ? 'equal_p'
        : rawMethod.indexOf('先息后本') !== -1
          ? 'interest_only'
          : rawMethod.indexOf('等额本息') !== -1 || rawMethod === ''
            ? 'equal_pi'
            : '')

  if (!mapped) return { ok: false, disclaimer: LOAN_QUOTE_DISCLAIMER }
  return computeLoanQuotePreview({
    amount: amount,
    termMonths: termMonths,
    annualRate: config.referenceAnnualRate,
    method: mapped,
  })
}

module.exports = {
  LOAN_QUOTE_DISCLAIMER: LOAN_QUOTE_DISCLAIMER,
  DEFAULT_REFERENCE_ANNUAL_RATE: DEFAULT_REFERENCE_ANNUAL_RATE,
  resolveGroupPresentation: resolveGroupPresentation,
  computeLoanQuotePreview: computeLoanQuotePreview,
  resolveLoanQuoteFromFields: resolveLoanQuoteFromFields,
}
