var validators = require('../controls/validators')

Component({
  properties: {
    item: { type: Object, value: {} },
    field: { type: Object, value: {} },
    formCore: { type: Object, value: null },
    /** 对齐 TDesign Form.labelAlign：left（横向）| top（竖向）| right */
    labelAlign: { type: String, value: 'left' },
    labelWidth: { type: null, value: '96px' },
  },
  data: {
    isTopLayout: false,
    layoutClass: 'form-item--left',
    labelWidthCss: '96px',
    effectiveErrMsg: '',
  },
  observers: {
    'item, field, labelAlign, labelWidth': function () {
      this._syncAll()
    },
  },
  lifetimes: {
    attached: function () {
      if (!this._syncedOnce) this._syncAll()
    },
  },
  methods: {
    _syncAll: function () {
      this._syncedOnce = true
      var item = this.properties.item || {}
      var raw = item.raw || item
      var field = this.properties.field || {}
      var t = item.type || ''
      var itemPos = raw.labelPosition || item.labelPosition
      var formAlign = this.properties.labelAlign || 'left'
      var autoTop = t === 'textarea' || t === 'imageUpload' || t === 'fileUpload' || t === 'radioGroup' || t === 'checkboxGroup' || t === 'dateRange' || t === 'list' || t === 'agreement'
      var isTop = itemPos === 'top'
        ? true
        : itemPos === 'left'
          ? false
          : formAlign === 'top' || autoTop
      var w = raw.labelWidth || item.labelWidth || this.properties.labelWidth || '96px'
      var widthCss = typeof w === 'number' ? w + 'px' : String(w)
      var effectiveErrMsg = ''
      if (field.errMsg) {
        effectiveErrMsg = String(field.errMsg)
      } else {
        var chk = validators.runFieldAlgorithmCheck(item, field.value)
        effectiveErrMsg = !chk.valid ? (chk.reason || '') : ''
      }
      var next = {
        isTopLayout: isTop,
        layoutClass: isTop ? 'form-item--top' : (formAlign === 'right' ? 'form-item--right' : 'form-item--left'),
        labelWidthCss: widthCss,
        effectiveErrMsg: effectiveErrMsg,
      }
      if (t) {
        Object.assign(next, {
          isInput: ['input', 'textarea', 'number', 'idcard', 'phone', 'bankCard', 'custom'].indexOf(t) !== -1,
          isSelect: t === 'select',
          isCascader: t === 'cascader',
          isAddress: t === 'address' || t === 'address5' || t === 'addressPinyin',
          isDate: t === 'date' || t === 'dateRange',
          isVerifyCode: t === 'verifyCode',
          isImageUpload: t === 'imageUpload',
          isSlider: t === 'slider',
          isUniversal: ['switch', 'radioGroup', 'checkboxGroup', 'stepper', 'rate', 'fileUpload'].indexOf(t) !== -1,
          isTask: Boolean(
            t === 'task' ||
            t === 'signature' ||
            (item.raw && item.raw.props && item.raw.props.taskType) ||
            (item.raw && item.raw.props && item.raw.props.taskCategory)
          ),
        })
      }
      var patch = {}
      var hasDiff = false
      var keys = Object.keys(next)
      for (var i = 0; i < keys.length; i += 1) {
        var k = keys[i]
        if (this.data[k] !== next[k]) {
          patch[k] = next[k]
          hasDiff = true
        }
      }
      if (hasDiff) this.setData(patch)
    },
    _syncEffectiveError: function () {
      this._syncAll()
    },
    _syncLayout: function () {
      this._syncAll()
    },
    _setTypeFlags: function () {
      this._syncAll()
    },
    onControlChange: function (e) {
      var detail = e.detail || {}
      var key = this.properties.item.key
      var value = detail.value !== undefined ? detail.value : detail
      var eventType = detail.eventType
      // 提取 extraFields（排除 value 和 eventType）
      var extraFields = {}
      var extraKeys = Object.keys(detail)
      for (var i = 0; i < extraKeys.length; i++) {
        var k = extraKeys[i]
        if (k !== 'value' && k !== 'eventType') {
          extraFields[k] = detail[k]
        }
      }
      this.triggerEvent('change', {
        key: key,
        value: value,
        eventType: eventType,
        extraFields: Object.keys(extraFields).length > 0 ? extraFields : undefined,
      })
    },
    onLinkageSearch: function (e) {
      this.triggerEvent('linkageSearch', e.detail)
    },
  },
})
