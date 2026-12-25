var compoundCards = require('../../core/compoundCards')

function getHostHandlers() {
  try {
    var app = getApp()
    return (app && app.formUiHostHandlers) || null
  } catch (e) {
    return null
  }
}

function maskIdShort(id) {
  var s = String(id == null ? '' : id).replace(/\s+/g, '')
  if (s.length >= 10) return s.slice(0, 6) + '********' + s.slice(-4)
  return s || '未识别'
}

function fmtMoney(n) {
  if (typeof n !== 'number' || !isFinite(n)) return '—'
  var fixed = n.toFixed(2)
  var parts = fixed.split('.')
  var intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return '¥' + intPart + '.' + parts[1]
}

function formatExpiry(v) {
  if (Array.isArray(v) && v.length >= 2) {
    return (v[0] || '—') + ' 至 ' + (v[1] === 'long_term' ? '长期有效' : (v[1] || '—'))
  }
  if (v && typeof v === 'object' && (v['0'] || v['1'])) {
    return (v['0'] || '—') + ' 至 ' + (v['1'] === 'long_term' ? '长期有效' : (v['1'] || '—'))
  }
  return v ? String(v) : ''
}

Component({
  properties: {
    group: { type: Object, value: {} },
    fields: { type: Object, value: {} },
    formCore: { type: Object, value: null },
    /** 灰度：true → form-item-td（@agentprismform/render-ui）；默认旧壳 */
    useTdShell: { type: Boolean, value: false },
    /** 受控 Modern 金融皮肤 */
    modernSkin: { type: String, value: '' },
    /** 是否支持分组折叠 */
    collapsible: { type: Boolean, value: false },
    /** 透传 form-render-ui TD 壳与默认壳排布：left（横向）| top（竖向）| right */
    labelAlign: { type: String, value: 'left' },
    labelWidth: { type: null, value: '96px' },
  },
  data: {
    visibleItems: [],
    emptyField: {},
    collapsed: false,
    filledCount: 0,
    errorCount: 0,
    // 复合语义卡片状态
    presentationType: '',
    ocrConfig: null,
    ocrCanRecognize: false,
    ocrBusy: false,
    ocrCollapsed: false,
    ocrHasValues: false,
    ocrName: '',
    ocrMaskedId: '',
    ocrExpiryText: '',
    ocrIsDemo: false,
    ocrError: '',
    quoteOk: false,
    quotePaymentLabel: '参考月供',
    quoteMonthlyText: '—',
    quoteInterestText: '—',
    quoteRateText: '6.00%',
    quoteDisclaimer: compoundCards.LOAN_QUOTE_DISCLAIMER,
  },
  observers: {
    'group, fields': function () {
      this._syncAll()
    },
  },
  lifetimes: {
    attached() {
      this._syncAll()
    },
  },
  methods: {
    _computeItemsPatch: function () {
      var g = this.properties.group
      var fs = this.properties.fields || {}
      if (!g || !g.items) return null
      var filled = 0
      var errors = 0
      var visible = g.items.filter(function (item) {
        var f = fs[item.key]
        var vis = !f || f.visible !== false
        if (vis && f) {
          var v = f.value
          if (v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)) {
            filled++
          }
          if (f.errMsg) errors++
        }
        return vis
      })
      return { visibleItems: visible, filledCount: filled, errorCount: errors }
    },

    _computePresentationPatch: function () {
      var g = this.properties.group
      var fs = this.properties.fields || {}
      var cfg = compoundCards.resolveGroupPresentation(g)
      if (!cfg) {
        this._quoteConfig = null
        if (this.data.presentationType) {
          return { patch: { presentationType: '', ocrConfig: null } }
        }
        return null
      }

      if (cfg.type === 'credential-ocr-card') {
        var nameField = fs[cfg.nameKey] || {}
        var idField = fs[cfg.idcardKey] || {}
        var expField = cfg.expiryKey ? (fs[cfg.expiryKey] || {}) : {}
        var nameVal = nameField.value ? String(nameField.value).trim() : ''
        var idVal = idField.value ? String(idField.value).trim() : ''
        var hasValues = Boolean(nameVal && idVal)
        var hasErr = Boolean(nameField.errMsg || idField.errMsg || expField.errMsg)
        var host = getHostHandlers()
        var canOcr = Boolean(host && typeof host.recognizeCredentialOcr === 'function')
        var nextCollapsed = this.data.ocrCollapsed
        // 若折叠卡片内部任意字段存在校验错误，强制展开以便定位与修正
        if (hasErr && nextCollapsed) nextCollapsed = false
        this._quoteConfig = null
        return {
          patch: {
            presentationType: 'credential-ocr-card',
            ocrConfig: cfg,
            ocrCanRecognize: canOcr,
            ocrHasValues: hasValues,
            ocrCollapsed: nextCollapsed,
            ocrName: nameVal,
            ocrMaskedId: maskIdShort(idVal),
            ocrExpiryText: formatExpiry(expField.value),
          },
        }
      }

      if (cfg.type === 'loan-quote-card') {
        var local = compoundCards.resolveLoanQuoteFromFields(cfg, fs)
        var rateNum = typeof cfg.referenceAnnualRate === 'number' ? cfg.referenceAnnualRate : 0.06
        var methodLabel = local.method === 'equal_p' ? '首月参考月供' : (local.method === 'interest_only' ? '每月参考付息' : '参考月供')
        this._quoteConfig = cfg
        return {
          patch: {
            presentationType: 'loan-quote-card',
            ocrConfig: null,
            quoteOk: Boolean(local.ok),
            quotePaymentLabel: methodLabel,
            quoteMonthlyText: local.ok ? fmtMoney(local.monthlyPayment) : '—',
            quoteInterestText: local.ok ? fmtMoney(local.totalInterest) : '—',
            quoteRateText: (rateNum * 100).toFixed(2) + '%',
            quoteDisclaimer: local.disclaimer || compoundCards.LOAN_QUOTE_DISCLAIMER,
          },
          remoteQuote: { cfg: cfg, fs: fs, local: local },
        }
      }
      return null
    },

    _syncAll: function () {
      var itemsPatch = this._computeItemsPatch()
      var pres = this._computePresentationPatch()
      var combined = Object.assign({}, itemsPatch || {}, (pres && pres.patch) || {})
      if (Object.keys(combined).length > 0) {
        var sig = JSON.stringify(combined)
        if (sig !== this._lastSyncSig) {
          this._lastSyncSig = sig
          this.setData(combined)
        }
      }
      if (pres && pres.remoteQuote) {
        this._maybeFetchRemoteQuote(pres.remoteQuote.cfg, pres.remoteQuote.fs, pres.remoteQuote.local)
      }
    },

    _filterItems: function () {
      var patch = this._computeItemsPatch()
      if (patch) {
        this._lastSyncSig = ''
        this.setData(patch)
      }
    },

    _syncPresentation: function () {
      var pres = this._computePresentationPatch()
      if (pres && pres.patch) {
        this._lastSyncSig = ''
        this.setData(pres.patch)
      }
      if (pres && pres.remoteQuote) {
        this._maybeFetchRemoteQuote(pres.remoteQuote.cfg, pres.remoteQuote.fs, pres.remoteQuote.local)
      }
    },

    _maybeFetchRemoteQuote: function (cfg, fs, local) {
      var host = getHostHandlers()
      if (!host || typeof host.calculateLoanQuote !== 'function' || !local || !local.ok) return
      var self = this
      this._quoteSeq = (this._quoteSeq || 0) + 1
      var seq = this._quoteSeq
      Promise.resolve(
        host.calculateLoanQuote({
          amount: local.principal,
          termMonths: local.termMonths,
          method: local.method,
          annualRate: local.annualRate,
        }),
      )
        .then(function (remote) {
          if (seq !== self._quoteSeq || !remote || !remote.ok) return
          self._lastSyncSig = ''
          self.setData({
            quoteOk: true,
            quoteMonthlyText: fmtMoney(remote.monthlyPayment),
            quoteInterestText: fmtMoney(remote.totalInterest),
            quoteDisclaimer: remote.disclaimer || compoundCards.LOAN_QUOTE_DISCLAIMER,
          })
        })
        .catch(function () { /* 保留本地参考试算 */ })
    },

    _applyOcrResult: function (cfg, res, isDemo) {
      if (!cfg || !res) return
      if (res.name) {
        this.triggerEvent('change', { key: cfg.nameKey, value: String(res.name), eventType: 'ocrFill' })
      }
      if (res.idcard) {
        this.triggerEvent('change', { key: cfg.idcardKey, value: String(res.idcard), eventType: 'ocrFill' })
      }
      if (cfg.expiryKey && res.expiry !== undefined) {
        this.triggerEvent('change', { key: cfg.expiryKey, value: res.expiry, eventType: 'ocrFill' })
      }
      this._lastSyncSig = ''
      this.setData({
        ocrBusy: false,
        ocrCollapsed: Boolean(res.name && res.idcard),
        ocrHasValues: Boolean(res.name && res.idcard),
        ocrName: res.name ? String(res.name) : this.data.ocrName,
        ocrMaskedId: res.idcard ? maskIdShort(res.idcard) : this.data.ocrMaskedId,
        ocrExpiryText: formatExpiry(res.expiry),
        ocrIsDemo: Boolean(isDemo || res.isDemo),
        ocrError: '',
      })
    },

    onOcrScanTap: function () {
      var cfg = this.data.ocrConfig
      if (!cfg || this.data.ocrBusy) return
      var host = getHostHandlers()
      if (!host || typeof host.recognizeCredentialOcr !== 'function') {
        this.setData({ ocrCollapsed: false, ocrError: '当前未接入识别服务，请直接手动填写' })
        return
      }
      var self = this
      var runRecognize = function (imagePath) {
        self.setData({ ocrBusy: true, ocrError: '' })
        Promise.resolve(
          host.recognizeCredentialOcr({
            imagePath: imagePath,
            groupKey: (self.properties.group && self.properties.group.key) || '',
            presentation: cfg,
          }),
        )
          .then(function (res) {
            self._applyOcrResult(cfg, res, res && res.isDemo)
          })
          .catch(function (err) {
            self.setData({
              ocrBusy: false,
              ocrError: (err && err.message) || '识别失败，请展开手动填写',
            })
          })
      }

      if (typeof wx !== 'undefined' && typeof wx.chooseMedia === 'function') {
        wx.chooseMedia({
          count: 1,
          mediaType: ['image'],
          sourceType: ['camera', 'album'],
          success: function (res) {
            var file = res && res.tempFiles && res.tempFiles[0]
            if (file && file.tempFilePath) runRecognize(file.tempFilePath)
          },
        })
        return
      }
      if (typeof wx !== 'undefined' && typeof wx.chooseImage === 'function') {
        wx.chooseImage({
          count: 1,
          sourceType: ['camera', 'album'],
          success: function (res) {
            var p = res && res.tempFilePaths && res.tempFilePaths[0]
            if (p) runRecognize(p)
          },
        })
        return
      }
      runRecognize('')
    },

    onOcrExpand: function () {
      this._lastSyncSig = ''
      this.setData({ ocrCollapsed: false })
    },

    onOcrCollapse: function () {
      if (this.data.ocrHasValues) {
        this._lastSyncSig = ''
        this.setData({ ocrCollapsed: true })
      }
    },

    onToggleCollapse: function () {
      if (!this.properties.collapsible) return
      this.setData({ collapsed: !this.data.collapsed })
    },
    onItemChange: function (e) {
      this.triggerEvent('change', e.detail)
    },
    onItemTelemetry: function (e) {
      this.triggerEvent('telemetry', e.detail)
    },
    onLinkageSearch: function (e) {
      this.triggerEvent('linkageSearch', e.detail)
    },
  },
})
