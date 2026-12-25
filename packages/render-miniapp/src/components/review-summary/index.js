var fmt = require('./format')

Component({
  properties: {
    title: { type: String, value: '授信信息确认单' },
    groups: { type: Array, value: [] },
    fields: { type: Object, value: {} },
  },
  data: {
    sections: [],
    revealedMap: {},
  },
  observers: {
    'groups, fields': function () {
      this._rebuild()
    },
  },
  lifetimes: {
    attached: function () {
      this._rebuild()
    },
  },
  methods: {
    _rebuild: function () {
      var groups = Array.isArray(this.properties.groups) ? this.properties.groups : []
      var fields = this.properties.fields || {}
      var revealed = this.data.revealedMap || {}
      var sections = groups.map(function (g) {
        var items = Array.isArray(g && g.items) ? g.items : []
        var rows = items
          .filter(function (it) {
            if (!it || !it.key) return false
            var f = fields[it.key]
            return !f || f.visible !== false
          })
          .map(function (it) {
            var f = fields[it.key]
            var formatted = fmt.formatReviewValue(it, f)
            var sensKind = fmt.detectSensitiveKind(it)
            var canMask = Boolean(sensKind && !formatted.isEmpty)
            var isRevealed = Boolean(revealed[it.key])
            var rawForMask = formatted.rawSensitive || formatted.text
            var displayText = canMask && !isRevealed
              ? fmt.maskSensitiveValue(rawForMask, sensKind)
              : formatted.text
            return {
              key: it.key,
              label: it.label || it.key,
              displayText: displayText,
              isEmpty: formatted.isEmpty,
              canMask: canMask,
              isRevealed: isRevealed,
            }
          })
        return {
          key: (g && g.key) || '',
          title: (g && g.title) || '基本信息',
          rows: rows,
        }
      })
      this.setData({ sections: sections })
    },

    onToggleReveal: function (e) {
      var key = String((e.currentTarget.dataset || {}).key || '')
      if (!key) return
      var next = Object.assign({}, this.data.revealedMap)
      next[key] = !next[key]
      this.setData({ revealedMap: next })
      this._rebuild()
    },
  },
})
