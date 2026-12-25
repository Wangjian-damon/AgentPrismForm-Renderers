function unwrapArray(v) {
  if (Array.isArray(v)) return v
  if (v && typeof v === 'object') {
    var keys = Object.keys(v).filter(function (k) { return /^\d+$/.test(k) })
    if (keys.length > 0) {
      keys.sort(function (a, b) { return Number(a) - Number(b) })
      return keys.map(function (k) { return v[k] })
    }
  }
  return []
}

function detectSensitiveKind(item) {
  if (!item) return ''
  var t = String(item.type || '')
  var k = String(item.key || '')
  if (t === 'phone' || /(^|_)(phone|mobile|tel)(_|$)/i.test(k)) return 'phone'
  if (t === 'idcard' || /(^|_)(id_?card|cert_?no)(_|$)/i.test(k)) return 'idcard'
  if (t === 'bankCard' || /(^|_)bank_?card(_|$)/i.test(k)) return 'bankCard'
  return ''
}

function maskSensitiveValue(raw, kind) {
  var s = String(raw == null ? '' : raw).replace(/\s+/g, '')
  if (!s) return ''
  if (kind === 'phone') {
    if (s.length >= 7) return s.slice(0, 3) + '****' + s.slice(-4)
    return '****'
  }
  if (kind === 'idcard') {
    if (s.length >= 10) return s.slice(0, 6) + '********' + s.slice(-4)
    return '****'
  }
  if (kind === 'bankCard') {
    if (s.length >= 4) return '**** **** **** ' + s.slice(-4)
    return '****'
  }
  return s
}

function cleanText(v) {
  if (v === undefined || v === null || typeof v === 'object') return ''
  return String(v).trim()
}

function collectOptionMap(item, field) {
  var sources = [
    Array.isArray(field && field.options) ? field.options : [],
    Array.isArray(item && item.initOptions) ? item.initOptions : [],
    Array.isArray(item && item.props && item.props.options) ? item.props.options : [],
  ]
  var map = {}
  function walk(opts, depth) {
    if (!Array.isArray(opts) || depth > 12) return
    for (var i = 0; i < opts.length; i += 1) {
      var o = opts[i]
      if (!o || typeof o !== 'object') continue
      var c = o.code !== undefined ? o.code : o.value
      if (c !== undefined && c !== null && map[String(c)] === undefined) {
        map[String(c)] = cleanText(o.name) || cleanText(o.label) || cleanText(o.title) || String(c)
      }
      if (Array.isArray(o.children) && o.children.length > 0) walk(o.children, depth + 1)
      if (Array.isArray(o.child) && o.child.length > 0) walk(o.child, depth + 1)
    }
  }
  for (var s = 0; s < sources.length; s += 1) {
    walk(sources[s], 0)
  }
  return map
}

function findOptionNames(item, field, val) {
  var map = collectOptionMap(item, field)
  var list = Array.isArray(val) ? val : unwrapArray(val)
  var t = String((item && item.type) || '')
  var joinSep = (t === 'cascader' || t === 'address') ? ' / ' : '、'
  if (list.length > 0) {
    var nonEmptyCount = 0
    var resolvedCount = 0
    var textList = list
      .map(function (entry) {
        if (entry && typeof entry === 'object') {
          var codeKey = entry.code !== undefined ? entry.code : entry.value
          var entryLabel = cleanText(entry.name) || cleanText(entry.label)
          if (entryLabel) {
            nonEmptyCount += 1
            resolvedCount += 1
            return entryLabel
          }
          var codeStr = cleanText(codeKey)
          if (codeStr) {
            nonEmptyCount += 1
            if (map[codeStr] !== undefined) {
              resolvedCount += 1
              return map[codeStr]
            }
            return codeStr
          }
          return ''
        }
        var entryStr = cleanText(entry)
        if (entryStr) {
          nonEmptyCount += 1
          if (map[entryStr] !== undefined) {
            resolvedCount += 1
            return map[entryStr]
          }
          return entryStr
        }
        return ''
      })
      .filter(Boolean)
      .join(joinSep)
    return {
      text: textList,
      resolvedAny: resolvedCount > 0,
      resolvedAll: nonEmptyCount > 0 && resolvedCount === nonEmptyCount,
    }
  }
  if (val && typeof val === 'object') {
    if (Array.isArray(val.pathNames) && val.pathNames.length > 0) {
      var joinedPath = val.pathNames
        .map(cleanText)
        .filter(Boolean)
        .join(joinSep)
      if (joinedPath) {
        return { text: joinedPath, resolvedAny: true, resolvedAll: true }
      }
    }
    var objCode = val.code !== undefined ? val.code : val.value
    var objLabel = cleanText(val.name) || cleanText(val.label)
    if (objLabel) {
      return { text: objLabel, resolvedAny: true, resolvedAll: true }
    }
    var objCodeStr = cleanText(objCode)
    if (objCodeStr && map[objCodeStr] !== undefined) {
      return { text: map[objCodeStr], resolvedAny: true, resolvedAll: true }
    }
    return {
      text: objCodeStr,
      resolvedAny: false,
      resolvedAll: false,
    }
  }
  var scalarStr = cleanText(val)
  if (!scalarStr) {
    return { text: '', resolvedAny: false, resolvedAll: false }
  }
  if (map[scalarStr] !== undefined) {
    return { text: map[scalarStr], resolvedAny: true, resolvedAll: true }
  }
  return { text: scalarStr, resolvedAny: false, resolvedAll: false }
}

function isUsableShowValue(showVal) {
  return Boolean(showVal && showVal.indexOf('[object Object]') === -1)
}

function formatReviewValue(item, field) {
  if (!field) return { text: '未填写', isEmpty: true, rawSensitive: '' }
  var v = field.value
  var t = String((item && item.type) || '')

  if (t === 'signature' || (item && item.props && item.props.taskType === 'signature')) {
    var signed = Boolean(v && ((typeof v === 'object' && (v.status === 'completed' || v.signatureUrl)) || v === true))
    return { text: signed ? '已签署' : '未签署', isEmpty: !signed, rawSensitive: '' }
  }
  if (t === 'agreement') {
    var agreed = v === true || v === '1' || v === 1 || v === 'true'
    return { text: agreed ? '已阅读并同意' : '未勾选', isEmpty: !agreed, rawSensitive: '' }
  }
  if (t === 'switch') {
    var p = (item && item.props) || {}
    var trueVal = p.trueValue !== undefined ? p.trueValue : true
    var on = v === trueVal || v === true || v === '1' || v === 1
    return { text: on ? (p.activeText || '已开启') : (p.inactiveText || '已关闭'), isEmpty: false, rawSensitive: '' }
  }
  if (t === 'list') {
    var rows = unwrapArray(v)
    return { text: rows.length > 0 ? ('已填 ' + rows.length + ' 项') : '未填写', isEmpty: rows.length === 0, rawSensitive: '' }
  }
  if (t === 'imageUpload' || t === 'fileUpload') {
    var files = unwrapArray(v)
    var unit = t === 'imageUpload' ? '张' : '份'
    return { text: files.length > 0 ? ('已上传 ' + files.length + ' ' + unit) : '未上传', isEmpty: files.length === 0, rawSensitive: '' }
  }
  if (t === 'dateRange') {
    var arr = unwrapArray(v)
    var start = arr[0] || (v && v.start) || ''
    var end = arr[1] || (v && v.end) || ''
    if (!start && !end) return { text: '未填写', isEmpty: true, rawSensitive: '' }
    return { text: (start || '—') + ' 至 ' + (end === 'long_term' ? '长期有效' : (end || '—')), isEmpty: false, rawSensitive: '' }
  }

  var showVal = field.showValue ? String(field.showValue).trim() : ''
  var validShowVal = isUsableShowValue(showVal)
  var isOptionType = t === 'select' || t === 'radioGroup' || t === 'checkboxGroup' || t === 'cascader' || t === 'address'
  if (isOptionType) {
    var optRes = findOptionNames(item, field, v)
    var optText = optRes.text
    // 仅当全部非空选项码均能通过选项树（含 children/child）解析为可读中文文案时，
    // 优先使用选项名，避免 FormCore 默认拼接的 showValue（如 equal_pi / opt_aopt_b / [object Object]）泄漏原始码，
    // 同时避免部分未命中远程选项树时覆盖原本合法的 field.showValue。
    if (optText && (optRes.resolvedAll || !validShowVal)) {
      return { text: optText, isEmpty: false, rawSensitive: '' }
    }
    if (validShowVal) {
      return { text: showVal, isEmpty: false, rawSensitive: '' }
    }
    return { text: optText || '未填写', isEmpty: !optText, rawSensitive: '' }
  }

  if (validShowVal) {
    return { text: showVal, isEmpty: false, rawSensitive: String(v && typeof v === 'object' ? (v.name || '') : (v || '')) }
  }

  if (v && typeof v === 'object') {
    if (v.status === 'completed') return { text: '已完成', isEmpty: false, rawSensitive: '' }
    var plainObjName = cleanText(v.name)
    if (plainObjName) return { text: plainObjName, isEmpty: false, rawSensitive: '' }
    return { text: '未填写', isEmpty: true, rawSensitive: '' }
  }
  if (v === undefined || v === null || String(v).trim() === '') {
    return { text: '未填写', isEmpty: true, rawSensitive: '' }
  }
  var plain = String(v).trim()
  return { text: plain, isEmpty: false, rawSensitive: plain }
}

module.exports = {
  unwrapArray: unwrapArray,
  detectSensitiveKind: detectSensitiveKind,
  maskSensitiveValue: maskSensitiveValue,
  formatReviewValue: formatReviewValue,
}
