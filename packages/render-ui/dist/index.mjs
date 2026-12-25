import { defineComponent as ze, inject as ee, computed as p, unref as te, ref as E, watch as Re, openBlock as o, createBlock as be, Teleport as Qt, createElementBlock as u, withModifiers as ye, createElementVNode as d, toDisplayString as y, createCommentVNode as b, renderSlot as Rn, createVNode as nt, Transition as Pn, withCtx as qe, normalizeClass as V, Fragment as A, renderList as X, createTextVNode as ge, nextTick as Kn, onBeforeUnmount as Na, normalizeStyle as Va, resolveDynamicComponent as ja, withDirectives as On, vShow as Un } from "vue";
const Vn = {
  skins: [
    "warm-paper",
    "bank-navy",
    "tdesign",
    "clean-outline",
    "fin-minimal",
    "dark-obsidian",
    "bank-card"
  ],
  unifiedSkins: [
    "warm-paper",
    "bank-navy",
    "tdesign",
    "clean-outline",
    "fin-minimal",
    "dark-obsidian"
  ],
  containers: ["inline", "sheet", "center", "full", "embedded"],
  formModes: ["flat", "collapsible", "step", "single"],
  labelAligns: ["top", "left"],
  fillModes: ["manual", "cognitive"],
  densities: ["comfortable", "compact"]
}, Lo = [
  { id: "default", label: "金融蓝", brandColor: "#0F52BA", brandSoft: "#EEF4FF" },
  { id: "bank-red", label: "银行红", brandColor: "#C81E32", brandSoft: "#FEF2F2" },
  { id: "gov-navy", label: "政务深蓝", brandColor: "#1E3A8A", brandSoft: "#EFF6FF" },
  { id: "emerald", label: "普惠青绿", brandColor: "#047857", brandSoft: "#ECFDF5" }
], ie = {
  "fin-minimal": {
    id: "fin-minimal",
    name: "A · 现代金融极简风",
    shortName: "A 金融极简",
    tagline: "大留白、微标签上置、零折行、呼吸感卡片与底部抽屉",
    inspiration: "Apple HIG Inset Grouped + Stripe / Wise",
    defaultLabelAlign: "top",
    vars: {
      "--fs-page-bg": "#F5F6FA",
      "--fs-card-bg": "#FFFFFF",
      "--fs-card-radius": "16px",
      "--fs-card-border": "1px solid rgba(15, 23, 42, 0.06)",
      "--fs-card-shadow": "0 2px 12px rgba(15, 23, 42, 0.035)",
      "--fs-brand": "#0F52BA",
      "--fs-brand-soft": "#EEF4FF",
      "--fs-brand-ring": "rgba(15, 82, 186, 0.14)",
      "--fs-error": "#DC2626",
      "--fs-error-soft": "#FEF2F2",
      "--fs-warning": "#D97706",
      "--fs-warning-soft": "#FFFBEB",
      "--fs-success": "#059669",
      "--fs-success-soft": "#ECFDF5",
      "--fs-text": "#0F172A",
      "--fs-text-sub": "#475569",
      "--fs-text-muted": "#94A3B8",
      "--fs-divider": "rgba(15, 23, 42, 0.07)",
      "--fs-input-bg": "transparent",
      "--fs-input-border": "transparent",
      "--fs-input-radius": "0px",
      "--fs-field-py": "14px"
    }
  },
  "clean-outline": {
    id: "clean-outline",
    name: "B · 极简线框高效风",
    shortName: "B 极简线框",
    tagline: "独立细框输入域 + 聚焦蓝环，高信息密度，PC/移动一致",
    inspiration: "Stripe Elements + shadcn / Linear",
    defaultLabelAlign: "top",
    vars: {
      "--fs-page-bg": "#F8FAFC",
      "--fs-card-bg": "#FFFFFF",
      "--fs-card-radius": "12px",
      "--fs-card-border": "1px solid #E2E8F0",
      "--fs-card-shadow": "0 1px 2px rgba(15, 23, 42, 0.04)",
      "--fs-brand": "#2563EB",
      "--fs-brand-soft": "#EFF6FF",
      "--fs-brand-ring": "rgba(37, 99, 235, 0.16)",
      "--fs-error": "#DC2626",
      "--fs-error-soft": "#FEF2F2",
      "--fs-warning": "#D97706",
      "--fs-warning-soft": "#FFFBEB",
      "--fs-success": "#059669",
      "--fs-success-soft": "#ECFDF5",
      "--fs-text": "#09090B",
      "--fs-text-sub": "#3F3F46",
      "--fs-text-muted": "#A1A1AA",
      "--fs-divider": "#F1F5F9",
      "--fs-input-bg": "#FFFFFF",
      "--fs-input-border": "#CBD5E1",
      "--fs-input-radius": "8px",
      "--fs-field-py": "10px"
    }
  },
  "bank-card": {
    id: "bank-card",
    name: "C · 国民银行卡片风",
    shortName: "C 国民银行",
    tagline: "左粗标右对齐、安全加密信任背书、大触控热区、零学习成本",
    inspiration: "Vant 4 Inset + 招行 / 支付宝金融表单",
    defaultLabelAlign: "left",
    showTrustBar: !0,
    vars: {
      "--fs-page-bg": "#F4F5F7",
      "--fs-card-bg": "#FFFFFF",
      "--fs-card-radius": "14px",
      "--fs-card-border": "1px solid rgba(0, 0, 0, 0.04)",
      "--fs-card-shadow": "0 2px 8px rgba(0, 0, 0, 0.03)",
      "--fs-brand": "#1677FF",
      "--fs-brand-soft": "#E6F4FF",
      "--fs-brand-ring": "rgba(22, 119, 255, 0.15)",
      "--fs-error": "#FF4D4F",
      "--fs-error-soft": "#FFF2F0",
      "--fs-warning": "#FA8C16",
      "--fs-warning-soft": "#FFF7E6",
      "--fs-success": "#00B578",
      "--fs-success-soft": "#E8FFF3",
      "--fs-text": "#111827",
      "--fs-text-sub": "#4B5563",
      "--fs-text-muted": "#9CA3AF",
      "--fs-divider": "#F0F1F3",
      "--fs-input-bg": "transparent",
      "--fs-input-border": "transparent",
      "--fs-input-radius": "0px",
      "--fs-field-py": "14px"
    }
  },
  "warm-paper": {
    id: "warm-paper",
    name: "暖纸言笺",
    shortName: "暖纸言笺",
    tagline: "克制暖纸与墨色质感，适合通用场景与长表核对",
    inspiration: "Editorial Paper + AgentPrismForm Default",
    defaultLabelAlign: "top",
    vars: {
      "--fs-page-bg": "#F7F6F2",
      "--fs-card-bg": "#FFFFFF",
      "--fs-card-radius": "16px",
      "--fs-card-border": "1px solid #E6E1D6",
      "--fs-card-shadow": "0 2px 10px rgba(24, 22, 19, 0.035)",
      "--fs-brand": "#181613",
      "--fs-brand-soft": "#F0F4FF",
      "--fs-brand-ring": "rgba(35, 71, 166, 0.16)",
      "--fs-error": "#DC2626",
      "--fs-error-soft": "#FEF2F2",
      "--fs-warning": "#B45309",
      "--fs-warning-soft": "#FFFBEB",
      "--fs-success": "#0D6E52",
      "--fs-success-soft": "#EEFAF4",
      "--fs-text": "#181613",
      "--fs-text-sub": "#3F3B36",
      "--fs-text-muted": "#78716C",
      "--fs-divider": "#ECE7DC",
      "--fs-input-bg": "#FFFFFF",
      "--fs-input-border": "#D4CDC0",
      "--fs-input-radius": "10px",
      "--fs-field-py": "13px"
    }
  },
  "bank-navy": {
    id: "bank-navy",
    name: "银行深蓝",
    shortName: "银行深蓝",
    tagline: "金融授信与政务高频风格，沉稳深海蓝主色配清爽灰白底",
    inspiration: "Institutional Banking + Trust Header",
    defaultLabelAlign: "left",
    showTrustBar: !0,
    vars: {
      "--fs-page-bg": "#F2F5FA",
      "--fs-card-bg": "#FFFFFF",
      "--fs-card-radius": "14px",
      "--fs-card-border": "1px solid #DDE5F0",
      "--fs-card-shadow": "0 2px 10px rgba(15, 31, 56, 0.04)",
      "--fs-brand": "#163B72",
      "--fs-brand-soft": "#EDF4FF",
      "--fs-brand-ring": "rgba(22, 59, 114, 0.16)",
      "--fs-error": "#C02626",
      "--fs-error-soft": "#FEF2F2",
      "--fs-warning": "#B45309",
      "--fs-warning-soft": "#FFFBEB",
      "--fs-success": "#0A7A5A",
      "--fs-success-soft": "#EBFAF4",
      "--fs-text": "#0F1F38",
      "--fs-text-sub": "#334866",
      "--fs-text-muted": "#64748B",
      "--fs-divider": "#E6EDF6",
      "--fs-input-bg": "#FFFFFF",
      "--fs-input-border": "#C5D2E4",
      "--fs-input-radius": "8px",
      "--fs-field-py": "13px"
    }
  },
  tdesign: {
    id: "tdesign",
    name: "TDesign 蓝",
    shortName: "TDesign 蓝",
    tagline: "对齐微信/企微生态与 TDesign 视觉语言，腾讯蓝高亮与标准圆角",
    inspiration: "Tencent TDesign Mobile",
    defaultLabelAlign: "left",
    vars: {
      "--fs-page-bg": "#F3F4F7",
      "--fs-card-bg": "#FFFFFF",
      "--fs-card-radius": "12px",
      "--fs-card-border": "1px solid #E5E6EB",
      "--fs-card-shadow": "0 1px 4px rgba(31, 35, 41, 0.03)",
      "--fs-brand": "#0052D9",
      "--fs-brand-soft": "#F2F6FF",
      "--fs-brand-ring": "rgba(0, 82, 217, 0.16)",
      "--fs-error": "#D54941",
      "--fs-error-soft": "#FFF0ED",
      "--fs-warning": "#E37318",
      "--fs-warning-soft": "#FFF1E9",
      "--fs-success": "#00A870",
      "--fs-success-soft": "#E8F8F2",
      "--fs-text": "#1F2329",
      "--fs-text-sub": "#4E5969",
      "--fs-text-muted": "#86909C",
      "--fs-divider": "#ECEEF2",
      "--fs-input-bg": "#FFFFFF",
      "--fs-input-border": "#C9CDD4",
      "--fs-input-radius": "8px",
      "--fs-field-py": "12px"
    }
  },
  "dark-obsidian": {
    id: "dark-obsidian",
    name: "暗夜黑曜",
    shortName: "暗夜黑曜",
    tagline: "深色模式与开发者/极客宿主原生融合，低眩光高对比",
    inspiration: "Obsidian Dark Surface",
    defaultLabelAlign: "top",
    vars: {
      "--fs-page-bg": "#121316",
      "--fs-card-bg": "#1B1D22",
      "--fs-card-radius": "16px",
      "--fs-card-border": "1px solid #2D3139",
      "--fs-card-shadow": "0 4px 16px rgba(0, 0, 0, 0.35)",
      "--fs-brand": "#60A5FA",
      "--fs-brand-soft": "rgba(96, 165, 250, 0.14)",
      "--fs-brand-ring": "rgba(96, 165, 250, 0.28)",
      "--fs-error": "#F87171",
      "--fs-error-soft": "rgba(248, 113, 113, 0.14)",
      "--fs-warning": "#FBBF24",
      "--fs-warning-soft": "rgba(251, 191, 36, 0.14)",
      "--fs-success": "#34D399",
      "--fs-success-soft": "rgba(16, 185, 129, 0.14)",
      "--fs-text": "#F3F4F6",
      "--fs-text-sub": "#D1D5DB",
      "--fs-text-muted": "#9CA3AF",
      "--fs-divider": "#262A32",
      "--fs-input-bg": "#22252B",
      "--fs-input-border": "#3F4552",
      "--fs-input-radius": "9px",
      "--fs-field-py": "13px"
    }
  }
}, No = [
  ie["fin-minimal"],
  ie["clean-outline"],
  ie["bank-card"]
], Bo = [
  ie["warm-paper"],
  ie["bank-navy"],
  ie.tdesign,
  ie["clean-outline"],
  ie["fin-minimal"],
  ie["dark-obsidian"]
];
function Ro(t) {
  const e = String(t || "").trim().toLowerCase();
  return Vn.skins.includes(e) ? e : "fin-minimal";
}
function Ba(t, e) {
  const n = t.trim().match(/^#([0-9a-fA-F]{6})$/);
  if (!n) return `rgba(15, 82, 186, ${e})`;
  const r = parseInt(n[1], 16), i = r >> 16 & 255, c = r >> 8 & 255, f = r & 255;
  return `rgba(${i}, ${c}, ${f}, ${e})`;
}
function jn(t, e) {
  const r = { ...(ie[t] || ie["fin-minimal"]).vars };
  if (!e) return r;
  if (e.brandColor && e.brandColor.trim()) {
    const i = e.brandColor.trim();
    r["--fs-brand"] = i, r["--fs-brand-soft"] = e.brandSoft || Ba(i, 0.09), r["--fs-brand-ring"] = Ba(i, 0.16);
  } else e.brandSoft && (r["--fs-brand-soft"] = e.brandSoft);
  return e.cardRadius && (r["--fs-card-radius"] = e.cardRadius), e.density === "compact" ? r["--fs-field-py"] = "9px" : e.density === "comfortable" && (r["--fs-field-py"] = "15px"), r;
}
function qn(t, e) {
  return typeof (e == null ? void 0 : e.showTrustBar) == "boolean" ? e.showTrustBar : !!(ie[t] || ie["fin-minimal"]).showTrustBar;
}
function qa(t) {
  return t === !0 ? !0 : Array.isArray(t) ? t.length > 0 : t && typeof t == "object" ? Object.values(t).some(
    (e) => e != null && String(e).trim() !== ""
  ) : typeof t == "string" ? t.trim() !== "" : typeof t == "number" ? Number.isFinite(t) : !1;
}
function Po(t, e) {
  let n = 0, r = 0, i = 0, c = 0;
  const f = [], g = [];
  for (const h of t || []) {
    let _ = 0, C = 0, m = 0, N = 0;
    const z = [];
    for (const Q of h.items || []) {
      const w = e == null ? void 0 : e[Q.key];
      if (w && w.visible === !1) continue;
      _ += 1, n += 1;
      const B = qa(w == null ? void 0 : w.value);
      B && (C += 1, r += 1), (typeof (w == null ? void 0 : w.required) == "boolean" ? w.required : Q.required === !0 || Array.isArray(Q.rules) && Q.rules.some((O) => (O == null ? void 0 : O.type) === "required")) && (m += 1, i += 1, B ? (N += 1, c += 1) : (z.push(Q.key), f.push(Q.key)));
    }
    g.push({
      groupKey: h.key,
      title: h.title || h.key,
      total: _,
      filled: C,
      requiredTotal: m,
      requiredFilled: N,
      missingRequiredKeys: z
    });
  }
  const S = n > 0 ? Math.round(r / n * 100) : 0;
  return {
    total: n,
    filled: r,
    percent: S,
    requiredTotal: i,
    requiredFilled: c,
    missingRequiredKeys: f,
    firstMissingRequiredKey: f[0] || null,
    groups: g
  };
}
function zn(t, e) {
  const n = String(t ?? "").trim();
  if (!n || !/^-?\d+(\.\d+)?$/.test(n)) return "";
  const r = Number(n);
  if (!Number.isFinite(r) || r <= 0) return "";
  const i = String(e || "");
  if (!/金额|额度|收入|资产|负债|流水|租金|年薪|月薪|估值|房价|贷款|元/.test(i)) return "";
  const f = r.toLocaleString("zh-CN", { maximumFractionDigits: 2 });
  if (/万元/.test(i))
    return `约 ${f} 万元`;
  if (r >= 1e4) {
    const g = (r / 1e4).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
    return `千分位：${f}（约 ${g} 万）`;
  }
  return `千分位：${f}`;
}
function Ye(t) {
  const e = String(t || "").trim().toLowerCase();
  return e === "en" || e.startsWith("en-") || e.startsWith("en_") ? "en-US" : "zh-CN";
}
const Yn = {
  cancel: "取消",
  confirm: "确认",
  close: "关闭",
  clear: "清空",
  delete: "删除",
  done: "完成",
  searchPlaceholder: "输入关键词快速筛选…",
  inputPlaceholder: "请输入",
  selectPlaceholder: "请选择",
  selectAddressPlaceholder: "请选择省市区",
  selectRegionTitle: "请选择地区",
  searchInputPlaceholder: "请输入关键词搜索",
  verifyCodePlaceholder: "请输入验证码",
  verifyCodeLabel: "短信验证码",
  verifyCodeButton: "获取验证码",
  loadingOptions: "加载选项中…",
  noOptions: "暂无可选项",
  loadingRegion: "加载下级地区中…",
  regionLoadFailed: "加载下级地区失败，可点击重试",
  searching: "联想检索中…",
  defaultGroupTitle: "表单分组",
  trustBarText: "信息采用银行级加密传输，仅用于本次业务审核",
  groupErrorBadge: (t) => `${t} 项待完善`,
  systemKeyboard: "系统键盘",
  switchToSoftKeyboard: "切软键盘",
  switchToSoftKeyboardTitle: "切换回内置安全软键盘",
  keyboardTapHint: "点击下方按键输入",
  keyboardTitleIdcard: "身份证安全数字键盘",
  keyboardBadgeIdcard: "身份证键盘 · X",
  keyboardTitleDigit: "金额 / 小数数字键盘",
  keyboardBadgeDigit: "小数键盘 · .",
  keyboardTitleNumber: "纯数字安全键盘",
  keyboardBadgeNumber: "纯数字键盘",
  keyboardTitleDefault: "标准键盘",
  keyboardHintWithSystem: (t) => `${t}（点击可切系统键盘）`,
  signatureTitle: "电子手写签名",
  signatureConfirm: "确认签署",
  signatureHint: "请在下方签名区内使用手指或鼠标正楷签署本人姓名",
  signatureWatermark: "签名区",
  signatureClear: "重写签名",
  signatureReadyTip: "已书写，点击右上角「确认签署」回写表单",
  signatureEmptyTip: "请先书写签名",
  signatureDoneName: "已手写电子签名",
  signatureAltPreview: "电子签名预览",
  signatureAltSigned: "已签署签名",
  taskGoDefault: "去办理",
  taskGoSignature: "去签名",
  taskGoMap: "去选点",
  taskCompleted: "已完成",
  agreementDetailTitle: "协议详情",
  agreementDefaultText: "请阅读并同意相关协议",
  agreementChecked: "已阅读并同意",
  agreementUnchecked: "未勾选",
  dateStart: "开始日期",
  dateEnd: "结束日期",
  dateTo: "至",
  dateLongTerm: "长期",
  dateLongTermValue: "长期",
  dateRangeBounds: (t, e) => `可选范围：${t} ～ ${e}`,
  dateUnlimited: "不限",
  dateYearHead: "年",
  dateMonthHead: "月",
  dateDayHead: "日",
  dateYearOption: (t) => `${t}年`,
  dateMonthOption: (t) => `${t}月`,
  dateDayOption: (t) => `${t}日`,
  datePlaceholderDay: "请选择日期",
  datePlaceholderMonth: "请选择年月",
  datePlaceholderYear: "请选择年份",
  uploadImageAlt: "已上传",
  uploadAddText: "上传资料",
  uploadLightboxAlt: "图片预览",
  uploadFileAdd: (t) => `+ 选择附件（单文件 ≤ ${t}MB）`,
  uploadGuardFallback: "文件不符合上传要求",
  switchOn: "已开启",
  switchOff: "未开启",
  mapPicker: "地图选点",
  minSelectError: (t) => `至少需选择 ${t} 项`,
  maxSelectError: (t) => `最多只能选择 ${t} 项`,
  listEmpty: "暂无条目，点击下方按钮添加",
  listItemTitle: (t) => `第 ${t} 项`,
  listAddDefault: "+ 添加一条",
  listMinError: (t, e) => `请至少填写 ${t} 条${e || "记录"}`,
  listSubRequired: (t) => `请完善${t}`,
  listSubRegex: (t) => `${t}格式有误`,
  listSubDuplicate: (t, e) => `${t}不能与第 ${e} 项重复`,
  reviewEmpty: "未填写",
  reviewNotUploaded: "未上传",
  reviewNoItems: "暂无条目",
  reviewReveal: "查看原文",
  reviewHide: "隐藏脱敏",
  fallbackControl: (t) => `扩展控件 (${t})`,
  valIdcardFormat: "请输入18位有效身份证号",
  valIdcardBirthInvalid: "身份证出生日期不合法",
  valIdcardBirthNonexistent: "身份证出生日期不存在",
  valIdcardChecksum: "身份证校验位不正确，请核对末位数字或X",
  valBankCardLength: "请输入15至19位有效银行卡号",
  valBankCardLuhn: "银行卡号校验未通过，请核对卡号是否输错",
  valMobileInvalid: "请输入11位有效中国大陆手机号",
  valMobileRequiredBeforeCode: "请先填写有效的手机号再获取验证码",
  valNumberInvalid: "请输入有效数值",
  valNumberNegative: "数值不能为负数",
  valNumberMin: (t) => `数值不能小于 ${t}`,
  valNumberMax: (t) => `数值不能大于 ${t}`,
  valDateBeforeMin: (t) => `开始日期不能早于 ${t}`,
  valDateNoLongTerm: "该日期区间不支持长期有效",
  valDateAfterMax: (t) => `结束日期不能晚于 ${t}`,
  valDateEndBeforeStart: "结束日期不能早于开始日期",
  valFileSizeExceeded: (t) => `单个文件不能超过 ${t}MB`,
  valFileTypeNotAllowed: (t) => `仅支持以下格式：${t}`
}, Gn = {
  cancel: "Cancel",
  confirm: "Confirm",
  close: "Close",
  clear: "Clear",
  delete: "Remove",
  done: "Done",
  searchPlaceholder: "Filter options…",
  inputPlaceholder: "Enter value",
  selectPlaceholder: "Select",
  selectAddressPlaceholder: "Select region",
  selectRegionTitle: "Select Region",
  searchInputPlaceholder: "Type keyword to search",
  verifyCodePlaceholder: "Enter code",
  verifyCodeLabel: "Verification Code",
  verifyCodeButton: "Send Code",
  loadingOptions: "Loading options…",
  noOptions: "No options available",
  loadingRegion: "Loading sub-regions…",
  regionLoadFailed: "Failed to load regions. Tap to retry.",
  searching: "Searching…",
  defaultGroupTitle: "Section",
  trustBarText: "Encrypted end-to-end for verification only",
  groupErrorBadge: (t) => `${t} issue${t > 1 ? "s" : ""}`,
  systemKeyboard: "System KB",
  switchToSoftKeyboard: "Keypad",
  switchToSoftKeyboardTitle: "Switch to built-in secure keypad",
  keyboardTapHint: "Tap keys below to enter",
  keyboardTitleIdcard: "Secure ID Keypad",
  keyboardBadgeIdcard: "ID Keypad · X",
  keyboardTitleDigit: "Decimal Keypad",
  keyboardBadgeDigit: "Decimal · .",
  keyboardTitleNumber: "Secure Numeric Keypad",
  keyboardBadgeNumber: "Numeric Keypad",
  keyboardTitleDefault: "Standard Keyboard",
  keyboardHintWithSystem: (t) => `${t} (tap for system keyboard)`,
  signatureTitle: "Electronic Signature",
  signatureConfirm: "Sign & Save",
  signatureHint: "Sign your full name in the box below using finger or mouse",
  signatureWatermark: "Sign Here",
  signatureClear: "Clear",
  signatureReadyTip: 'Signed — tap "Sign & Save" to apply',
  signatureEmptyTip: "Please draw your signature first",
  signatureDoneName: "Signed Electronically",
  signatureAltPreview: "Signature preview",
  signatureAltSigned: "Signed signature",
  taskGoDefault: "Start",
  taskGoSignature: "Sign",
  taskGoMap: "Pick Location",
  taskCompleted: "Completed",
  agreementDetailTitle: "Agreement Details",
  agreementDefaultText: "Please read and accept the agreement",
  agreementChecked: "Accepted",
  agreementUnchecked: "Not accepted",
  dateStart: "Start Date",
  dateEnd: "End Date",
  dateTo: "to",
  dateLongTerm: "Long-term",
  dateLongTermValue: "long_term",
  dateRangeBounds: (t, e) => `Range: ${t} – ${e}`,
  dateUnlimited: "Any",
  dateYearHead: "Year",
  dateMonthHead: "Month",
  dateDayHead: "Day",
  dateYearOption: (t) => `${t}`,
  dateMonthOption: (t) => String(t).padStart(2, "0"),
  dateDayOption: (t) => String(t).padStart(2, "0"),
  datePlaceholderDay: "Select date",
  datePlaceholderMonth: "Select month",
  datePlaceholderYear: "Select year",
  uploadImageAlt: "Uploaded",
  uploadAddText: "Upload",
  uploadLightboxAlt: "Image preview",
  uploadFileAdd: (t) => `+ Attach File (≤ ${t}MB each)`,
  uploadGuardFallback: "File does not meet upload requirements",
  switchOn: "On",
  switchOff: "Off",
  mapPicker: "Map Pin",
  minSelectError: (t) => `Select at least ${t} option${t > 1 ? "s" : ""}`,
  maxSelectError: (t) => `Select at most ${t} option${t > 1 ? "s" : ""}`,
  listEmpty: "No items yet. Tap the button below to add one.",
  listItemTitle: (t) => `Item #${t}`,
  listAddDefault: "+ Add Item",
  listMinError: (t, e) => `Please add at least ${t} ${e || "entry"}`,
  listSubRequired: (t) => `Please complete ${t}`,
  listSubRegex: (t) => `Invalid format for ${t}`,
  listSubDuplicate: (t, e) => `${t} duplicates item #${e}`,
  reviewEmpty: "Not provided",
  reviewNotUploaded: "Not uploaded",
  reviewNoItems: "No items",
  reviewReveal: "Show",
  reviewHide: "Mask",
  fallbackControl: (t) => `Custom Control (${t})`,
  valIdcardFormat: "Please enter a valid 18-digit ID number",
  valIdcardBirthInvalid: "Invalid birth date in ID number",
  valIdcardBirthNonexistent: "Non-existent calendar date in ID number",
  valIdcardChecksum: "ID checksum mismatch — please check the last character",
  valBankCardLength: "Please enter a valid 15–19 digit card number",
  valBankCardLuhn: "Card number failed Luhn check — please verify digits",
  valMobileInvalid: "Please enter a valid phone number",
  valMobileRequiredBeforeCode: "Please enter a valid phone number before requesting a code",
  valNumberInvalid: "Please enter a valid number",
  valNumberNegative: "Value cannot be negative",
  valNumberMin: (t) => `Value must be at least ${t}`,
  valNumberMax: (t) => `Value must be at most ${t}`,
  valDateBeforeMin: (t) => `Start date cannot be earlier than ${t}`,
  valDateNoLongTerm: "Long-term option is not allowed for this field",
  valDateAfterMax: (t) => `End date cannot be later than ${t}`,
  valDateEndBeforeStart: "End date cannot be earlier than start date",
  valFileSizeExceeded: (t) => `Each file must be under ${t}MB`,
  valFileTypeNotAllowed: (t) => `Allowed formats: ${t}`
};
function ue(t) {
  return Ye(t) === "en-US" ? Gn : Yn;
}
function Hn(t, e) {
  var i;
  if (!t || !e) return null;
  if (e.key && t[e.key]) return t[e.key];
  if (e.type && t[e.type]) return t[e.type];
  const n = typeof e.render == "string" ? e.render : "";
  if (n && t[n]) return t[n];
  const r = typeof ((i = e.props) == null ? void 0 : i.customControl) == "string" ? e.props.customControl : "";
  return r && t[r] ? t[r] : null;
}
function Wn(t) {
  var i;
  if (!t) return "text";
  const e = String(t.type || "").toLowerCase(), n = String(((i = t.props) == null ? void 0 : i.keyboardType) || "").toLowerCase(), r = String(t.key || "").toLowerCase();
  return e === "idcard" || n === "idcard" ? "idcard" : n === "digit" || e === "number" ? "digit" : e === "phone" || e === "bankcard" || e === "verifycode" || n === "number" ? "number" : /id_?card|cert_?no/.test(r) && e === "input" ? "idcard" : "text";
}
function Xn(t, e = "auto") {
  return t === "text" || e === "native-only" ? !1 : e === "always-custom" ? !0 : t === "idcard";
}
function za(t, e) {
  const n = ue(e);
  switch (t) {
    case "idcard":
      return { title: n.keyboardTitleIdcard, badge: n.keyboardBadgeIdcard, extraKey: "X" };
    case "digit":
      return { title: n.keyboardTitleDigit, badge: n.keyboardBadgeDigit, extraKey: "." };
    case "number":
      return { title: n.keyboardTitleNumber, badge: n.keyboardBadgeNumber, extraKey: "" };
    default:
      return { title: n.keyboardTitleDefault, badge: "", extraKey: "" };
  }
}
function Ra(t, e, n) {
  const r = String(t ?? ""), i = typeof (n == null ? void 0 : n.maxlength) == "number" && n.maxlength > 0 ? n.maxlength : void 0;
  if (e === "idcard") {
    const c = r.replace(/[^0-9xX]/g, "").toUpperCase();
    let f = "";
    for (let g = 0; g < c.length; g++) {
      const S = c[g];
      if (S === "X" ? f.length === 17 && (f += "X") : f += S, f.length >= (i ?? 18)) break;
    }
    return f;
  }
  if (e === "number") {
    let f = (i === 11 ? r.replace(/^[\s(（]*(\+86|0086)[\s)）-]*/i, "") : r).replace(/\D/g, "");
    return i === 11 && f.length === 13 && f.startsWith("86") && /^1[3-9]\d{9}$/.test(f.slice(2)) && (f = f.slice(2)), i ? f.slice(0, i) : f;
  }
  if (e === "digit") {
    const c = typeof (n == null ? void 0 : n.decimalPlaces) == "number" ? n.decimalPlaces : 2;
    let f = r.replace(/[^0-9.]/g, "");
    f.startsWith(".") && (f = `0${f}`);
    const g = f.indexOf(".");
    if (g >= 0) {
      const S = f.slice(0, g), h = f.slice(g + 1).replace(/\./g, "").slice(0, Math.max(0, c));
      f = `${S}.${h}`;
    }
    return i ? f.slice(0, i) : f;
  }
  return i ? r.slice(0, i) : r;
}
function Pa(t, e) {
  const n = String(t ?? "").trim();
  if (!n || !e) return n;
  const r = String(e.type || "").toLowerCase(), i = String(e.key || "").toLowerCase();
  if (r === "phone" || /phone|mobile/.test(i) && /^1\d{3,10}$/.test(n)) {
    const c = n.replace(/\D/g, "").slice(0, 11);
    return c.length <= 3 ? c : c.length <= 7 ? `${c.slice(0, 3)} ${c.slice(3)}` : `${c.slice(0, 3)} ${c.slice(3, 7)} ${c.slice(7)}`;
  }
  if (r === "bankcard" || /bank_?card/.test(i))
    return n.replace(/\D/g, "").replace(/(.{4})(?=.)/g, "$1 ");
  if (r === "idcard" || /id_?card|cert_?no/.test(i)) {
    const c = n.replace(/\s+/g, "").toUpperCase();
    return c.length <= 6 ? c : c.length <= 14 ? `${c.slice(0, 6)} ${c.slice(6)}` : `${c.slice(0, 6)} ${c.slice(6, 14)} ${c.slice(14)}`;
  }
  return n;
}
function Qn(t, e) {
  return e === "text" ? t : String(t ?? "").replace(/\s+/g, "");
}
function Jn(t) {
  if (!t) return !1;
  const e = String(t.type || "").toLowerCase(), n = String(t.key || "").toLowerCase(), r = String(t.label || "");
  return !!(e === "phone" || e === "idcard" || e === "bankcard" || /phone|mobile|id_?card|cert_?no|bank_?card/.test(n) || /手机号|联系电话|身份证|证件号|银行卡/.test(r));
}
function Ya(t, e) {
  const n = String(t ?? "").trim().replace(/\s+/g, "");
  if (!n || !e) return n;
  const r = String(e.type || "").toLowerCase(), i = String(e.key || "").toLowerCase(), c = String(e.label || "");
  return r === "phone" || /phone|mobile/.test(i) || /手机|电话/.test(c) ? n.length >= 7 ? `${n.slice(0, 3)}****${n.slice(-4)}` : n : r === "idcard" || /id_?card|cert_?no/.test(i) || /身份证|证件号/.test(c) ? n.length >= 10 ? `${n.slice(0, 4)}${"*".repeat(Math.max(4, n.length - 8))}${n.slice(-4)}` : n : (r === "bankcard" || /bank_?card/.test(i) || /银行卡/.test(c)) && n.length >= 8 ? `${n.slice(0, 4)} **** **** ${n.slice(-4)}` : n;
}
const Zn = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2], el = ["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"];
function Ga(t, e) {
  const n = ue(e == null ? void 0 : e.locale), r = String(t ?? "").trim().replace(/\s+/g, "").toUpperCase();
  if (!r) return { valid: !0 };
  if (!/^[1-9]\d{16}[\dX]$/.test(r))
    return { valid: !1, reason: n.valIdcardFormat };
  const i = Number(r.slice(6, 10)), c = Number(r.slice(10, 12)), f = Number(r.slice(12, 14));
  if (i < 1900 || i > 2099 || c < 1 || c > 12 || f < 1 || f > 31)
    return { valid: !1, reason: n.valIdcardBirthInvalid };
  const g = new Date(i, c - 1, f);
  if (g.getFullYear() !== i || g.getMonth() !== c - 1 || g.getDate() !== f)
    return { valid: !1, reason: n.valIdcardBirthNonexistent };
  let S = 0;
  for (let _ = 0; _ < 17; _++)
    S += Number(r[_]) * Zn[_];
  const h = el[S % 11];
  return r[17] !== h ? { valid: !1, reason: n.valIdcardChecksum } : { valid: !0 };
}
function tl(t, e) {
  const n = ue(e == null ? void 0 : e.locale), r = String(t ?? "").trim().replace(/\s+/g, "");
  if (!r) return { valid: !0 };
  if (!/^\d{15,19}$/.test(r))
    return { valid: !1, reason: n.valBankCardLength };
  let i = 0, c = !1;
  for (let f = r.length - 1; f >= 0; f--) {
    let g = Number(r[f]);
    c && (g *= 2, g > 9 && (g -= 9)), i += g, c = !c;
  }
  return i % 10 !== 0 ? { valid: !1, reason: n.valBankCardLuhn } : { valid: !0 };
}
function Ha(t, e) {
  const n = ue(e == null ? void 0 : e.locale), r = String(t ?? "").trim().replace(/[\s-]/g, "");
  return r ? e != null && e.allowInternational && /^\+\d{7,15}$/.test(r) ? { valid: !0 } : /^1[3-9]\d{9}$/.test(r) ? { valid: !0 } : { valid: !1, reason: n.valMobileInvalid } : { valid: !0 };
}
function al(t, e) {
  const n = ue(e == null ? void 0 : e.locale), r = String(t ?? "").trim();
  if (!r) return { valid: !0 };
  const i = Number(r);
  return Number.isFinite(i) ? (e == null ? void 0 : e.allowNegative) === !1 && i < 0 ? { valid: !1, reason: n.valNumberNegative } : typeof (e == null ? void 0 : e.min) == "number" && i < e.min ? { valid: !1, reason: n.valNumberMin(e.min) } : typeof (e == null ? void 0 : e.max) == "number" && i > e.max ? { valid: !1, reason: n.valNumberMax(e.max) } : { valid: !0 } : { valid: !1, reason: n.valNumberInvalid };
}
function nl(t, e) {
  const n = ue(e == null ? void 0 : e.locale);
  if (!t) return { valid: !0 };
  let r = "", i = "";
  if (Array.isArray(t))
    r = String(t[0] || "").trim(), i = String(t[1] || "").trim();
  else if (typeof t == "object") {
    const f = t;
    r = String(f.start || "").trim(), i = String(f.end || "").trim();
  }
  if (!r && !i) return { valid: !0 };
  if (r && (e != null && e.minDate) && r < e.minDate)
    return { valid: !1, reason: n.valDateBeforeMin(e.minDate) };
  const c = i === "long_term" || i === "长期" || i === "Long-term";
  return c && (e == null ? void 0 : e.allowLongTerm) === !1 ? { valid: !1, reason: n.valDateNoLongTerm } : i && !c && (e != null && e.maxDate) && i > e.maxDate ? { valid: !1, reason: n.valDateAfterMax(e.maxDate) } : r && i && !c && r > i ? { valid: !1, reason: n.valDateEndBeforeStart } : { valid: !0 };
}
function ll(t, e) {
  const n = ue(e == null ? void 0 : e.locale), r = typeof (e == null ? void 0 : e.maxSizeMB) == "number" && e.maxSizeMB > 0 ? e.maxSizeMB : 10;
  if (typeof t.size == "number" && t.size > r * 1024 * 1024)
    return { valid: !1, reason: n.valFileSizeExceeded(r) };
  if (Array.isArray(e == null ? void 0 : e.accept) && e.accept.length > 0 && t.name) {
    const i = t.name.toLowerCase(), c = e.accept.map((g) => g.toLowerCase().trim()).filter(Boolean);
    if (!c.some((g) => g.startsWith(".") ? i.endsWith(g) : g.endsWith("/*") && t.type ? t.type.toLowerCase().startsWith(g.slice(0, -1)) : i.endsWith(`.${g}`)))
      return { valid: !1, reason: n.valFileTypeNotAllowed(c.join(" / ")) };
  }
  return { valid: !0 };
}
function rl(t, e, n) {
  if (e == null || e === "") return { valid: !0 };
  const r = String(t.type || ""), i = t.props || {};
  return r === "idcard" || i.validateAlgorithm === "cn-idcard" ? Ga(String(e), { locale: n }) : r === "bankCard" || i.validateAlgorithm === "luhn" ? tl(String(e), { locale: n }) : r === "phone" || i.validateAlgorithm === "cn-mobile" ? Ha(String(e), { allowInternational: !!i.allowInternational, locale: n }) : r === "number" || r === "stepper" ? al(e, {
    min: typeof i.min == "number" ? i.min : void 0,
    max: typeof i.max == "number" ? i.max : void 0,
    allowNegative: i.allowNegative,
    locale: n
  }) : r === "dateRange" ? nl(e, {
    minDate: i.minDate,
    maxDate: i.maxDate,
    allowLongTerm: i.allowLongTerm,
    locale: n
  }) : { valid: !0 };
}
function Ko() {
  const t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Set();
  return {
    async run(n, r) {
      const i = (t.get(n) || 0) + 1;
      t.set(n, i), e.add(n);
      try {
        const c = await r(), f = t.get(n) !== i;
        return f || e.delete(n), { stale: f, seq: i, value: c };
      } catch (c) {
        const f = t.get(n) !== i;
        return f || e.delete(n), { stale: f, seq: i, error: c };
      }
    },
    invalidate(n) {
      t.set(n, (t.get(n) || 0) + 1), e.delete(n);
    },
    isValidating(n) {
      return e.has(n);
    },
    getValidatingKeys() {
      return Array.from(e);
    }
  };
}
function Ka(t, e) {
  const n = t == null ? void 0 : t[e];
  return n && typeof n == "object" ? String(n.code ?? n.name ?? "").trim() : n == null ? "" : String(n).trim();
}
function il(t, e, n) {
  var z, Q;
  const r = ue(n), i = Array.isArray(e) ? e : [], c = t.subItems || ((z = t.props) == null ? void 0 : z.subItems) || [], f = t.listMeta || ((Q = t.props) == null ? void 0 : Q.listMeta) || {}, g = {};
  let S = "", h = null;
  const _ = typeof f.minItems == "number" ? f.minItems : 0;
  i.length < _ && (S = r.listMinError(_, t.label || ""));
  const C = (w, B, $) => {
    g[w] || (g[w] = {}), g[w][B] || (g[w][B] = $, h || (h = { rowIndex: w, subKey: B }));
  };
  for (let w = 0; w < i.length; w++) {
    const B = i[w] || {};
    for (const $ of c) {
      const O = Ka(B, $.key), U = Array.isArray($.rules) ? $.rules : [], H = U.find((se) => se.type === "required");
      if (($.required || H) && !O) {
        C(w, $.key, (H == null ? void 0 : H.message) || r.listSubRequired($.label || $.key));
        continue;
      }
      if (O) {
        for (const se of U)
          if (se.type === "regex" && se.regex)
            try {
              if (!new RegExp(se.regex).test(O)) {
                C(w, $.key, se.message || r.listSubRegex($.label || $.key));
                break;
              }
            } catch {
            }
      }
    }
  }
  const m = Array.isArray(f.uniqueKeys) && f.uniqueKeys.length > 0 ? f.uniqueKeys : c.filter((w) => w.type === "phone" || w.type === "idcard" || /phone|mobile|id_?card/i.test(w.key)).map((w) => w.key);
  for (const w of m) {
    const B = /* @__PURE__ */ new Map(), $ = c.find((O) => O.key === w);
    for (let O = 0; O < i.length; O++) {
      const U = Ka(i[O], w);
      U && (B.has(U) ? C(O, w, r.listSubDuplicate(($ == null ? void 0 : $.label) || w, B.get(U) + 1)) : B.set(U, O));
    }
  }
  return { valid: !S && Object.keys(g).length === 0, listError: S, rowErrors: g, firstErrorPath: h };
}
function Ft(t) {
  if (t === "" || t === null || t === void 0) return null;
  const e = Number(String(t).replace(/,/g, "").trim());
  return Number.isFinite(e) ? e : null;
}
function Oo(t, e) {
  return (t || []).map((n) => {
    var g, S, h;
    const r = typeof n.precision == "number" ? n.precision : 2, i = n.unit || "";
    let c = null;
    if (n.op === "sum" || n.op === "avg") {
      const _ = [];
      for (const C of n.keys || []) {
        const m = e == null ? void 0 : e[C];
        if (m && m.visible === !1) continue;
        const N = Ft(m == null ? void 0 : m.value);
        N !== null && _.push(N);
      }
      if (_.length > 0) {
        const C = _.reduce((m, N) => m + N, 0);
        c = n.op === "avg" ? C / _.length : C;
      }
    } else if (n.op === "ratio" && n.keys.length >= 2) {
      const _ = Ft((g = e == null ? void 0 : e[n.keys[0]]) == null ? void 0 : g.value), C = Ft((S = e == null ? void 0 : e[n.keys[1]]) == null ? void 0 : S.value);
      _ !== null && C !== null && C !== 0 && (c = _ / C * 100);
    } else if (n.op === "listSum" && n.keys.length >= 2) {
      const [_, C] = n.keys, m = (h = e == null ? void 0 : e[_]) == null ? void 0 : h.value;
      if (Array.isArray(m) && m.length > 0) {
        let N = 0, z = 0;
        for (const Q of m) {
          const w = Ft(Q == null ? void 0 : Q[C]);
          w !== null && (N += w, z += 1);
        }
        z > 0 && (c = N);
      }
    }
    const f = c === null ? "—" : `${Number(c.toFixed(r)).toLocaleString("zh-CN", {
      maximumFractionDigits: r
    })}${i}`;
    return {
      id: n.id,
      label: n.label,
      value: c === null ? null : Number(c.toFixed(r)),
      formatted: f
    };
  });
}
const Se = "参考试算，以实际审批为准", Wa = 0.06;
function oe(t) {
  return Math.round((t + Number.EPSILON) * 100) / 100;
}
function sl(t) {
  const e = t && t.presentation;
  if (!e || typeof e != "object") return null;
  if (e.type === "credential-ocr-card") {
    const n = typeof e.nameKey == "string" ? e.nameKey.trim() : "", r = typeof e.idcardKey == "string" ? e.idcardKey.trim() : "";
    if (!n || !r) return null;
    const i = {
      type: "credential-ocr-card",
      nameKey: n,
      idcardKey: r
    };
    return typeof e.expiryKey == "string" && e.expiryKey.trim() && (i.expiryKey = e.expiryKey.trim()), typeof e.imageKey == "string" && e.imageKey.trim() && (i.imageKey = e.imageKey.trim()), typeof e.title == "string" && e.title.trim() && (i.title = e.title.trim()), i;
  }
  if (e.type === "loan-quote-card") {
    const n = typeof e.amountKey == "string" ? e.amountKey.trim() : "", r = typeof e.termKey == "string" ? e.termKey.trim() : "", i = typeof e.repayMethodKey == "string" ? e.repayMethodKey.trim() : "";
    if (!n || !r || !i) return null;
    const c = typeof e.referenceAnnualRate == "number" && Number.isFinite(e.referenceAnnualRate) && e.referenceAnnualRate >= 0 ? e.referenceAnnualRate : Wa, f = {
      type: "loan-quote-card",
      amountKey: n,
      termKey: r,
      repayMethodKey: i,
      referenceAnnualRate: c,
      amountUnit: e.amountUnit === "wan" ? "wan" : "yuan"
    };
    return e.repayMethodMap && typeof e.repayMethodMap == "object" && (f.repayMethodMap = { ...e.repayMethodMap }), f;
  }
  return null;
}
function ol(t) {
  const e = Number(t == null ? void 0 : t.amount), n = Number(t == null ? void 0 : t.termMonths), r = (t == null ? void 0 : t.annualRate) === void 0 ? Wa : Number(t.annualRate), i = t == null ? void 0 : t.method;
  if (!Number.isFinite(e) || e <= 0 || !Number.isFinite(n) || n <= 0 || Math.floor(n) !== n || !Number.isFinite(r) || r < 0)
    return { ok: !1, disclaimer: Se };
  const c = r / 12;
  if (i === "equal_pi") {
    const f = c === 0 ? e / n : e * c * Math.pow(1 + c, n) / (Math.pow(1 + c, n) - 1);
    if (!Number.isFinite(f)) return { ok: !1, disclaimer: Se };
    const g = oe(f), S = oe(g * n), h = oe(Math.max(0, S - e));
    return {
      ok: !0,
      method: i,
      principal: oe(e),
      termMonths: n,
      annualRate: r,
      monthlyPayment: g,
      firstMonthPayment: g,
      lastMonthPayment: g,
      totalInterest: h,
      totalPayment: S,
      disclaimer: Se
    };
  }
  if (i === "equal_p") {
    const f = e / n, g = oe(f + e * c), S = oe(f + f * c), h = oe(e * c * (n + 1) / 2), _ = oe(e + h);
    return {
      ok: !0,
      method: i,
      principal: oe(e),
      termMonths: n,
      annualRate: r,
      monthlyPayment: g,
      firstMonthPayment: g,
      lastMonthPayment: S,
      totalInterest: h,
      totalPayment: _,
      disclaimer: Se
    };
  }
  if (i === "interest_only") {
    const f = oe(e * c), g = oe(e + e * c), S = oe(e * c * n), h = oe(e + S);
    return {
      ok: !0,
      method: i,
      principal: oe(e),
      termMonths: n,
      annualRate: r,
      monthlyPayment: f,
      firstMonthPayment: f,
      lastMonthPayment: g,
      totalInterest: S,
      totalPayment: h,
      disclaimer: Se
    };
  }
  return { ok: !1, disclaimer: Se };
}
function Ht(t) {
  const e = t && t.value;
  return e && typeof e == "object" ? e.code !== void 0 && e.code !== null ? String(e.code).trim() : e.name !== void 0 && e.name !== null ? String(e.name).trim() : "" : e == null ? "" : String(e).trim();
}
function ul(t, e) {
  if (!t || !e) return { ok: !1, disclaimer: Se };
  const n = Ht(e[t.amountKey]).replace(/,/g, ""), r = Number(n), i = t.amountUnit === "wan" && Number.isFinite(r) ? r * 1e4 : r, f = Ht(e[t.termKey]).match(/\d+/), g = f ? Number(f[0]) : NaN, S = Ht(e[t.repayMethodKey]), h = t.repayMethodMap && t.repayMethodMap[S] || (S === "equal_pi" || S === "equal_p" || S === "interest_only" ? S : S.includes("等额本金") ? "equal_p" : S.includes("先息后本") ? "interest_only" : S.includes("等额本息") || S === "" ? "equal_pi" : "");
  return h ? ol({
    amount: i,
    termMonths: g,
    annualRate: t.referenceAnnualRate,
    method: h
  }) : { ok: !1, disclaimer: Se };
}
function Uo() {
  const t = [], e = {};
  let n = 0, r = 0, i = 0;
  const c = (h) => (e[h] || (e[h] = { fieldKey: h, focusCount: 0, totalDwellMs: 0, errorCount: 0 }), e[h]);
  return { events: t, record: (h) => {
    if (t.push(h), h.fieldKey) {
      const _ = c(h.fieldKey);
      h.type === "field_focus" && (_.focusCount += 1), h.type === "field_blur" && typeof h.durationMs == "number" && h.durationMs >= 0 && (_.totalDwellMs += h.durationMs), h.type === "field_error" && (_.errorCount += 1, h.errorMessage && (_.lastError = h.errorMessage));
    }
    h.type === "step_change" && (i += 1), h.type === "submit_blocked" && (n += 1), h.type === "submit_passed" && (r += 1);
  }, getSummary: () => {
    const h = Object.values(e).filter((_) => _.errorCount > 0).sort((_, C) => C.errorCount - _.errorCount).slice(0, 5);
    return {
      totalEvents: t.length,
      submitBlockedCount: n,
      submitPassedCount: r,
      stepChanges: i,
      topErrorFields: h,
      byField: { ...e }
    };
  }, clear: () => {
    t.length = 0;
    for (const h of Object.keys(e)) delete e[h];
    n = 0, r = 0, i = 0;
  } };
}
const Xa = "formUiHostHandlers", cl = "formUiLayout", Jt = {
  labelAlign: "left",
  labelWidth: "81px",
  contentAlign: "left"
};
function dl(t, e) {
  if (t === "top") return "top";
  if (t === "left")
    return (e == null ? void 0 : e.labelAlign) === "right" ? "right" : "left";
  const n = e == null ? void 0 : e.labelAlign;
  return n === "left" || n === "right" || n === "top" ? n : Jt.labelAlign;
}
function Vo(t) {
  return t === "top" ? "vertical" : "horizontal";
}
function jo(t, e) {
  return e === "right" ? "right" : e === "left" ? "left" : t === "right" ? "right" : "left";
}
function fl(t, e) {
  const n = t ?? (e == null ? void 0 : e.labelWidth) ?? Jt.labelWidth;
  return typeof n == "number" ? `${n}px` : String(n);
}
function qo(t) {
  if (t === "top") return "top";
  if (t === "left") return "left";
}
function vl(t) {
  var n, r, i;
  const e = String(
    ((n = t == null ? void 0 : t.props) == null ? void 0 : n.fields) || ((i = (r = t == null ? void 0 : t.extra) == null ? void 0 : r.nodeProps) == null ? void 0 : i.fields) || ""
  ).trim().toLowerCase();
  return e === "year" ? {
    granularity: "year",
    tdMode: "year",
    format: "YYYY",
    nativeFields: "year",
    placeholder: (t == null ? void 0 : t.placeholder) || "请选择年份"
  } : e === "month" ? {
    granularity: "month",
    tdMode: "month",
    format: "YYYY-MM",
    nativeFields: "month",
    placeholder: (t == null ? void 0 : t.placeholder) || "请选择年月"
  } : {
    granularity: "day",
    tdMode: "date",
    format: "YYYY-MM-DD",
    nativeFields: "day",
    placeholder: (t == null ? void 0 : t.placeholder) || "请选择日期"
  };
}
function ml(t) {
  var i, c, f, g, S, h;
  const e = [], n = (i = t == null ? void 0 : t.props) == null ? void 0 : i.agreements;
  if (Array.isArray(n)) {
    for (const _ of n)
      if (typeof _ == "string" && _.trim())
        e.push({ title: _.trim() });
      else if (_ && typeof _ == "object") {
        const C = String(_.title || _.name || _.label || "").trim();
        C && e.push({
          title: C,
          url: _.url || _.link ? String(_.url || _.link) : void 0,
          content: _.content ? String(_.content) : void 0
        });
      }
  }
  const r = (f = (c = t == null ? void 0 : t.extra) == null ? void 0 : c.nodeProps) == null ? void 0 : f.agreementlist;
  if (Array.isArray(r)) {
    for (const _ of r)
      if (typeof _ == "string" && _.trim())
        e.push({ title: _.trim() });
      else if (_ && typeof _ == "object") {
        const C = String(_.title || _.name || _.label || "").trim();
        C && e.push({
          title: C,
          url: _.url || _.link ? String(_.url || _.link) : void 0,
          content: _.content ? String(_.content) : void 0
        });
      }
  } else typeof r == "string" && r.trim() && e.length === 0 && ((g = t == null ? void 0 : t.props) != null && g.agreementLink && typeof t.props.agreementLink == "string" ? e.push({ title: "相关服务协议", url: t.props.agreementLink }) : e.push({
    title: "相关服务协议",
    content: (t == null ? void 0 : t.label) || ((S = t == null ? void 0 : t.props) == null ? void 0 : S.guideText) || "请阅读并同意相关服务协议。"
  }));
  return (h = t == null ? void 0 : t.props) != null && h.agreementLink && typeof t.props.agreementLink == "string" && e.length === 0 && e.push({ title: "查看协议", url: t.props.agreementLink }), e;
}
function yl(t, e) {
  var C, m;
  const n = ((C = t == null ? void 0 : t.extra) == null ? void 0 : C.nodeProps) || {}, r = Object.prototype.hasOwnProperty.call(n, "true_value") && n.true_value !== void 0, i = Object.prototype.hasOwnProperty.call(n, "false_value") && n.false_value !== void 0, c = r || i, f = r ? n.true_value : !0, g = e && "defaultFalseValue" in e ? e.defaultFalseValue : !1, S = i ? n.false_value : g, h = ml(t), _ = (t == null ? void 0 : t.label) && String(t.label).trim() || ((m = t == null ? void 0 : t.props) == null ? void 0 : m.guideText) && String(t.props.guideText).trim() || "请阅读并同意相关协议";
  return {
    hasCustomValues: c,
    trueValue: f,
    falseValue: S,
    displayLabel: _,
    agreements: h,
    hasAgreementLinks: h.length > 0
  };
}
function gl(t, e) {
  return e.hasCustomValues && (t === e.trueValue || e.trueValue != null && t != null && t !== "" && String(t) === String(e.trueValue)) ? !0 : t === !0 || t === "true" || t === "1" || t === 1;
}
const Zt = {
  debounceMs: 300,
  minChars: 1,
  allowFreeText: !0,
  shape: "square"
};
function zo(t) {
  const e = t == null ? void 0 : t.debounceMs;
  return typeof e == "number" && e >= 0 ? e : Zt.debounceMs;
}
function Yo(t) {
  const e = t == null ? void 0 : t.minChars;
  return typeof e == "number" && e >= 0 ? e : Zt.minChars;
}
function pl(t) {
  if (Array.isArray(t)) return t;
  if (t && typeof t == "object") {
    const e = t;
    if (Array.isArray(e.data)) return e.data;
    if (Array.isArray(e.list)) return e.list;
    if (e.data && typeof e.data == "object" && Array.isArray(e.data.list))
      return e.data.list;
  }
  return [];
}
function hl(t, e) {
  const n = (e == null ? void 0 : e.valueCustomKey) || "name";
  return pl(t).map((r) => {
    if (r == null) return null;
    if (typeof r == "string")
      return { code: r, name: r, raw: { name: r, code: r } };
    if (typeof r != "object") return null;
    const i = r, c = String(i[n] ?? i.name ?? i.label ?? ""), f = String(i.code ?? i.value ?? i.id ?? c);
    return !c && !f ? null : { code: f || c, name: c || f, raw: i };
  }).filter(Boolean);
}
function bl(t, e) {
  const n = { code: t.code, name: t.name }, r = t.raw || {};
  for (const i of e || [])
    i === "code" || i === "name" || i in r && (n[i] = r[i]);
  return n;
}
function kl(t) {
  const e = (t || "").trim();
  return e ? { name: e, code: e } : "";
}
function Go(t, e, n) {
  const r = { keywords: t };
  e != null && e.searchType && (r.searchType = e.searchType);
  for (const i of (e == null ? void 0 : e.reqExtraKeys) || []) {
    const c = i == null ? void 0 : i.key;
    if (!c) continue;
    const f = i.sourcePath || c, g = n == null ? void 0 : n[f];
    if (g) {
      if (i.type === "address") {
        const S = g.value, h = g.city || Array.isArray(S) && S[1] && typeof S[1] == "object" && S[1].name || Array.isArray(S) && S[0] && typeof S[0] == "object" && S[0].name || g.showValue || (typeof S == "string" ? S : "");
        h && (r[c] = h);
        continue;
      }
      g.value !== void 0 && (r[c] = g.value);
    }
  }
  return r;
}
function _l(t) {
  return t && typeof t.allowFreeText == "boolean" ? t.allowFreeText : Zt.allowFreeText;
}
const Sl = /* @__PURE__ */ new Set(["address", "address5", "addressPinyin"]), xt = {
  signature: "手写签名",
  business_agency: "业务办理机构",
  taxLink: "税务授权",
  taxLInk: "税务授权",
  provider_paas_auth: "第三方服务授权",
  external_paas_auth: "第三方服务授权",
  liveness_check: "活体检测",
  biometric_sign: "人脸核身签署",
  company_seal: "公司印章",
  houseDataSource: "房产数据源授权",
  owner_list: "关联方信息",
  copy_auth_link: "复制税务链接",
  tax_record_query: "税务查询",
  h5_jump: "H5 跳转",
  external_msg_auth: "消息授权",
  business_info: "经营信息",
  contact_info: "联系人信息",
  card_info_auth: "身份证认证",
  outside_authorize: "外部授权",
  subForm: "子表单",
  checkCard: "绑卡验卡",
  wallet_bill: "微信账单",
  signDoc: "签章签署",
  auth_contract: "授权签署",
  bank_bill_files: "流水采集",
  map: "地图选点"
}, Cl = new Set(
  Object.keys(xt).filter((t) => t !== "map")
);
function Wt(t) {
  return t === "liveness_check" || t === "biometric_sign" ? "CUSTOMER_TASK" : t === "copy_auth_link" ? "inline" : "TASKS";
}
function Fl(t) {
  if (!t) return null;
  const e = String(t.type || "");
  if (Sl.has(e)) return null;
  const n = t.props || {}, r = typeof n.taskType == "string" ? n.taskType.trim() : "", i = typeof n.taskCategory == "string" ? n.taskCategory.trim() : "", c = String(t.key || "");
  if (e === "task" || e === "signature") {
    const f = r || (e === "signature" ? "signature" : c || "subForm");
    return {
      isTask: !0,
      taskType: f,
      taskCategory: i || Wt(f),
      label: xt[f] || "外跳任务"
    };
  }
  if (r || i) {
    const f = r || c || "subForm";
    return {
      isTask: !0,
      taskType: f,
      taskCategory: i || Wt(f),
      label: xt[f] || "外跳任务"
    };
  }
  return c && Cl.has(c) ? {
    isTask: !0,
    taskType: c,
    taskCategory: Wt(c),
    label: xt[c] || "外跳任务"
  } : null;
}
function Qa(t) {
  if (!t) return !1;
  const e = t.value;
  return e === !0 ? !0 : typeof e == "string" ? e.trim().length > 0 : typeof e == "number" ? Number.isFinite(e) : Array.isArray(e) ? e.length > 0 : e && typeof e == "object" ? Object.values(e).some(
    (n) => n != null && String(n).trim().length > 0
  ) : !!(t.showValue && String(t.showValue).trim());
}
function xl(t, e, n) {
  const r = ue(n);
  return e != null && e.showValue && String(e.showValue).trim() ? String(e.showValue).trim() : e != null && e.value && typeof e.value == "object" && e.value.name && String(e.value.name).trim() ? String(e.value.name).trim() : Qa(e) ? r.taskCompleted : t.taskType === "signature" ? r.taskGoSignature : t.taskType === "map" ? r.taskGoMap : r.taskGoDefault;
}
const Ja = {
  maxCount: 3,
  quality: 0.8
};
function Tl(t) {
  const e = t == null ? void 0 : t.maxCount;
  return typeof e == "number" && e > 0 ? e : Ja.maxCount;
}
function Ho(t) {
  const e = t == null ? void 0 : t.quality;
  return typeof e == "number" && e > 0 && e <= 1 ? e : Ja.quality;
}
function Wo(t) {
  return (Array.isArray(t) ? t : t ? [t] : []).map((n, r) => typeof n == "string" && n ? { url: n, name: `file-${r}`, status: "done" } : n && typeof n == "object" && n.url ? {
    url: String(n.url),
    name: String(n.name || `file-${r}`),
    status: n.status || "done"
  } : null).filter(Boolean);
}
function Xo(t) {
  return (t || []).map((e) => typeof e == "string" ? e : e.url || e.name || "").filter(Boolean);
}
function Qo(t) {
  const e = t == null ? void 0 : t.sourceType;
  return Array.isArray(e) && e.length ? e.map(String) : ["album", "camera"];
}
const ea = {
  countTime: 60,
  maxlength: 6,
  verifyText: "获取验证码"
};
function wl(t) {
  const e = t == null ? void 0 : t.countTime;
  return typeof e == "number" && e > 0 ? e : ea.countTime;
}
function Al(t) {
  const e = t == null ? void 0 : t.maxlength;
  return typeof e == "number" && e > 0 ? e : ea.maxlength;
}
function Ml(t) {
  const e = t == null ? void 0 : t.verifyText;
  return typeof e == "string" && e.trim() ? e.trim() : ea.verifyText;
}
const Dl = [
  "input",
  "textarea",
  "number",
  "idcard",
  "phone",
  "bankCard",
  "select",
  "cascader",
  "search",
  "address",
  "address5",
  "addressPinyin",
  "agreement",
  "date",
  "dateRange",
  "slider",
  "verifyCode",
  "imageUpload",
  "fileUpload",
  "switch",
  "radioGroup",
  "checkboxGroup",
  "stepper",
  "rate"
], $l = [
  "custom",
  "signature",
  "task",
  "list"
], El = new Set(Dl), Il = new Set($l);
function Ll(t) {
  return El.has(t);
}
function Nl(t) {
  return Il.has(t);
}
const Bl = /* @__PURE__ */ new Set([
  "input",
  "textarea",
  "number",
  "idcard",
  "phone",
  "bankCard"
]), Rl = /* @__PURE__ */ new Set(["address", "address5", "addressPinyin"]);
function Pl(t) {
  if (!Ll(t))
    return Nl(t) ? {
      controlId: "_unsupported",
      type: t,
      supported: !1,
      reason: "explicitly_unsupported"
    } : {
      controlId: "_unsupported",
      type: t,
      supported: !1,
      reason: "unknown_type"
    };
  let e = "input-control";
  return t === "select" ? e = "select-control" : t === "cascader" ? e = "cascader-control" : t === "search" ? e = "search-control" : Rl.has(t) ? e = "address-control" : t === "agreement" ? e = "agreement-control" : t === "date" ? e = "date-control" : t === "dateRange" ? e = "date-range-control" : t === "slider" ? e = "slider-control" : t === "verifyCode" ? e = "verify-code-control" : t === "imageUpload" ? e = "image-upload-control" : t === "fileUpload" ? e = "file-upload-control" : t === "switch" ? e = "switch-control" : t === "radioGroup" ? e = "radio-group-control" : t === "checkboxGroup" ? e = "checkbox-group-control" : t === "stepper" ? e = "stepper-control" : t === "rate" ? e = "rate-control" : Bl.has(t) || (e = "input-control"), {
    controlId: e,
    type: t,
    supported: !0,
    supportedType: t
  };
}
const Kl = {
  71e4: 1,
  81e4: 2,
  82e4: 2
};
function Ol(t, e = 3) {
  return Kl[t] ?? e;
}
function Oa(t, e) {
  if (!(t != null && t.length)) return [];
  const n = (e == null ? void 0 : e.lazy) !== !1, r = (e == null ? void 0 : e.level) ?? 1, i = (e == null ? void 0 : e.maxLevel) ?? 3;
  return t.map((c) => {
    const f = String(c.adcode), g = Ol(f, i), S = r < g && r < i, h = {
      label: c.name,
      value: f
    };
    return S && n && (h.children = !0), h;
  });
}
function Ul(t) {
  return {
    province_code: t[0] ? String(t[0].value) : "",
    city_code: t[1] ? String(t[1].value) : "",
    district_code: t[2] ? String(t[2].value) : "",
    town_code: t[3] ? String(t[3].value) : ""
  };
}
function Vl(t, e) {
  if (t)
    return {
      mode: "host",
      fetchRoot: async (r, i) => (await t(null, { url: r, level: 1, path: [] })).map((f) => ({
        ...f,
        children: f.children === !0 || Array.isArray(f.children) && f.children.length ? f.children : !0
      })),
      loadChild: async (r, i) => {
        const c = [...i.path, { value: r.value, label: String(r.label || "") }];
        return t(
          { value: r.value, label: r.label },
          { url: i.url, level: c.length + 1, path: c }
        );
      }
    };
  const n = e == null ? void 0 : e._linkageFetcher;
  return n ? {
    mode: "fetcher",
    fetchRoot: async (r, i) => {
      const c = await n(
        { province_code: "", city_code: "", district_code: "" },
        r
      );
      return Oa(c.data, { lazy: !0, level: 1, maxLevel: i });
    },
    loadChild: async (r, i) => {
      const c = [...i.path, { value: r.value, label: String(r.label || "") }], f = Ul(c), g = await n(f, i.url);
      return g.data === null ? [] : Oa(g.data, {
        lazy: !0,
        level: c.length + 1,
        maxLevel: i.maxLevel
      });
    }
  } : {
    mode: "sample",
    fetchRoot: async () => [],
    loadChild: async () => []
  };
}
const Xt = [
  {
    label: "Guangdong",
    value: "440000",
    children: [
      {
        label: "Shenzhen",
        value: "440300",
        children: [
          { label: "Nanshan", value: "440305" },
          { label: "Futian", value: "440304" }
        ]
      }
    ]
  },
  {
    label: "California",
    value: "US-CA",
    children: [
      {
        label: "San Francisco",
        value: "US-CA-SF",
        children: [{ label: "SoMa", value: "US-CA-SF-SOMA" }]
      }
    ]
  }
], jl = [
  "Acme Cloud Technologies Inc.",
  "Northstar Digital Labs LLC",
  "Prism Open Systems Ltd."
];
function Jo(t) {
  return {
    pasteClean: (t == null ? void 0 : t.pasteClean) !== !1,
    deterministicIdCardDerive: (t == null ? void 0 : t.deterministicIdCardDerive) !== !1,
    preserveHiddenDraft: (t == null ? void 0 : t.preserveHiddenDraft) !== !1,
    localDraft: (t == null ? void 0 : t.localDraft) === !0,
    leaveGuard: (t == null ? void 0 : t.leaveGuard) === !0,
    repeatableUndoMs: typeof (t == null ? void 0 : t.repeatableUndoMs) == "number" && Number.isFinite(t.repeatableUndoMs) ? Math.max(0, Math.min(15e3, Math.round(t.repeatableUndoMs))) : 4e3,
    autoAdvanceSingle: (t == null ? void 0 : t.autoAdvanceSingle) !== !1
  };
}
function Zo(t) {
  const e = String(t ?? "").trim();
  if (!e) return "";
  let r = e.replace(/^[\s(（]*(\+86|0086)[\s)）-]*/i, "").replace(/\D/g, "");
  return r.length === 13 && r.startsWith("86") && /^1[3-9]\d{9}$/.test(r.slice(2)) && (r = r.slice(2)), r.slice(0, 11);
}
function eu(t, e = 19) {
  return String(t ?? "").replace(/\D/g, "").slice(0, Math.max(1, e));
}
function tu(t) {
  const e = String(t ?? "").replace(/[^0-9xX]/g, "").toUpperCase();
  if (e.length !== 18 || !Ga(e).valid) return null;
  const r = e.slice(6, 10), i = e.slice(10, 12), c = e.slice(12, 14), g = parseInt(e.charAt(16), 10) % 2 === 1;
  return {
    normalizedId: e,
    birthDate: `${r}-${i}-${c}`,
    gender: g ? "男" : "女",
    genderCode: g ? "M" : "F"
  };
}
function au(t, e) {
  const n = Array.isArray(t.initOptions) ? t.initOptions : [];
  if (!n.length) return e.gender;
  const r = e.genderCode === "M";
  for (const i of n) {
    const c = String(i.code ?? i.value ?? ""), f = String(i.name ?? i.label ?? "");
    if (r) {
      if (/^(男|male|m)$/i.test(f) || /^(male|m|男)$/i.test(c)) return c || f;
    } else if (/^(女|female|f)$/i.test(f) || /^(female|f|女)$/i.test(c)) return c || f;
  }
  return "";
}
function nu(t) {
  let e = null, n = null;
  for (const r of t) {
    if (!r || !r.key) continue;
    const i = `${r.key} ${r.label || ""}`.toLowerCase();
    !e && /(birth|birthday|born|出生日期|生日)/.test(i) && (r.type === "date" || r.type === "input") && (e = r.key), !n && /(gender|sex|性别)/.test(i) && (n = r);
  }
  return { birthKey: e, genderItem: n };
}
const ql = /* @__PURE__ */ new Set(["verifyCode", "signature", "task"]);
function zl(t, e) {
  const n = /* @__PURE__ */ new Set();
  for (const i of e)
    i != null && i.key && (ql.has(String(i.type || "")) && n.add(i.key), /verify_?code|sms_?code|otp|password|pwd|captcha/i.test(i.key) && n.add(i.key));
  const r = {};
  for (const [i, c] of Object.entries(t || {}))
    n.has(i) || c == null || c === "" || (r[i] = c);
  return r;
}
function lu(t) {
  const e = `apf_draft::${t.storageKey}`, n = t.schemaVersion || "1.0.0", r = typeof t.ttlMs == "number" ? t.ttlMs : 30 * 60 * 1e3, i = t.storage !== void 0 ? t.storage : typeof globalThis < "u" && "localStorage" in globalThis ? globalThis.localStorage : null;
  return {
    key: e,
    load(c) {
      if (!i) return null;
      try {
        const f = i.getItem(e);
        if (!f) return null;
        const g = JSON.parse(f);
        if (!g || typeof g != "object" || !g.values) return null;
        if (r > 0 && g.savedAt) {
          const S = Date.now() - Date.parse(g.savedAt);
          if (Number.isFinite(S) && S > r)
            return i.removeItem(e), null;
        }
        if (c && c.size > 0) {
          const S = {};
          for (const [h, _] of Object.entries(g.values))
            c.has(h) && (S[h] = _);
          return { ...g, values: S };
        }
        return g;
      } catch {
        return null;
      }
    },
    save(c, f) {
      if (!i) return !1;
      try {
        const g = zl(c, f);
        if (Object.keys(g).length === 0)
          return i.removeItem(e), !1;
        const S = {
          schemaVersion: n,
          savedAt: (/* @__PURE__ */ new Date()).toISOString(),
          values: g
        };
        return i.setItem(e, JSON.stringify(S)), !0;
      } catch {
        return !1;
      }
    },
    clear() {
      if (i)
        try {
          i.removeItem(e);
        } catch {
        }
    }
  };
}
const Za = Symbol("formRenderModernSkin"), Yl = Symbol("formRenderModernThemeOverride"), Gl = Symbol("formRenderModernCollapsible"), Hl = Symbol("formRenderModernKeyboardPolicy"), Wl = Symbol("formRenderModernReadonly"), Xl = Symbol("formRenderModernTelemetry"), rt = Symbol("formRenderModernLocale"), Ql = Symbol("formRenderModernCustomControls"), Jl = ["aria-label"], Zl = { class: "fs-sheet__header" }, er = { class: "fs-sheet__title" }, tr = {
  key: 1,
  class: "fs-sheet__spacer"
}, ar = {
  key: 0,
  class: "fs-sheet__search-wrap"
}, nr = ["value", "placeholder"], lr = { class: "fs-sheet__body" }, rr = /* @__PURE__ */ ze({
  __name: "ModernBottomSheet",
  props: {
    visible: { type: Boolean },
    title: {},
    confirmText: {},
    cancelText: {},
    showConfirm: { type: Boolean },
    searchable: { type: Boolean },
    searchPlaceholder: {}
  },
  emits: ["update:visible", "confirm", "cancel", "search"],
  setup(t, { emit: e }) {
    const n = t, r = ee(rt, "zh-CN"), i = p(() => ue(Ye(te(r)))), c = e, f = E("");
    Re(
      () => n.visible,
      (C) => {
        C || (f.value = "", c("search", ""));
      }
    );
    function g(C) {
      const m = C.target.value;
      f.value = m, c("search", m);
    }
    function S() {
      c("update:visible", !1), c("cancel");
    }
    function h() {
      c("confirm");
    }
    const _ = p(() => n.showConfirm === !0);
    return (C, m) => (o(), be(Qt, { to: "body" }, [
      t.visible ? (o(), u("div", {
        key: 0,
        class: "fs-sheet-mask",
        onClick: ye(S, ["self"])
      }, [
        d("div", {
          class: "fs-sheet",
          role: "dialog",
          "aria-label": t.title
        }, [
          m[0] || (m[0] = d(
            "div",
            { class: "fs-sheet__handle" },
            null,
            -1
            /* CACHED */
          )),
          d("div", Zl, [
            d(
              "button",
              {
                type: "button",
                class: "fs-sheet__action",
                onClick: S
              },
              y(t.cancelText || i.value.cancel),
              1
              /* TEXT */
            ),
            d(
              "div",
              er,
              y(t.title),
              1
              /* TEXT */
            ),
            _.value ? (o(), u(
              "button",
              {
                key: 0,
                type: "button",
                class: "fs-sheet__action fs-sheet__action--primary",
                onClick: h
              },
              y(t.confirmText || i.value.confirm),
              1
              /* TEXT */
            )) : (o(), u("span", tr))
          ]),
          t.searchable ? (o(), u("div", ar, [
            d("input", {
              value: f.value,
              type: "search",
              class: "fs-sheet__search",
              placeholder: t.searchPlaceholder || i.value.searchPlaceholder,
              onInput: g
            }, null, 40, nr)
          ])) : b("v-if", !0),
          d("div", lr, [
            Rn(C.$slots, "default", {}, void 0, !0)
          ])
        ], 8, Jl)
      ])) : b("v-if", !0)
    ]));
  }
}), it = (t, e) => {
  const n = t.__vccOpts || t;
  for (const [r, i] of e)
    n[r] = i;
  return n;
}, lt = /* @__PURE__ */ it(rr, [["__scopeId", "data-v-9bdedf4e"]]), ir = ["data-keyboard-kind"], sr = ["aria-label"], or = { class: "fs-kb-head" }, ur = { class: "fs-kb-head__left" }, cr = { class: "fs-kb-title" }, dr = {
  key: 0,
  class: "fs-kb-field"
}, fr = { class: "fs-kb-head__right" }, vr = { class: "fs-kb-preview" }, mr = {
  key: 0,
  class: "fs-kb-preview__len"
}, yr = { class: "fs-kb-grid" }, gr = ["data-kb-key", "onClick"], pr = /* @__PURE__ */ ze({
  __name: "ModernNumberKeyboard",
  props: {
    visible: { type: Boolean },
    kind: {},
    label: { default: "" },
    displayValue: { default: "" },
    maxlength: { default: void 0 }
  },
  emits: ["update:visible", "key", "backspace", "clear", "done", "switch-native"],
  setup(t, { emit: e }) {
    const n = t, r = e, i = ee(rt, "zh-CN"), c = p(() => Ye(te(i))), f = p(() => ue(c.value)), g = p(() => za(n.kind, c.value)), S = p(() => [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      g.value.extraKey || "__clear__",
      "0",
      "__del__"
    ]);
    function h(C) {
      C === "__del__" ? r("backspace") : C === "__clear__" ? r("clear") : r("key", C);
    }
    function _() {
      r("done"), r("update:visible", !1);
    }
    return (C, m) => (o(), be(Qt, { to: "body" }, [
      nt(Pn, { name: "fs-kb-slide" }, {
        default: qe(() => [
          t.visible ? (o(), u("div", {
            key: 0,
            class: "fs-kb-wrap",
            "data-testid": "modern-number-keyboard",
            "data-keyboard-kind": t.kind
          }, [
            d("div", {
              class: "fs-kb-backdrop",
              onClick: _
            }),
            d("div", {
              class: "fs-kb-panel",
              role: "dialog",
              "aria-label": g.value.title
            }, [
              d("div", or, [
                d("div", ur, [
                  m[2] || (m[2] = d(
                    "span",
                    { class: "fs-kb-shield" },
                    "🛡",
                    -1
                    /* CACHED */
                  )),
                  d(
                    "span",
                    cr,
                    y(g.value.title),
                    1
                    /* TEXT */
                  ),
                  t.label ? (o(), u(
                    "span",
                    dr,
                    "· " + y(t.label),
                    1
                    /* TEXT */
                  )) : b("v-if", !0)
                ]),
                d("div", fr, [
                  d(
                    "button",
                    {
                      type: "button",
                      class: "fs-kb-native",
                      "data-testid": "modern-kb-switch-native",
                      onClick: m[0] || (m[0] = (N) => r("switch-native"))
                    },
                    y(f.value.systemKeyboard),
                    1
                    /* TEXT */
                  ),
                  d(
                    "button",
                    {
                      type: "button",
                      class: "fs-kb-done",
                      onClick: _
                    },
                    y(f.value.done),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              d("div", vr, [
                d(
                  "span",
                  {
                    class: V(["fs-kb-preview__val", { "is-empty": !t.displayValue }])
                  },
                  y(t.displayValue || f.value.keyboardTapHint),
                  3
                  /* TEXT, CLASS */
                ),
                t.maxlength ? (o(), u(
                  "span",
                  mr,
                  y(t.displayValue.replace(/\s+/g, "").length) + "/" + y(t.maxlength),
                  1
                  /* TEXT */
                )) : b("v-if", !0)
              ]),
              d("div", yr, [
                (o(!0), u(
                  A,
                  null,
                  X(S.value, (N) => (o(), u("button", {
                    key: N,
                    type: "button",
                    class: V(["fs-kb-key", {
                      "is-fn": N === "__del__" || N === "__clear__" || N === "X" || N === "."
                    }]),
                    "data-kb-key": N,
                    onMousedown: m[1] || (m[1] = ye(() => {
                    }, ["prevent"])),
                    onClick: (z) => h(N)
                  }, [
                    N === "__del__" ? (o(), u(
                      A,
                      { key: 0 },
                      [
                        ge("⌫")
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    )) : N === "__clear__" ? (o(), u(
                      A,
                      { key: 1 },
                      [
                        ge(
                          y(f.value.clear),
                          1
                          /* TEXT */
                        )
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    )) : (o(), u(
                      A,
                      { key: 2 },
                      [
                        ge(
                          y(N),
                          1
                          /* TEXT */
                        )
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    ))
                  ], 42, gr))),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ], 8, sr)
          ], 8, ir)) : b("v-if", !0)
        ]),
        _: 1
        /* STABLE */
      })
    ]));
  }
}), Ua = /* @__PURE__ */ it(pr, [["__scopeId", "data-v-22ae0c63"]]), hr = {
  class: "fs-sig",
  "data-testid": "modern-signature-pad"
}, br = { class: "fs-sig__hint" }, kr = { class: "fs-sig__box" }, _r = {
  key: 0,
  class: "fs-sig__watermark"
}, Sr = { class: "fs-sig__actions" }, Cr = { class: "fs-sig__tip" }, Fr = /* @__PURE__ */ ze({
  __name: "ModernSignaturePad",
  props: {
    visible: { type: Boolean },
    title: { default: "" }
  },
  emits: ["update:visible", "confirm"],
  setup(t, { emit: e }) {
    const n = t, r = ee(rt, "zh-CN"), i = p(() => ue(Ye(te(r)))), c = e, f = E(null), g = E(!1);
    let S = !1, h = null;
    function _() {
      const B = f.value;
      if (!B) return;
      const $ = B.getBoundingClientRect(), O = Math.max(window.devicePixelRatio || 1, 2), U = Math.max(280, Math.round($.width || 320)), H = 190;
      B.width = U * O, B.height = H * O, h = B.getContext("2d"), h && (h.scale(O, O), h.fillStyle = "#FFFFFF", h.fillRect(0, 0, U, H), h.strokeStyle = "#0F172A", h.lineWidth = 2.6, h.lineCap = "round", h.lineJoin = "round", g.value = !1);
    }
    Re(
      () => n.visible,
      async (B) => {
        B && (await Kn(), _());
      }
    );
    function C(B) {
      const O = f.value.getBoundingClientRect();
      return { x: B.clientX - O.left, y: B.clientY - O.top };
    }
    function m(B) {
      var O, U;
      if (!h || !f.value) return;
      (U = (O = f.value).setPointerCapture) == null || U.call(O, B.pointerId), S = !0;
      const $ = C(B);
      h.beginPath(), h.moveTo($.x, $.y), h.lineTo($.x + 0.1, $.y + 0.1), h.stroke(), g.value = !0;
    }
    function N(B) {
      if (!S || !h) return;
      const $ = C(B);
      h.lineTo($.x, $.y), h.stroke();
    }
    function z() {
      S = !1;
    }
    function Q() {
      _();
    }
    function w() {
      if (!f.value || !g.value) return;
      const B = f.value.toDataURL("image/png");
      c("confirm", B), c("update:visible", !1);
    }
    return (B, $) => (o(), be(lt, {
      visible: t.visible,
      title: t.title || i.value.signatureTitle,
      "show-confirm": !0,
      "confirm-text": i.value.signatureConfirm,
      "onUpdate:visible": $[0] || ($[0] = (O) => c("update:visible", O)),
      onConfirm: w
    }, {
      default: qe(() => [
        d("div", hr, [
          d(
            "div",
            br,
            y(i.value.signatureHint),
            1
            /* TEXT */
          ),
          d("div", kr, [
            d(
              "canvas",
              {
                ref_key: "canvasRef",
                ref: f,
                class: "fs-sig__canvas",
                onPointerdown: m,
                onPointermove: N,
                onPointerup: z,
                onPointercancel: z
              },
              null,
              544
              /* NEED_HYDRATION, NEED_PATCH */
            ),
            g.value ? b("v-if", !0) : (o(), u(
              "span",
              _r,
              y(i.value.signatureWatermark),
              1
              /* TEXT */
            ))
          ]),
          d("div", Sr, [
            d(
              "button",
              {
                type: "button",
                class: "fs-sig__clear",
                onClick: Q
              },
              y(i.value.signatureClear),
              1
              /* TEXT */
            ),
            d(
              "span",
              Cr,
              y(g.value ? i.value.signatureReadyTip : i.value.signatureEmptyTip),
              1
              /* TEXT */
            )
          ])
        ])
      ]),
      _: 1
      /* STABLE */
    }, 8, ["visible", "title", "confirm-text"]));
  }
}), xr = /* @__PURE__ */ it(Fr, [["__scopeId", "data-v-db67d4e9"]]), Tr = ["data-modern-skin", "data-field-key", "data-has-error"], wr = {
  key: 0,
  class: "fs-review",
  "data-testid": "modern-review-row"
}, Ar = { class: "fs-review__head" }, Mr = { class: "fs-review__label" }, Dr = {
  key: 0,
  class: "fs-review__val-row"
}, $r = ["src", "alt"], Er = {
  key: 1,
  class: "fs-review__val-row"
}, Ir = {
  key: 0,
  class: "fs-upload-grid"
}, Lr = ["src", "alt"], Nr = {
  key: 1,
  class: "fs-review__empty"
}, Br = {
  key: 2,
  class: "fs-review__list"
}, Rr = {
  key: 0,
  class: "fs-review__empty"
}, Pr = { class: "fs-review__subhead" }, Kr = { class: "fs-review__subk" }, Or = { class: "fs-review__subv" }, Ur = { class: "fs-task-row__left" }, Vr = {
  key: 0,
  viewBox: "0 0 16 16",
  fill: "none"
}, jr = {
  key: 1,
  viewBox: "0 0 16 16",
  fill: "none"
}, qr = { class: "fs-task-row__meta" }, zr = { class: "fs-task-row__label" }, Yr = {
  key: 0,
  class: "fs-req"
}, Gr = { class: "fs-task-row__sub" }, Hr = { class: "fs-task-row__right" }, Wr = ["src", "alt"], Xr = {
  key: 0,
  class: "fs-chevron"
}, Qr = { class: "fs-agree" }, Jr = ["disabled"], Zr = {
  key: 0,
  viewBox: "0 0 14 14",
  fill: "none"
}, ei = { class: "fs-agree__body" }, ti = {
  key: 0,
  class: "fs-req"
}, ai = {
  key: 0,
  class: "fs-agree__links"
}, ni = ["onClick"], li = { class: "fs-doc-body" }, ri = { class: "fs-row" }, ii = { class: "fs-label" }, si = {
  key: 0,
  class: "fs-req"
}, oi = { class: "fs-control-wrap" }, ui = {
  key: 0,
  class: "fs-custom-control",
  "data-custom-control": "1"
}, ci = { class: "fs-input-box fs-input-box--area" }, di = ["value", "placeholder", "disabled", "maxlength"], fi = {
  key: 0,
  class: "fs-counter"
}, vi = {
  key: 0,
  class: "fs-affix fs-affix--prefix"
}, mi = ["value", "type", "inputmode", "readonly", "placeholder", "disabled", "maxlength", "data-keyboard-kind"], yi = {
  key: 1,
  class: "fs-affix fs-affix--suffix"
}, gi = ["title"], pi = ["title"], hi = ["aria-label"], bi = {
  key: 0,
  class: "fs-fintech-hint"
}, ki = {
  key: 0,
  class: "fs-sheet-empty"
}, _i = {
  key: 1,
  class: "fs-sheet-empty"
}, Si = {
  key: 2,
  class: "fs-opt-list"
}, Ci = ["onClick"], Fi = {
  key: 0,
  class: "fs-opt-check"
}, xi = { class: "fs-cascader-tabs" }, Ti = ["onClick"], wi = {
  key: 0,
  class: "fs-sheet-empty"
}, Ai = {
  key: 1,
  class: "fs-sheet-empty is-err"
}, Mi = {
  key: 2,
  class: "fs-opt-list"
}, Di = ["onClick"], $i = {
  key: 0,
  class: "fs-opt-check"
}, Ei = { class: "fs-search-wrap" }, Ii = { class: "fs-input-box fs-input-box--search" }, Li = ["value", "placeholder", "disabled"], Ni = {
  key: 0,
  class: "fs-search-pop"
}, Bi = {
  key: 0,
  class: "fs-search-pop__empty"
}, Ri = ["onMousedown"], Pi = {
  key: 0,
  class: "fs-daterange",
  "data-testid": "modern-daterange-control"
}, Ki = ["disabled"], Oi = { class: "fs-daterange__sep" }, Ui = ["disabled"], Vi = {
  key: 0,
  class: "fs-date-bounds"
}, ji = { class: "fs-date-cols" }, qi = { class: "fs-date-col" }, zi = { class: "fs-date-col__head" }, Yi = { class: "fs-date-col__list" }, Gi = ["onClick"], Hi = {
  key: 0,
  class: "fs-date-col"
}, Wi = { class: "fs-date-col__head" }, Xi = { class: "fs-date-col__list" }, Qi = ["onClick"], Ji = {
  key: 1,
  class: "fs-date-col"
}, Zi = { class: "fs-date-col__head" }, es = { class: "fs-date-col__list" }, ts = ["onClick"], as = ["value", "inputmode", "readonly", "placeholder", "maxlength", "disabled"], ns = ["disabled"], ls = { class: "fs-upload-grid" }, rs = ["src", "alt", "onClick"], is = ["onClick"], ss = {
  key: 0,
  class: "fs-upload-add"
}, os = ["accept"], us = { class: "fs-upload-add__txt" }, cs = ["src", "alt"], ds = {
  class: "fs-files",
  "data-testid": "modern-file-upload"
}, fs = { class: "fs-file-row__name" }, vs = ["onClick"], ms = {
  key: 0,
  class: "fs-file-add"
}, ys = ["accept"], gs = {
  class: "fs-switch-row",
  "data-testid": "modern-switch-control"
}, ps = ["aria-checked", "disabled"], hs = { class: "fs-switch__txt" }, bs = {
  class: "fs-chips",
  "data-testid": "modern-radio-group"
}, ks = ["disabled", "onClick"], _s = {
  class: "fs-chips",
  "data-testid": "modern-checkbox-group"
}, Ss = ["disabled", "onClick"], Cs = {
  key: 0,
  class: "fs-chip__chk"
}, Fs = {
  class: "fs-stepper-ctrl",
  "data-testid": "modern-stepper-control"
}, xs = ["disabled"], Ts = { class: "fs-stepper-num" }, ws = {
  key: 0,
  style: { "font-size": "12px", color: "#64748b", "margin-left": "3px", "font-weight": "400" }
}, As = ["disabled"], Ms = {
  class: "fs-rate",
  "data-testid": "modern-rate-control"
}, Ds = ["disabled", "onClick"], $s = {
  key: 0,
  class: "fs-rate-txt"
}, Es = { class: "fs-slider-row" }, Is = ["value", "min", "max", "step", "disabled"], Ls = { class: "fs-slider-val" }, Ns = {
  class: "fs-list",
  "data-testid": "modern-list-control"
}, Bs = {
  key: 0,
  class: "fs-list__empty"
}, Rs = ["data-list-index"], Ps = { class: "fs-list__card-head" }, Ks = { class: "fs-list__card-title" }, Os = ["onClick"], Us = { class: "fs-list__subfields" }, Vs = { class: "fs-list__sublabel" }, js = {
  key: 0,
  class: "fs-req"
}, qs = ["value", "disabled", "onChange"], zs = { value: "" }, Ys = ["value"], Gs = {
  key: 1,
  class: "fs-chips"
}, Hs = ["disabled", "onClick"], Ws = ["disabled", "onClick"], Xs = ["value", "disabled", "onInput"], Qs = ["value", "type", "inputmode", "maxlength", "placeholder", "disabled", "onInput"], Js = {
  key: 5,
  class: "fs-list__suberr",
  "data-testid": "modern-list-suberr"
}, Zs = {
  key: 1,
  class: "fs-list__undo",
  role: "status",
  "aria-live": "polite",
  "data-testid": "modern-list-undo-bar"
}, eo = { class: "fs-trigger-box" }, to = { class: "fs-trigger-val is-placeholder" }, ao = {
  key: 1,
  class: "fs-help"
}, no = /* @__PURE__ */ ze({
  __name: "ModernFormItem",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(t) {
    const e = t, n = ee(cl, void 0), r = ee(Xa, void 0), i = ee(Za, "fin-minimal"), c = ee(Hl, "auto"), f = ee(Wl, !1), g = ee(Xl, null), S = ee(rt, "zh-CN"), h = ee(Ql, null), _ = ee("customControls", void 0), C = p(() => Ye(te(S))), m = p(() => ue(C.value)), N = p(() => {
      const a = te(_) || {}, l = te(h) || {};
      return Hn({ ...a, ...l }, e.item);
    });
    function z(a, l) {
      K.value = "";
      const s = I.value === "error";
      R(a, l, l ? void 0 : { skipVerify: !s });
    }
    function Q(a) {
      var s;
      const l = a !== void 0 ? a : (s = e.field) == null ? void 0 : s.value;
      R(l, "inputBlur");
    }
    const w = p(() => {
      const a = te(i);
      return a && ie[a] ? a : "fin-minimal";
    }), B = p(
      () => te(c) || "auto"
    ), $ = p(() => !!te(f)), O = p(() => {
      const a = te(g);
      return typeof a == "function" ? a : null;
    });
    let U = 0;
    function H(a, l) {
      var s;
      (s = O.value) == null || s.call(O, {
        type: a,
        timestamp: Date.now(),
        fieldKey: e.item.key,
        fieldType: e.item.type,
        ...l
      });
    }
    const se = p(() => Jn(e.item)), Ce = E(!1), J = p(
      () => r ? te(r) : null
    ), Pe = p(
      () => n ? te(n) : Jt
    ), L = p(() => Pl(e.item.type)), ae = p(() => Fl(e.item)), k = p(() => e.item.props || {}), T = p(() => {
      var a;
      return !!((a = e.field) != null && a.disabled || e.item.disabled);
    }), ce = p(() => {
      var a, l;
      return typeof ((a = e.field) == null ? void 0 : a.required) == "boolean" ? e.field.required : e.item.required === !0 || ((l = e.item.rules) == null ? void 0 : l.some((s) => s.type === "required"));
    }), st = p(
      () => dl(e.item.labelPosition, Pe.value)
    ), x = p(() => e.item.type === "textarea" || e.item.type === "imageUpload" || e.item.type === "fileUpload" || e.item.type === "agreement" || e.item.type === "list" || e.item.type === "radioGroup" || e.item.type === "checkboxGroup" || e.item.type === "dateRange" ? !0 : st.value === "top"), j = p(
      () => fl(e.item.labelWidth, Pe.value)
    ), K = E(""), G = E(!1), le = E(!1), Z = E(!1), ve = p(() => {
      var l, s;
      if ((l = e.field) != null && l.errMsg || K.value || G.value && Z.value && !le.value) return "";
      const a = rl(e.item, (s = e.field) == null ? void 0 : s.value, C.value);
      return a.valid ? "" : a.reason || "";
    }), I = p(() => {
      var a, l;
      return (a = e.field) != null && a.errMsg || K.value || ve.value ? "error" : (l = e.field) != null && l.warningMsg ? "warning" : "default";
    });
    function tn(a) {
      return a ? /共用业务|高频独立|fieldKey=|语料|绑定\s*\d+\s*个字段/.test(a) : !1;
    }
    const Tt = p(() => {
      const a = String(e.item.help || "").trim();
      return !a || tn(a) ? "" : a;
    }), ot = p(() => {
      var l, s;
      const a = ((l = e.field) == null ? void 0 : l.errMsg) || K.value || ve.value || ((s = e.field) == null ? void 0 : s.warningMsg) || "";
      return C.value === "en-US" && a === "字段不能为空" ? "This field is required" : a;
    }), Y = E("");
    Re(
      () => {
        var a;
        return (a = e.field) == null ? void 0 : a.value;
      },
      (a) => {
        a && typeof a == "object" && "name" in a ? Y.value = String(a.name ?? "") : Y.value = a == null ? "" : String(a);
      },
      { immediate: !0 }
    );
    function R(a, l, s) {
      e.formCore.setControlData(e.item.key, a, {
        eventType: l,
        ...s != null && s.skipVerify ? { skipVerify: !0 } : {},
        ...s != null && s.skipRelation ? { skipRelation: !0 } : {}
      }), H("field_change");
    }
    Re(
      () => {
        var a;
        return (a = e.field) == null ? void 0 : a.errMsg;
      },
      (a, l) => {
        a && a !== l && H("field_error", { errorMessage: String(a) });
      }
    );
    const $e = p(() => Wn(e.item)), wt = p(() => za($e.value, C.value)), ut = E(!1), ta = E(null), aa = p(
      () => !T.value && !$.value && Xn($e.value, B.value)
    ), de = p(
      () => aa.value && !ut.value
    );
    function At() {
      Z.value = !1, ut.value = !0, setTimeout(() => {
        var a;
        (a = ta.value) == null || a.focus();
      }, 30);
    }
    function an() {
      ut.value = !1, G.value = !0, Z.value = !0;
    }
    const nn = p(() => {
      const a = String(k.value.keyboardType || "").toLowerCase();
      return a === "number" || a === "digit" ? "text" : e.item.type === "phone" ? "tel" : "text";
    }), ln = p(() => {
      if (de.value) return "none";
      const a = String(k.value.keyboardType || "").toLowerCase();
      return a === "digit" ? "decimal" : a === "number" ? "numeric" : e.item.type === "number" ? "decimal" : e.item.type === "phone" || e.item.type === "bankCard" ? "numeric" : "text";
    }), Ee = p(
      () => typeof k.value.maxlength == "number" ? k.value.maxlength : void 0
    ), na = p(
      () => typeof k.value.decimalPlaces == "number" ? k.value.decimalPlaces : 2
    ), rn = p(() => k.value.clearable !== !1), la = p(
      () => zn(Y.value, e.item.label)
    ), ra = p(() => G.value && !de.value ? Y.value : Pa(Y.value, e.item));
    function ia() {
      le.value = I.value === "error", G.value = !0, U = Date.now(), H("field_focus"), de.value && (Z.value = !0);
    }
    function sa() {
      de.value && (G.value || (le.value = I.value === "error"), G.value = !0, U || (U = Date.now(), H("field_focus")), Z.value = !0);
    }
    function Mt(a) {
      const l = a.target;
      if (e.item.type === "textarea") {
        Y.value = l.value, (I.value === "error" || le.value) && (K.value = "", R(l.value, void 0, { skipRelation: !0 }));
        return;
      }
      const s = Qn(l.value, $e.value), F = Ra(s, $e.value, {
        maxlength: Ee.value,
        decimalPlaces: na.value
      });
      Y.value = F, l.value !== F && (l.value = F), (I.value === "error" || le.value) && (K.value = "", R(F, void 0, { skipRelation: !0 }));
    }
    function Dt() {
      Z.value || (G.value = !1, le.value = !1, K.value = "", U && (H("field_blur", { durationMs: Date.now() - U }), U = 0), R((Y.value || "").trim(), "inputBlur"));
    }
    function $t() {
      Y.value = "", K.value = "", R("", "inputBlur");
    }
    function oa(a) {
      const l = Ra(`${Y.value}${a}`, $e.value, {
        maxlength: Ee.value,
        decimalPlaces: na.value
      });
      Y.value = l, K.value = "";
      const s = I.value === "error" || le.value;
      R(l, void 0, { skipVerify: !s, skipRelation: !0 });
    }
    function ua() {
      const a = Y.value.slice(0, -1);
      Y.value = a, K.value = "";
      const l = I.value === "error" || le.value;
      R(a, void 0, { skipVerify: !l, skipRelation: !0 });
    }
    function ca() {
      Y.value = "", K.value = "";
      const a = I.value === "error" || le.value;
      R("", void 0, { skipVerify: !a, skipRelation: !0 });
    }
    function da() {
      Z.value = !1, G.value = !1, le.value = !1, U && (H("field_blur", { durationMs: Date.now() - U }), U = 0), R((Y.value || "").trim(), "inputBlur");
    }
    const Ge = p(() => Qa(e.field)), fa = p(
      () => ae.value ? xl(ae.value, e.field, C.value) : m.value.taskGoDefault
    ), ct = E(!1), dt = p(() => {
      var l;
      const a = (l = e.field) == null ? void 0 : l.value;
      return a && typeof a == "object" && typeof a.signatureDataUrl == "string" ? String(a.signatureDataUrl) : "";
    });
    function sn(a) {
      R(
        {
          code: "signed",
          name: m.value.signatureDoneName,
          signatureDataUrl: a
        },
        "pickChange"
      );
    }
    async function on() {
      var l;
      if (T.value || $.value || !ae.value) return;
      const a = (l = J.value) == null ? void 0 : l.launchTask;
      if (typeof a == "function") {
        try {
          const s = await a({
            key: e.item.key,
            taskType: ae.value.taskType,
            taskCategory: ae.value.taskCategory,
            item: e.item,
            field: e.field
          });
          if (s && typeof s == "object" && s.useBuiltInSignaturePad) {
            ct.value = !0;
            return;
          }
          s !== void 0 && R(s, "pickChange");
        } catch {
        }
        return;
      }
      ae.value.taskType === "signature" && (ct.value = !0);
    }
    const va = E([]), Et = E(!1), He = E(!1), ma = E(""), Fe = E([]), ft = p(
      () => k.value.isSingle === !1 || k.value.multiple === !0
    ), xe = p(() => {
      var s;
      const a = (s = e.field) == null ? void 0 : s.options;
      if (Array.isArray(a) && a.length) return a;
      const l = e.item.initOptions;
      return Array.isArray(l) && l.length ? l : va.value;
    }), ya = p(() => {
      const a = ma.value.trim().toLowerCase();
      return a ? xe.value.filter(
        (l) => String(l.name || "").toLowerCase().includes(a) || String(l.code || "").toLowerCase().includes(a)
      ) : xe.value;
    }), It = p(() => {
      var l;
      const a = (l = e.field) == null ? void 0 : l.value;
      if (Array.isArray(a))
        return a.map((s) => {
          if (s && typeof s == "object") return s.name || s.code;
          const F = xe.value.find((P) => String(P.code) === String(s));
          return F ? F.name : s;
        }).filter(Boolean).join(C.value === "en-US" ? ", " : "、");
      if (a && typeof a == "object" && "name" in a) return String(a.name || "");
      if (a != null && a !== "") {
        const s = xe.value.find((F) => String(F.code) === String(a));
        return String(s ? s.name : a);
      }
      return "";
    });
    async function un() {
      var a, l;
      if (!T.value) {
        if (!xe.value.length && typeof ((a = J.value) == null ? void 0 : a.loadSelectOptions) == "function") {
          Et.value = !0;
          try {
            const s = await J.value.loadSelectOptions({
              key: e.item.key,
              item: e.item,
              formCore: e.formCore
            });
            Array.isArray(s) && (va.value = s);
          } finally {
            Et.value = !1;
          }
        }
        if (ft.value) {
          const s = (l = e.field) == null ? void 0 : l.value;
          Fe.value = Array.isArray(s) ? s.map((F) => String(F && typeof F == "object" ? F.code : F)).filter(Boolean) : [];
        }
        He.value = !0;
      }
    }
    function ga(a) {
      var F;
      if (ft.value) return Fe.value.includes(String(a));
      const l = (F = e.field) == null ? void 0 : F.value, s = l && typeof l == "object" ? l.code : l;
      return s != null && String(s) === String(a);
    }
    function cn(a) {
      if (ft.value) {
        const s = String(a.code);
        Fe.value.includes(s) ? Fe.value = Fe.value.filter((F) => F !== s) : Fe.value = [...Fe.value, s];
        return;
      }
      const l = e.item.valueType === "object" ? { code: a.code, name: a.name } : String(a.code);
      R(l, "pickChange"), He.value = !1;
    }
    function dn() {
      const a = xe.value.filter(
        (s) => Fe.value.includes(String(s.code))
      ), l = e.item.valueType === "object" ? a.map((s) => ({ code: s.code, name: s.name })) : a.map((s) => String(s.code));
      R(l, "pickChange"), He.value = !1;
    }
    const vt = E(!1), We = E(!1), Ke = E(""), Te = E([]), me = E([]), pe = E(0), fn = p(
      () => L.value.controlId === "address-control" && k.value.taskType === "map"
    ), Lt = p(() => {
      var l;
      const a = (l = e.field) == null ? void 0 : l.value;
      return Array.isArray(a) && a.length ? a.map((s) => s && typeof s == "object" ? s.name || s.code : s).join(" / ") : a && typeof a == "object" && Array.isArray(a.pathNames) ? a.pathNames.join(" / ") : a && typeof a == "object" && "name" in a ? String(a.name || "") : typeof a == "string" ? a : "";
    });
    function we(a) {
      return (a || []).map((l) => {
        const s = Array.isArray(l.children) ? we(l.children) : Array.isArray(l.child) ? we(l.child) : void 0, F = s != null && s.length || l.children === !0 || l.hasChildren === !0 || l.isLeaf === !1 ? !0 : l.children === !1 || l.hasChildren === !1 || l.isLeaf === !0 ? !1 : void 0;
        return {
          code: String(l.value ?? l.code ?? l.adcode ?? l.name ?? l.label ?? ""),
          name: String(l.label ?? l.name ?? l.value ?? l.code ?? ""),
          ...s ? { child: s } : {},
          ...F !== void 0 ? { hasChildren: F } : {}
        };
      });
    }
    function pa() {
      var P, W, q;
      const a = L.value.controlId === "address-control", l = String(k.value.linkageUrl || k.value.asyncUrl || k.value.url || ""), s = a ? (P = J.value) == null ? void 0 : P.loadAddressChildren : ((W = J.value) == null ? void 0 : W.loadCascaderChildren) || (k.value.dict === "cn-regions" ? (q = J.value) == null ? void 0 : q.loadAddressChildren : void 0), F = a || l ? e.formCore : void 0;
      return Vl(
        s ? (ne, _e) => s(ne, { ..._e, item: e.item }) : void 0,
        F
      );
    }
    async function vn() {
      if (T.value) return;
      vt.value = !0, Ke.value = "", Te.value = [], pe.value = 0;
      const a = e.item.initOptions;
      if (Array.isArray(a) && a.length) {
        me.value = [we(a)];
        return;
      }
      const l = pa(), s = String(k.value.linkageUrl || k.value.asyncUrl || k.value.url || ""), F = Number(k.value.maxLevel || k.value.mapLevel || 3);
      if (l.mode !== "sample") {
        We.value = !0;
        try {
          const P = await l.fetchRoot(s, F), W = L.value.controlId === "address-control" || k.value.dict === "cn-regions" ? we(Xt) : [];
          me.value = [P.length ? we(P) : W];
        } catch {
          L.value.controlId === "address-control" || k.value.dict === "cn-regions" ? me.value = [we(Xt)] : (Ke.value = m.value.regionLoadFailed, me.value = [[]]);
        } finally {
          We.value = !1;
        }
        return;
      }
      me.value = [
        L.value.controlId === "address-control" || k.value.dict === "cn-regions" ? we(Xt) : []
      ];
    }
    async function mn(a) {
      const l = pe.value, s = [...Te.value.slice(0, l), { code: a.code, name: a.name }];
      Te.value = s;
      const F = Number(k.value.maxLevel || k.value.mapLevel || 3);
      if (Array.isArray(a.child) && a.child.length) {
        me.value = [...me.value.slice(0, l + 1), a.child], pe.value = l + 1;
        return;
      }
      const P = pa(), W = String(k.value.linkageUrl || k.value.asyncUrl || k.value.url || "");
      if (P.mode !== "sample" && a.hasChildren !== !1 && s.length < F && (L.value.controlId === "address-control" || a.hasChildren === !0 || !(Array.isArray(e.item.initOptions) && e.item.initOptions.length))) {
        We.value = !0, Ke.value = "";
        try {
          const ne = await P.loadChild(
            { value: a.code, label: a.name },
            {
              url: W,
              path: s.slice(0, -1).map((at) => ({ value: at.code, label: at.name })),
              maxLevel: F
            }
          ), _e = we(ne);
          if (_e.length) {
            me.value = [...me.value.slice(0, l + 1), _e], pe.value = l + 1;
            return;
          }
        } catch {
          Ke.value = m.value.regionLoadFailed;
          return;
        } finally {
          We.value = !1;
        }
      }
      R(s, "pickChange"), vt.value = !1;
    }
    async function yn() {
      var l;
      if (T.value) return;
      const a = (l = J.value) == null ? void 0 : l.launchTask;
      if (typeof a == "function")
        try {
          const s = await a({
            key: e.item.key,
            taskType: "map",
            taskCategory: "TASKS",
            item: e.item,
            field: e.field
          });
          s !== void 0 && R(s, "pickChange");
        } catch {
        }
    }
    const Ie = E([]), mt = E(!1), Oe = E(!1);
    let Xe = null;
    function gn(a) {
      const l = a.target.value;
      Y.value = l, Xe && clearTimeout(Xe);
      const s = l.trim();
      if (!s) {
        Ie.value = [], Oe.value = !1;
        return;
      }
      Oe.value = !0, Xe = setTimeout(async () => {
        var F;
        mt.value = !0;
        try {
          if (typeof ((F = J.value) == null ? void 0 : F.searchSuggest) == "function") {
            const P = await J.value.searchSuggest(s, { item: e.item });
            Ie.value = hl(P, k.value.valueCustomKey);
          } else
            Ie.value = jl.filter((P) => P.includes(s)).map((P, W) => ({
              code: `SAMPLE_${W}`,
              name: P,
              raw: { code: `SAMPLE_${W}`, name: P }
            }));
        } finally {
          mt.value = !1;
        }
      }, 180);
    }
    function pn(a) {
      Y.value = a.name, Oe.value = !1, Ie.value = [], R(bl(a, k.value.extraResKeys), "searchChange");
    }
    function hn() {
      G.value = !1, setTimeout(() => {
        Oe.value = !1;
      }, 160), _l(k.value) && R(kl(Y.value), "searchChange");
    }
    const Le = p(() => vl(e.item)), Qe = E(!1), Nt = E("single"), Bt = /* @__PURE__ */ new Date(), Ne = E(Bt.getFullYear()), Ue = E(Bt.getMonth() + 1), yt = E(Bt.getDate()), gt = p(() => String(k.value.minDate || "").trim()), pt = p(() => String(k.value.maxDate || "").trim()), ha = p(() => !!(k.value.allowLongTerm ?? e.item.type === "dateRange")), he = p(() => {
      var l;
      const a = (l = e.field) == null ? void 0 : l.value;
      return Array.isArray(a) ? [String(a[0] || ""), String(a[1] || "")] : a && typeof a == "object" ? [String(a.start || ""), String(a.end || "")] : ["", ""];
    }), bn = p(() => {
      const a = (/* @__PURE__ */ new Date()).getFullYear(), l = gt.value && Number(gt.value.slice(0, 4)) || a - 60, s = pt.value && Number(pt.value.slice(0, 4)) || a + 20, F = [];
      for (let P = s; P >= l; P--) F.push(P);
      return F;
    }), kn = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], _n = p(() => {
      const a = new Date(Ne.value, Ue.value, 0).getDate();
      return Array.from({ length: a }, (l, s) => s + 1);
    });
    function Rt(a = "single") {
      var F;
      if (T.value) return;
      Nt.value = a;
      const s = (a === "start" ? he.value[0] : a === "end" ? he.value[1] : String(((F = e.field) == null ? void 0 : F.value) || "")).match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?/);
      s && (Ne.value = Number(s[1]), s[2] && (Ue.value = Number(s[2])), s[3] && (yt.value = Number(s[3]))), Qe.value = !0;
    }
    function Sn() {
      const a = (s) => String(s).padStart(2, "0");
      let l = `${Ne.value}-${a(Ue.value)}-${a(yt.value)}`;
      Le.value.granularity === "year" ? l = String(Ne.value) : Le.value.granularity === "month" && (l = `${Ne.value}-${a(Ue.value)}`), Nt.value === "start" ? R([l, he.value[1]], "pickChange") : Nt.value === "end" ? R([he.value[0], l], "pickChange") : R(l, "pickChange"), Qe.value = !1;
    }
    const ba = p(() => e.item.placeholder ? e.item.placeholder : C.value === "en-US" ? Le.value.granularity === "year" ? m.value.datePlaceholderYear : Le.value.granularity === "month" ? m.value.datePlaceholderMonth : m.value.datePlaceholderDay : Le.value.placeholder);
    function Pt(a) {
      return a === "长期" || a === "long_term" || a === "Long-term";
    }
    function Kt(a, l = "") {
      return a ? Pt(a) ? m.value.dateLongTerm : a : l;
    }
    function ka() {
      if (T.value) return;
      const a = m.value.dateLongTermValue;
      e.item.type === "dateRange" ? R([he.value[0], a], "pickChange") : R(a, "pickChange"), Qe.value = !1;
    }
    const Ae = p(
      () => yl(e.item, { defaultFalseValue: "" })
    ), ht = p(
      () => {
        var a;
        return gl((a = e.field) == null ? void 0 : a.value, Ae.value);
      }
    ), Ve = E(null), _a = p({
      get: () => !!Ve.value,
      set: (a) => {
        a || (Ve.value = null);
      }
    });
    function Sa() {
      T.value || R(
        ht.value ? Ae.value.falseValue : Ae.value.trueValue,
        "pickChange"
      );
    }
    const Ot = p(() => {
      var a;
      return Number(((a = e.field) == null ? void 0 : a.value) ?? k.value.min ?? 0);
    });
    function Cn(a) {
      R(Number(a.target.value), "pickChange");
    }
    const bt = p(() => ({
      countdownSeconds: wl(k.value),
      maxlength: Al(k.value),
      buttonText: k.value.verifyText || k.value.btnText || k.value.sendText ? Ml(k.value) : m.value.verifyCodeButton
    })), Be = E(0);
    let je = null;
    async function Fn() {
      var F, P;
      if (T.value || Be.value > 0) return;
      K.value = "";
      const a = k.value.mobileKey || k.value.bindMobileKey || k.value.phoneFieldKey, l = ((F = e.formCore) == null ? void 0 : F.fields) || {}, s = a || (l.mobile ? "mobile" : l.phone ? "phone" : "");
      if (s && l[s]) {
        const W = String(l[s].value ?? "").trim(), q = W ? Ha(W, {
          allowInternational: !!(k.value.allowInternational || C.value === "en-US"),
          locale: C.value
        }) : { valid: !1, reason: m.value.valMobileRequiredBeforeCode };
        if (!q.valid) {
          K.value = q.reason || m.value.valMobileRequiredBeforeCode;
          return;
        }
      }
      typeof ((P = J.value) == null ? void 0 : P.sendVerifyCode) == "function" && await J.value.sendVerifyCode({
        item: e.item
      }), Be.value = bt.value.countdownSeconds, je = setInterval(() => {
        Be.value -= 1, Be.value <= 0 && je && (clearInterval(je), je = null);
      }, 1e3);
    }
    const ke = p(() => ({
      maxCount: Tl(k.value),
      maxSizeMB: typeof k.value.maxSizeMB == "number" ? k.value.maxSizeMB : 10,
      accept: Array.isArray(k.value.accept) ? k.value.accept : typeof k.value.accept == "string" ? k.value.accept.split(",").map((a) => a.trim()).filter(Boolean) : void 0
    })), kt = E(""), Me = p(() => {
      var l;
      const a = (l = e.field) == null ? void 0 : l.value;
      return Array.isArray(a) ? a.map(
        (s) => typeof s == "string" ? { url: s } : { url: s.url || s.path || "", name: s.name, size: s.size }
      ) : [];
    });
    async function Ca(a) {
      var W, q;
      const l = a.target, s = (W = l.files) == null ? void 0 : W[0];
      if (l.value = "", !s || T.value) return;
      K.value = "";
      const F = ll(
        { name: s.name, size: s.size, type: s.type },
        { maxSizeMB: ke.value.maxSizeMB, accept: ke.value.accept, locale: C.value }
      );
      if (!F.valid) {
        K.value = F.reason || m.value.uploadGuardFallback;
        return;
      }
      let P = URL.createObjectURL(s);
      if (typeof ((q = J.value) == null ? void 0 : q.uploadFile) == "function") {
        const ne = await J.value.uploadFile(
          { name: s.name, size: s.size, raw: s },
          { item: e.item }
        );
        ne != null && ne.url && (P = ne.url);
      }
      R([...Me.value, { url: P, name: s.name, size: s.size }], "pickChange");
    }
    function Fa(a) {
      T.value || (K.value = "", R(
        Me.value.filter((l, s) => s !== a),
        "pickChange"
      ));
    }
    const xa = p(() => k.value.activeValue !== void 0 ? k.value.activeValue : !0), xn = p(() => k.value.inactiveValue !== void 0 ? k.value.inactiveValue : !1), _t = p(() => {
      var a;
      return ((a = e.field) == null ? void 0 : a.value) === xa.value;
    });
    function Tn() {
      T.value || R(_t.value ? xn.value : xa.value, "pickChange");
    }
    const Ut = p(
      () => xe.value
    );
    function wn(a) {
      if (T.value || a.disabled) return;
      const l = e.item.valueType === "object" ? { code: a.code, name: a.name } : String(a.code);
      R(l, "pickChange");
    }
    function An(a) {
      var F;
      const l = (F = e.field) == null ? void 0 : F.value, s = l && typeof l == "object" ? l.code : l;
      return s != null && String(s) === String(a);
    }
    const Vt = p(() => {
      var l;
      const a = (l = e.field) == null ? void 0 : l.value;
      return Array.isArray(a) ? a.map((s) => String(s && typeof s == "object" ? s.code : s)).filter(Boolean) : [];
    });
    function Mn(a) {
      if (T.value || a.disabled) return;
      K.value = "";
      const l = String(a.code), s = Vt.value;
      let F;
      if (s.includes(l)) {
        const q = typeof k.value.minSelect == "number" ? k.value.minSelect : 0;
        if (s.length - 1 < q) {
          K.value = m.value.minSelectError(q);
          return;
        }
        F = s.filter((ne) => ne !== l);
      } else {
        const q = typeof k.value.maxSelect == "number" ? k.value.maxSelect : 999;
        if (s.length >= q) {
          K.value = m.value.maxSelectError(q);
          return;
        }
        F = [...s, l];
      }
      const P = Ut.value.filter((q) => F.includes(String(q.code))), W = e.item.valueType === "object" ? P.map((q) => ({ code: q.code, name: q.name })) : P.map((q) => String(q.code));
      R(W, "pickChange");
    }
    const St = p(() => typeof k.value.min == "number" ? k.value.min : 0), Ta = p(() => typeof k.value.max == "number" ? k.value.max : 9999), wa = p(() => typeof k.value.step == "number" && k.value.step > 0 ? k.value.step : 1), Ct = p(() => {
      var s;
      const a = (s = e.field) == null ? void 0 : s.value;
      if (a == null || a === "") return St.value;
      const l = Number(a);
      return Number.isFinite(l) ? l : St.value;
    });
    function Aa(a) {
      if (T.value) return;
      const l = Math.min(Ta.value, Math.max(St.value, Ct.value + a));
      R(l, "pickChange");
    }
    const Ma = p(() => {
      const a = typeof k.value.max == "number" ? k.value.max : k.value.count;
      return typeof a == "number" && a > 0 ? a : 5;
    }), jt = p(() => {
      var l;
      const a = Number((l = e.field) == null ? void 0 : l.value);
      return Number.isFinite(a) ? a : 0;
    });
    function Dn(a) {
      T.value || R(a, "pickChange");
    }
    const qt = p(() => {
      var l;
      const a = e.item.subItems || ((l = e.item.props) == null ? void 0 : l.subItems);
      return Array.isArray(a) ? a : [];
    }), Je = p(
      () => {
        var a;
        return e.item.listMeta || ((a = e.item.props) == null ? void 0 : a.listMeta) || {};
      }
    ), fe = p(
      () => {
        var a;
        return Array.isArray((a = e.field) == null ? void 0 : a.value) ? e.field.value : [];
      }
    ), $n = p(() => Number(Je.value.minItems ?? 0)), En = p(
      () => Je.value.maxItems != null ? Number(Je.value.maxItems) : 20
    ), Da = p(
      () => !T.value && fe.value.length < En.value
    ), $a = p(
      () => !T.value && Je.value.removable !== !1 && fe.value.length > $n.value
    ), Ea = p(
      () => il(e.item, fe.value, C.value)
    );
    function Ze(a, l) {
      const s = a == null ? void 0 : a[l.key];
      return s && typeof s == "object" ? String(s.code ?? s.name ?? "") : s == null ? "" : String(s);
    }
    function et(a, l, s) {
      const F = fe.value.map((P, W) => {
        if (W !== a) return P;
        let q = s;
        if (l.type === "select" && Array.isArray(l.initOptions) && l.valueType === "object") {
          const ne = l.initOptions.find((_e) => String(_e.code) === String(s));
          q = ne ? { code: ne.code, name: ne.name } : s;
        }
        return { ...P || {}, [l.key]: q };
      });
      R(F, "inputBlur");
    }
    function In() {
      if (!Da.value) return;
      const a = {};
      for (const l of qt.value)
        l.defaultValue !== void 0 && (a[l.key] = l.defaultValue);
      R([...fe.value, a], "pickChange");
    }
    const De = E(null);
    let tt = null;
    function zt() {
      tt && (clearTimeout(tt), tt = null);
    }
    function Ln(a) {
      if (!$a.value) return;
      const l = fe.value[a];
      l && (zt(), De.value = { index: a, row: { ...l } }, tt = setTimeout(() => {
        De.value = null, tt = null;
      }, 4e3)), R(
        fe.value.filter((s, F) => F !== a),
        "pickChange"
      );
    }
    function Nn() {
      if (!De.value || T.value) return;
      zt();
      const { index: a, row: l } = De.value;
      De.value = null;
      const s = [...fe.value];
      s.splice(Math.min(Math.max(0, a), s.length), 0, l), R(s, "pickChange");
    }
    Na(zt);
    const Yt = p(() => {
      if (L.value.controlId === "select-control") return It.value;
      if (L.value.controlId === "address-control" || L.value.controlId === "cascader-control")
        return Lt.value;
      if (L.value.controlId === "agreement-control")
        return ht.value ? m.value.agreementChecked : m.value.agreementUnchecked;
      if (L.value.controlId === "slider-control")
        return String(Ot.value);
      const a = Y.value.trim();
      return a ? Pa(a, e.item) : "";
    }), Bn = p(() => {
      const a = Yt.value;
      return a ? se.value && !Ce.value ? Ya(Y.value, e.item) : a : m.value.reviewEmpty;
    });
    return Na(() => {
      Xe && clearTimeout(Xe), je && clearInterval(je);
    }), (a, l) => {
      var s, F, P, W, q, ne, _e, at, Ia;
      return o(), u("div", {
        class: V(["fs-field", [
          x.value ? "fs-field--top" : "fs-field--inline",
          `fs-field--${I.value}`,
          { "is-focused": G.value, "is-disabled": T.value }
        ]]),
        "data-modern-skin": w.value,
        "data-field-key": t.item.key,
        "data-has-error": I.value === "error" ? "1" : void 0,
        style: Va({ "--fs-label-width": j.value })
      }, [
        b(" 0. 只读审阅与脱敏态（Review Mode：高对比度，适合信贷复核与确认页） "),
        $.value ? (o(), u("div", wr, [
          d("div", Ar, [
            d(
              "span",
              Mr,
              y(t.item.label || ((s = ae.value) == null ? void 0 : s.label) || Ae.value.displayLabel),
              1
              /* TEXT */
            ),
            se.value && Yt.value ? (o(), u(
              "button",
              {
                key: 0,
                type: "button",
                class: "fs-review__eye",
                "data-testid": "review-mask-toggle",
                onClick: l[0] || (l[0] = (v) => Ce.value = !Ce.value)
              },
              y(Ce.value ? m.value.reviewHide : m.value.reviewReveal),
              1
              /* TEXT */
            )) : b("v-if", !0)
          ]),
          ae.value ? (o(), u("div", Dr, [
            dt.value ? (o(), u("img", {
              key: 0,
              src: dt.value,
              class: "fs-sig-thumb",
              alt: m.value.signatureAltSigned
            }, null, 8, $r)) : b("v-if", !0),
            d(
              "span",
              {
                class: V(["fs-task-pill", { "is-done": Ge.value }])
              },
              y(fa.value),
              3
              /* TEXT, CLASS */
            )
          ])) : L.value.controlId === "image-upload-control" ? (o(), u("div", Er, [
            Me.value.length ? (o(), u("div", Ir, [
              (o(!0), u(
                A,
                null,
                X(Me.value, (v, D) => (o(), u("div", {
                  key: v.url + D,
                  class: "fs-upload-thumb"
                }, [
                  d("img", {
                    src: v.url,
                    alt: v.name || m.value.uploadImageAlt
                  }, null, 8, Lr)
                ]))),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : (o(), u(
              "span",
              Nr,
              y(m.value.reviewNotUploaded),
              1
              /* TEXT */
            ))
          ])) : t.item.type === "list" || L.value.controlId === "list-control" ? (o(), u("div", Br, [
            fe.value.length ? b("v-if", !0) : (o(), u(
              "div",
              Rr,
              y(m.value.reviewNoItems),
              1
              /* TEXT */
            )),
            (o(!0), u(
              A,
              null,
              X(fe.value, (v, D) => (o(), u("div", {
                key: D,
                class: "fs-review__subcard"
              }, [
                d(
                  "div",
                  Pr,
                  y(m.value.listItemTitle(D + 1)),
                  1
                  /* TEXT */
                ),
                (o(!0), u(
                  A,
                  null,
                  X(qt.value, (M) => (o(), u("div", {
                    key: M.key,
                    class: "fs-review__subline"
                  }, [
                    d(
                      "span",
                      Kr,
                      y(M.label || M.key),
                      1
                      /* TEXT */
                    ),
                    d(
                      "span",
                      Or,
                      y(Ze(v, M) || "—"),
                      1
                      /* TEXT */
                    )
                  ]))),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ]))),
              128
              /* KEYED_FRAGMENT */
            ))
          ])) : (o(), u(
            "div",
            {
              key: 3,
              class: V(["fs-review__val", { "is-empty": !Yt.value }])
            },
            y(Bn.value),
            3
            /* TEXT, CLASS */
          ))
        ])) : ae.value && !N.value ? (o(), u(
          A,
          { key: 1 },
          [
            b(" 1. 外跳任务与签名：金融级状态卡片行（支持内置 Canvas 手写签名板；若宿主通过 customControls 显式覆写则让位） "),
            d("div", {
              class: "fs-task-row",
              onClick: on
            }, [
              d("div", Ur, [
                d(
                  "span",
                  {
                    class: V(["fs-task-row__icon", { "is-done": Ge.value }])
                  },
                  [
                    Ge.value ? (o(), u("svg", Vr, [...l[21] || (l[21] = [
                      d(
                        "path",
                        {
                          d: "M3.5 8.5L6.5 11.5L12.5 4.8",
                          stroke: "currentColor",
                          "stroke-width": "1.8",
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round"
                        },
                        null,
                        -1
                        /* CACHED */
                      )
                    ])])) : (o(), u("svg", jr, [...l[22] || (l[22] = [
                      d(
                        "rect",
                        {
                          x: "2.5",
                          y: "2.5",
                          width: "11",
                          height: "11",
                          rx: "2.5",
                          stroke: "currentColor",
                          "stroke-width": "1.4"
                        },
                        null,
                        -1
                        /* CACHED */
                      ),
                      d(
                        "path",
                        {
                          d: "M5.5 8h5M8 5.5v5",
                          stroke: "currentColor",
                          "stroke-width": "1.4",
                          "stroke-linecap": "round"
                        },
                        null,
                        -1
                        /* CACHED */
                      )
                    ])]))
                  ],
                  2
                  /* CLASS */
                ),
                d("div", qr, [
                  d("div", zr, [
                    ce.value ? (o(), u("span", Yr, "*")) : b("v-if", !0),
                    ge(
                      y(t.item.label || ae.value.label),
                      1
                      /* TEXT */
                    )
                  ]),
                  d(
                    "div",
                    Gr,
                    y(ae.value.taskCategory) + " · " + y(ae.value.taskType),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              d("div", Hr, [
                dt.value ? (o(), u("img", {
                  key: 0,
                  src: dt.value,
                  class: "fs-sig-thumb",
                  alt: m.value.signatureAltPreview
                }, null, 8, Wr)) : b("v-if", !0),
                d(
                  "span",
                  {
                    class: V(["fs-task-pill", { "is-done": Ge.value }])
                  },
                  [
                    ge(
                      y(fa.value) + " ",
                      1
                      /* TEXT */
                    ),
                    !Ge.value && !T.value ? (o(), u("span", Xr, "›")) : b("v-if", !0)
                  ],
                  2
                  /* CLASS */
                )
              ]),
              ae.value.taskType === "signature" ? (o(), be(xr, {
                key: 0,
                visible: ct.value,
                "onUpdate:visible": l[1] || (l[1] = (v) => ct.value = v),
                title: t.item.label || m.value.signatureTitle,
                onConfirm: sn
              }, null, 8, ["visible", "title"])) : b("v-if", !0)
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : L.value.controlId === "agreement-control" && !N.value ? (o(), u(
          A,
          { key: 2 },
          [
            b(" 2. 协议确认（若宿主通过 customControls 显式覆写则让位） "),
            d("div", Qr, [
              d("button", {
                type: "button",
                class: V(["fs-agree__check", { "is-checked": ht.value }]),
                disabled: T.value,
                onClick: Sa
              }, [
                ht.value ? (o(), u("svg", Zr, [...l[23] || (l[23] = [
                  d(
                    "path",
                    {
                      d: "M3 7.2L5.8 10L11 4.2",
                      stroke: "currentColor",
                      "stroke-width": "1.8",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round"
                    },
                    null,
                    -1
                    /* CACHED */
                  )
                ])])) : b("v-if", !0)
              ], 10, Jr),
              d("div", ei, [
                d("div", {
                  class: "fs-agree__text",
                  onClick: Sa
                }, [
                  ce.value ? (o(), u("span", ti, "*")) : b("v-if", !0),
                  ge(
                    y(Ae.value.displayLabel),
                    1
                    /* TEXT */
                  )
                ]),
                Ae.value.hasAgreementLinks ? (o(), u("div", ai, [
                  (o(!0), u(
                    A,
                    null,
                    X(Ae.value.agreements, (v) => (o(), u("button", {
                      key: v.title,
                      type: "button",
                      class: "fs-agree__link",
                      onClick: (D) => Ve.value = v
                    }, y(C.value === "en-US" ? v.title : `《${v.title}》`), 9, ni))),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])) : b("v-if", !0)
              ]),
              nt(lt, {
                visible: _a.value,
                "onUpdate:visible": l[2] || (l[2] = (v) => _a.value = v),
                title: ((F = Ve.value) == null ? void 0 : F.title) || m.value.agreementDetailTitle,
                "cancel-text": m.value.close
              }, {
                default: qe(() => {
                  var v, D;
                  return [
                    d(
                      "div",
                      li,
                      y(((v = Ve.value) == null ? void 0 : v.content) || ((D = Ve.value) == null ? void 0 : D.url) || Ae.value.displayLabel),
                      1
                      /* TEXT */
                    )
                  ];
                }),
                _: 1
                /* STABLE */
              }, 8, ["visible", "title", "cancel-text"])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : (o(), u(
          A,
          { key: 3 },
          [
            b(" 3. 常规表单行（label + control） "),
            d("div", ri, [
              d("label", ii, [
                ce.value ? (o(), u("span", si, "*")) : b("v-if", !0),
                ge(
                  y(t.item.label),
                  1
                  /* TEXT */
                )
              ]),
              d("div", oi, [
                b(" 3.0 宿主自定义控件插槽（按 item.key → item.type → item.render 优先匹配） "),
                N.value ? (o(), u("div", ui, [
                  (o(), be(ja(N.value), {
                    item: t.item,
                    field: t.field,
                    value: (P = t.field) == null ? void 0 : P.value,
                    "model-value": (W = t.field) == null ? void 0 : W.value,
                    disabled: T.value,
                    readonly: $.value,
                    "err-msg": ot.value,
                    locale: C.value,
                    "form-core": t.formCore,
                    "host-handlers": J.value,
                    "on-change": z,
                    "on-blur": Q,
                    "onUpdate:modelValue": l[3] || (l[3] = (v) => z(v)),
                    onChange: l[4] || (l[4] = (v, D) => z(v, D)),
                    onBlur: l[5] || (l[5] = (v) => Q(v))
                  }, null, 40, ["item", "field", "value", "model-value", "disabled", "readonly", "err-msg", "locale", "form-core", "host-handlers"]))
                ])) : L.value.controlId === "input-control" && t.item.type === "textarea" ? (o(), u(
                  A,
                  { key: 1 },
                  [
                    b(" 3a. Textarea "),
                    d("div", ci, [
                      d("textarea", {
                        value: Y.value,
                        class: "fs-textarea",
                        rows: "3",
                        placeholder: t.item.placeholder || m.value.inputPlaceholder,
                        disabled: T.value,
                        maxlength: Ee.value,
                        onFocus: l[6] || (l[6] = (v) => G.value = !0),
                        onInput: Mt,
                        onBlur: Dt
                      }, null, 40, di),
                      Ee.value ? (o(), u(
                        "div",
                        fi,
                        y(Y.value.length) + "/" + y(Ee.value),
                        1
                        /* TEXT */
                      )) : b("v-if", !0)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "input-control" ? (o(), u(
                  A,
                  { key: 2 },
                  [
                    b(" 3b. Input / Number / Phone / Idcard / BankCard (支持前后缀单位槽) "),
                    d("div", {
                      class: "fs-input-box",
                      onClick: sa
                    }, [
                      k.value.prefix ? (o(), u(
                        "span",
                        vi,
                        y(k.value.prefix),
                        1
                        /* TEXT */
                      )) : b("v-if", !0),
                      d("input", {
                        ref_key: "inputElRef",
                        ref: ta,
                        value: ra.value,
                        type: nn.value,
                        inputmode: ln.value,
                        readonly: de.value,
                        class: V(["fs-input", { "is-custom-kb": de.value }]),
                        placeholder: t.item.placeholder || m.value.inputPlaceholder,
                        disabled: T.value,
                        maxlength: de.value ? void 0 : Ee.value,
                        "data-keyboard-kind": $e.value,
                        onFocus: ia,
                        onInput: Mt,
                        onBlur: Dt
                      }, null, 42, mi),
                      k.value.suffix || k.value.unit ? (o(), u(
                        "span",
                        yi,
                        y(k.value.suffix || k.value.unit),
                        1
                        /* TEXT */
                      )) : b("v-if", !0),
                      de.value && wt.value.badge ? (o(), u("button", {
                        key: 2,
                        type: "button",
                        class: "fs-kb-tag",
                        title: m.value.keyboardHintWithSystem(wt.value.title),
                        onClick: ye(At, ["stop"])
                      }, y(wt.value.badge), 9, gi)) : aa.value && ut.value ? (o(), u("button", {
                        key: 3,
                        type: "button",
                        class: "fs-kb-tag",
                        title: m.value.switchToSoftKeyboardTitle,
                        onClick: ye(an, ["stop"])
                      }, y(m.value.switchToSoftKeyboard), 9, pi)) : b("v-if", !0),
                      rn.value && Y.value && !T.value ? (o(), u("button", {
                        key: 4,
                        type: "button",
                        class: "fs-clear-btn",
                        "aria-label": m.value.clear,
                        onMousedown: ye($t, ["prevent"]),
                        onClick: ye($t, ["stop"])
                      }, " × ", 40, hi)) : b("v-if", !0)
                    ]),
                    la.value ? (o(), u(
                      "div",
                      bi,
                      y(la.value),
                      1
                      /* TEXT */
                    )) : b("v-if", !0),
                    de.value ? (o(), be(Ua, {
                      key: 1,
                      visible: Z.value,
                      "onUpdate:visible": l[7] || (l[7] = (v) => Z.value = v),
                      kind: $e.value,
                      label: t.item.label,
                      "display-value": ra.value,
                      maxlength: Ee.value,
                      onKey: oa,
                      onBackspace: ua,
                      onClear: ca,
                      onDone: da,
                      onSwitchNative: At
                    }, null, 8, ["visible", "kind", "label", "display-value", "maxlength"])) : b("v-if", !0)
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "select-control" ? (o(), u(
                  A,
                  { key: 3 },
                  [
                    b(" 3c. Select (single / multi) "),
                    d("div", {
                      class: "fs-trigger-box",
                      onClick: un
                    }, [
                      d(
                        "span",
                        {
                          class: V(["fs-trigger-val", { "is-placeholder": !It.value }])
                        },
                        y(It.value || t.item.placeholder || m.value.selectPlaceholder),
                        3
                        /* TEXT, CLASS */
                      ),
                      l[24] || (l[24] = d(
                        "span",
                        { class: "fs-chevron" },
                        "›",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    nt(lt, {
                      visible: He.value,
                      "onUpdate:visible": l[8] || (l[8] = (v) => He.value = v),
                      title: k.value.dialogTitle || t.item.label || m.value.selectPlaceholder,
                      "show-confirm": ft.value,
                      searchable: xe.value.length > 6,
                      onSearch: l[9] || (l[9] = (v) => ma.value = v),
                      onConfirm: dn
                    }, {
                      default: qe(() => [
                        Et.value ? (o(), u(
                          "div",
                          ki,
                          y(m.value.loadingOptions),
                          1
                          /* TEXT */
                        )) : ya.value.length ? (o(), u("div", Si, [
                          (o(!0), u(
                            A,
                            null,
                            X(ya.value, (v) => (o(), u("button", {
                              key: String(v.code),
                              type: "button",
                              class: V(["fs-opt-item", { "is-active": ga(v.code) }]),
                              onClick: (D) => cn(v)
                            }, [
                              d(
                                "span",
                                null,
                                y(v.name),
                                1
                                /* TEXT */
                              ),
                              ga(v.code) ? (o(), u("span", Fi, "✓")) : b("v-if", !0)
                            ], 10, Ci))),
                            128
                            /* KEYED_FRAGMENT */
                          ))
                        ])) : (o(), u(
                          "div",
                          _i,
                          y(m.value.noOptions),
                          1
                          /* TEXT */
                        ))
                      ]),
                      _: 1
                      /* STABLE */
                    }, 8, ["visible", "title", "show-confirm", "searchable"])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "address-control" || L.value.controlId === "cascader-control" ? (o(), u(
                  A,
                  { key: 4 },
                  [
                    b(" 3d. Address & Cascader "),
                    d("div", {
                      class: "fs-trigger-box",
                      onClick: vn
                    }, [
                      d(
                        "span",
                        {
                          class: V(["fs-trigger-val", { "is-placeholder": !Lt.value }])
                        },
                        y(Lt.value || t.item.placeholder || (L.value.controlId === "address-control" ? m.value.selectAddressPlaceholder : m.value.selectPlaceholder)),
                        3
                        /* TEXT, CLASS */
                      ),
                      fn.value ? (o(), u(
                        "button",
                        {
                          key: 0,
                          type: "button",
                          class: "fs-map-pill",
                          onClick: ye(yn, ["stop"])
                        },
                        y(m.value.mapPicker),
                        1
                        /* TEXT */
                      )) : b("v-if", !0),
                      l[25] || (l[25] = d(
                        "span",
                        { class: "fs-chevron" },
                        "›",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    nt(lt, {
                      visible: vt.value,
                      "onUpdate:visible": l[11] || (l[11] = (v) => vt.value = v),
                      title: k.value.dialogTitle || t.item.label || m.value.selectRegionTitle
                    }, {
                      default: qe(() => [
                        d("div", xi, [
                          (o(!0), u(
                            A,
                            null,
                            X(Te.value, (v, D) => (o(), u("button", {
                              key: v.code,
                              type: "button",
                              class: V(["fs-ctab", { "is-active": pe.value === D }]),
                              onClick: (M) => pe.value = D
                            }, y(v.name), 11, Ti))),
                            128
                            /* KEYED_FRAGMENT */
                          )),
                          me.value.length > Te.value.length ? (o(), u(
                            "button",
                            {
                              key: 0,
                              type: "button",
                              class: "fs-ctab is-active",
                              onClick: l[10] || (l[10] = (v) => pe.value = Te.value.length)
                            },
                            y(m.value.selectPlaceholder),
                            1
                            /* TEXT */
                          )) : b("v-if", !0)
                        ]),
                        We.value ? (o(), u(
                          "div",
                          wi,
                          y(m.value.loadingRegion),
                          1
                          /* TEXT */
                        )) : Ke.value ? (o(), u(
                          "div",
                          Ai,
                          y(Ke.value),
                          1
                          /* TEXT */
                        )) : (o(), u("div", Mi, [
                          (o(!0), u(
                            A,
                            null,
                            X(me.value[pe.value] || [], (v) => {
                              var D, M;
                              return o(), u("button", {
                                key: v.code,
                                type: "button",
                                class: V(["fs-opt-item", { "is-active": ((D = Te.value[pe.value]) == null ? void 0 : D.code) === v.code }]),
                                onClick: (Gt) => mn(v)
                              }, [
                                d(
                                  "span",
                                  null,
                                  y(v.name),
                                  1
                                  /* TEXT */
                                ),
                                ((M = Te.value[pe.value]) == null ? void 0 : M.code) === v.code ? (o(), u("span", $i, " ✓ ")) : b("v-if", !0)
                              ], 10, Di);
                            }),
                            128
                            /* KEYED_FRAGMENT */
                          ))
                        ]))
                      ]),
                      _: 1
                      /* STABLE */
                    }, 8, ["visible", "title"])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "search-control" ? (o(), u(
                  A,
                  { key: 5 },
                  [
                    b(" 3e. Search "),
                    d("div", Ei, [
                      d("div", Ii, [
                        l[26] || (l[26] = d(
                          "svg",
                          {
                            class: "fs-search-icon",
                            viewBox: "0 0 16 16",
                            fill: "none"
                          },
                          [
                            d("circle", {
                              cx: "7.2",
                              cy: "7.2",
                              r: "4.8",
                              stroke: "currentColor",
                              "stroke-width": "1.4"
                            }),
                            d("path", {
                              d: "M11 11l3 3",
                              stroke: "currentColor",
                              "stroke-width": "1.4",
                              "stroke-linecap": "round"
                            })
                          ],
                          -1
                          /* CACHED */
                        )),
                        d("input", {
                          value: Y.value,
                          type: "text",
                          class: "fs-input",
                          placeholder: t.item.placeholder || m.value.searchInputPlaceholder,
                          disabled: T.value,
                          onFocus: l[12] || (l[12] = (v) => {
                            G.value = !0, Ie.value.length && (Oe.value = !0);
                          }),
                          onInput: gn,
                          onBlur: hn
                        }, null, 40, Li),
                        Y.value && !T.value ? (o(), u(
                          "button",
                          {
                            key: 0,
                            type: "button",
                            class: "fs-clear-btn",
                            onMousedown: ye($t, ["prevent"])
                          },
                          " × ",
                          32
                          /* NEED_HYDRATION */
                        )) : b("v-if", !0)
                      ]),
                      Oe.value && (mt.value || Ie.value.length) ? (o(), u("div", Ni, [
                        mt.value ? (o(), u(
                          "div",
                          Bi,
                          y(m.value.searching),
                          1
                          /* TEXT */
                        )) : b("v-if", !0),
                        (o(!0), u(
                          A,
                          null,
                          X(Ie.value, (v) => (o(), u("button", {
                            key: v.code,
                            type: "button",
                            class: "fs-search-pop__item",
                            onMousedown: ye((D) => pn(v), ["prevent"])
                          }, y(v.name), 41, Ri))),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])) : b("v-if", !0)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "date-control" || L.value.controlId === "date-range-control" ? (o(), u(
                  A,
                  { key: 6 },
                  [
                    b(" 3f. Date & DateRange (含 minDate/maxDate 与“长期有效”快捷项) "),
                    L.value.controlId === "date-range-control" ? (o(), u("div", Pi, [
                      d("button", {
                        type: "button",
                        class: "fs-daterange__btn",
                        disabled: T.value,
                        onClick: l[13] || (l[13] = (v) => Rt("start"))
                      }, [
                        d(
                          "span",
                          {
                            class: V({ "is-placeholder": !he.value[0] })
                          },
                          y(Kt(he.value[0], m.value.dateStart)),
                          3
                          /* TEXT, CLASS */
                        )
                      ], 8, Ki),
                      d(
                        "span",
                        Oi,
                        y(m.value.dateTo),
                        1
                        /* TEXT */
                      ),
                      d("button", {
                        type: "button",
                        class: "fs-daterange__btn",
                        disabled: T.value,
                        onClick: l[14] || (l[14] = (v) => Rt("end"))
                      }, [
                        d(
                          "span",
                          {
                            class: V({ "is-placeholder": !he.value[1] })
                          },
                          y(Kt(he.value[1], m.value.dateEnd)),
                          3
                          /* TEXT, CLASS */
                        )
                      ], 8, Ui),
                      ha.value && !T.value ? (o(), u(
                        "button",
                        {
                          key: 0,
                          type: "button",
                          class: V(["fs-longterm-btn", { "is-active": Pt(he.value[1]) }]),
                          "data-testid": "modern-date-longterm",
                          onClick: ka
                        },
                        y(m.value.dateLongTerm),
                        3
                        /* TEXT, CLASS */
                      )) : b("v-if", !0)
                    ])) : (o(), u("div", {
                      key: 1,
                      class: "fs-trigger-box",
                      onClick: l[15] || (l[15] = (v) => Rt("single"))
                    }, [
                      d(
                        "span",
                        {
                          class: V(["fs-trigger-val", { "is-placeholder": !((q = t.field) != null && q.value) }])
                        },
                        y(Kt((ne = t.field) != null && ne.value ? String(t.field.value) : "", ba.value)),
                        3
                        /* TEXT, CLASS */
                      ),
                      ha.value && !T.value ? (o(), u(
                        "button",
                        {
                          key: 0,
                          type: "button",
                          class: V(["fs-longterm-btn", { "is-active": Pt(String(((_e = t.field) == null ? void 0 : _e.value) || "")) }]),
                          onClick: ye(ka, ["stop"])
                        },
                        y(m.value.dateLongTerm),
                        3
                        /* TEXT, CLASS */
                      )) : b("v-if", !0),
                      l[27] || (l[27] = d(
                        "span",
                        { class: "fs-chevron" },
                        "›",
                        -1
                        /* CACHED */
                      ))
                    ])),
                    nt(lt, {
                      visible: Qe.value,
                      "onUpdate:visible": l[16] || (l[16] = (v) => Qe.value = v),
                      title: t.item.label || ba.value,
                      "show-confirm": !0,
                      onConfirm: Sn
                    }, {
                      default: qe(() => [
                        gt.value || pt.value ? (o(), u(
                          "div",
                          Vi,
                          y(m.value.dateRangeBounds(gt.value || m.value.dateUnlimited, pt.value || m.value.dateUnlimited)),
                          1
                          /* TEXT */
                        )) : b("v-if", !0),
                        d("div", ji, [
                          d("div", qi, [
                            d(
                              "div",
                              zi,
                              y(m.value.dateYearHead),
                              1
                              /* TEXT */
                            ),
                            d("div", Yi, [
                              (o(!0), u(
                                A,
                                null,
                                X(bn.value, (v) => (o(), u("button", {
                                  key: v,
                                  type: "button",
                                  class: V(["fs-date-opt", { "is-active": Ne.value === v }]),
                                  onClick: (D) => Ne.value = v
                                }, y(m.value.dateYearOption(v)), 11, Gi))),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ])
                          ]),
                          Le.value.granularity !== "year" ? (o(), u("div", Hi, [
                            d(
                              "div",
                              Wi,
                              y(m.value.dateMonthHead),
                              1
                              /* TEXT */
                            ),
                            d("div", Xi, [
                              (o(), u(
                                A,
                                null,
                                X(kn, (v) => d("button", {
                                  key: v,
                                  type: "button",
                                  class: V(["fs-date-opt", { "is-active": Ue.value === v }]),
                                  onClick: (D) => Ue.value = v
                                }, y(m.value.dateMonthOption(v)), 11, Qi)),
                                64
                                /* STABLE_FRAGMENT */
                              ))
                            ])
                          ])) : b("v-if", !0),
                          Le.value.granularity === "day" ? (o(), u("div", Ji, [
                            d(
                              "div",
                              Zi,
                              y(m.value.dateDayHead),
                              1
                              /* TEXT */
                            ),
                            d("div", es, [
                              (o(!0), u(
                                A,
                                null,
                                X(_n.value, (v) => (o(), u("button", {
                                  key: v,
                                  type: "button",
                                  class: V(["fs-date-opt", { "is-active": yt.value === v }]),
                                  onClick: (D) => yt.value = v
                                }, y(m.value.dateDayOption(v)), 11, ts))),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ])
                          ])) : b("v-if", !0)
                        ])
                      ]),
                      _: 1
                      /* STABLE */
                    }, 8, ["visible", "title"])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "verify-code-control" ? (o(), u(
                  A,
                  { key: 7 },
                  [
                    b(" 3g. VerifyCode "),
                    d("div", {
                      class: "fs-input-box",
                      onClick: sa
                    }, [
                      d("input", {
                        value: Y.value,
                        type: "tel",
                        inputmode: de.value ? "none" : "numeric",
                        readonly: de.value,
                        autocomplete: "one-time-code",
                        class: "fs-input",
                        placeholder: t.item.placeholder || m.value.verifyCodePlaceholder,
                        maxlength: bt.value.maxlength,
                        disabled: T.value,
                        onFocus: ia,
                        onInput: Mt,
                        onBlur: Dt
                      }, null, 40, as),
                      d("button", {
                        type: "button",
                        class: "fs-code-btn",
                        disabled: T.value || Be.value > 0,
                        onClick: ye(Fn, ["stop"])
                      }, y(Be.value > 0 ? `${Be.value}s` : bt.value.buttonText), 9, ns)
                    ]),
                    de.value ? (o(), be(Ua, {
                      key: 0,
                      visible: Z.value,
                      "onUpdate:visible": l[17] || (l[17] = (v) => Z.value = v),
                      kind: "number",
                      label: t.item.label || m.value.verifyCodeLabel,
                      "display-value": Y.value,
                      maxlength: bt.value.maxlength,
                      onKey: oa,
                      onBackspace: ua,
                      onClear: ca,
                      onDone: da,
                      onSwitchNative: At
                    }, null, 8, ["visible", "label", "display-value", "maxlength"])) : b("v-if", !0)
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "image-upload-control" ? (o(), u(
                  A,
                  { key: 8 },
                  [
                    b(" 3h. ImageUpload (支持点击大图预览与大小/格式前端拦截) "),
                    d("div", ls, [
                      (o(!0), u(
                        A,
                        null,
                        X(Me.value, (v, D) => (o(), u("div", {
                          key: v.url + D,
                          class: "fs-upload-thumb"
                        }, [
                          d("img", {
                            src: v.url,
                            alt: v.name || m.value.uploadImageAlt,
                            onClick: (M) => kt.value = v.url
                          }, null, 8, rs),
                          T.value ? b("v-if", !0) : (o(), u("button", {
                            key: 0,
                            type: "button",
                            class: "fs-upload-del",
                            onClick: (M) => Fa(D)
                          }, " × ", 8, is))
                        ]))),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      !T.value && Me.value.length < ke.value.maxCount ? (o(), u("label", ss, [
                        d("input", {
                          type: "file",
                          accept: ke.value.accept ? ke.value.accept.join(",") : "image/*",
                          hidden: "",
                          onChange: Ca
                        }, null, 40, os),
                        l[28] || (l[28] = d(
                          "span",
                          { class: "fs-upload-add__plus" },
                          "+",
                          -1
                          /* CACHED */
                        )),
                        d(
                          "span",
                          us,
                          y(m.value.uploadAddText),
                          1
                          /* TEXT */
                        )
                      ])) : b("v-if", !0)
                    ]),
                    (o(), be(Qt, { to: "body" }, [
                      kt.value ? (o(), u("div", {
                        key: 0,
                        class: "fs-lightbox",
                        onClick: l[18] || (l[18] = (v) => kt.value = "")
                      }, [
                        d("img", {
                          src: kt.value,
                          alt: m.value.uploadLightboxAlt
                        }, null, 8, cs)
                      ])) : b("v-if", !0)
                    ]))
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "file-upload-control" ? (o(), u(
                  A,
                  { key: 9 },
                  [
                    b(" 3h2. FileUpload (PDF/Word/Excel 通用附件上传) "),
                    d("div", ds, [
                      (o(!0), u(
                        A,
                        null,
                        X(Me.value, (v, D) => (o(), u("div", {
                          key: v.url + D,
                          class: "fs-file-row"
                        }, [
                          d(
                            "span",
                            fs,
                            "📄 " + y(v.name || v.url),
                            1
                            /* TEXT */
                          ),
                          T.value ? b("v-if", !0) : (o(), u("button", {
                            key: 0,
                            type: "button",
                            class: "fs-list__del",
                            onClick: (M) => Fa(D)
                          }, y(m.value.delete), 9, vs))
                        ]))),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      !T.value && Me.value.length < ke.value.maxCount ? (o(), u("label", ms, [
                        d("input", {
                          type: "file",
                          accept: ke.value.accept ? ke.value.accept.join(",") : ".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg",
                          hidden: "",
                          onChange: Ca
                        }, null, 40, ys),
                        d(
                          "span",
                          null,
                          y(m.value.uploadFileAdd(ke.value.maxSizeMB)),
                          1
                          /* TEXT */
                        )
                      ])) : b("v-if", !0)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "switch-control" ? (o(), u(
                  A,
                  { key: 10 },
                  [
                    b(" 3i. Switch (开关) "),
                    d("div", gs, [
                      d("button", {
                        type: "button",
                        role: "switch",
                        "aria-checked": _t.value,
                        class: V(["fs-switch", { "is-on": _t.value }]),
                        disabled: T.value,
                        onClick: Tn
                      }, [...l[29] || (l[29] = [
                        d(
                          "span",
                          { class: "fs-switch__thumb" },
                          null,
                          -1
                          /* CACHED */
                        )
                      ])], 10, ps),
                      d(
                        "span",
                        hs,
                        y(_t.value ? k.value.activeText || m.value.switchOn : k.value.inactiveText || m.value.switchOff),
                        1
                        /* TEXT */
                      )
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "radio-group-control" ? (o(), u(
                  A,
                  { key: 11 },
                  [
                    b(" 3i2. RadioGroup (平铺单选标签组) "),
                    d("div", bs, [
                      (o(!0), u(
                        A,
                        null,
                        X(Ut.value, (v) => (o(), u("button", {
                          key: String(v.code),
                          type: "button",
                          class: V(["fs-chip", { "is-active": An(v.code) }]),
                          disabled: T.value || v.disabled,
                          onClick: (D) => wn(v)
                        }, y(v.name), 11, ks))),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "checkbox-group-control" ? (o(), u(
                  A,
                  { key: 12 },
                  [
                    b(" 3i3. CheckboxGroup (平铺多选标签组) "),
                    d("div", _s, [
                      (o(!0), u(
                        A,
                        null,
                        X(Ut.value, (v) => (o(), u("button", {
                          key: String(v.code),
                          type: "button",
                          class: V(["fs-chip", { "is-active": Vt.value.includes(String(v.code)) }]),
                          disabled: T.value || v.disabled,
                          onClick: (D) => Mn(v)
                        }, [
                          Vt.value.includes(String(v.code)) ? (o(), u("span", Cs, "✓")) : b("v-if", !0),
                          ge(
                            " " + y(v.name),
                            1
                            /* TEXT */
                          )
                        ], 10, Ss))),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "stepper-control" ? (o(), u(
                  A,
                  { key: 13 },
                  [
                    b(" 3i4. Stepper (步进器) "),
                    d("div", Fs, [
                      d("button", {
                        type: "button",
                        class: "fs-stepper-btn",
                        disabled: T.value || Ct.value <= St.value,
                        onClick: l[19] || (l[19] = (v) => Aa(-wa.value))
                      }, "−", 8, xs),
                      d("span", Ts, [
                        ge(
                          y(Ct.value),
                          1
                          /* TEXT */
                        ),
                        k.value.unit ? (o(), u(
                          "span",
                          ws,
                          y(k.value.unit),
                          1
                          /* TEXT */
                        )) : b("v-if", !0)
                      ]),
                      d("button", {
                        type: "button",
                        class: "fs-stepper-btn",
                        disabled: T.value || Ct.value >= Ta.value,
                        onClick: l[20] || (l[20] = (v) => Aa(wa.value))
                      }, "+", 8, As)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "rate-control" ? (o(), u(
                  A,
                  { key: 14 },
                  [
                    b(" 3i5. Rate (星级评分) "),
                    d("div", Ms, [
                      (o(!0), u(
                        A,
                        null,
                        X(Ma.value, (v) => (o(), u("button", {
                          key: v,
                          type: "button",
                          class: V(["fs-rate-star", { "is-on": v <= jt.value }]),
                          disabled: T.value,
                          onClick: (D) => Dn(v)
                        }, " ★ ", 10, Ds))),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      jt.value > 0 ? (o(), u(
                        "span",
                        $s,
                        y(jt.value) + " / " + y(Ma.value),
                        1
                        /* TEXT */
                      )) : b("v-if", !0)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : L.value.controlId === "slider-control" ? (o(), u(
                  A,
                  { key: 15 },
                  [
                    b(" 3i6. Slider "),
                    d("div", Es, [
                      d("input", {
                        type: "range",
                        class: "fs-slider",
                        value: Ot.value,
                        min: k.value.min ?? 0,
                        max: k.value.max ?? 100,
                        step: k.value.step ?? 1,
                        disabled: T.value,
                        onInput: Cn
                      }, null, 40, Is),
                      d(
                        "span",
                        Ls,
                        y(Ot.value),
                        1
                        /* TEXT */
                      )
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : t.item.type === "list" || L.value.controlId === "list-control" ? (o(), u(
                  A,
                  { key: 16 },
                  [
                    b(" 3j. Repeatable List (紧急联系人/共借人/多条记录) "),
                    d("div", Ns, [
                      fe.value.length ? b("v-if", !0) : (o(), u(
                        "div",
                        Bs,
                        y(m.value.listEmpty),
                        1
                        /* TEXT */
                      )),
                      (o(!0), u(
                        A,
                        null,
                        X(fe.value, (v, D) => (o(), u("div", {
                          key: D,
                          class: "fs-list__card",
                          "data-list-index": D
                        }, [
                          d("div", Ps, [
                            d(
                              "span",
                              Ks,
                              y(m.value.listItemTitle(D + 1)),
                              1
                              /* TEXT */
                            ),
                            $a.value ? (o(), u("button", {
                              key: 0,
                              type: "button",
                              class: "fs-list__del",
                              onClick: (M) => Ln(D)
                            }, y(m.value.delete), 9, Os)) : b("v-if", !0)
                          ]),
                          d("div", Us, [
                            (o(!0), u(
                              A,
                              null,
                              X(qt.value, (M) => {
                                var Gt, La;
                                return o(), u("div", {
                                  key: M.key,
                                  class: "fs-list__subrow"
                                }, [
                                  d("label", Vs, [
                                    M.required ? (o(), u("span", js, "*")) : b("v-if", !0),
                                    ge(
                                      y(M.label || M.key),
                                      1
                                      /* TEXT */
                                    )
                                  ]),
                                  M.type === "select" && Array.isArray(M.initOptions) ? (o(), u("select", {
                                    key: 0,
                                    class: "fs-list__subselect",
                                    value: Ze(v, M),
                                    disabled: T.value,
                                    onChange: (re) => et(D, M, re.target.value)
                                  }, [
                                    d(
                                      "option",
                                      zs,
                                      y(M.placeholder || m.value.selectPlaceholder),
                                      1
                                      /* TEXT */
                                    ),
                                    (o(!0), u(
                                      A,
                                      null,
                                      X(M.initOptions, (re) => (o(), u("option", {
                                        key: String(re.code),
                                        value: String(re.code)
                                      }, y(re.name), 9, Ys))),
                                      128
                                      /* KEYED_FRAGMENT */
                                    ))
                                  ], 40, qs)) : M.type === "radioGroup" && Array.isArray(M.initOptions) ? (o(), u("div", Gs, [
                                    (o(!0), u(
                                      A,
                                      null,
                                      X(M.initOptions, (re) => (o(), u("button", {
                                        key: String(re.code),
                                        type: "button",
                                        class: V(["fs-chip fs-chip--sm", { "is-active": Ze(v, M) === String(re.code) }]),
                                        disabled: T.value,
                                        onClick: (Eo) => et(D, M, String(re.code))
                                      }, y(re.name), 11, Hs))),
                                      128
                                      /* KEYED_FRAGMENT */
                                    ))
                                  ])) : M.type === "switch" ? (o(), u("button", {
                                    key: 2,
                                    type: "button",
                                    class: V(["fs-switch", { "is-on": !!(v != null && v[M.key]) }]),
                                    disabled: T.value,
                                    onClick: (re) => et(D, M, v != null && v[M.key] ? "" : "1")
                                  }, [...l[30] || (l[30] = [
                                    d(
                                      "span",
                                      { class: "fs-switch__thumb" },
                                      null,
                                      -1
                                      /* CACHED */
                                    )
                                  ])], 10, Ws)) : M.type === "date" ? (o(), u("input", {
                                    key: 3,
                                    class: "fs-list__subinput",
                                    type: "date",
                                    value: Ze(v, M),
                                    disabled: T.value,
                                    onInput: (re) => et(D, M, re.target.value)
                                  }, null, 40, Xs)) : (o(), u("input", {
                                    key: 4,
                                    class: "fs-list__subinput",
                                    value: Ze(v, M),
                                    type: M.type === "phone" ? "tel" : "text",
                                    inputmode: M.type === "phone" ? "numeric" : M.type === "number" ? "decimal" : "text",
                                    maxlength: (Gt = M.props) == null ? void 0 : Gt.maxlength,
                                    placeholder: M.placeholder || m.value.inputPlaceholder,
                                    disabled: T.value,
                                    onInput: (re) => et(D, M, re.target.value)
                                  }, null, 40, Qs)),
                                  (La = Ea.value.rowErrors[D]) != null && La[M.key] ? (o(), u(
                                    "p",
                                    Js,
                                    y(Ea.value.rowErrors[D][M.key]),
                                    1
                                    /* TEXT */
                                  )) : b("v-if", !0)
                                ]);
                              }),
                              128
                              /* KEYED_FRAGMENT */
                            ))
                          ])
                        ], 8, Rs))),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      De.value ? (o(), u("div", Zs, [
                        d(
                          "span",
                          null,
                          y(C.value === "en-US" ? `Removed item #${De.value.index + 1}` : `已删除第 ${De.value.index + 1} 项`),
                          1
                          /* TEXT */
                        ),
                        d(
                          "button",
                          {
                            type: "button",
                            class: "fs-list__undo-btn",
                            "data-testid": "modern-list-undo-btn",
                            onClick: Nn
                          },
                          y(C.value === "en-US" ? "Undo" : "撤销"),
                          1
                          /* TEXT */
                        )
                      ])) : b("v-if", !0),
                      Da.value ? (o(), u(
                        "button",
                        {
                          key: 2,
                          type: "button",
                          class: "fs-list__add",
                          "data-testid": "modern-list-add-btn",
                          onClick: In
                        },
                        y(Je.value.addButtonText || m.value.listAddDefault),
                        1
                        /* TEXT */
                      )) : b("v-if", !0)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : (o(), u(
                  A,
                  { key: 17 },
                  [
                    b(" 3k. Fallback "),
                    d("div", eo, [
                      d(
                        "span",
                        to,
                        y(((at = t.field) == null ? void 0 : at.showValue) || ((Ia = t.field) == null ? void 0 : Ia.value) || m.value.fallbackControl(t.item.type)),
                        1
                        /* TEXT */
                      )
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                ))
              ])
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )),
        b(" 统一三层反馈槽：报错 / 软提示 / 帮助说明互不覆盖（只读审阅态隐藏） "),
        !$.value && (ot.value || Tt.value) ? (o(), u(
          "div",
          {
            key: 4,
            class: V(["fs-feedback", { "is-inline": !x.value && !ae.value && L.value.controlId !== "agreement-control" }])
          },
          [
            ot.value ? (o(), u(
              "p",
              {
                key: 0,
                class: V(["fs-msg", `is-${I.value}`])
              },
              [
                l[31] || (l[31] = d(
                  "span",
                  { class: "fs-msg__dot" },
                  null,
                  -1
                  /* CACHED */
                )),
                ge(
                  y(ot.value),
                  1
                  /* TEXT */
                )
              ],
              2
              /* CLASS */
            )) : b("v-if", !0),
            Tt.value ? (o(), u(
              "p",
              ao,
              y(Tt.value),
              1
              /* TEXT */
            )) : b("v-if", !0)
          ],
          2
          /* CLASS */
        )) : b("v-if", !0)
      ], 14, Tr);
    };
  }
}), lo = /* @__PURE__ */ it(no, [["__scopeId", "data-v-25ac048c"]]), en = /* @__PURE__ */ ze({
  __name: "ModernFormItemBridge",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(t) {
    const e = t, n = p(() => {
      const r = e.item;
      return (r == null ? void 0 : r.raw) || r;
    });
    return (r, i) => (o(), be(lo, {
      item: n.value,
      field: t.field,
      formCore: t.formCore
    }, null, 8, ["item", "field", "formCore"]));
  }
}), ro = ["data-modern-skin", "data-group-key"], io = {
  key: 0,
  class: "fs-trust-bar"
}, so = { class: "fs-group__title-wrap" }, oo = { class: "fs-group__title" }, uo = {
  key: 0,
  class: "fs-group__err-badge"
}, co = { class: "fs-group__head-right" }, fo = {
  key: 2,
  class: "fs-ocr"
}, vo = {
  key: 0,
  class: "fs-ocr__card"
}, mo = { class: "fs-ocr__main" }, yo = { class: "fs-ocr__row" }, go = { class: "fs-ocr__name" }, po = { class: "fs-ocr__badge" }, ho = { class: "fs-ocr__id" }, bo = {
  key: 1,
  class: "fs-ocr__bar"
}, ko = { class: "fs-ocr__tip-row" }, _o = {
  key: 1,
  class: "fs-ocr__err"
}, So = {
  key: 3,
  class: "fs-quote"
}, Co = { class: "fs-quote__main" }, Fo = { class: "fs-quote__lbl" }, xo = { class: "fs-quote__num" }, To = { style: { "text-align": "right" } }, wo = { class: "fs-quote__sub" }, Ao = { class: "fs-quote__disc" }, Mo = { class: "fs-group__card" }, Do = /* @__PURE__ */ ze({
  __name: "ModernFormGroup",
  props: {
    group: {},
    fields: {},
    formCore: {}
  },
  setup(t) {
    const e = t, n = ee(
      "FormItemComponent",
      void 0
    ), r = ee(Za, "fin-minimal"), i = ee(Yl, null), c = ee(Gl, !1), f = ee(rt, "zh-CN"), g = ee(Xa, null), S = p(() => ue(Ye(te(f)))), h = p(() => {
      const x = te(r);
      return x && ie[x] ? x : "fin-minimal";
    }), _ = p(() => {
      const x = te(i);
      return x && typeof x == "object" ? x : null;
    }), C = p(() => jn(h.value, _.value)), m = p(() => qn(h.value, _.value)), N = p(() => !!te(c)), z = E(!1), Q = p(
      () => n ? te(n) : en
    ), w = p(
      () => e.group.items.filter((x) => {
        const j = e.fields[x.key];
        return !j || j.visible !== !1;
      })
    ), B = p(() => {
      var j;
      let x = 0;
      for (const K of w.value)
        qa((j = e.fields[K.key]) == null ? void 0 : j.value) && (x += 1);
      return x;
    }), $ = p(() => {
      var j;
      let x = 0;
      for (const K of w.value)
        (j = e.fields[K.key]) != null && j.errMsg && (x += 1);
      return x;
    });
    Re($, (x) => {
      x > 0 && z.value && (z.value = !1);
    }), Re(N, (x) => {
      x || (z.value = !1);
    });
    function O() {
      N.value && (z.value = !z.value);
    }
    const U = p(() => sl(e.group)), H = E(!1), se = E(!1), Ce = E(!1), J = E(""), Pe = p(() => {
      var j, K;
      const x = U.value;
      return !x || x.type !== "credential-ocr-card" ? !1 : !!(String(((j = e.fields[x.nameKey]) == null ? void 0 : j.value) || "").trim() && String(((K = e.fields[x.idcardKey]) == null ? void 0 : K.value) || "").trim());
    }), L = p(() => {
      var j;
      const x = U.value;
      return !x || x.type !== "credential-ocr-card" ? "" : Ya(String(((j = e.fields[x.idcardKey]) == null ? void 0 : j.value) || ""), "idcard");
    }), ae = p(
      () => !!(g && typeof g.recognizeCredentialOcr == "function")
    ), k = p(() => {
      var j, K, G;
      const x = U.value;
      return !x || x.type !== "credential-ocr-card" ? !1 : !!((j = e.fields[x.nameKey]) != null && j.errMsg || (K = e.fields[x.idcardKey]) != null && K.errMsg || x.expiryKey && ((G = e.fields[x.expiryKey]) != null && G.errMsg));
    });
    Re(k, (x) => {
      x && H.value && (H.value = !1);
    });
    async function T() {
      var j, K, G, le, Z, ve;
      const x = U.value;
      if (!(!x || x.type !== "credential-ocr-card" || !(g != null && g.recognizeCredentialOcr) || se.value)) {
        se.value = !0, J.value = "";
        try {
          const I = await g.recognizeCredentialOcr({
            imagePath: "",
            groupKey: e.group.key,
            presentation: x
          });
          I != null && I.name && ((K = (j = e.formCore) == null ? void 0 : j.setControlData) == null || K.call(j, x.nameKey, String(I.name))), I != null && I.idcard && ((le = (G = e.formCore) == null ? void 0 : G.setControlData) == null || le.call(G, x.idcardKey, String(I.idcard))), x.expiryKey && (I == null ? void 0 : I.expiry) !== void 0 && ((ve = (Z = e.formCore) == null ? void 0 : Z.setControlData) == null || ve.call(Z, x.expiryKey, I.expiry)), Ce.value = !!(I != null && I.isDemo), I != null && I.name && (I != null && I.idcard) && (H.value = !0);
        } catch (I) {
          J.value = (I == null ? void 0 : I.message) || "识别失败，请展开手动填写";
        } finally {
          se.value = !1;
        }
      }
    }
    const ce = p(() => {
      const x = U.value;
      return !x || x.type !== "loan-quote-card" ? null : ul(x, e.fields);
    });
    function st(x) {
      return typeof x != "number" || !Number.isFinite(x) ? "—" : `¥${x.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return (x, j) => {
      var K, G, le, Z;
      return w.value.length > 0 ? (o(), u("section", {
        key: 0,
        class: V(["fs-group", { "is-collapsed": z.value }]),
        "data-modern-skin": h.value,
        "data-group-key": t.group.key,
        style: Va(C.value)
      }, [
        m.value ? (o(), u("div", io, [
          j[2] || (j[2] = d(
            "svg",
            {
              class: "fs-trust-bar__icon",
              viewBox: "0 0 16 16",
              fill: "none"
            },
            [
              d("path", {
                d: "M8 1.5L2.5 3.8v4.1c0 3.3 2.3 6 5.5 6.8 3.2-.8 5.5-3.5 5.5-6.8V3.8L8 1.5z",
                stroke: "currentColor",
                "stroke-width": "1.4",
                "stroke-linejoin": "round"
              }),
              d("path", {
                d: "M5.6 8.1L7.3 9.7L10.6 6.4",
                stroke: "currentColor",
                "stroke-width": "1.4",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              })
            ],
            -1
            /* CACHED */
          )),
          d(
            "span",
            null,
            y(S.value.trustBarText),
            1
            /* TEXT */
          )
        ])) : b("v-if", !0),
        t.group.title || N.value ? (o(), u(
          "header",
          {
            key: 1,
            class: V(["fs-group__head", { "is-collapsible": N.value }]),
            onClick: O
          },
          [
            d("div", so, [
              d(
                "span",
                oo,
                y(t.group.title || S.value.defaultGroupTitle),
                1
                /* TEXT */
              ),
              $.value > 0 ? (o(), u(
                "span",
                uo,
                y(S.value.groupErrorBadge($.value)),
                1
                /* TEXT */
              )) : b("v-if", !0)
            ]),
            d("div", co, [
              d(
                "span",
                {
                  class: V(["fs-group__progress", { "is-done": B.value === w.value.length }])
                },
                y(B.value) + "/" + y(w.value.length),
                3
                /* TEXT, CLASS */
              ),
              N.value ? (o(), u(
                "span",
                {
                  key: 0,
                  class: V(["fs-group__chevron", { "is-folded": z.value }]),
                  "aria-hidden": "true"
                },
                " ▾ ",
                2
                /* CLASS */
              )) : b("v-if", !0)
            ])
          ],
          2
          /* CLASS */
        )) : b("v-if", !0),
        !z.value && ((K = U.value) == null ? void 0 : K.type) === "credential-ocr-card" ? (o(), u("div", fo, [
          H.value && Pe.value ? (o(), u("div", vo, [
            d("div", mo, [
              d("div", yo, [
                d(
                  "strong",
                  go,
                  y((G = t.fields[U.value.nameKey]) == null ? void 0 : G.value),
                  1
                  /* TEXT */
                ),
                d(
                  "span",
                  po,
                  y(Ce.value ? "演示识别" : "已核验"),
                  1
                  /* TEXT */
                )
              ]),
              d(
                "span",
                ho,
                y(L.value),
                1
                /* TEXT */
              )
            ]),
            d("button", {
              type: "button",
              class: "fs-ocr__edit",
              onClick: j[0] || (j[0] = (ve) => H.value = !1)
            }, "修改")
          ])) : (o(), u("div", bo, [
            ae.value ? (o(), u(
              "button",
              {
                key: 0,
                type: "button",
                class: "fs-ocr__scan",
                onClick: T
              },
              y(se.value ? "识别中…" : U.value.title || "拍摄 / 上传身份证自动识别"),
              1
              /* TEXT */
            )) : b("v-if", !0),
            d("div", ko, [
              d(
                "span",
                null,
                y(ae.value ? "也可直接手动填写下方字段" : "请直接手动填写下方身份证信息"),
                1
                /* TEXT */
              ),
              Pe.value ? (o(), u("button", {
                key: 0,
                type: "button",
                class: "fs-ocr__link",
                onClick: j[1] || (j[1] = (ve) => H.value = !0)
              }, "收起名片")) : b("v-if", !0)
            ]),
            J.value ? (o(), u(
              "span",
              _o,
              y(J.value),
              1
              /* TEXT */
            )) : b("v-if", !0)
          ]))
        ])) : b("v-if", !0),
        !z.value && ((le = U.value) == null ? void 0 : le.type) === "loan-quote-card" && ce.value ? (o(), u("div", So, [
          d("div", Co, [
            d("div", null, [
              d(
                "div",
                Fo,
                y(ce.value.method === "equal_p" ? "首月参考月供" : ce.value.method === "interest_only" ? "每月参考付息" : "参考月供"),
                1
                /* TEXT */
              ),
              d(
                "div",
                xo,
                y(ce.value.ok ? st(ce.value.monthlyPayment) : "—"),
                1
                /* TEXT */
              )
            ]),
            d("div", To, [
              j[3] || (j[3] = d(
                "div",
                { class: "fs-quote__lbl" },
                "参考总利息",
                -1
                /* CACHED */
              )),
              d(
                "div",
                wo,
                y(ce.value.ok ? st(ce.value.totalInterest) : "—"),
                1
                /* TEXT */
              )
            ])
          ]),
          d(
            "div",
            Ao,
            y(ce.value.disclaimer || te(Se)),
            1
            /* TEXT */
          )
        ])) : b("v-if", !0),
        On(d(
          "div",
          Mo,
          [
            (o(!0), u(
              A,
              null,
              X(w.value, (ve, I) => (o(), be(ja(Q.value), {
                key: ve.key,
                item: ve,
                field: t.fields[ve.key],
                formCore: t.formCore,
                "data-last-item": I === w.value.length - 1 ? "1" : void 0
              }, null, 8, ["item", "field", "formCore", "data-last-item"]))),
              128
              /* KEYED_FRAGMENT */
            ))
          ],
          512
          /* NEED_PATCH */
        ), [
          [Un, !z.value && !(((Z = U.value) == null ? void 0 : Z.type) === "credential-ocr-card" && H.value && Pe.value)]
        ])
      ], 14, ro)) : b("v-if", !0);
    };
  }
}), $o = /* @__PURE__ */ it(Do, [["__scopeId", "data-v-485b5615"]]);
function ru() {
  return {
    FormGroupComponent: $o,
    FormItemComponent: en
  };
}
export {
  Lo as BRAND_THEME_PRESETS,
  Vn as CONTROLLED_RENDER_ENUMS,
  Wa as DEFAULT_REFERENCE_ANNUAL_RATE,
  Jt as FORM_LAYOUT_DEFAULTS,
  Xa as FORM_UI_HOST_HANDLERS_KEY,
  cl as FORM_UI_LAYOUT_KEY,
  Cl as KNOWN_TASK_KEYS,
  Se as LOAN_QUOTE_DISCLAIMER,
  Gl as MODERN_COLLAPSIBLE_KEY,
  Ql as MODERN_CUSTOM_CONTROLS_KEY,
  Hl as MODERN_KEYBOARD_POLICY_KEY,
  rt as MODERN_LOCALE_KEY,
  Wl as MODERN_READONLY_KEY,
  Za as MODERN_SHELL_SKIN_KEY,
  ie as MODERN_SKINS,
  No as MODERN_SKIN_LIST,
  Xl as MODERN_TELEMETRY_KEY,
  Yl as MODERN_THEME_OVERRIDE_KEY,
  lt as ModernBottomSheet,
  $o as ModernFormGroup,
  lo as ModernFormItem,
  en as ModernFormItemBridge,
  Ua as ModernNumberKeyboard,
  xr as ModernSignaturePad,
  Zt as SEARCH_DEFAULTS,
  Dl as SUPPORTED_CONTROL_TYPES,
  xt as TASK_TYPE_LABELS,
  Bo as UNIFIED_SKIN_LIST,
  $l as UNSUPPORTED_CONTROL_TYPES,
  Ja as UPLOAD_DEFAULTS,
  ea as VERIFY_DEFAULTS,
  Go as buildSearchFetchInjects,
  eu as cleanPastedBankCard,
  Zo as cleanPastedPhone,
  Po as computeFormProgress,
  ol as computeLoanQuotePreview,
  Ko as createAsyncValidationGuard,
  Uo as createFormTelemetryCollector,
  lu as createLocalDraftStore,
  tu as deriveFromCnIdCard,
  Oo as evaluateDerivedSummaries,
  pl as extractSearchList,
  nu as findIdCardDeriveTargetKeys,
  zn as formatFintechNumberPreview,
  Pa as formatInputDisplayValue,
  xl as formatTaskStatusText,
  za as getKeyboardMeta,
  ue as getModernMessages,
  ru as getModernShellComponents,
  gl as isAgreementChecked,
  Nl as isExplicitlyUnsupported,
  qa as isFieldFilledValue,
  Jn as isSensitiveField,
  Ll as isSupportedControlType,
  Qa as isTaskValueCompleted,
  qo as labelPositionToAlign,
  kl as mapFreeTextToSearchValue,
  bl as mapSearchPickToValue,
  Ya as maskSensitiveValue,
  au as matchGenderOptionValue,
  Ro as normalizeControlledSkin,
  Jo as normalizeManualPolicies,
  Ye as normalizeModernLocale,
  hl as normalizeSearchResults,
  yl as resolveAgreementConfig,
  _l as resolveAllowFreeText,
  Hn as resolveCustomControl,
  vl as resolveDateGranularity,
  sl as resolveGroupPresentation,
  fl as resolveLabelWidth,
  ul as resolveLoanQuoteFromFields,
  Wn as resolveModernKeyboardKind,
  jn as resolveModernThemeVars,
  zo as resolveSearchDebounceMs,
  Yo as resolveSearchMinChars,
  qn as resolveShowTrustBar,
  Qo as resolveSourceTypes,
  Fl as resolveTaskMeta,
  dl as resolveTdLabelAlign,
  Tl as resolveUploadMaxCount,
  Ho as resolveUploadQuality,
  wl as resolveVerifyCountTime,
  Al as resolveVerifyMaxlength,
  Ml as resolveVerifyText,
  rl as runFieldAlgorithmCheck,
  Ra as sanitizeByKeyboardKind,
  zl as sanitizeDraftValues,
  Xn as shouldUseCustomKeyboard,
  Qn as stripDisplayFormatting,
  jo as toInputContentAlign,
  Vo as toInputLayout,
  Xo as uploadFilesToUrls,
  Wo as urlsToUploadFiles,
  tl as validateBankCardLuhn,
  Ga as validateCnIdcardChecksum,
  Ha as validateCnMobile,
  nl as validateDateRangeValue,
  il as validateListSubItems,
  al as validateNumericRange,
  ll as validateUploadFile
};
