import { defineComponent as z, ref as L, watch as ue, computed as m, openBlock as s, createElementBlock as c, createCommentVNode as O, createElementVNode as a, normalizeClass as G, toDisplayString as C, createVNode as Te, Transition as Se, withCtx as ke, withModifiers as _e, Fragment as J, renderList as le, inject as ve, createTextVNode as re, unref as fe, createBlock as he, Teleport as Qe, normalizeStyle as we, withDirectives as Ze, vModelText as et, useCssVars as tt, nextTick as lt, resolveDynamicComponent as Ae, onBeforeUnmount as at, provide as Z, renderSlot as Ee, shallowRef as nt, reactive as Ne, onUnmounted as je, mergeProps as ot, getCurrentInstance as st } from "vue";
import { FormCore as Pe } from "@agentprismform/core";
import { DEFAULT_CN_REGIONS as it, createDefaultLinkageFetcher as rt, resolveLabelPosition as ct, createFormRenderState as Be } from "@agentprismform/render";
import { createFetchHostHandlers as oo } from "@agentprismform/render";
import { FORM_UI_HOST_HANDLERS_KEY as ge, normalizeManualPolicies as ut, normalizeModernLocale as dt, resolveModernThemeVars as vt, getModernShellComponents as ft, MODERN_SHELL_SKIN_KEY as mt, MODERN_THEME_OVERRIDE_KEY as pt, MODERN_COLLAPSIBLE_KEY as ht, MODERN_KEYBOARD_POLICY_KEY as gt, MODERN_READONLY_KEY as yt, MODERN_TELEMETRY_KEY as bt, MODERN_LOCALE_KEY as kt, MODERN_CUSTOM_CONTROLS_KEY as _t, FORM_UI_LAYOUT_KEY as Ct, computeFormProgress as $t, createLocalDraftStore as Tt, deriveFromCnIdCard as St, findIdCardDeriveTargetKeys as wt, matchGenderOptionValue as At } from "@agentprismform/render-ui";
import { completeTask as ce, getTaskHandlers as xt, classifyTask as It, resolveTaskByKey as Ke } from "@agentprismform/render-task";
import { setTaskHandlers as io } from "@agentprismform/render-task";
const Mt = { class: "ctrl-input-wrapper" }, Ot = ["value", "placeholder", "disabled", "maxlength"], Dt = ["type", "value", "placeholder", "disabled", "maxlength"], Vt = /* @__PURE__ */ z({
  __name: "InputControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    var f;
    const e = n, u = i, g = L(((f = e.field) == null ? void 0 : f.value) || "");
    ue(() => {
      var o;
      return (o = e.field) == null ? void 0 : o.value;
    }, (o) => {
      g.value = o || "";
    });
    const b = m(() => e.item.type === "textarea");
    function d(o) {
      const r = o.target;
      g.value = r.value;
    }
    function k(o) {
      var v;
      const p = ((v = o.target.value) == null ? void 0 : v.trim()) || "";
      g.value = p, u("change", { value: p, eventType: "inputBlur" });
    }
    return (o, r) => {
      var p, v, A, w, D;
      return s(), c("div", Mt, [
        b.value ? (s(), c("textarea", {
          key: 0,
          class: "ctrl-input ctrl-textarea",
          value: g.value,
          placeholder: n.item.placeholder || "请输入",
          disabled: (p = n.field) == null ? void 0 : p.disabled,
          maxlength: (v = n.item.props) == null ? void 0 : v.maxlength,
          rows: "3",
          onInput: d,
          onBlur: k
        }, null, 40, Ot)) : (s(), c("input", {
          key: 1,
          class: "ctrl-input",
          type: n.item.type === "number" ? "number" : n.item.type === "phone" ? "tel" : "text",
          value: g.value,
          placeholder: n.item.placeholder || "请输入",
          disabled: (A = n.field) == null ? void 0 : A.disabled,
          maxlength: (w = n.item.props) == null ? void 0 : w.maxlength,
          onInput: d,
          onBlur: k
        }, null, 40, Dt)),
        (D = n.item.props) != null && D.guideText ? (s(), c("span", {
          key: 2,
          class: "ctrl-guide",
          onClick: r[0] || (r[0] = (P) => u("change", { eventType: "guideClick" }))
        }, "查看示例")) : O("v-if", !0)
      ]);
    };
  }
}), W = (n, i) => {
  const e = n.__vccOpts || n;
  for (const [u, g] of i)
    e[u] = g;
  return e;
}, Ft = /* @__PURE__ */ W(Vt, [["__scopeId", "data-v-c8af62aa"]]), Lt = { class: "ctrl-select" }, Pt = { class: "panel-header" }, Rt = { class: "panel-title" }, Et = {
  class: "panel-body",
  role: "listbox"
}, Nt = ["aria-selected", "onClick"], jt = { class: "option-text" }, Bt = /* @__PURE__ */ z({
  __name: "SelectControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    const e = n, u = i, g = L(!1), b = m(() => {
      var A, w;
      const p = ((A = e.item) == null ? void 0 : A.initOptions) || [], v = (w = e.field) == null ? void 0 : w.value;
      return v ? p.map((D) => {
        var P;
        return {
          ...D,
          _selected: ((P = e.item.props) == null ? void 0 : P.isSingle) !== !1 ? (v == null ? void 0 : v.code) === D.code : Array.isArray(v) ? v.some((B) => B.code === D.code) : v === D.code
        };
      }) : p;
    }), d = m(() => {
      var v, A;
      const p = (v = e.field) == null ? void 0 : v.value;
      return p ? typeof p == "object" && p.name ? p.name : (A = e.field) != null && A.showValue ? e.field.showValue : String(p) : "";
    }), k = m(() => {
      var p;
      return ((p = e.item.props) == null ? void 0 : p.dialogTitle) || "请选择";
    });
    function f() {
      var p;
      (p = e.field) != null && p.disabled || (g.value = !0);
    }
    function o() {
      g.value = !1;
    }
    function r(p) {
      var A;
      ((A = e.item.props) == null ? void 0 : A.isSingle) !== !1 && (u("change", { value: { code: p.code, name: p.name }, eventType: "pickChange" }), g.value = !1);
    }
    return (p, v) => {
      var A;
      return s(), c("div", Lt, [
        O(" 触发器 "),
        a(
          "div",
          {
            class: G(["select-trigger", { disabled: (A = n.field) == null ? void 0 : A.disabled, placeholder: !d.value }]),
            onClick: f
          },
          [
            a(
              "span",
              null,
              C(d.value || n.item.placeholder || "请选择"),
              1
              /* TEXT */
            )
          ],
          2
          /* CLASS */
        ),
        O(" 遮罩 + 底部弹窗 "),
        Te(Se, { name: "panel" }, {
          default: ke(() => [
            g.value ? (s(), c("div", {
              key: 0,
              class: "select-overlay",
              onClick: o
            }, [
              a("div", {
                class: "select-panel",
                role: "dialog",
                "aria-label": "选择选项",
                onClick: v[0] || (v[0] = _e(() => {
                }, ["stop"]))
              }, [
                O(" 头部 "),
                a("div", Pt, [
                  a(
                    "span",
                    Rt,
                    C(k.value),
                    1
                    /* TEXT */
                  ),
                  a("button", {
                    class: "panel-close",
                    onClick: o,
                    "aria-label": "关闭"
                  }, "×")
                ]),
                O(" 选项列表 "),
                a("div", Et, [
                  (s(!0), c(
                    J,
                    null,
                    le(b.value, (w) => (s(), c("div", {
                      key: w.code,
                      class: G(["option-card", { "option-selected": w._selected }]),
                      role: "option",
                      "aria-selected": w._selected,
                      onClick: (D) => r(w)
                    }, [
                      a(
                        "span",
                        jt,
                        C(w.name),
                        1
                        /* TEXT */
                      ),
                      a(
                        "span",
                        {
                          class: G(["option-btn", { "option-btn-selected": w._selected }])
                        },
                        C(w._selected ? "✓ 已选" : "选择"),
                        3
                        /* TEXT, CLASS */
                      )
                    ], 10, Nt))),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ]),
                O(" iOS 安全区占位 "),
                v[1] || (v[1] = a(
                  "div",
                  { class: "safe-area-bottom" },
                  null,
                  -1
                  /* CACHED */
                ))
              ])
            ])) : O("v-if", !0)
          ]),
          _: 1
          /* STABLE */
        })
      ]);
    };
  }
}), Kt = /* @__PURE__ */ W(Bt, [["__scopeId", "data-v-352c2c2f"]]), qt = { class: "ctrl-cascader" }, Ut = ["aria-label"], Ht = { class: "panel-header" }, Yt = { class: "panel-title" }, Gt = {
  key: 0,
  class: "panel-path"
}, zt = {
  class: "panel-body",
  role: "listbox"
}, Wt = {
  key: 0,
  class: "option-empty"
}, Jt = {
  key: 1,
  class: "option-empty"
}, Xt = ["onClick"], Qt = { class: "option-text" }, Zt = {
  key: 0,
  class: "option-arrow"
}, el = {
  key: 0,
  class: "option-empty"
}, tl = /* @__PURE__ */ z({
  __name: "CascaderControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    const e = n, u = i, g = ve(ge, null), b = L(!1), d = L(!1), k = L(""), f = L([]), o = L([]), r = /* @__PURE__ */ new Map();
    let p = 0;
    function v(t) {
      return Array.isArray(t) ? t.map((l) => {
        if (!l || typeof l != "object") return null;
        const $ = String(l.code ?? l.value ?? l.adcode ?? l.id ?? l.name ?? l.label ?? ""), M = String(l.name ?? l.label ?? l.title ?? $);
        if (!$ && !M) return null;
        const R = Array.isArray(l.child) ? l.child : Array.isArray(l.children) ? l.children : void 0, Y = R != null && R.length ? v(R) : void 0, X = Y !== void 0 || l.children === !0 || l.hasChildren === !0 || l.isLeaf === !1 ? !0 : l.children === !1 || l.hasChildren === !1 || l.isLeaf === !0 ? !1 : void 0;
        return {
          code: $,
          name: M,
          ...Y ? { child: Y } : {},
          ...X !== void 0 ? { hasChildren: X } : {},
          ...l.isLeaf !== void 0 ? { isLeaf: !!l.isLeaf } : {}
        };
      }).filter(Boolean) : [];
    }
    const A = m(() => {
      var l, $, M;
      const t = v((l = e.item) == null ? void 0 : l.initOptions);
      return t.length ? t : ((M = ($ = e.item) == null ? void 0 : $.props) == null ? void 0 : M.dict) === "cn-regions" ? v(it) : [];
    }), w = m(
      () => {
        var t, l, $, M;
        return String(((l = (t = e.item) == null ? void 0 : t.props) == null ? void 0 : l.linkageUrl) || ((M = ($ = e.item) == null ? void 0 : $.props) == null ? void 0 : M.asyncUrl) || "");
      }
    ), D = m(
      () => {
        var t, l, $, M;
        return Number(((l = (t = e.item) == null ? void 0 : t.props) == null ? void 0 : l.maxLevel) || ((M = ($ = e.item) == null ? void 0 : $.props) == null ? void 0 : M.mapLevel) || 5);
      }
    );
    function P() {
      var l, $, M;
      const t = fe(g);
      return t != null && t.loadCascaderChildren ? async (R, Y) => {
        const X = await t.loadCascaderChildren(
          R ? { value: R.code, label: R.name } : null,
          {
            item: e.item,
            url: w.value,
            level: Y.length,
            path: Y.map((ee) => ({ value: ee.code, label: ee.name }))
          }
        );
        return v(X);
      } : (($ = (l = e.item) == null ? void 0 : l.props) == null ? void 0 : $.dict) === "cn-regions" && (t != null && t.loadAddressChildren) ? async (R, Y) => {
        const X = await t.loadAddressChildren(
          R ? { value: R.code, label: R.name } : null,
          {
            item: e.item,
            url: w.value || "service/geo_code",
            level: Y.length,
            path: Y.map((ee) => ({ value: ee.code, label: ee.name }))
          }
        );
        return v(X);
      } : w.value && ((M = e.formCore) != null && M._linkageFetcher) ? async (R, Y) => {
        var ee, te, ye, me;
        const X = await e.formCore._linkageFetcher(
          {
            province_code: ((ee = Y[0]) == null ? void 0 : ee.code) || "",
            city_code: ((te = Y[1]) == null ? void 0 : te.code) || "",
            district_code: ((ye = Y[2]) == null ? void 0 : ye.code) || "",
            town_code: ((me = Y[3]) == null ? void 0 : me.code) || ""
          },
          w.value
        );
        return !X || X.data === null ? [] : v(X.data);
      } : null;
    }
    const B = m(() => o.value), U = m(() => {
      var l, $;
      const t = (l = e.field) == null ? void 0 : l.value;
      if (!t) return "";
      if (Array.isArray(t))
        return t.map((M) => M && typeof M == "object" ? M.name || M.code : String(M)).join(" / ");
      if (typeof t == "object" && t !== null) {
        if (Array.isArray(t.pathNames)) return t.pathNames.join(" / ");
        if (t.name) return String(t.name);
        if (t.showValue) return String(t.showValue);
      }
      return ($ = e.field) != null && $.showValue ? String(e.field.showValue) : String(t);
    }), h = m(() => {
      var t;
      return ((t = e.item.props) == null ? void 0 : t.dialogTitle) || e.item.label || "请选择";
    });
    function _(t) {
      const l = t[t.length - 1];
      l && (u("change", {
        value: {
          code: l.code,
          name: l.name,
          pathCodes: t.map(($) => $.code),
          pathNames: t.map(($) => $.name)
        },
        eventType: "pickChange"
      }), p++, b.value = !1);
    }
    async function V(t, l, $) {
      var ee;
      k.value = "";
      const M = t ? `${l.length}:${t.code}` : "root";
      if (!t && A.value.length) {
        o.value = A.value, d.value = !1;
        return;
      }
      if ((ee = t == null ? void 0 : t.child) != null && ee.length) {
        o.value = t.child, d.value = !1;
        return;
      }
      const R = r.get(M);
      if (R) {
        if ($ && !R.length) {
          _(l);
          return;
        }
        o.value = R, d.value = !1;
        return;
      }
      const Y = P();
      if (!Y) {
        if ($ && l.length) {
          _(l);
          return;
        }
        o.value = t ? [] : A.value, d.value = !1;
        return;
      }
      const X = ++p;
      d.value = !0, o.value = [];
      try {
        const te = await Y(t, l);
        if (X !== p) return;
        if (r.set(M, te), $ && !te.length) {
          _(l);
          return;
        }
        o.value = te;
      } catch {
        X === p && (k.value = "加载失败，请重试");
      } finally {
        X === p && (d.value = !1);
      }
    }
    function E() {
      var t;
      (t = e.field) != null && t.disabled || (f.value = [], b.value = !0, V(null, [], !1));
    }
    function N() {
      p++, b.value = !1;
    }
    function y(t) {
      if (d.value) return;
      const l = [...f.value, t];
      if (t.child && t.child.length > 0) {
        f.value = l, o.value = t.child, k.value = "";
        return;
      }
      if (!!P() && t.hasChildren !== !1 && t.isLeaf !== !0 && l.length < D.value && (t.hasChildren === !0 || !A.value.length)) {
        f.value = l, V(t, l, !0);
        return;
      }
      _(l);
    }
    function x() {
      const t = f.value.slice(0, -1);
      f.value = t;
      const l = t.length ? t[t.length - 1] : null;
      V(l, t, !1);
    }
    function I() {
      const t = f.value.length ? f.value[f.value.length - 1] : null;
      V(t, f.value, f.value.length > 0);
    }
    return (t, l) => {
      var $;
      return s(), c("div", qt, [
        a(
          "div",
          {
            class: G(["cascader-trigger", { disabled: ($ = n.field) == null ? void 0 : $.disabled, placeholder: !U.value }]),
            onClick: E
          },
          [
            a(
              "span",
              null,
              C(U.value || n.item.placeholder || "请选择"),
              1
              /* TEXT */
            )
          ],
          2
          /* CLASS */
        ),
        Te(Se, { name: "panel" }, {
          default: ke(() => [
            b.value ? (s(), c("div", {
              key: 0,
              class: "cascader-overlay",
              onClick: N
            }, [
              a("div", {
                class: "cascader-panel",
                role: "dialog",
                "aria-label": h.value,
                onClick: l[0] || (l[0] = _e(() => {
                }, ["stop"]))
              }, [
                a("div", Ht, [
                  f.value.length ? (s(), c("button", {
                    key: 0,
                    type: "button",
                    class: "panel-back",
                    "aria-label": "返回上一级",
                    onClick: x
                  }, " ‹ ")) : O("v-if", !0),
                  a(
                    "span",
                    Yt,
                    C(h.value),
                    1
                    /* TEXT */
                  ),
                  a("button", {
                    type: "button",
                    class: "panel-close",
                    "aria-label": "关闭",
                    onClick: N
                  }, "×")
                ]),
                f.value.length ? (s(), c(
                  "div",
                  Gt,
                  C(f.value.map((M) => M.name).join(" / ")),
                  1
                  /* TEXT */
                )) : O("v-if", !0),
                a("div", zt, [
                  d.value ? (s(), c("div", Wt, "加载中...")) : k.value ? (s(), c("div", Jt, [
                    re(
                      C(k.value) + " ",
                      1
                      /* TEXT */
                    ),
                    a("button", {
                      type: "button",
                      class: "panel-retry",
                      onClick: I
                    }, "重试")
                  ])) : (s(), c(
                    J,
                    { key: 2 },
                    [
                      (s(!0), c(
                        J,
                        null,
                        le(B.value, (M) => {
                          var R;
                          return s(), c("div", {
                            key: M.code,
                            class: "option-card",
                            role: "option",
                            onClick: (Y) => y(M)
                          }, [
                            a(
                              "span",
                              Qt,
                              C(M.name),
                              1
                              /* TEXT */
                            ),
                            (R = M.child) != null && R.length || M.hasChildren === !0 ? (s(), c("span", Zt, "›")) : O("v-if", !0)
                          ], 8, Xt);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      B.value.length ? O("v-if", !0) : (s(), c("div", el, "暂无选项"))
                    ],
                    64
                    /* STABLE_FRAGMENT */
                  ))
                ]),
                l[1] || (l[1] = a(
                  "div",
                  { class: "safe-area-bottom" },
                  null,
                  -1
                  /* CACHED */
                ))
              ], 8, Ut)
            ])) : O("v-if", !0)
          ]),
          _: 1
          /* STABLE */
        })
      ]);
    };
  }
}), ll = /* @__PURE__ */ W(tl, [["__scopeId", "data-v-da7d76b4"]]), al = { class: "ctrl-search" }, nl = ["value", "placeholder", "disabled"], ol = {
  key: 0,
  class: "search-icon loading"
}, sl = ["onClick"], il = { class: "result-name" }, rl = {
  key: 0,
  class: "result-code"
}, cl = {
  key: 0,
  class: "search-hint"
}, ul = /* @__PURE__ */ z({
  __name: "SearchControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    const e = n, u = i, g = L(""), b = L([]), d = L(!1), k = L(!1), f = L(!1), o = m(() => {
      var h;
      return ((h = e.item.props) == null ? void 0 : h.searchApi) || "";
    }), r = L(null), p = L({});
    ue(() => {
      var h;
      return (h = e.field) == null ? void 0 : h.value;
    }, (h) => {
      f.value || (h && typeof h == "object" && h.name ? g.value = h.name : typeof h == "string" && h ? g.value = h : g.value = "");
    }, { immediate: !0 }), m(() => {
      var _, V;
      const h = (_ = e.field) == null ? void 0 : _.value;
      return h ? typeof h == "object" && h.name ? h.name : (V = e.field) != null && V.showValue ? e.field.showValue : String(h) : "";
    });
    function v() {
      if (!r.value) return;
      const h = r.value.getBoundingClientRect();
      p.value = {
        position: "fixed",
        top: `${h.bottom + 2}px`,
        left: `${h.left}px`,
        width: `${h.width}px`
      };
    }
    let A = null;
    function w(h) {
      const _ = h.target;
      g.value = _.value, f.value = !0, A && clearTimeout(A), A = setTimeout(() => {
        g.value.trim() ? D(g.value.trim()) : (b.value = [], d.value = !1);
      }, 200);
    }
    async function D(h) {
      if (o.value) {
        k.value = !0;
        try {
          const _ = await e.formCore.fetchApi(o.value, { keywords: h }), V = Array.isArray(_) ? _ : (_ == null ? void 0 : _.data) || (_ == null ? void 0 : _.list) || [];
          b.value = V, V.length > 0 && (v(), d.value = !0);
        } catch {
          b.value = [], d.value = !1;
        } finally {
          k.value = !1;
        }
      }
    }
    function P(h) {
      u("change", { value: h.name, eventType: "searchChange" }), g.value = h.name, f.value = !1, d.value = !1;
    }
    function B() {
      b.value.length > 0 && g.value && (v(), d.value = !0);
    }
    function U() {
      d.value = !1, b.value = [], f.value && u("change", { value: g.value.trim(), eventType: "inputBlur" }), f.value = !1;
    }
    return (h, _) => {
      var V;
      return s(), c("div", al, [
        a(
          "div",
          {
            ref_key: "wrapRef",
            ref: r,
            class: "search-input-wrap"
          },
          [
            a("input", {
              class: "search-input",
              type: "text",
              value: g.value,
              placeholder: n.item.placeholder || "请输入关键词搜索",
              disabled: (V = n.field) == null ? void 0 : V.disabled,
              onInput: w,
              onFocus: B,
              onBlur: U
            }, null, 40, nl),
            k.value ? (s(), c("span", ol, "⏳")) : O("v-if", !0)
          ],
          512
          /* NEED_PATCH */
        ),
        O(" 下拉结果列表 — Teleport 到 body，fixed 定位避免被父容器裁剪 "),
        (s(), he(Qe, { to: "body" }, [
          d.value && b.value.length > 0 ? (s(), c(
            "div",
            {
              key: 0,
              class: "search-dropdown",
              style: we(p.value)
            },
            [
              (s(!0), c(
                J,
                null,
                le(b.value, (E) => (s(), c("div", {
                  key: E.code,
                  class: "search-result-item",
                  onMousedown: _[0] || (_[0] = _e(() => {
                  }, ["prevent"])),
                  onClick: (N) => P(E)
                }, [
                  a(
                    "span",
                    il,
                    C(E.name),
                    1
                    /* TEXT */
                  ),
                  E.code ? (s(), c(
                    "span",
                    rl,
                    C(E.code),
                    1
                    /* TEXT */
                  )) : O("v-if", !0)
                ], 40, sl))),
                128
                /* KEYED_FRAGMENT */
              ))
            ],
            4
            /* STYLE */
          )) : O("v-if", !0)
        ])),
        o.value ? O("v-if", !0) : (s(), c("div", cl, " ⚠ 未配置 searchApi "))
      ]);
    };
  }
}), dl = /* @__PURE__ */ W(ul, [["__scopeId", "data-v-1e915735"]]), vl = { class: "ctrl-address" }, fl = { class: "addr-hd" }, ml = { class: "addr-crumbs" }, pl = ["onClick"], hl = { class: "addr-body" }, gl = {
  key: 0,
  class: "addr-loading"
}, yl = ["onClick"], bl = {
  key: 0,
  class: "addr-check"
}, kl = {
  key: 1,
  class: "addr-empty"
}, _l = /* @__PURE__ */ z({
  __name: "AddressControl",
  props: {
    item: {},
    field: {},
    formCore: {},
    onFetchLinkage: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    const e = n, u = i, g = ve(ge, null), b = m(() => {
      var y, x;
      return ((x = (y = e.item) == null ? void 0 : y.props) == null ? void 0 : x.linkageUrl) || "service/geo_code";
    }), d = m(() => {
      var y, x;
      return ((x = (y = e.item) == null ? void 0 : y.props) == null ? void 0 : x.mapLevel) || 3;
    }), k = m(() => {
      var y;
      return rt((y = e.item) == null ? void 0 : y.initOptions);
    }), f = L(!1), o = L(0), r = L(!1), p = L(!1), v = L([]), A = L([{ adcode: "", name: "请选择" }]), w = /* @__PURE__ */ new Map(), D = m(() => {
      var x, I, t;
      const y = (x = e.field) == null ? void 0 : x.value;
      if (Array.isArray(y) && y.length) return y.map((l) => l.name).join("");
      if ((I = e.field) != null && I.showValue) return e.field.showValue;
      if (y && typeof y == "object") {
        const l = [y.province, y.city, y.country].filter(Boolean);
        if (l.length) return l.join("");
      }
      return (t = e.field) != null && t.province ? [e.field.province, e.field.city, e.field.country].filter(Boolean).join("") : typeof y == "string" && y ? y : "";
    }), P = m(() => A.value.slice(0, d.value));
    function B() {
      var x;
      if (e.onFetchLinkage) return e.onFetchLinkage;
      if ((x = e.formCore) != null && x._linkageFetcher) return e.formCore._linkageFetcher;
      const y = fe(g);
      return y != null && y.loadAddressChildren ? async (I, t) => {
        const l = I.town_code || I.district_code || I.city_code || I.province_code || "", $ = I.district_code ? 3 : I.city_code ? 2 : I.province_code ? 1 : 0;
        return {
          data: (await y.loadAddressChildren(
            l ? { value: l } : null,
            { item: e.item, url: t || b.value, level: $, path: [] }
          ) || []).map((R) => ({ adcode: String(R.value), name: String(R.label) }))
        };
      } : k.value;
    }
    async function U(y) {
      var l, $, M;
      r.value = !0;
      const x = B(), I = A.value.filter((R) => R.adcode), t = {
        province_code: ((l = I[0]) == null ? void 0 : l.adcode) || "",
        city_code: (($ = I[1]) == null ? void 0 : $.adcode) || "",
        district_code: ((M = I[2]) == null ? void 0 : M.adcode) || ""
      };
      try {
        const R = await x(t, b.value);
        if (R.data === null) {
          A.value = A.value.filter((X) => X.adcode), p.value = !0, r.value = !1, N();
          return;
        }
        v.value = R.data || [];
        const Y = y || t.district_code || t.city_code || t.province_code || "root";
        v.value.length > 0 && w.set(Y, v.value);
      } catch {
      } finally {
        r.value = !1;
      }
    }
    function h() {
      var I, t;
      if ((I = e.field) != null && I.disabled) return;
      o.value = 0;
      const y = (t = e.field) == null ? void 0 : t.value;
      Array.isArray(y) && y.length && y[0].code ? (A.value = y.map((l) => ({ adcode: l.code, name: l.name })), p.value = A.value.length >= 2) : (A.value = [{ adcode: "", name: "请选择" }], p.value = !1), f.value = !0;
      const x = w.get("root");
      x ? v.value = x : U("root");
    }
    function _() {
      f.value = !1;
    }
    function V(y) {
      if (r.value || !y.adcode) return;
      const x = { 71e4: 1, 81e4: 2, 82e4: 2 }, I = [...A.value];
      y.brother = v.value, I[o.value] = y;
      const t = x[y.adcode];
      if (t !== void 0) {
        I.splice(t, I.length - t), A.value = I.filter((M) => M.adcode), p.value = !0, N();
        return;
      }
      if (o.value < d.value - 1 && (I[o.value + 1] = { adcode: "", name: "" }, I.splice(o.value + 2)), o.value += 1, A.value = I.slice(0, d.value), I.filter((M) => M.adcode).length >= d.value) {
        p.value = !0, N();
        return;
      }
      const $ = w.get(y.adcode);
      $ ? v.value = $ : U(y.adcode);
    }
    function E(y) {
      var t;
      o.value = y, p.value = !1;
      const x = A.value.slice(0, y + 1);
      x[y].adcode || (x[y] = { adcode: "", name: "请选择" }), A.value = x;
      const I = A.value[y];
      if (I.adcode && I.brother)
        v.value = I.brother;
      else {
        const l = y > 0 ? (t = A.value[y - 1]) == null ? void 0 : t.adcode : "root", $ = w.get(l);
        $ ? v.value = $ : U(l);
      }
    }
    function N() {
      const y = A.value.filter((t) => t.adcode);
      if (y.length === 0) return;
      const x = y.map((t) => ({ code: t.adcode, name: t.name })), I = { showValue: "" };
      x.forEach((t, l) => {
        I.showValue += t.name, l === 0 && (I.province_code = t.code, I.province = t.name), l === 1 && (I.city_code = t.code, I.city = t.name), l === 2 && (I.country_code = t.code, I.country = t.name);
      }), u("change", { value: x, eventType: "pickChange", ...I }), f.value = !1;
    }
    return ue(() => {
      var y;
      return (y = e.field) == null ? void 0 : y.value;
    }, (y) => {
      !f.value && Array.isArray(y) && y.length && (A.value = y.map((x) => ({ adcode: x.code, name: x.name })));
    }), (y, x) => {
      var I;
      return s(), c("div", vl, [
        a(
          "div",
          {
            class: G(["address-trigger", { disabled: (I = n.field) == null ? void 0 : I.disabled, placeholder: !D.value }]),
            onClick: h
          },
          [
            a(
              "span",
              null,
              C(D.value || n.item.placeholder || "请选择省市区"),
              1
              /* TEXT */
            )
          ],
          2
          /* CLASS */
        ),
        Te(Se, { name: "addr-fade" }, {
          default: ke(() => [
            f.value ? (s(), c("div", {
              key: 0,
              class: "addr-mask",
              onClick: _
            }, [
              Te(Se, { name: "addr-slide" }, {
                default: ke(() => [
                  f.value ? (s(), c("div", {
                    key: 0,
                    class: "addr-panel",
                    onClick: x[1] || (x[1] = _e(() => {
                    }, ["stop"]))
                  }, [
                    a("div", fl, [
                      a("span", {
                        class: "addr-hd-cancel",
                        onClick: _
                      }, "取消"),
                      x[2] || (x[2] = a(
                        "span",
                        { class: "addr-hd-title" },
                        "选择地址",
                        -1
                        /* CACHED */
                      )),
                      a(
                        "span",
                        {
                          class: G(["addr-hd-ok", { on: p.value }]),
                          onClick: x[0] || (x[0] = (t) => p.value ? N() : null)
                        },
                        "确定",
                        2
                        /* CLASS */
                      )
                    ]),
                    a("div", ml, [
                      (s(!0), c(
                        J,
                        null,
                        le(P.value, (t, l) => (s(), c(
                          J,
                          { key: l },
                          [
                            a(
                              "span",
                              {
                                class: G(["addr-dot", { cur: l === o.value, done: !!t.adcode && l < o.value }])
                              },
                              null,
                              2
                              /* CLASS */
                            ),
                            a("span", {
                              class: G(["addr-label", { cur: l === o.value, done: !!t.adcode }]),
                              onClick: ($) => t.adcode ? E(l) : null
                            }, C(t.adcode ? t.name : "请选择"), 11, pl),
                            l < P.value.length - 1 ? (s(), c(
                              "span",
                              {
                                key: 0,
                                class: G(["addr-line", { done: !!t.adcode && l < o.value }])
                              },
                              null,
                              2
                              /* CLASS */
                            )) : O("v-if", !0)
                          ],
                          64
                          /* STABLE_FRAGMENT */
                        ))),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ]),
                    a("div", hl, [
                      r.value ? (s(), c("div", gl, [...x[3] || (x[3] = [
                        a(
                          "span",
                          { class: "addr-spinner" },
                          null,
                          -1
                          /* CACHED */
                        ),
                        re(
                          "加载中...",
                          -1
                          /* CACHED */
                        )
                      ])])) : O("v-if", !0),
                      (s(!0), c(
                        J,
                        null,
                        le(v.value, (t) => {
                          var l, $;
                          return s(), c("div", {
                            key: t.adcode,
                            class: G(["addr-item", { sel: ((l = A.value[o.value]) == null ? void 0 : l.adcode) === t.adcode }]),
                            onClick: (M) => V(t)
                          }, [
                            a(
                              "span",
                              null,
                              C(t.name),
                              1
                              /* TEXT */
                            ),
                            (($ = A.value[o.value]) == null ? void 0 : $.adcode) === t.adcode ? (s(), c("span", bl, "✓")) : O("v-if", !0)
                          ], 10, yl);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      !r.value && v.value.length === 0 ? (s(), c("div", kl, "暂无数据")) : O("v-if", !0)
                    ]),
                    x[4] || (x[4] = a(
                      "div",
                      { class: "addr-safe" },
                      null,
                      -1
                      /* CACHED */
                    ))
                  ])) : O("v-if", !0)
                ]),
                _: 1
                /* STABLE */
              })
            ])) : O("v-if", !0)
          ]),
          _: 1
          /* STABLE */
        })
      ]);
    };
  }
}), Cl = /* @__PURE__ */ W(_l, [["__scopeId", "data-v-a8a0b76c"]]), $l = { class: "ctrl-agreement" }, Tl = {
  key: 0,
  class: "check-mark"
}, Sl = { class: "agreement-text" }, wl = /* @__PURE__ */ z({
  __name: "AgreementControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    const e = n, u = i, g = m(() => {
      var o;
      return ((o = e.item.props) == null ? void 0 : o.trueValue) ?? "true";
    }), b = m(() => {
      var o;
      return ((o = e.item.props) == null ? void 0 : o.falseValue) ?? "";
    }), d = m(() => {
      var r;
      const o = (r = e.field) == null ? void 0 : r.value;
      return o === g.value || o === !0 || o === 1 || o === "1";
    }), k = m(
      () => {
        var o;
        return e.item.label || ((o = e.item.props) == null ? void 0 : o.guideText) || "本人已阅读并同意相关协议";
      }
    );
    function f() {
      var r;
      if ((r = e.field) != null && r.disabled) return;
      const o = d.value ? b.value : g.value;
      u("change", { value: o, eventType: "pickChange" });
    }
    return (o, r) => {
      var p;
      return s(), c("div", $l, [
        a("label", {
          class: "agreement-row",
          onClick: _e(f, ["prevent"])
        }, [
          a(
            "span",
            {
              class: G(["checkbox", { checked: d.value, disabled: (p = n.field) == null ? void 0 : p.disabled }])
            },
            [
              d.value ? (s(), c("span", Tl, "✓")) : O("v-if", !0)
            ],
            2
            /* CLASS */
          ),
          a(
            "span",
            Sl,
            C(k.value),
            1
            /* TEXT */
          )
        ])
      ]);
    };
  }
}), Al = /* @__PURE__ */ W(wl, [["__scopeId", "data-v-16bbffa8"]]), xl = { class: "task-label" }, Il = { class: "modal-card" }, Ml = { class: "modal-header" }, Ol = { class: "modal-body" }, Dl = ["onUpdate:modelValue", "placeholder"], Vl = /* @__PURE__ */ z({
  __name: "SubFormTask",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(n) {
    const i = n, e = L(!1), u = L({}), g = m(() => {
      var v;
      const r = (v = i.item.props) == null ? void 0 : v.taskType, p = {
        contact_info: [
          { label: "联系人姓名", key: "name", placeholder: "请输入姓名" },
          { label: "关系", key: "relation", placeholder: "如：朋友、同事" },
          { label: "联系电话", key: "phone", placeholder: "请输入手机号" }
        ],
        business_info: [
          { label: "企业名称", key: "company", placeholder: "请输入企业名称" },
          { label: "经营范围", key: "scope", placeholder: "请输入经营范围" }
        ],
        card_info_auth: [
          { label: "姓名", key: "name", placeholder: "请输入姓名" },
          { label: "身份证号", key: "idNumber", placeholder: "请输入身份证号" }
        ],
        default: [
          { label: "字段1", key: "field1", placeholder: "请输入" },
          { label: "字段2", key: "field2", placeholder: "请输入" }
        ]
      };
      return p[r] || p.default;
    });
    function b() {
      u.value = {}, g.value.forEach((r) => {
        u.value[r.key] = "";
      }), e.value = !0;
    }
    function d() {
      e.value = !1, ce(i.formCore, i.item.key, {
        ...u.value,
        _completed: !0,
        _completedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    function k() {
      e.value = !1;
    }
    function f(r) {
      r.stopPropagation(), r.target === r.currentTarget && k();
    }
    const o = m(() => {
      var p;
      const r = (p = i.field) == null ? void 0 : p.value;
      return r && typeof r == "object" && r._completed;
    });
    return (r, p) => (s(), c("div", {
      class: "task-subform",
      onClick: b
    }, [
      a(
        "div",
        {
          class: G(["task-trigger", { completed: o.value }])
        },
        [
          p[0] || (p[0] = a(
            "span",
            { class: "task-icon" },
            "📋",
            -1
            /* CACHED */
          )),
          a(
            "span",
            xl,
            C(o.value ? "✅ 已完成" : n.item.placeholder || "点击填写子表单"),
            1
            /* TEXT */
          ),
          p[1] || (p[1] = a(
            "span",
            { class: "task-arrow" },
            "▸",
            -1
            /* CACHED */
          ))
        ],
        2
        /* CLASS */
      ),
      O(" Modal "),
      e.value ? (s(), c("div", {
        key: 0,
        class: "modal-overlay",
        onClick: f
      }, [
        a("div", Il, [
          a("div", Ml, [
            a(
              "span",
              null,
              C(n.item.label || "子表单"),
              1
              /* TEXT */
            ),
            a("button", {
              class: "modal-close",
              onClick: k
            }, "✕")
          ]),
          a("div", Ol, [
            (s(!0), c(
              J,
              null,
              le(g.value, (v) => (s(), c("div", {
                key: v.key,
                class: "modal-field"
              }, [
                a(
                  "label",
                  null,
                  C(v.label),
                  1
                  /* TEXT */
                ),
                Ze(a("input", {
                  "onUpdate:modelValue": (A) => u.value[v.key] = A,
                  placeholder: v.placeholder,
                  class: "modal-input"
                }, null, 8, Dl), [
                  [et, u.value[v.key]]
                ])
              ]))),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          a("div", { class: "modal-footer" }, [
            a("button", {
              class: "btn-cancel",
              onClick: k
            }, "取消"),
            a("button", {
              class: "btn-confirm",
              onClick: d
            }, "确认")
          ])
        ])
      ])) : O("v-if", !0)
    ]));
  }
}), Re = /* @__PURE__ */ W(Vl, [["__scopeId", "data-v-f15e7819"]]), Fl = { class: "task-label" }, Ll = { class: "confirm-card" }, Pl = { class: "confirm-url" }, Rl = /* @__PURE__ */ z({
  __name: "H5JumpTask",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(n) {
    const i = n, e = L(!1), u = m(() => {
      var o, r;
      return ((o = i.item.props) == null ? void 0 : o.h5link) || ((r = i.item.props) == null ? void 0 : r.taxLink) || "https://example.com/task";
    });
    function g() {
      e.value = !0;
    }
    function b() {
      e.value = !1, setTimeout(() => {
        ce(i.formCore, i.item.key, {
          url: u.value,
          _completed: !0,
          _completedAt: (/* @__PURE__ */ new Date()).toISOString(),
          _mock: "模拟 H5 跳转已返回"
        });
      }, 500);
    }
    function d() {
      e.value = !1;
    }
    function k(o, r) {
      o.stopPropagation(), o.target === o.currentTarget && r();
    }
    const f = m(() => {
      var r;
      const o = (r = i.field) == null ? void 0 : r.value;
      return o && typeof o == "object" && o._completed;
    });
    return (o, r) => (s(), c("div", {
      class: "task-h5",
      onClick: g
    }, [
      a(
        "div",
        {
          class: G(["task-trigger", { completed: f.value }])
        },
        [
          r[1] || (r[1] = a(
            "span",
            { class: "task-icon" },
            "🌐",
            -1
            /* CACHED */
          )),
          a(
            "span",
            Fl,
            C(f.value ? "✅ 已完成" : n.item.placeholder || "点击跳转 H5 页面"),
            1
            /* TEXT */
          ),
          r[2] || (r[2] = a(
            "span",
            { class: "task-badge" },
            "H5",
            -1
            /* CACHED */
          )),
          r[3] || (r[3] = a(
            "span",
            { class: "task-arrow" },
            "▸",
            -1
            /* CACHED */
          ))
        ],
        2
        /* CLASS */
      ),
      O(" 确认弹窗 "),
      e.value ? (s(), c("div", {
        key: 0,
        class: "modal-overlay",
        onClick: r[0] || (r[0] = (p) => k(p, d))
      }, [
        a("div", Ll, [
          r[4] || (r[4] = a(
            "div",
            { class: "confirm-icon" },
            "🌐",
            -1
            /* CACHED */
          )),
          r[5] || (r[5] = a(
            "div",
            { class: "confirm-title" },
            "即将跳转到外部页面",
            -1
            /* CACHED */
          )),
          a(
            "div",
            Pl,
            C(u.value),
            1
            /* TEXT */
          ),
          r[6] || (r[6] = a(
            "div",
            { class: "confirm-hint" },
            "（Demo 模拟：实际将打开外部链接）",
            -1
            /* CACHED */
          )),
          a("div", { class: "confirm-actions" }, [
            a("button", {
              class: "btn-cancel",
              onClick: d
            }, "取消"),
            a("button", {
              class: "btn-confirm",
              onClick: b
            }, "确认跳转")
          ])
        ])
      ])) : O("v-if", !0)
    ]));
  }
}), El = /* @__PURE__ */ W(Rl, [["__scopeId", "data-v-2f7717cb"]]), Nl = { class: "task-icon" }, jl = { class: "task-label" }, Bl = { class: "sig-card" }, Kl = { class: "sig-header" }, ql = { class: "sig-body" }, Ul = {
  key: 0,
  class: "sig-placeholder"
}, Hl = { class: "sig-footer" }, Yl = ["disabled"], Gl = { class: "map-card" }, zl = { class: "map-header" }, Wl = { class: "native-card" }, Jl = { class: "native-icon" }, Xl = { class: "native-title" }, Ql = { class: "native-desc" }, Zl = { class: "native-actions" }, ea = /* @__PURE__ */ z({
  __name: "NativeTask",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(n) {
    tt((t) => ({
      v9ce02c4c: I.value
    }));
    const i = n, e = m(() => {
      var t;
      return ((t = i.item.props) == null ? void 0 : t.taskType) || "";
    }), u = L(!1), g = L(null), b = L(!1), d = L(null), k = L(!1);
    function f() {
      u.value = !0, k.value = !1, lt(() => {
        const t = g.value;
        if (!t) return;
        const l = window.devicePixelRatio || 1, $ = t.getBoundingClientRect();
        t.width = $.width * l, t.height = $.height * l;
        const M = t.getContext("2d");
        M.scale(l, l), M.strokeStyle = "#333", M.lineWidth = 3, M.lineCap = "round", M.lineJoin = "round", d.value = M;
      });
    }
    function o(t) {
      const $ = g.value.getBoundingClientRect(), M = "touches" in t ? t.touches[0].clientX : t.clientX, R = "touches" in t ? t.touches[0].clientY : t.clientY;
      return { x: M - $.left, y: R - $.top };
    }
    function r(t) {
      t.preventDefault(), b.value = !0, k.value = !0;
      const { x: l, y: $ } = o(t);
      d.value.beginPath(), d.value.moveTo(l, $);
    }
    function p(t) {
      if (t.preventDefault(), !b.value) return;
      const { x: l, y: $ } = o(t);
      d.value.lineTo(l, $), d.value.stroke();
    }
    function v() {
      b.value = !1;
    }
    function A() {
      const t = g.value;
      d.value.clearRect(0, 0, t.width, t.height), k.value = !1;
    }
    function w() {
      const t = g.value.toDataURL("image/png");
      u.value = !1, ce(i.formCore, i.item.key, {
        signatureDataUrl: t,
        _completed: !0,
        _completedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    function D() {
      u.value = !1;
    }
    const P = L(!1);
    function B() {
      P.value = !0;
    }
    function U() {
      P.value = !1, ce(i.formCore, i.item.key, {
        lng: 116.404 + Math.random() * 0.1,
        lat: 39.915 + Math.random() * 0.1,
        address: `模拟选点地址 ${Date.now()}`,
        _completed: !0,
        _completedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    const h = L(!1);
    function _() {
      h.value = !0;
    }
    function V() {
      h.value = !1, ce(i.formCore, i.item.key, {
        _completed: !0,
        _completedAt: (/* @__PURE__ */ new Date()).toISOString(),
        _mock: `已完成原生任务: ${e.value}`
      });
    }
    function E(t, l) {
      t.stopPropagation(), t.target === t.currentTarget && l();
    }
    function N() {
      e.value === "signature" ? f() : e.value === "map" ? B() : _();
    }
    const y = m(() => {
      var l;
      const t = (l = i.field) == null ? void 0 : l.value;
      return t && typeof t == "object" && t._completed;
    }), x = m(() => e.value === "signature" ? "✍️" : e.value === "map" ? "📍" : "📱"), I = m(() => e.value === "signature" ? "#eb2f96" : e.value === "map" ? "#2f54eb" : "#fa8c16");
    return (t, l) => (s(), c("div", {
      class: "task-native",
      onClick: N
    }, [
      a(
        "div",
        {
          class: G(["task-trigger", { completed: y.value }])
        },
        [
          a(
            "span",
            Nl,
            C(x.value),
            1
            /* TEXT */
          ),
          a(
            "span",
            jl,
            C(y.value ? "✅ 已完成" : n.item.placeholder || `点击完成${n.item.label}`),
            1
            /* TEXT */
          ),
          l[4] || (l[4] = a(
            "span",
            { class: "task-arrow" },
            "▸",
            -1
            /* CACHED */
          ))
        ],
        2
        /* CLASS */
      ),
      O(" Signature Modal "),
      u.value ? (s(), c("div", {
        key: 0,
        class: "modal-overlay",
        onClick: l[0] || (l[0] = ($) => E($, D))
      }, [
        a("div", Bl, [
          a("div", Kl, [
            a(
              "span",
              null,
              C(n.item.label || "手写签名"),
              1
              /* TEXT */
            ),
            a("button", {
              class: "modal-close",
              onClick: D
            }, "✕")
          ]),
          a("div", ql, [
            a(
              "canvas",
              {
                ref_key: "canvasRef",
                ref: g,
                class: "sig-canvas",
                onMousedown: r,
                onMousemove: p,
                onMouseup: v,
                onMouseleave: v,
                onTouchstart: r,
                onTouchmove: p,
                onTouchend: v
              },
              null,
              544
              /* NEED_HYDRATION, NEED_PATCH */
            ),
            k.value ? O("v-if", !0) : (s(), c("div", Ul, "在此处签名"))
          ]),
          a("div", Hl, [
            a("button", {
              class: "btn-clear",
              onClick: A
            }, "清除"),
            a("button", {
              class: "btn-confirm-sig",
              onClick: w,
              disabled: !k.value
            }, "确认签名", 8, Yl)
          ])
        ])
      ])) : O("v-if", !0),
      O(" Map Modal "),
      P.value ? (s(), c("div", {
        key: 1,
        class: "modal-overlay",
        onClick: l[1] || (l[1] = ($) => E($, U))
      }, [
        a("div", Gl, [
          a("div", zl, [
            a(
              "span",
              null,
              C(n.item.label || "地图选点"),
              1
              /* TEXT */
            ),
            a("button", {
              class: "modal-close",
              onClick: U
            }, "✕")
          ]),
          l[5] || (l[5] = a(
            "div",
            { class: "map-placeholder" },
            [
              a("span", { class: "map-pin" }, "📍"),
              a("p", null, "地图选点（Demo 模拟）"),
              a("p", { class: "map-hint" }, "点击任意位置确认选点")
            ],
            -1
            /* CACHED */
          )),
          a("div", { class: "map-footer" }, [
            a("button", {
              class: "btn-confirm-sig",
              onClick: U
            }, "在此位置选点")
          ])
        ])
      ])) : O("v-if", !0),
      O(" Generic Native Modal "),
      h.value ? (s(), c("div", {
        key: 2,
        class: "modal-overlay",
        onClick: l[3] || (l[3] = ($) => E($, () => h.value = !1))
      }, [
        a("div", Wl, [
          a(
            "div",
            Jl,
            C(x.value),
            1
            /* TEXT */
          ),
          a(
            "div",
            Xl,
            C(n.item.label || "原生页面任务"),
            1
            /* TEXT */
          ),
          l[6] || (l[6] = a(
            "div",
            { class: "native-hint" },
            "（Demo 模拟：实际将拉起原生页面）",
            -1
            /* CACHED */
          )),
          a(
            "div",
            Ql,
            "taskType: " + C(e.value),
            1
            /* TEXT */
          ),
          a("div", Zl, [
            a("button", {
              class: "btn-cancel",
              onClick: l[2] || (l[2] = ($) => h.value = !1)
            }, "取消"),
            a("button", {
              class: "btn-confirm-sig",
              onClick: V
            }, "模拟完成")
          ])
        ])
      ])) : O("v-if", !0)
    ]));
  }
}), Me = /* @__PURE__ */ W(ea, [["__scopeId", "data-v-d1a3f489"]]), ta = { class: "task-icon" }, la = { class: "task-label" }, aa = {
  key: 0,
  class: "spinner"
}, na = {
  key: 1,
  class: "task-arrow"
}, oa = /* @__PURE__ */ z({
  __name: "ApiTask",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(n) {
    const i = n, e = L(!1), u = L(""), g = m(() => {
      var f;
      return ((f = i.item.props) == null ? void 0 : f.taskType) || "";
    }), b = m(() => xt()[g.value]);
    async function d() {
      if (!e.value) {
        e.value = !0, u.value = "";
        try {
          if (b.value) {
            const f = await b.value(i.formCore, i.item.key);
            e.value = !1, ce(i.formCore, i.item.key, {
              ...f,
              _completed: !0,
              _completedAt: (/* @__PURE__ */ new Date()).toISOString()
            });
          } else
            await new Promise((f) => setTimeout(f, 800)), e.value = !1, ce(i.formCore, i.item.key, {
              code: "00",
              data: { id: `mock_${Date.now()}`, name: `模拟${i.item.label}结果` },
              _completed: !0,
              _completedAt: (/* @__PURE__ */ new Date()).toISOString()
            });
        } catch (f) {
          e.value = !1, u.value = (f == null ? void 0 : f.message) || "请求失败", setTimeout(() => {
            u.value = "";
          }, 3e3);
        }
      }
    }
    const k = m(() => {
      var o;
      const f = (o = i.field) == null ? void 0 : o.value;
      return f && typeof f == "object" && f._completed;
    });
    return (f, o) => (s(), c("div", {
      class: "task-api",
      onClick: d
    }, [
      a(
        "div",
        {
          class: G(["task-trigger", { completed: k.value, loading: e.value, error: !!u.value }])
        },
        [
          a(
            "span",
            ta,
            C(e.value ? "⏳" : u.value ? "⚠️" : "🔌"),
            1
            /* TEXT */
          ),
          a("span", la, [
            e.value ? (s(), c(
              J,
              { key: 0 },
              [
                re("请求中...")
              ],
              64
              /* STABLE_FRAGMENT */
            )) : u.value ? (s(), c(
              J,
              { key: 1 },
              [
                re(
                  C(u.value),
                  1
                  /* TEXT */
                )
              ],
              64
              /* STABLE_FRAGMENT */
            )) : k.value ? (s(), c(
              J,
              { key: 2 },
              [
                re("✅ 已完成")
              ],
              64
              /* STABLE_FRAGMENT */
            )) : (s(), c(
              J,
              { key: 3 },
              [
                re(
                  C(n.item.placeholder || `点击获取${n.item.label}`),
                  1
                  /* TEXT */
                )
              ],
              64
              /* STABLE_FRAGMENT */
            ))
          ]),
          e.value ? (s(), c("span", aa)) : (s(), c("span", na, "▸"))
        ],
        2
        /* CLASS */
      )
    ]));
  }
}), sa = /* @__PURE__ */ W(oa, [["__scopeId", "data-v-33fee019"]]), ia = { class: "task-icon" }, ra = { class: "task-label" }, ca = {
  key: 0,
  class: "progress-bar"
}, ua = /* @__PURE__ */ z({
  __name: "CustomerTask",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(n) {
    const i = n, e = L(!1), u = L(0), g = m(() => {
      var f;
      return ((f = i.item.props) == null ? void 0 : f.taskType) || "";
    });
    function b() {
      if (e.value) return;
      e.value = !0, u.value = 0;
      const f = setInterval(() => {
        u.value += 20, u.value >= 100 && (clearInterval(f), e.value = !1, ce(i.formCore, i.item.key, {
          score: Math.floor(Math.random() * 30) + 70,
          passed: !0,
          _completed: !0,
          _completedAt: (/* @__PURE__ */ new Date()).toISOString()
        }));
      }, 400);
    }
    const d = m(() => {
      var o;
      const f = (o = i.field) == null ? void 0 : o.value;
      return f && typeof f == "object" && f._completed;
    }), k = m(() => g.value === "face_verify_sign" ? "👤" : "📷");
    return (f, o) => (s(), c("div", {
      class: "task-customer",
      onClick: b
    }, [
      a(
        "div",
        {
          class: G(["task-trigger", { completed: d.value, loading: e.value }])
        },
        [
          a(
            "span",
            ia,
            C(k.value),
            1
            /* TEXT */
          ),
          a(
            "span",
            ra,
            C(e.value ? "检测中..." : d.value ? "✅ 已完成" : n.item.placeholder || `点击启动${n.item.label}`),
            1
            /* TEXT */
          ),
          o[0] || (o[0] = a(
            "span",
            { class: "task-badge" },
            "SDK",
            -1
            /* CACHED */
          ))
        ],
        2
        /* CLASS */
      ),
      O(" Progress overlay "),
      e.value ? (s(), c("div", ca, [
        a(
          "div",
          {
            class: "progress-fill",
            style: we({ width: u.value + "%" })
          },
          null,
          4
          /* STYLE */
        )
      ])) : O("v-if", !0)
    ]));
  }
}), da = /* @__PURE__ */ W(ua, [["__scopeId", "data-v-bb43982b"]]), va = { class: "task-label" }, fa = { class: "inline-card" }, ma = { class: "inline-link" }, pa = /* @__PURE__ */ z({
  __name: "InlineTask",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(n) {
    const i = n, e = L(!1), u = m(() => {
      var o;
      return ((o = i.item.props) == null ? void 0 : o.taxLink) || `https://tax.example.com/copy?id=${Date.now()}`;
    });
    function g() {
      e.value = !0;
    }
    function b() {
      var o;
      e.value = !1, (o = navigator.clipboard) == null || o.writeText(u.value).catch(() => {
      }), ce(i.formCore, i.item.key, {
        copied: !0,
        url: u.value,
        _completed: !0,
        _completedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    function d() {
      e.value = !1;
    }
    function k(o, r) {
      o.stopPropagation(), o.target === o.currentTarget && r();
    }
    const f = m(() => {
      var r;
      const o = (r = i.field) == null ? void 0 : r.value;
      return o && typeof o == "object" && o._completed;
    });
    return (o, r) => (s(), c("div", {
      class: "task-inline",
      onClick: g
    }, [
      a(
        "div",
        {
          class: G(["task-trigger", { completed: f.value }])
        },
        [
          r[1] || (r[1] = a(
            "span",
            { class: "task-icon" },
            "🔗",
            -1
            /* CACHED */
          )),
          a(
            "span",
            va,
            C(f.value ? "✅ 已复制" : n.item.placeholder || "复制链接"),
            1
            /* TEXT */
          ),
          r[2] || (r[2] = a(
            "span",
            { class: "task-badge" },
            "inline",
            -1
            /* CACHED */
          ))
        ],
        2
        /* CLASS */
      ),
      O(" Confirm "),
      e.value ? (s(), c("div", {
        key: 0,
        class: "modal-overlay",
        onClick: r[0] || (r[0] = (p) => k(p, d))
      }, [
        a("div", fa, [
          r[3] || (r[3] = a(
            "div",
            { class: "inline-icon" },
            "🔗",
            -1
            /* CACHED */
          )),
          r[4] || (r[4] = a(
            "div",
            { class: "inline-title" },
            "复制链接",
            -1
            /* CACHED */
          )),
          a(
            "div",
            ma,
            C(u.value),
            1
            /* TEXT */
          ),
          r[5] || (r[5] = a(
            "div",
            { class: "inline-hint" },
            "（Demo 模拟：实际将复制并跳转）",
            -1
            /* CACHED */
          )),
          a("div", { class: "inline-actions" }, [
            a("button", {
              class: "btn-cancel",
              onClick: d
            }, "取消"),
            a("button", {
              class: "btn-confirm",
              onClick: b
            }, "复制并完成")
          ])
        ])
      ])) : O("v-if", !0)
    ]));
  }
}), ha = /* @__PURE__ */ W(pa, [["__scopeId", "data-v-612f91c9"]]), ga = /* @__PURE__ */ z({
  __name: "TaskControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(n) {
    const i = n, e = m(() => {
      const u = It(i.item.props);
      return {
        subForm: Re,
        h5: El,
        signature: Me,
        map: Me,
        native: Me,
        api: sa,
        customer: da,
        inline: ha
      }[u] || Re;
    });
    return (u, g) => (s(), he(Ae(e.value), {
      item: n.item,
      field: n.field,
      formCore: n.formCore
    }, null, 8, ["item", "field", "formCore"]));
  }
}), ya = { class: "list-row-head" }, ba = ["disabled", "onClick"], ka = ["value", "disabled", "onChange"], _a = { value: "" }, Ca = ["value"], $a = ["type", "value", "placeholder", "disabled", "onBlur"], Ta = {
  key: 2,
  class: "list-error"
}, Sa = {
  key: 0,
  class: "list-summary-error"
}, wa = ["disabled"], Aa = { class: "list-hint" }, xa = /* @__PURE__ */ z({
  __name: "ListControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    const e = n, u = i, g = m(
      () => {
        var h;
        return Array.isArray((h = e.field) == null ? void 0 : h.value) ? e.field.value : [];
      }
    ), b = m(() => e.item.subItems ?? []), d = m(() => {
      var h;
      return ((h = e.item.listMeta) == null ? void 0 : h.minItems) ?? 1;
    }), k = m(() => {
      var h;
      return (h = e.item.listMeta) == null ? void 0 : h.maxItems;
    }), f = m(() => k.value === void 0 || g.value.length < k.value), o = m(() => {
      var h;
      return ((h = e.item.listMeta) == null ? void 0 : h.removable) !== !1 && g.value.length > d.value;
    }), r = m(
      () => {
        var h;
        return ((h = e.field) == null ? void 0 : h.collectionErrors) ?? {};
      }
    );
    function p(h, _) {
      var V;
      return ((V = g.value[h]) == null ? void 0 : V[_.key]) ?? "";
    }
    function v(h) {
      return h && typeof h == "object" ? h.code || "" : h == null ? "" : String(h);
    }
    function A(h, _, V) {
      const E = g.value.map((N) => ({ ...N }));
      E[h] = { ...E[h] ?? {}, [_.key]: V }, u("change", { value: E, eventType: "inputBlur" });
    }
    function w(h, _, V) {
      const E = V.target;
      A(h, _, E.value.trim());
    }
    function D(h, _, V) {
      const E = V.target, N = (_.initOptions ?? []).find((y) => y.code === E.value);
      A(h, _, N ? { code: N.code, name: N.name } : "");
    }
    function P() {
      var h;
      !f.value || (h = e.field) != null && h.disabled || u("change", { value: [...g.value, {}], eventType: "inputChange" });
    }
    function B(h) {
      var _;
      !o.value || (_ = e.field) != null && _.disabled || u("change", {
        value: g.value.filter((V, E) => E !== h),
        eventType: "inputChange"
      });
    }
    function U(h, _) {
      return r.value[`${e.item.key}[${h}].${_}`];
    }
    return (h, _) => {
      var V, E, N;
      return s(), c(
        "div",
        {
          class: G(["ctrl-list", { disabled: (V = n.field) == null ? void 0 : V.disabled }])
        },
        [
          (s(!0), c(
            J,
            null,
            le(g.value, (y, x) => {
              var I, t;
              return s(), c("article", {
                key: x,
                class: "list-row"
              }, [
                a("div", ya, [
                  a(
                    "strong",
                    null,
                    "联系人 " + C(x + 1),
                    1
                    /* TEXT */
                  ),
                  ((I = n.item.listMeta) == null ? void 0 : I.removable) !== !1 ? (s(), c("button", {
                    key: 0,
                    type: "button",
                    class: "remove-button",
                    disabled: !o.value || ((t = n.field) == null ? void 0 : t.disabled),
                    onClick: (l) => B(x)
                  }, " 删除 ", 8, ba)) : O("v-if", !0)
                ]),
                (s(!0), c(
                  J,
                  null,
                  le(b.value, (l) => {
                    var $, M;
                    return s(), c("label", {
                      key: l.key,
                      class: "list-field"
                    }, [
                      a(
                        "span",
                        {
                          class: G(["list-field-label", { required: l.required }])
                        },
                        C(l.label || l.key),
                        3
                        /* TEXT, CLASS */
                      ),
                      l.type === "select" || l.type === "cascader" ? (s(), c("select", {
                        key: 0,
                        class: "list-input",
                        value: v(p(x, l)),
                        disabled: (($ = n.field) == null ? void 0 : $.disabled) || l.disabled,
                        onChange: (R) => D(x, l, R)
                      }, [
                        a(
                          "option",
                          _a,
                          C(l.placeholder || "请选择"),
                          1
                          /* TEXT */
                        ),
                        (s(!0), c(
                          J,
                          null,
                          le(l.initOptions || [], (R) => (s(), c("option", {
                            key: R.code,
                            value: R.code
                          }, C(R.name), 9, Ca))),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ], 40, ka)) : (s(), c("input", {
                        key: 1,
                        class: "list-input",
                        type: l.type === "number" ? "number" : l.type === "phone" ? "tel" : "text",
                        value: p(x, l),
                        placeholder: l.placeholder || "请输入",
                        disabled: ((M = n.field) == null ? void 0 : M.disabled) || l.disabled,
                        onBlur: (R) => w(x, l, R)
                      }, null, 40, $a)),
                      U(x, l.key) ? (s(), c(
                        "span",
                        Ta,
                        C(U(x, l.key)),
                        1
                        /* TEXT */
                      )) : O("v-if", !0)
                    ]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          )),
          Object.keys(r.value).length ? (s(), c("p", Sa, " 请修改重复或冲突的联系人手机号。 ")) : O("v-if", !0),
          a("button", {
            type: "button",
            class: "add-button",
            disabled: !f.value || ((E = n.field) == null ? void 0 : E.disabled),
            onClick: P
          }, C(((N = n.item.listMeta) == null ? void 0 : N.addButtonText) || "+ 添加联系人"), 9, wa),
          a(
            "p",
            Aa,
            C(d.value) + "–" + C(k.value ?? "∞") + " 项，当前 " + C(g.value.length) + " 项",
            1
            /* TEXT */
          )
        ],
        2
        /* CLASS */
      );
    };
  }
}), Ia = /* @__PURE__ */ W(xa, [["__scopeId", "data-v-e320f716"]]), Ma = { class: "ctrl-date" }, Oa = ["value", "disabled", "aria-label"], Da = ["value", "disabled", "aria-label"], Va = ["value", "disabled", "aria-label"], Fa = /* @__PURE__ */ z({
  __name: "DateControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    var v, A, w;
    const e = n, u = i, g = m(() => e.item.type === "dateRange"), b = L(f((v = e.field) == null ? void 0 : v.value)), d = L(o((A = e.field) == null ? void 0 : A.value)[0]), k = L(o((w = e.field) == null ? void 0 : w.value)[1]);
    ue(
      () => {
        var D;
        return (D = e.field) == null ? void 0 : D.value;
      },
      (D) => {
        if (g.value) {
          const [P, B] = o(D);
          d.value = P, k.value = B;
        } else
          b.value = f(D);
      }
    );
    function f(D) {
      return D == null || D === "" ? "" : String(D);
    }
    function o(D) {
      if (Array.isArray(D)) return [String(D[0] || ""), String(D[1] || "")];
      if (D && typeof D == "object") {
        const P = D;
        return [String(P.start || ""), String(P.end || "")];
      }
      return ["", ""];
    }
    function r(D) {
      const P = D.target.value || "";
      b.value = P, u("change", { value: P, eventType: "pickChange" });
    }
    function p() {
      const D = d.value, P = k.value;
      u("change", { value: D || P ? [D, P] : "", eventType: "pickChange" });
    }
    return (D, P) => {
      var B, U, h;
      return s(), c("div", Ma, [
        g.value ? (s(), c(
          J,
          { key: 0 },
          [
            a("input", {
              class: "ctrl-date-input",
              type: "date",
              value: d.value,
              disabled: (B = n.field) == null ? void 0 : B.disabled,
              "aria-label": (n.item.label || "日期") + "开始",
              onChange: P[0] || (P[0] = (_) => {
                d.value = _.target.value, p();
              })
            }, null, 40, Oa),
            P[2] || (P[2] = a(
              "span",
              { class: "ctrl-date-sep" },
              "至",
              -1
              /* CACHED */
            )),
            a("input", {
              class: "ctrl-date-input",
              type: "date",
              value: k.value,
              disabled: (U = n.field) == null ? void 0 : U.disabled,
              "aria-label": (n.item.label || "日期") + "结束",
              onChange: P[1] || (P[1] = (_) => {
                k.value = _.target.value, p();
              })
            }, null, 40, Da)
          ],
          64
          /* STABLE_FRAGMENT */
        )) : (s(), c("input", {
          key: 1,
          class: "ctrl-date-input",
          type: "date",
          value: b.value,
          disabled: (h = n.field) == null ? void 0 : h.disabled,
          "aria-label": n.item.label || "日期",
          onChange: r
        }, null, 40, Va))
      ]);
    };
  }
}), La = /* @__PURE__ */ W(Fa, [["__scopeId", "data-v-fdf889db"]]), Pa = { class: "ctrl-verify-wrap" }, Ra = { class: "ctrl-verify" }, Ea = ["value", "placeholder", "disabled", "maxlength"], Na = ["disabled"], ja = {
  key: 0,
  class: "ctrl-verify-error"
}, Ba = /* @__PURE__ */ z({
  __name: "VerifyCodeControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    var h;
    const e = n, u = i, g = ve(ge, null), b = L(String(((h = e.field) == null ? void 0 : h.value) || "")), d = L(0), k = L(!1), f = L("");
    let o = null;
    ue(
      () => {
        var _;
        return (_ = e.field) == null ? void 0 : _.value;
      },
      (_) => {
        b.value = _ == null ? "" : String(_);
      }
    );
    const r = m(() => {
      var _;
      return Number((_ = e.item.props) == null ? void 0 : _.countTime) || 60;
    }), p = m(
      () => {
        var _, V;
        return ((_ = e.item.props) == null ? void 0 : _.verifyText) || ((V = e.item.props) == null ? void 0 : V.reVerifyText) || "获取验证码";
      }
    ), v = m(() => d.value > 0), A = m(() => d.value > 0 ? `${d.value}s` : k.value ? "发送中" : p.value);
    function w(_) {
      b.value = _.target.value;
    }
    function D() {
      const _ = b.value.trim();
      b.value = _, u("change", { value: _, eventType: "inputBlur" });
    }
    function P() {
      o && (clearInterval(o), o = null);
    }
    function B() {
      d.value = r.value, P(), o = setInterval(() => {
        d.value -= 1, d.value <= 0 && P();
      }, 1e3);
    }
    async function U() {
      var _, V, E, N, y, x;
      if (!(v.value || k.value || (_ = e.field) != null && _.disabled)) {
        f.value = "", k.value = !0;
        try {
          const I = fe(g);
          if (I != null && I.sendVerifyCode) {
            const t = ((V = e.item.props) == null ? void 0 : V.mobileKey) || ((E = e.item.props) == null ? void 0 : E.bindMobileKey), l = t && ((x = (y = (N = e.formCore) == null ? void 0 : N.fields) == null ? void 0 : y[t]) == null ? void 0 : x.value) != null ? String(e.formCore.fields[t].value) : void 0;
            await I.sendVerifyCode({ item: e.item, mobile: l });
          }
          B();
        } catch (I) {
          f.value = (I == null ? void 0 : I.message) || "发送失败";
        } finally {
          k.value = !1;
        }
      }
    }
    return at(P), (_, V) => {
      var E, N, y;
      return s(), c("div", Pa, [
        a("div", Ra, [
          a("input", {
            class: "ctrl-verify-input",
            type: "text",
            inputmode: "numeric",
            value: b.value,
            placeholder: n.item.placeholder || "请输入验证码",
            disabled: (E = n.field) == null ? void 0 : E.disabled,
            maxlength: ((N = n.item.props) == null ? void 0 : N.maxlength) || 6,
            onInput: w,
            onBlur: D
          }, null, 40, Ea),
          a("button", {
            type: "button",
            class: "ctrl-verify-btn",
            disabled: ((y = n.field) == null ? void 0 : y.disabled) || v.value || k.value,
            onClick: U
          }, C(A.value), 9, Na)
        ]),
        f.value ? (s(), c(
          "div",
          ja,
          C(f.value),
          1
          /* TEXT */
        )) : O("v-if", !0)
      ]);
    };
  }
}), Ka = /* @__PURE__ */ W(Ba, [["__scopeId", "data-v-53229668"]]), qa = { class: "ctrl-upload-wrap" }, Ua = { class: "ctrl-upload" }, Ha = ["src"], Ya = ["onClick"], Ga = {
  key: 0,
  class: "ctrl-upload-add"
}, za = { class: "ctrl-upload-hint" }, Wa = ["multiple"], Ja = {
  key: 0,
  class: "ctrl-upload-error"
}, Xa = /* @__PURE__ */ z({
  __name: "ImageUploadControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    var A;
    const e = n, u = i, g = ve(ge, null), b = L(r((A = e.field) == null ? void 0 : A.value)), d = L(!1), k = L("");
    ue(
      () => {
        var w;
        return (w = e.field) == null ? void 0 : w.value;
      },
      (w) => {
        b.value = r(w);
      }
    );
    const f = m(() => {
      var w;
      return Number((w = e.item.props) == null ? void 0 : w.maxCount) || 1;
    }), o = m(
      () => {
        var w;
        return b.value.length < f.value && !((w = e.field) != null && w.disabled) && !d.value;
      }
    );
    function r(w) {
      return Array.isArray(w) ? w.map(String).filter(Boolean) : typeof w == "string" && w ? [w] : [];
    }
    async function p(w) {
      var h;
      const D = w.target, P = Array.from(D.files || []);
      if (D.value = "", !P.length || (h = e.field) != null && h.disabled) return;
      const B = f.value - b.value.length, U = P.slice(0, Math.max(0, B));
      if (U.length) {
        k.value = "", d.value = !0;
        try {
          const _ = fe(g);
          let V;
          if (_ != null && _.uploadFile) {
            const E = [];
            for (const N of U) {
              const y = await _.uploadFile(
                { name: N.name, size: N.size, raw: N },
                { item: e.item }
              );
              if (!(y != null && y.url)) throw new Error("上传未返回 url");
              E.push(y.url);
            }
            V = [...b.value, ...E];
          } else
            V = [...b.value, ...U.map((E) => URL.createObjectURL(E))];
          b.value = V, u("change", { value: V, eventType: "pickChange" });
        } catch (_) {
          k.value = (_ == null ? void 0 : _.message) || "上传失败";
        } finally {
          d.value = !1;
        }
      }
    }
    function v(w) {
      var P;
      if ((P = e.field) != null && P.disabled) return;
      const D = b.value.filter((B, U) => U !== w);
      b.value = D, u("change", { value: D, eventType: "pickChange" });
    }
    return (w, D) => (s(), c("div", qa, [
      a("div", Ua, [
        (s(!0), c(
          J,
          null,
          le(b.value, (P, B) => {
            var U;
            return s(), c("div", {
              key: P + B,
              class: "ctrl-upload-thumb"
            }, [
              a("img", {
                src: P,
                alt: ""
              }, null, 8, Ha),
              (U = n.field) != null && U.disabled ? O("v-if", !0) : (s(), c("button", {
                key: 0,
                type: "button",
                class: "ctrl-upload-remove",
                "aria-label": "删除图片",
                onClick: (h) => v(B)
              }, " × ", 8, Ya))
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        o.value ? (s(), c("label", Ga, [
          D[0] || (D[0] = a(
            "span",
            null,
            "+",
            -1
            /* CACHED */
          )),
          a(
            "span",
            za,
            C(d.value ? "…" : n.item.placeholder || "上传"),
            1
            /* TEXT */
          ),
          a("input", {
            type: "file",
            accept: "image/*",
            multiple: f.value > 1,
            hidden: "",
            onChange: p
          }, null, 40, Wa)
        ])) : O("v-if", !0)
      ]),
      k.value ? (s(), c(
        "div",
        Ja,
        C(k.value),
        1
        /* TEXT */
      )) : O("v-if", !0)
    ]));
  }
}), Qa = /* @__PURE__ */ W(Xa, [["__scopeId", "data-v-f549efb4"]]), Za = { class: "ctrl-slider" }, en = ["min", "max", "step", "value", "disabled", "aria-label"], tn = { class: "ctrl-slider-value" }, ln = /* @__PURE__ */ z({
  __name: "SliderControl",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  emits: ["change"],
  setup(n, { emit: i }) {
    var p;
    const e = n, u = i, g = m(() => {
      var v;
      return Number(((v = e.item.props) == null ? void 0 : v.min) ?? 0);
    }), b = m(() => {
      var v;
      return Number(((v = e.item.props) == null ? void 0 : v.max) ?? 100);
    }), d = m(() => {
      var v;
      return Number(((v = e.item.props) == null ? void 0 : v.step) ?? 1);
    }), k = L(f((p = e.field) == null ? void 0 : p.value, g.value));
    ue(
      () => {
        var v;
        return (v = e.field) == null ? void 0 : v.value;
      },
      (v) => {
        k.value = f(v, g.value);
      }
    );
    function f(v, A) {
      const w = Number(v);
      return Number.isFinite(w) ? w : A;
    }
    function o(v) {
      k.value = Number(v.target.value);
    }
    function r(v) {
      const A = Number(v.target.value);
      k.value = A, u("change", { value: A, eventType: "pickChange" });
    }
    return (v, A) => {
      var w;
      return s(), c("div", Za, [
        a("input", {
          class: "ctrl-slider-input",
          type: "range",
          min: g.value,
          max: b.value,
          step: d.value,
          value: k.value,
          disabled: (w = n.field) == null ? void 0 : w.disabled,
          "aria-label": n.item.label || "滑块",
          onInput: o,
          onChange: r
        }, null, 40, en),
        a(
          "span",
          tn,
          C(k.value),
          1
          /* TEXT */
        )
      ]);
    };
  }
}), an = /* @__PURE__ */ W(ln, [["__scopeId", "data-v-ac8f0c27"]]), nn = {
  input: "InputControl",
  textarea: "InputControl",
  number: "InputControl",
  idcard: "InputControl",
  phone: "InputControl",
  bankCard: "InputControl",
  select: "SelectControl",
  cascader: "CascaderControl",
  address: "AddressControl",
  address5: "AddressControl",
  addressPinyin: "AddressControl",
  search: "SearchControl",
  agreement: "AgreementControl",
  task: "TaskControl",
  date: "DateControl",
  dateRange: "DateControl",
  verifyCode: "VerifyCodeControl",
  imageUpload: "ImageUploadControl",
  slider: "SliderControl",
  signature: "TaskControl",
  custom: "InputControl",
  list: "ListControl"
};
function on(n, i) {
  return Ke(n) ? "TaskControl" : nn[i] || "InputControl";
}
function sn(n, i, e) {
  const u = Ke(n);
  return u ? {
    ...e || {},
    taskType: n,
    taskCategory: u === "customer" ? "CUSTOMER_TASK" : u === "inline" ? "inline" : "TASKS"
  } : e;
}
function rn(n) {
  if (typeof n != "object" || n === null)
    return { value: n };
  const i = n.value !== void 0 ? n.value : n, e = n.eventType, { value: u, eventType: g, ...b } = n;
  return Object.keys(b).length > 0 ? { value: i, eventType: e, extraFields: b } : { value: i, eventType: e };
}
const cn = ["data-label-position", "data-field-key"], un = {
  key: 0,
  class: "form-error"
}, dn = {
  key: 1,
  class: "form-icon"
}, vn = { key: 0 }, fn = { key: 1 }, mn = { key: 2 }, pn = /* @__PURE__ */ z({
  __name: "FormItem",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(n) {
    const i = n, e = ve("customControls", {}), u = ve("themeLabelPosition", void 0), g = {
      InputControl: Ft,
      SelectControl: Kt,
      CascaderControl: ll,
      SearchControl: dl,
      AddressControl: Cl,
      AgreementControl: Al,
      TaskControl: ga,
      ListControl: Ia,
      DateControl: La,
      VerifyCodeControl: Ka,
      ImageUploadControl: Qa,
      SliderControl: an
    }, b = m(() => {
      const o = sn(
        i.item.key,
        i.item.type,
        i.item.raw.props || {}
      );
      return o === i.item.raw.props ? i.item : {
        ...i.item,
        raw: {
          ...i.item.raw,
          props: o
        }
      };
    }), d = m(
      () => {
        var o;
        return ct(
          (o = i.item.raw) == null ? void 0 : o.labelPosition,
          fe(u)
        );
      }
    ), k = m(() => {
      var r;
      if (i.item.type === "custom") {
        const p = (r = i.item.raw) == null ? void 0 : r.customRender;
        if (p && e[p])
          return e[p];
        if (p && typeof p != "string")
          return p;
      }
      const o = on(i.item.key, i.item.type);
      return g[o];
    });
    function f(o) {
      const { value: r, eventType: p, extraFields: v } = rn(o);
      i.formCore.setControlData(i.item.key, r, {
        eventType: p,
        ...v ? { extraFields: v } : {}
      });
    }
    return (o, r) => {
      var p, v;
      return s(), c("div", {
        class: G(["form-item", {
          "form-item-error": (p = n.field) == null ? void 0 : p.errMsg,
          "form-item--top": d.value === "top",
          "form-item--left": d.value === "left"
        }]),
        "data-label-position": d.value,
        "data-field-key": n.item.key
      }, [
        n.item.hideLabel ? O("v-if", !0) : (s(), c(
          "label",
          {
            key: 0,
            class: G(["form-label", { required: n.item.required }])
          },
          C(n.item.label),
          3
          /* TEXT, CLASS */
        )),
        a(
          "div",
          {
            class: G(["form-control", { "form-control-full": n.item.hideLabel }])
          },
          [
            (s(), he(Ae(k.value), {
              item: b.value.raw,
              field: n.field,
              formCore: n.formCore,
              onChange: f
            }, null, 40, ["item", "field", "formCore"])),
            (v = n.field) != null && v.errMsg ? (s(), c(
              "div",
              un,
              C(n.field.errMsg),
              1
              /* TEXT */
            )) : O("v-if", !0)
          ],
          2
          /* CLASS */
        ),
        n.item.rightIcon && !n.item.hideLabel && d.value === "left" ? (s(), c("span", dn, [
          n.item.rightIcon === "arrow" ? (s(), c("span", vn, "›")) : n.item.rightIcon === "location" ? (s(), c("span", fn, "📍")) : n.item.rightIcon === "search" ? (s(), c("span", mn, "🔍")) : O("v-if", !0)
        ])) : O("v-if", !0)
      ], 10, cn);
    };
  }
}), qe = /* @__PURE__ */ W(pn, [["__scopeId", "data-v-177bcff2"]]), hn = { class: "form-group" }, gn = { class: "group-body" }, yn = /* @__PURE__ */ z({
  __name: "FormGroup",
  props: {
    group: {},
    fields: {},
    formCore: {}
  },
  setup(n) {
    const i = n, e = ve(
      "FormItemComponent",
      void 0
    ), u = m(
      () => e ? fe(e) : qe
    ), g = m(
      () => i.group.items.filter((b) => {
        const d = i.fields[b.key];
        return !d || d.visible;
      })
    );
    return (b, d) => (s(), c("div", hn, [
      a("div", gn, [
        (s(!0), c(
          J,
          null,
          le(g.value, (k) => (s(), he(Ae(u.value), {
            key: k.key,
            item: k,
            field: n.fields[k.key],
            formCore: n.formCore
          }, null, 8, ["item", "field", "formCore"]))),
          128
          /* KEYED_FRAGMENT */
        ))
      ])
    ]));
  }
}), bn = /* @__PURE__ */ W(yn, [["__scopeId", "data-v-83eda13b"]]), kn = ["data-shell", "data-label-align", "data-content-align"], _n = {
  key: 0,
  class: "form-render__title"
}, Cn = /* @__PURE__ */ z({
  __name: "FormRender",
  props: {
    groups: {},
    fields: {},
    formCore: {},
    customControls: {},
    labelPosition: {},
    title: {},
    labelAlign: {},
    labelWidth: {},
    contentAlign: {},
    FormGroupComponent: {},
    FormItemComponent: {},
    hostHandlers: {}
  },
  setup(n) {
    const i = n, e = m(() => i.labelAlign === "left" || i.labelAlign === "right" || i.labelAlign === "top" ? i.labelAlign : i.labelPosition === "top" ? "top" : (i.labelPosition === "left", "left")), u = m(
      () => e.value === "top" ? "top" : "left"
    );
    Z("customControls", i.customControls || {}), Z("themeLabelPosition", u), Z("formUiLayout", m(() => ({
      labelAlign: e.value,
      labelWidth: i.labelWidth ?? "81px",
      contentAlign: i.contentAlign ?? "left"
    }))), Z(
      "FormItemComponent",
      m(() => i.FormItemComponent || qe)
    ), Z(
      ge,
      m(() => i.hostHandlers ?? null)
    );
    const g = m(() => i.FormGroupComponent || bn);
    return (b, d) => (s(), c("div", {
      class: "form-render",
      "data-shell": n.FormGroupComponent ? "override" : "default",
      "data-label-align": e.value,
      "data-content-align": n.contentAlign || "left"
    }, [
      n.title ? (s(), c(
        "div",
        _n,
        C(n.title),
        1
        /* TEXT */
      )) : O("v-if", !0),
      (s(!0), c(
        J,
        null,
        le(n.groups, (k) => (s(), he(Ae(g.value), {
          key: k.key,
          group: k,
          fields: n.fields,
          formCore: n.formCore
        }, null, 8, ["group", "fields", "formCore"]))),
        128
        /* KEYED_FRAGMENT */
      )),
      Ee(b.$slots, "footer", {}, void 0, !0)
    ], 8, kn));
  }
}), $n = /* @__PURE__ */ W(Cn, [["__scopeId", "data-v-c936694c"]]), Tn = ["data-modern-skin", "data-container", "data-form-mode"], Sn = {
  key: 0,
  class: "apf-prism-form__header"
}, wn = { class: "apf-prism-form__title" }, An = {
  key: 0,
  class: "apf-prism-form__desc"
}, xn = {
  key: 1,
  class: "apf-prism-form__draft-bar",
  "data-testid": "prism-form-draft-bar"
}, In = {
  key: 2,
  class: "apf-prism-form__progress",
  "data-testid": "prism-form-progress"
}, Mn = { class: "apf-prism-form__progress-row" }, On = { key: 0 }, Dn = { key: 1 }, Vn = { class: "apf-prism-form__bar" }, Fn = {
  key: 3,
  class: "apf-prism-form__steps",
  "data-testid": "prism-form-steps"
}, Ln = ["onClick"], Pn = {
  key: 4,
  class: "apf-prism-form__single-bar",
  "data-testid": "prism-form-single-bar"
}, Rn = { class: "apf-prism-form__single-count" }, En = {
  key: 0,
  class: "apf-prism-form__step-nav",
  "data-testid": "prism-form-single-nav"
}, Nn = ["disabled"], jn = { class: "apf-prism-form__step-count" }, Bn = ["disabled"], Kn = {
  key: 1,
  class: "apf-prism-form__step-nav"
}, qn = ["disabled"], Un = { class: "apf-prism-form__step-count" }, Hn = ["disabled"], Yn = {
  key: 0,
  class: "apf-prism-form__footer"
}, Gn = ["disabled"], zn = /* @__PURE__ */ z({
  __name: "PrismForm",
  props: {
    schema: { default: null },
    bundle: { default: null },
    themeConfig: { default: null },
    initialValues: { default: void 0 },
    skin: { default: void 0 },
    themeOverride: { default: void 0 },
    container: { default: void 0 },
    formMode: { default: void 0 },
    labelAlign: { default: void 0 },
    manualPolicies: { default: void 0 },
    showProgressBar: { type: Boolean, default: void 0 },
    readOnly: { type: Boolean, default: void 0 },
    keyboardPolicy: { default: void 0 },
    locale: { default: void 0 },
    hostHandlers: { default: null },
    customControls: { default: void 0 },
    onTelemetry: { default: void 0 },
    storageAdapter: { default: void 0 },
    submitText: { default: void 0 },
    showSubmit: { type: Boolean, default: !0 },
    submitting: { type: Boolean, default: !1 },
    maxWidth: { default: "680px" }
  },
  emits: ["submit", "change", "validate-error"],
  setup(n, { expose: i, emit: e }) {
    const u = n, g = e, b = m(() => {
      var T;
      return u.schema || ((T = u.bundle) == null ? void 0 : T.schema) || null;
    }), d = m(() => {
      var T;
      return {
        ...((T = u.bundle) == null ? void 0 : T.themeConfig) || {},
        ...u.themeConfig || {}
      };
    }), k = m(
      () => u.skin || d.value.skin || "fin-minimal"
    ), f = m(
      () => u.themeOverride ?? d.value.override ?? null
    ), o = m(
      () => u.container || d.value.container || "inline"
    ), r = m(
      () => u.formMode || d.value.formMode || "flat"
    ), p = m(
      () => u.labelAlign || d.value.labelAlign
    ), v = m(
      () => ut(u.manualPolicies || d.value.manualPolicies)
    ), A = m(() => typeof u.showProgressBar == "boolean" ? u.showProgressBar : typeof d.value.showProgressBar == "boolean" ? d.value.showProgressBar : !0), w = m(() => typeof u.readOnly == "boolean" ? u.readOnly : !!d.value.readOnly), D = m(
      () => u.keyboardPolicy || d.value.keyboardPolicy || "auto"
    ), P = m(
      () => dt(u.locale || d.value.locale || "zh-CN")
    ), B = m(() => P.value === "en-US"), U = m(() => vt(k.value, f.value)), h = ft();
    Z(mt, k), Z(pt, f), Z(
      ht,
      m(() => r.value === "collapsible")
    ), Z(gt, D), Z(yt, w), Z(
      bt,
      m(() => u.onTelemetry || null)
    ), Z(kt, P), Z(
      _t,
      m(() => u.customControls || {})
    ), Z(
      ge,
      m(() => u.hostHandlers ?? null)
    ), Z(
      Ct,
      m(() => p.value ? { labelAlign: p.value } : {})
    );
    const _ = L(null), V = nt(null), E = Ne({}), N = L([]), y = L(0), x = L(0), I = L(!1), t = L(!1);
    let l = null, $ = null, M = null, R = null, Y = !1;
    function X() {
      const T = /* @__PURE__ */ new Map();
      return {
        get: (S) => T.get(S),
        set: (S, F) => T.set(S, F),
        remove: (S) => T.delete(S)
      };
    }
    function ee(T) {
      return JSON.parse(JSON.stringify(T));
    }
    function te(T, S) {
      const F = new Set(Object.keys(T.fields));
      for (const q of Object.keys(E))
        F.has(q) || delete E[q];
      const j = {};
      for (const q of F) {
        const K = { ...T.fields[q] };
        E[q] = K, j[q] = K;
      }
      N.value = Be(S, j, { excludeTaskAndAgreement: !1 }).groups;
    }
    function ye() {
      $ && (clearTimeout($), $ = null), M && (clearTimeout(M), M = null);
    }
    function me(T) {
      const S = [];
      for (const F of T.groups || [])
        for (const j of F.items || []) S.push(j);
      return S;
    }
    function Ue(T, S) {
      var se;
      if (!v.value.deterministicIdCardDerive || Y) return;
      const F = me(S), j = F.find(
        (ie) => String(ie.type || "").toLowerCase() === "idcard" || /id_?card|cert_?no/i.test(String(ie.key || ""))
      );
      if (!j) return;
      const q = (se = T.fields[j.key]) == null ? void 0 : se.value;
      if (typeof q != "string" || q.length < 18) return;
      const K = St(q);
      if (!K) return;
      const { birthKey: H, genderItem: Q } = wt(F);
      Y = !0;
      try {
        if (H && T.fields[H] && !T.fields[H].value && T.setControlData(H, K.birthDate, { skipVerify: !0, eventType: "derive" }), Q && T.fields[Q.key] && !T.fields[Q.key].value) {
          const ie = At(Q, K);
          ie && T.setControlData(Q.key, ie, { skipVerify: !0, eventType: "derive" });
        }
      } finally {
        Y = !1;
      }
    }
    function He(T, S) {
      if (!v.value.localDraft || !R) return;
      $ && clearTimeout($);
      const F = R, j = me(S);
      $ = setTimeout(() => {
        $ = null, F.save(T.collectFormData({ skipVerify: !0 }), j);
      }, 800);
    }
    async function Oe(T) {
      if (l && (l(), l = null), ye(), t.value = !1, y.value = 0, x.value = 0, I.value = !1, R = null, !T) {
        V.value = null, N.value = [];
        return;
      }
      const S = ee(T), F = new Pe(S, u.storageAdapter || X());
      V.value = F;
      let j = u.initialValues ? { ...u.initialValues } : {};
      if (v.value.localDraft && S.storageKey) {
        R = Tt({
          storageKey: S.storageKey,
          schemaVersion: S.version || "1.0.0"
        });
        const H = new Set(me(S).map((se) => se.key)), Q = R.load(H);
        Q && Object.keys(Q.values).length > 0 && (j = { ...Q.values, ...j }, I.value = !0);
      }
      let q;
      const K = () => {
        var H;
        if (Ue(F, S), te(F, S), He(F, S), pe.value && v.value.autoAdvanceSingle && be.value) {
          const Q = be.value.item, se = String(Q.type || ""), ie = (H = F.fields[Q.key]) == null ? void 0 : H.value;
          (se === "radioGroup" || se === "select") && ie && ie !== q && ne.value < ae.value.length - 1 && (q = ie, M && clearTimeout(M), M = setTimeout(() => {
            M = null, ne.value < ae.value.length - 1 && (x.value = ne.value + 1);
          }, 180));
        }
        g("change", {
          values: F.collectFormData({ skipVerify: !0 }),
          fields: { ...E }
        });
      };
      await F.init(j), F.on("afterChange", K), l = () => {
        F.off("afterChange", K), ye();
      }, te(F, S), t.value = !0;
    }
    ue(
      b,
      (T) => {
        Oe(T);
      },
      { immediate: !0 }
    ), je(() => {
      l && (l(), l = null);
    });
    const Ce = m(() => r.value === "step" && N.value.length > 1), pe = m(() => r.value === "single"), ae = m(() => {
      const T = [];
      for (const S of N.value)
        for (const F of S.items || []) {
          const j = E[F.key];
          j && j.visible === !1 || T.push({ groupKey: S.key, groupTitle: S.title || "", item: F });
        }
      return T;
    }), de = m(() => Math.min(y.value, Math.max(0, N.value.length - 1))), ne = m(
      () => Math.min(x.value, Math.max(0, ae.value.length - 1))
    ), be = m(() => ae.value[ne.value] || null), Ye = m(() => {
      if (pe.value) {
        const T = be.value;
        return T ? [
          {
            key: `${T.groupKey}__single_${T.item.key}`,
            title: T.groupTitle,
            items: [T.item]
          }
        ] : [];
      }
      return Ce.value ? [N.value[de.value]].filter(Boolean) : N.value;
    }), oe = m(
      () => A.value ? $t(N.value, E) : null
    ), De = m(
      () => u.submitText || d.value.submitText || (B.value ? "Submit Form" : "提交表单")
    );
    function $e(T) {
      var q;
      if (!T) return;
      if (pe.value) {
        const K = ae.value.findIndex((H) => H.item.key === T);
        K >= 0 && (x.value = K);
      } else if (Ce.value) {
        const K = N.value.findIndex((H) => (H.items || []).some((Q) => Q.key === T));
        K >= 0 && (y.value = K);
      }
      if (typeof document > "u") return;
      const S = _.value || document, F = S.querySelector(`[data-field-key="${T}"]`) || S.querySelector('[data-has-error="1"], .m-field-error');
      F && typeof F.scrollIntoView == "function" && F.scrollIntoView({ behavior: "smooth", block: "center" });
      const j = F == null ? void 0 : F.querySelector("input, textarea, select");
      (q = j == null ? void 0 : j.focus) == null || q.call(j, { preventScroll: !0 });
    }
    function Ge() {
      const T = be.value, S = V.value, F = b.value;
      if (T && S && F) {
        const j = S.validateField(T.item.key);
        if (te(S, F), !j) {
          $e(T.item.key);
          return;
        }
      }
      ne.value < ae.value.length - 1 ? x.value = ne.value + 1 : Ie();
    }
    async function Ve() {
      R == null || R.clear(), I.value = !1, await Le({});
    }
    function ze(T) {
      var j;
      const S = {};
      let F = null;
      for (const q of N.value)
        for (const K of q.items || []) {
          const H = (j = T.fields[K.key]) == null ? void 0 : j.errMsg;
          H && (S[K.key] = String(H), F || (F = K.key));
        }
      return { firstErrorKey: F, errors: S };
    }
    function We(T) {
      return T === !0 || T === "1" || T === 1 || T === "true";
    }
    function Je(T) {
      const S = String(T || "").trim();
      return B.value ? S && /^(I have read|I agree|Agree)/i.test(S) ? `Please accept "${S}"` : `Please read and accept ${S || "the agreement"}` : S && /^(我已|已)?阅读并同意/.test(S) ? `请先勾选「${S}」` : `请先阅读并同意${S || "相关协议"}`;
    }
    function xe() {
      var j;
      const T = V.value, S = b.value;
      if (!T || !S) return !1;
      let F = T.validateAll();
      for (const q of N.value)
        for (const K of q.items || []) {
          const H = T.fields[K.key];
          if (!(!H || H.visible === !1) && K.type === "agreement" && !H.errMsg && (typeof H.required == "boolean" ? H.required : K.required === !0 || Array.isArray(K.rules) && K.rules.some((se) => se.type === "required")) && !We(H.value)) {
            const se = Array.isArray(K.rules) ? (j = K.rules.find((ie) => ie.type === "required")) == null ? void 0 : j.message : "";
            H.errMsg = String(se || Je(K.label || "")), F = !1;
          }
        }
      if (te(T, S), !F) {
        const q = ze(T);
        g("validate-error", q), $e(q.firstErrorKey);
      }
      return F;
    }
    function Fe() {
      return V.value ? V.value.collectFormData({ skipVerify: !0 }) : {};
    }
    function Xe(T, S, F) {
      var j;
      (j = V.value) == null || j.setControlData(T, S, F);
    }
    async function Le(T) {
      const S = b.value;
      if (S) {
        if (T !== void 0) {
          const F = ee(S);
          l && (l(), l = null);
          const j = new Pe(F, u.storageAdapter || X());
          V.value = j;
          const q = () => {
            te(j, F), g("change", {
              values: j.collectFormData({ skipVerify: !0 }),
              fields: { ...E }
            });
          };
          await j.init({ ...T }), j.on("afterChange", q), l = () => j.off("afterChange", q), te(j, F), t.value = !0;
          return;
        }
        await Oe(S);
      }
    }
    function Ie() {
      u.submitting || w.value || xe() && (R == null || R.clear(), I.value = !1, g("submit", Fe()));
    }
    return i({
      validate: xe,
      getValues: Fe,
      setValue: Xe,
      reset: Le,
      focusField: $e,
      clearDraft: Ve,
      getCore: () => V.value
    }), (T, S) => {
      var F, j;
      return s(), c("div", {
        ref_key: "rootEl",
        ref: _,
        class: "apf-prism-form",
        "data-modern-skin": k.value,
        "data-container": o.value,
        "data-form-mode": r.value,
        style: we({ ...U.value, maxWidth: n.maxWidth })
      }, [
        (F = b.value) != null && F.title && o.value !== "embedded" ? (s(), c("div", Sn, [
          a(
            "div",
            wn,
            C(b.value.title),
            1
            /* TEXT */
          ),
          b.value.description ? (s(), c(
            "div",
            An,
            C(b.value.description),
            1
            /* TEXT */
          )) : O("v-if", !0)
        ])) : O("v-if", !0),
        t.value && I.value ? (s(), c("div", xn, [
          a(
            "span",
            null,
            C(B.value ? "Restored your unfinished local draft" : "已为你恢复上次未提交草稿"),
            1
            /* TEXT */
          ),
          a(
            "button",
            {
              type: "button",
              class: "apf-prism-form__draft-clear",
              onClick: Ve
            },
            C(B.value ? "Clear" : "清空重填"),
            1
            /* TEXT */
          )
        ])) : O("v-if", !0),
        t.value && oe.value && oe.value.total > 0 ? (s(), c("div", In, [
          a("div", Mn, [
            B.value ? (s(), c("span", On, [
              S[4] || (S[4] = re(
                " Progress ",
                -1
                /* CACHED */
              )),
              a(
                "strong",
                null,
                C(oe.value.percent) + "%",
                1
                /* TEXT */
              ),
              re(
                " (Required " + C(oe.value.requiredFilled) + "/" + C(oe.value.requiredTotal) + ") ",
                1
                /* TEXT */
              )
            ])) : (s(), c("span", Dn, [
              S[5] || (S[5] = re(
                " 填写进度 ",
                -1
                /* CACHED */
              )),
              a(
                "strong",
                null,
                C(oe.value.percent) + "%",
                1
                /* TEXT */
              ),
              re(
                "（必填 " + C(oe.value.requiredFilled) + "/" + C(oe.value.requiredTotal) + "） ",
                1
                /* TEXT */
              )
            ])),
            oe.value.firstMissingRequiredKey ? (s(), c(
              "button",
              {
                key: 2,
                type: "button",
                class: "apf-prism-form__jump",
                onClick: S[0] || (S[0] = (q) => $e(oe.value.firstMissingRequiredKey))
              },
              C(B.value ? "Next required ›" : "定位未填 ›"),
              1
              /* TEXT */
            )) : O("v-if", !0)
          ]),
          a("div", Vn, [
            a(
              "div",
              {
                class: "apf-prism-form__bar-fill",
                style: we({ width: `${oe.value.percent}%` })
              },
              null,
              4
              /* STYLE */
            )
          ])
        ])) : O("v-if", !0),
        t.value && Ce.value ? (s(), c("div", Fn, [
          (s(!0), c(
            J,
            null,
            le(N.value, (q, K) => (s(), c("button", {
              key: q.key || K,
              type: "button",
              class: G(["apf-prism-form__step-pill", { "is-active": de.value === K }]),
              onClick: (H) => y.value = K
            }, C(K + 1) + ". " + C(q.title || (B.value ? `Step ${K + 1}` : `第${K + 1}步`)), 11, Ln))),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : O("v-if", !0),
        t.value && pe.value && ae.value.length > 0 ? (s(), c("div", Pn, [
          a(
            "span",
            null,
            C(((j = be.value) == null ? void 0 : j.groupTitle) || (B.value ? "Question" : "当前填写项")),
            1
            /* TEXT */
          ),
          a(
            "strong",
            Rn,
            C(ne.value + 1) + " / " + C(ae.value.length),
            1
            /* TEXT */
          )
        ])) : O("v-if", !0),
        t.value && V.value ? (s(), he($n, ot({
          key: 5,
          groups: Ye.value,
          fields: E,
          "form-core": V.value,
          "custom-controls": n.customControls,
          "host-handlers": n.hostHandlers
        }, fe(h)), {
          footer: ke(() => [
            pe.value && ae.value.length > 0 ? (s(), c("div", En, [
              a("button", {
                type: "button",
                class: "apf-prism-form__step-btn",
                disabled: ne.value <= 0,
                onClick: S[1] || (S[1] = (q) => x.value = Math.max(0, ne.value - 1))
              }, C(B.value ? "Previous" : "上一步"), 9, Nn),
              a(
                "span",
                jn,
                C(ne.value + 1) + " / " + C(ae.value.length),
                1
                /* TEXT */
              ),
              a("button", {
                type: "button",
                class: "apf-prism-form__step-btn is-primary",
                disabled: n.submitting,
                onClick: Ge
              }, C(ne.value < ae.value.length - 1 ? B.value ? "Next" : "下一项" : n.submitting ? B.value ? "Submitting…" : "提交中…" : De.value), 9, Bn)
            ])) : Ce.value ? (s(), c("div", Kn, [
              a("button", {
                type: "button",
                class: "apf-prism-form__step-btn",
                disabled: de.value <= 0,
                onClick: S[2] || (S[2] = (q) => y.value = Math.max(0, de.value - 1))
              }, C(B.value ? "Previous" : "上一步"), 9, qn),
              a(
                "span",
                Un,
                C(de.value + 1) + " / " + C(N.value.length),
                1
                /* TEXT */
              ),
              a("button", {
                type: "button",
                class: "apf-prism-form__step-btn is-primary",
                disabled: de.value >= N.value.length - 1,
                onClick: S[3] || (S[3] = (q) => y.value = Math.min(N.value.length - 1, de.value + 1))
              }, C(B.value ? "Next" : "下一步"), 9, Hn)
            ])) : O("v-if", !0),
            Ee(T.$slots, "footer", {
              submit: Ie,
              validate: xe,
              submitting: n.submitting
            }, () => [
              n.showSubmit && !w.value && !pe.value ? (s(), c("div", Yn, [
                a("button", {
                  type: "button",
                  class: "apf-prism-form__submit",
                  disabled: n.submitting,
                  onClick: Ie
                }, C(n.submitting ? B.value ? "Submitting…" : "提交中…" : De.value), 9, Gn)
              ])) : O("v-if", !0)
            ], !0)
          ]),
          _: 3
          /* FORWARDED */
        }, 16, ["groups", "fields", "form-core", "custom-controls", "host-handlers"])) : O("v-if", !0)
      ], 12, Tn);
    };
  }
}), to = /* @__PURE__ */ W(zn, [["__scopeId", "data-v-7b0f31a7"]]);
function lo(n, i, e) {
  const u = Be(n, void 0, e), g = Ne({
    groups: u.groups,
    fields: {}
  });
  function b() {
    const o = {};
    for (const r of Object.keys(i.fields))
      o[r] = { ...i.fields[r] };
    Object.assign(g.fields, o);
  }
  function d() {
    b();
    const o = {};
    for (const r of Object.keys(i.fields))
      o[r] = i.fields[r];
    u.update(o), g.groups.splice(0, g.groups.length, ...u.groups);
  }
  i.on("afterChange", d);
  function k() {
    i.off("afterChange", d);
  }
  st() && je(k), b();
  const f = {};
  for (const o of Object.keys(i.fields))
    f[o] = i.fields[o];
  return u.update(f), g.groups = u.groups, { groups: g.groups, fields: g.fields, formCore: i, destroy: k };
}
export {
  bn as FormGroup,
  qe as FormItem,
  $n as FormRender,
  to as PrismForm,
  oo as createFetchHostHandlers,
  io as setTaskHandlers,
  lo as useFormRender
};
