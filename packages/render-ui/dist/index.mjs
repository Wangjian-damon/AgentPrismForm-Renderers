import { defineComponent as Re, inject as W, computed as p, unref as X, ref as N, watch as Ne, openBlock as o, createBlock as me, Teleport as jt, createElementBlock as u, withModifiers as ue, createElementVNode as d, toDisplayString as g, createCommentVNode as b, renderSlot as En, createVNode as Xe, Transition as Ln, withCtx as Be, normalizeClass as O, Fragment as A, renderList as Y, createTextVNode as ce, nextTick as In, onBeforeUnmount as Ma, normalizeStyle as Ra, resolveDynamicComponent as Pa, withDirectives as $n, vShow as Bn } from "vue";
const Nn = {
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
}, uo = [
  { id: "default", label: "金融蓝", brandColor: "#0F52BA", brandSoft: "#EEF4FF" },
  { id: "bank-red", label: "银行红", brandColor: "#C81E32", brandSoft: "#FEF2F2" },
  { id: "gov-navy", label: "政务深蓝", brandColor: "#1E3A8A", brandSoft: "#EFF6FF" },
  { id: "emerald", label: "普惠青绿", brandColor: "#047857", brandSoft: "#ECFDF5" }
], Q = {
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
}, co = [
  Q["fin-minimal"],
  Q["clean-outline"],
  Q["bank-card"]
], fo = [
  Q["warm-paper"],
  Q["bank-navy"],
  Q.tdesign,
  Q["clean-outline"],
  Q["fin-minimal"],
  Q["dark-obsidian"]
];
function vo(e) {
  const t = String(e || "").trim().toLowerCase();
  return Nn.skins.includes(t) ? t : "fin-minimal";
}
function Ea(e, t) {
  const l = e.trim().match(/^#([0-9a-fA-F]{6})$/);
  if (!l) return `rgba(15, 82, 186, ${t})`;
  const r = parseInt(l[1], 16), i = r >> 16 & 255, c = r >> 8 & 255, f = r & 255;
  return `rgba(${i}, ${c}, ${f}, ${t})`;
}
function Rn(e, t) {
  const r = { ...(Q[e] || Q["fin-minimal"]).vars };
  if (!t) return r;
  if (t.brandColor && t.brandColor.trim()) {
    const i = t.brandColor.trim();
    r["--fs-brand"] = i, r["--fs-brand-soft"] = t.brandSoft || Ea(i, 0.09), r["--fs-brand-ring"] = Ea(i, 0.16);
  } else t.brandSoft && (r["--fs-brand-soft"] = t.brandSoft);
  return t.cardRadius && (r["--fs-card-radius"] = t.cardRadius), t.density === "compact" ? r["--fs-field-py"] = "9px" : t.density === "comfortable" && (r["--fs-field-py"] = "15px"), r;
}
function Pn(e, t) {
  return typeof (t == null ? void 0 : t.showTrustBar) == "boolean" ? t.showTrustBar : !!(Q[e] || Q["fin-minimal"]).showTrustBar;
}
function Oa(e) {
  return e === !0 ? !0 : Array.isArray(e) ? e.length > 0 : e && typeof e == "object" ? Object.values(e).some(
    (t) => t != null && String(t).trim() !== ""
  ) : typeof e == "string" ? e.trim() !== "" : typeof e == "number" ? Number.isFinite(e) : !1;
}
function mo(e, t) {
  let l = 0, r = 0, i = 0, c = 0;
  const f = [], y = [];
  for (const k of e || []) {
    let _ = 0, S = 0, v = 0, E = 0;
    const G = [];
    for (const V of k.items || []) {
      const D = t == null ? void 0 : t[V.key];
      if (D && D.visible === !1) continue;
      _ += 1, l += 1;
      const I = Oa(D == null ? void 0 : D.value);
      I && (S += 1, r += 1), (typeof (D == null ? void 0 : D.required) == "boolean" ? D.required : V.required === !0 || Array.isArray(V.rules) && V.rules.some((x) => (x == null ? void 0 : x.type) === "required")) && (v += 1, i += 1, I ? (E += 1, c += 1) : (G.push(V.key), f.push(V.key)));
    }
    y.push({
      groupKey: k.key,
      title: k.title || k.key,
      total: _,
      filled: S,
      requiredTotal: v,
      requiredFilled: E,
      missingRequiredKeys: G
    });
  }
  const C = l > 0 ? Math.round(r / l * 100) : 0;
  return {
    total: l,
    filled: r,
    percent: C,
    requiredTotal: i,
    requiredFilled: c,
    missingRequiredKeys: f,
    firstMissingRequiredKey: f[0] || null,
    groups: y
  };
}
function On(e, t) {
  const l = String(e ?? "").trim();
  if (!l || !/^-?\d+(\.\d+)?$/.test(l)) return "";
  const r = Number(l);
  if (!Number.isFinite(r) || r <= 0) return "";
  const i = String(t || "");
  if (!/金额|额度|收入|资产|负债|流水|租金|年薪|月薪|估值|房价|贷款|元/.test(i)) return "";
  const f = r.toLocaleString("zh-CN", { maximumFractionDigits: 2 });
  if (/万元/.test(i))
    return `约 ${f} 万元`;
  if (r >= 1e4) {
    const y = (r / 1e4).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
    return `千分位：${f}（约 ${y} 万）`;
  }
  return `千分位：${f}`;
}
function Pe(e) {
  const t = String(e || "").trim().toLowerCase();
  return t === "en" || t.startsWith("en-") || t.startsWith("en_") ? "en-US" : "zh-CN";
}
const Un = {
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
  groupErrorBadge: (e) => `${e} 项待完善`,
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
  keyboardHintWithSystem: (e) => `${e}（点击可切系统键盘）`,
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
  dateRangeBounds: (e, t) => `可选范围：${e} ～ ${t}`,
  dateUnlimited: "不限",
  dateYearHead: "年",
  dateMonthHead: "月",
  dateDayHead: "日",
  dateYearOption: (e) => `${e}年`,
  dateMonthOption: (e) => `${e}月`,
  dateDayOption: (e) => `${e}日`,
  datePlaceholderDay: "请选择日期",
  datePlaceholderMonth: "请选择年月",
  datePlaceholderYear: "请选择年份",
  uploadImageAlt: "已上传",
  uploadAddText: "上传资料",
  uploadLightboxAlt: "图片预览",
  uploadFileAdd: (e) => `+ 选择附件（单文件 ≤ ${e}MB）`,
  uploadGuardFallback: "文件不符合上传要求",
  switchOn: "已开启",
  switchOff: "未开启",
  mapPicker: "地图选点",
  minSelectError: (e) => `至少需选择 ${e} 项`,
  maxSelectError: (e) => `最多只能选择 ${e} 项`,
  listEmpty: "暂无条目，点击下方按钮添加",
  listItemTitle: (e) => `第 ${e} 项`,
  listAddDefault: "+ 添加一条",
  listMinError: (e, t) => `请至少填写 ${e} 条${t || "记录"}`,
  listSubRequired: (e) => `请完善${e}`,
  listSubRegex: (e) => `${e}格式有误`,
  listSubDuplicate: (e, t) => `${e}不能与第 ${t} 项重复`,
  reviewEmpty: "未填写",
  reviewNotUploaded: "未上传",
  reviewNoItems: "暂无条目",
  reviewReveal: "查看原文",
  reviewHide: "隐藏脱敏",
  fallbackControl: (e) => `扩展控件 (${e})`,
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
  valNumberMin: (e) => `数值不能小于 ${e}`,
  valNumberMax: (e) => `数值不能大于 ${e}`,
  valDateBeforeMin: (e) => `开始日期不能早于 ${e}`,
  valDateNoLongTerm: "该日期区间不支持长期有效",
  valDateAfterMax: (e) => `结束日期不能晚于 ${e}`,
  valDateEndBeforeStart: "结束日期不能早于开始日期",
  valFileSizeExceeded: (e) => `单个文件不能超过 ${e}MB`,
  valFileTypeNotAllowed: (e) => `仅支持以下格式：${e}`
}, Kn = {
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
  groupErrorBadge: (e) => `${e} issue${e > 1 ? "s" : ""}`,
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
  keyboardHintWithSystem: (e) => `${e} (tap for system keyboard)`,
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
  dateRangeBounds: (e, t) => `Range: ${e} – ${t}`,
  dateUnlimited: "Any",
  dateYearHead: "Year",
  dateMonthHead: "Month",
  dateDayHead: "Day",
  dateYearOption: (e) => `${e}`,
  dateMonthOption: (e) => String(e).padStart(2, "0"),
  dateDayOption: (e) => String(e).padStart(2, "0"),
  datePlaceholderDay: "Select date",
  datePlaceholderMonth: "Select month",
  datePlaceholderYear: "Select year",
  uploadImageAlt: "Uploaded",
  uploadAddText: "Upload",
  uploadLightboxAlt: "Image preview",
  uploadFileAdd: (e) => `+ Attach File (≤ ${e}MB each)`,
  uploadGuardFallback: "File does not meet upload requirements",
  switchOn: "On",
  switchOff: "Off",
  mapPicker: "Map Pin",
  minSelectError: (e) => `Select at least ${e} option${e > 1 ? "s" : ""}`,
  maxSelectError: (e) => `Select at most ${e} option${e > 1 ? "s" : ""}`,
  listEmpty: "No items yet. Tap the button below to add one.",
  listItemTitle: (e) => `Item #${e}`,
  listAddDefault: "+ Add Item",
  listMinError: (e, t) => `Please add at least ${e} ${t || "entry"}`,
  listSubRequired: (e) => `Please complete ${e}`,
  listSubRegex: (e) => `Invalid format for ${e}`,
  listSubDuplicate: (e, t) => `${e} duplicates item #${t}`,
  reviewEmpty: "Not provided",
  reviewNotUploaded: "Not uploaded",
  reviewNoItems: "No items",
  reviewReveal: "Show",
  reviewHide: "Mask",
  fallbackControl: (e) => `Custom Control (${e})`,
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
  valNumberMin: (e) => `Value must be at least ${e}`,
  valNumberMax: (e) => `Value must be at most ${e}`,
  valDateBeforeMin: (e) => `Start date cannot be earlier than ${e}`,
  valDateNoLongTerm: "Long-term option is not allowed for this field",
  valDateAfterMax: (e) => `End date cannot be later than ${e}`,
  valDateEndBeforeStart: "End date cannot be earlier than start date",
  valFileSizeExceeded: (e) => `Each file must be under ${e}MB`,
  valFileTypeNotAllowed: (e) => `Allowed formats: ${e}`
};
function te(e) {
  return Pe(e) === "en-US" ? Kn : Un;
}
function Vn(e, t) {
  var i;
  if (!e || !t) return null;
  if (t.key && e[t.key]) return e[t.key];
  if (t.type && e[t.type]) return e[t.type];
  const l = typeof t.render == "string" ? t.render : "";
  if (l && e[l]) return e[l];
  const r = typeof ((i = t.props) == null ? void 0 : i.customControl) == "string" ? t.props.customControl : "";
  return r && e[r] ? e[r] : null;
}
function jn(e) {
  var i;
  if (!e) return "text";
  const t = String(e.type || "").toLowerCase(), l = String(((i = e.props) == null ? void 0 : i.keyboardType) || "").toLowerCase(), r = String(e.key || "").toLowerCase();
  return t === "idcard" || l === "idcard" ? "idcard" : l === "digit" || t === "number" ? "digit" : t === "phone" || t === "bankcard" || t === "verifycode" || l === "number" ? "number" : /id_?card|cert_?no/.test(r) && t === "input" ? "idcard" : "text";
}
function qn(e, t = "auto") {
  return e === "text" || t === "native-only" ? !1 : t === "always-custom" ? !0 : e === "idcard";
}
function Ua(e, t) {
  const l = te(t);
  switch (e) {
    case "idcard":
      return { title: l.keyboardTitleIdcard, badge: l.keyboardBadgeIdcard, extraKey: "X" };
    case "digit":
      return { title: l.keyboardTitleDigit, badge: l.keyboardBadgeDigit, extraKey: "." };
    case "number":
      return { title: l.keyboardTitleNumber, badge: l.keyboardBadgeNumber, extraKey: "" };
    default:
      return { title: l.keyboardTitleDefault, badge: "", extraKey: "" };
  }
}
function La(e, t, l) {
  const r = String(e ?? ""), i = typeof (l == null ? void 0 : l.maxlength) == "number" && l.maxlength > 0 ? l.maxlength : void 0;
  if (t === "idcard") {
    const c = r.replace(/[^0-9xX]/g, "").toUpperCase();
    let f = "";
    for (let y = 0; y < c.length; y++) {
      const C = c[y];
      if (C === "X" ? f.length === 17 && (f += "X") : f += C, f.length >= (i ?? 18)) break;
    }
    return f;
  }
  if (t === "number") {
    let f = (i === 11 ? r.replace(/^[\s(（]*(\+86|0086)[\s)）-]*/i, "") : r).replace(/\D/g, "");
    return i === 11 && f.length === 13 && f.startsWith("86") && /^1[3-9]\d{9}$/.test(f.slice(2)) && (f = f.slice(2)), i ? f.slice(0, i) : f;
  }
  if (t === "digit") {
    const c = typeof (l == null ? void 0 : l.decimalPlaces) == "number" ? l.decimalPlaces : 2;
    let f = r.replace(/[^0-9.]/g, "");
    f.startsWith(".") && (f = `0${f}`);
    const y = f.indexOf(".");
    if (y >= 0) {
      const C = f.slice(0, y), k = f.slice(y + 1).replace(/\./g, "").slice(0, Math.max(0, c));
      f = `${C}.${k}`;
    }
    return i ? f.slice(0, i) : f;
  }
  return i ? r.slice(0, i) : r;
}
function Ia(e, t) {
  const l = String(e ?? "").trim();
  if (!l || !t) return l;
  const r = String(t.type || "").toLowerCase(), i = String(t.key || "").toLowerCase();
  if (r === "phone" || /phone|mobile/.test(i) && /^1\d{3,10}$/.test(l)) {
    const c = l.replace(/\D/g, "").slice(0, 11);
    return c.length <= 3 ? c : c.length <= 7 ? `${c.slice(0, 3)} ${c.slice(3)}` : `${c.slice(0, 3)} ${c.slice(3, 7)} ${c.slice(7)}`;
  }
  if (r === "bankcard" || /bank_?card/.test(i))
    return l.replace(/\D/g, "").replace(/(.{4})(?=.)/g, "$1 ");
  if (r === "idcard" || /id_?card|cert_?no/.test(i)) {
    const c = l.replace(/\s+/g, "").toUpperCase();
    return c.length <= 6 ? c : c.length <= 14 ? `${c.slice(0, 6)} ${c.slice(6)}` : `${c.slice(0, 6)} ${c.slice(6, 14)} ${c.slice(14)}`;
  }
  return l;
}
function Yn(e, t) {
  return t === "text" ? e : String(e ?? "").replace(/\s+/g, "");
}
function zn(e) {
  if (!e) return !1;
  const t = String(e.type || "").toLowerCase(), l = String(e.key || "").toLowerCase(), r = String(e.label || "");
  return !!(t === "phone" || t === "idcard" || t === "bankcard" || /phone|mobile|id_?card|cert_?no|bank_?card/.test(l) || /手机号|联系电话|身份证|证件号|银行卡/.test(r));
}
function Gn(e, t) {
  const l = String(e ?? "").trim().replace(/\s+/g, "");
  if (!l || !t) return l;
  const r = String(t.type || "").toLowerCase(), i = String(t.key || "").toLowerCase(), c = String(t.label || "");
  return r === "phone" || /phone|mobile/.test(i) || /手机|电话/.test(c) ? l.length >= 7 ? `${l.slice(0, 3)}****${l.slice(-4)}` : l : r === "idcard" || /id_?card|cert_?no/.test(i) || /身份证|证件号/.test(c) ? l.length >= 10 ? `${l.slice(0, 4)}${"*".repeat(Math.max(4, l.length - 8))}${l.slice(-4)}` : l : (r === "bankcard" || /bank_?card/.test(i) || /银行卡/.test(c)) && l.length >= 8 ? `${l.slice(0, 4)} **** **** ${l.slice(-4)}` : l;
}
const Hn = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2], Wn = ["1", "0", "X", "9", "8", "7", "6", "5", "4", "3", "2"];
function Ka(e, t) {
  const l = te(t == null ? void 0 : t.locale), r = String(e ?? "").trim().replace(/\s+/g, "").toUpperCase();
  if (!r) return { valid: !0 };
  if (!/^[1-9]\d{16}[\dX]$/.test(r))
    return { valid: !1, reason: l.valIdcardFormat };
  const i = Number(r.slice(6, 10)), c = Number(r.slice(10, 12)), f = Number(r.slice(12, 14));
  if (i < 1900 || i > 2099 || c < 1 || c > 12 || f < 1 || f > 31)
    return { valid: !1, reason: l.valIdcardBirthInvalid };
  const y = new Date(i, c - 1, f);
  if (y.getFullYear() !== i || y.getMonth() !== c - 1 || y.getDate() !== f)
    return { valid: !1, reason: l.valIdcardBirthNonexistent };
  let C = 0;
  for (let _ = 0; _ < 17; _++)
    C += Number(r[_]) * Hn[_];
  const k = Wn[C % 11];
  return r[17] !== k ? { valid: !1, reason: l.valIdcardChecksum } : { valid: !0 };
}
function Xn(e, t) {
  const l = te(t == null ? void 0 : t.locale), r = String(e ?? "").trim().replace(/\s+/g, "");
  if (!r) return { valid: !0 };
  if (!/^\d{15,19}$/.test(r))
    return { valid: !1, reason: l.valBankCardLength };
  let i = 0, c = !1;
  for (let f = r.length - 1; f >= 0; f--) {
    let y = Number(r[f]);
    c && (y *= 2, y > 9 && (y -= 9)), i += y, c = !c;
  }
  return i % 10 !== 0 ? { valid: !1, reason: l.valBankCardLuhn } : { valid: !0 };
}
function Va(e, t) {
  const l = te(t == null ? void 0 : t.locale), r = String(e ?? "").trim().replace(/[\s-]/g, "");
  return r ? t != null && t.allowInternational && /^\+\d{7,15}$/.test(r) ? { valid: !0 } : /^1[3-9]\d{9}$/.test(r) ? { valid: !0 } : { valid: !1, reason: l.valMobileInvalid } : { valid: !0 };
}
function Jn(e, t) {
  const l = te(t == null ? void 0 : t.locale), r = String(e ?? "").trim();
  if (!r) return { valid: !0 };
  const i = Number(r);
  return Number.isFinite(i) ? (t == null ? void 0 : t.allowNegative) === !1 && i < 0 ? { valid: !1, reason: l.valNumberNegative } : typeof (t == null ? void 0 : t.min) == "number" && i < t.min ? { valid: !1, reason: l.valNumberMin(t.min) } : typeof (t == null ? void 0 : t.max) == "number" && i > t.max ? { valid: !1, reason: l.valNumberMax(t.max) } : { valid: !0 } : { valid: !1, reason: l.valNumberInvalid };
}
function Qn(e, t) {
  const l = te(t == null ? void 0 : t.locale);
  if (!e) return { valid: !0 };
  let r = "", i = "";
  if (Array.isArray(e))
    r = String(e[0] || "").trim(), i = String(e[1] || "").trim();
  else if (typeof e == "object") {
    const f = e;
    r = String(f.start || "").trim(), i = String(f.end || "").trim();
  }
  if (!r && !i) return { valid: !0 };
  if (r && (t != null && t.minDate) && r < t.minDate)
    return { valid: !1, reason: l.valDateBeforeMin(t.minDate) };
  const c = i === "long_term" || i === "长期" || i === "Long-term";
  return c && (t == null ? void 0 : t.allowLongTerm) === !1 ? { valid: !1, reason: l.valDateNoLongTerm } : i && !c && (t != null && t.maxDate) && i > t.maxDate ? { valid: !1, reason: l.valDateAfterMax(t.maxDate) } : r && i && !c && r > i ? { valid: !1, reason: l.valDateEndBeforeStart } : { valid: !0 };
}
function Zn(e, t) {
  const l = te(t == null ? void 0 : t.locale), r = typeof (t == null ? void 0 : t.maxSizeMB) == "number" && t.maxSizeMB > 0 ? t.maxSizeMB : 10;
  if (typeof e.size == "number" && e.size > r * 1024 * 1024)
    return { valid: !1, reason: l.valFileSizeExceeded(r) };
  if (Array.isArray(t == null ? void 0 : t.accept) && t.accept.length > 0 && e.name) {
    const i = e.name.toLowerCase(), c = t.accept.map((y) => y.toLowerCase().trim()).filter(Boolean);
    if (!c.some((y) => y.startsWith(".") ? i.endsWith(y) : y.endsWith("/*") && e.type ? e.type.toLowerCase().startsWith(y.slice(0, -1)) : i.endsWith(`.${y}`)))
      return { valid: !1, reason: l.valFileTypeNotAllowed(c.join(" / ")) };
  }
  return { valid: !0 };
}
function el(e, t, l) {
  if (t == null || t === "") return { valid: !0 };
  const r = String(e.type || ""), i = e.props || {};
  return r === "idcard" || i.validateAlgorithm === "cn-idcard" ? Ka(String(t), { locale: l }) : r === "bankCard" || i.validateAlgorithm === "luhn" ? Xn(String(t), { locale: l }) : r === "phone" || i.validateAlgorithm === "cn-mobile" ? Va(String(t), { allowInternational: !!i.allowInternational, locale: l }) : r === "number" || r === "stepper" ? Jn(t, {
    min: typeof i.min == "number" ? i.min : void 0,
    max: typeof i.max == "number" ? i.max : void 0,
    allowNegative: i.allowNegative,
    locale: l
  }) : r === "dateRange" ? Qn(t, {
    minDate: i.minDate,
    maxDate: i.maxDate,
    allowLongTerm: i.allowLongTerm,
    locale: l
  }) : { valid: !0 };
}
function go() {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set();
  return {
    async run(l, r) {
      const i = (e.get(l) || 0) + 1;
      e.set(l, i), t.add(l);
      try {
        const c = await r(), f = e.get(l) !== i;
        return f || t.delete(l), { stale: f, seq: i, value: c };
      } catch (c) {
        const f = e.get(l) !== i;
        return f || t.delete(l), { stale: f, seq: i, error: c };
      }
    },
    invalidate(l) {
      e.set(l, (e.get(l) || 0) + 1), t.delete(l);
    },
    isValidating(l) {
      return t.has(l);
    },
    getValidatingKeys() {
      return Array.from(t);
    }
  };
}
function $a(e, t) {
  const l = e == null ? void 0 : e[t];
  return l && typeof l == "object" ? String(l.code ?? l.name ?? "").trim() : l == null ? "" : String(l).trim();
}
function tl(e, t, l) {
  var G, V;
  const r = te(l), i = Array.isArray(t) ? t : [], c = e.subItems || ((G = e.props) == null ? void 0 : G.subItems) || [], f = e.listMeta || ((V = e.props) == null ? void 0 : V.listMeta) || {}, y = {};
  let C = "", k = null;
  const _ = typeof f.minItems == "number" ? f.minItems : 0;
  i.length < _ && (C = r.listMinError(_, e.label || ""));
  const S = (D, I, L) => {
    y[D] || (y[D] = {}), y[D][I] || (y[D][I] = L, k || (k = { rowIndex: D, subKey: I }));
  };
  for (let D = 0; D < i.length; D++) {
    const I = i[D] || {};
    for (const L of c) {
      const x = $a(I, L.key), R = Array.isArray(L.rules) ? L.rules : [], j = R.find((re) => re.type === "required");
      if ((L.required || j) && !x) {
        S(D, L.key, (j == null ? void 0 : j.message) || r.listSubRequired(L.label || L.key));
        continue;
      }
      if (x) {
        for (const re of R)
          if (re.type === "regex" && re.regex)
            try {
              if (!new RegExp(re.regex).test(x)) {
                S(D, L.key, re.message || r.listSubRegex(L.label || L.key));
                break;
              }
            } catch {
            }
      }
    }
  }
  const v = Array.isArray(f.uniqueKeys) && f.uniqueKeys.length > 0 ? f.uniqueKeys : c.filter((D) => D.type === "phone" || D.type === "idcard" || /phone|mobile|id_?card/i.test(D.key)).map((D) => D.key);
  for (const D of v) {
    const I = /* @__PURE__ */ new Map(), L = c.find((x) => x.key === D);
    for (let x = 0; x < i.length; x++) {
      const R = $a(i[x], D);
      R && (I.has(R) ? S(x, D, r.listSubDuplicate((L == null ? void 0 : L.label) || D, I.get(R) + 1)) : I.set(R, x));
    }
  }
  return { valid: !C && Object.keys(y).length === 0, listError: C, rowErrors: y, firstErrorPath: k };
}
function pt(e) {
  if (e === "" || e === null || e === void 0) return null;
  const t = Number(String(e).replace(/,/g, "").trim());
  return Number.isFinite(t) ? t : null;
}
function po(e, t) {
  return (e || []).map((l) => {
    var y, C, k;
    const r = typeof l.precision == "number" ? l.precision : 2, i = l.unit || "";
    let c = null;
    if (l.op === "sum" || l.op === "avg") {
      const _ = [];
      for (const S of l.keys || []) {
        const v = t == null ? void 0 : t[S];
        if (v && v.visible === !1) continue;
        const E = pt(v == null ? void 0 : v.value);
        E !== null && _.push(E);
      }
      if (_.length > 0) {
        const S = _.reduce((v, E) => v + E, 0);
        c = l.op === "avg" ? S / _.length : S;
      }
    } else if (l.op === "ratio" && l.keys.length >= 2) {
      const _ = pt((y = t == null ? void 0 : t[l.keys[0]]) == null ? void 0 : y.value), S = pt((C = t == null ? void 0 : t[l.keys[1]]) == null ? void 0 : C.value);
      _ !== null && S !== null && S !== 0 && (c = _ / S * 100);
    } else if (l.op === "listSum" && l.keys.length >= 2) {
      const [_, S] = l.keys, v = (k = t == null ? void 0 : t[_]) == null ? void 0 : k.value;
      if (Array.isArray(v) && v.length > 0) {
        let E = 0, G = 0;
        for (const V of v) {
          const D = pt(V == null ? void 0 : V[S]);
          D !== null && (E += D, G += 1);
        }
        G > 0 && (c = E);
      }
    }
    const f = c === null ? "—" : `${Number(c.toFixed(r)).toLocaleString("zh-CN", {
      maximumFractionDigits: r
    })}${i}`;
    return {
      id: l.id,
      label: l.label,
      value: c === null ? null : Number(c.toFixed(r)),
      formatted: f
    };
  });
}
function yo() {
  const e = [], t = {};
  let l = 0, r = 0, i = 0;
  const c = (k) => (t[k] || (t[k] = { fieldKey: k, focusCount: 0, totalDwellMs: 0, errorCount: 0 }), t[k]);
  return { events: e, record: (k) => {
    if (e.push(k), k.fieldKey) {
      const _ = c(k.fieldKey);
      k.type === "field_focus" && (_.focusCount += 1), k.type === "field_blur" && typeof k.durationMs == "number" && k.durationMs >= 0 && (_.totalDwellMs += k.durationMs), k.type === "field_error" && (_.errorCount += 1, k.errorMessage && (_.lastError = k.errorMessage));
    }
    k.type === "step_change" && (i += 1), k.type === "submit_blocked" && (l += 1), k.type === "submit_passed" && (r += 1);
  }, getSummary: () => {
    const k = Object.values(t).filter((_) => _.errorCount > 0).sort((_, S) => S.errorCount - _.errorCount).slice(0, 5);
    return {
      totalEvents: e.length,
      submitBlockedCount: l,
      submitPassedCount: r,
      stepChanges: i,
      topErrorFields: k,
      byField: { ...t }
    };
  }, clear: () => {
    e.length = 0;
    for (const k of Object.keys(t)) delete t[k];
    l = 0, r = 0, i = 0;
  } };
}
const al = "formUiHostHandlers", nl = "formUiLayout", qt = {
  labelAlign: "left",
  labelWidth: "81px",
  contentAlign: "left"
};
function ll(e, t) {
  if (e === "top") return "top";
  if (e === "left")
    return (t == null ? void 0 : t.labelAlign) === "right" ? "right" : "left";
  const l = t == null ? void 0 : t.labelAlign;
  return l === "left" || l === "right" || l === "top" ? l : qt.labelAlign;
}
function ho(e) {
  return e === "top" ? "vertical" : "horizontal";
}
function bo(e, t) {
  return t === "right" ? "right" : t === "left" ? "left" : e === "right" ? "right" : "left";
}
function rl(e, t) {
  const l = e ?? (t == null ? void 0 : t.labelWidth) ?? qt.labelWidth;
  return typeof l == "number" ? `${l}px` : String(l);
}
function ko(e) {
  if (e === "top") return "top";
  if (e === "left") return "left";
}
function il(e) {
  var l, r, i;
  const t = String(
    ((l = e == null ? void 0 : e.props) == null ? void 0 : l.fields) || ((i = (r = e == null ? void 0 : e.extra) == null ? void 0 : r.nodeProps) == null ? void 0 : i.fields) || ""
  ).trim().toLowerCase();
  return t === "year" ? {
    granularity: "year",
    tdMode: "year",
    format: "YYYY",
    nativeFields: "year",
    placeholder: (e == null ? void 0 : e.placeholder) || "请选择年份"
  } : t === "month" ? {
    granularity: "month",
    tdMode: "month",
    format: "YYYY-MM",
    nativeFields: "month",
    placeholder: (e == null ? void 0 : e.placeholder) || "请选择年月"
  } : {
    granularity: "day",
    tdMode: "date",
    format: "YYYY-MM-DD",
    nativeFields: "day",
    placeholder: (e == null ? void 0 : e.placeholder) || "请选择日期"
  };
}
function sl(e) {
  var i, c, f, y, C, k;
  const t = [], l = (i = e == null ? void 0 : e.props) == null ? void 0 : i.agreements;
  if (Array.isArray(l)) {
    for (const _ of l)
      if (typeof _ == "string" && _.trim())
        t.push({ title: _.trim() });
      else if (_ && typeof _ == "object") {
        const S = String(_.title || _.name || _.label || "").trim();
        S && t.push({
          title: S,
          url: _.url || _.link ? String(_.url || _.link) : void 0,
          content: _.content ? String(_.content) : void 0
        });
      }
  }
  const r = (f = (c = e == null ? void 0 : e.extra) == null ? void 0 : c.nodeProps) == null ? void 0 : f.agreementlist;
  if (Array.isArray(r)) {
    for (const _ of r)
      if (typeof _ == "string" && _.trim())
        t.push({ title: _.trim() });
      else if (_ && typeof _ == "object") {
        const S = String(_.title || _.name || _.label || "").trim();
        S && t.push({
          title: S,
          url: _.url || _.link ? String(_.url || _.link) : void 0,
          content: _.content ? String(_.content) : void 0
        });
      }
  } else typeof r == "string" && r.trim() && t.length === 0 && ((y = e == null ? void 0 : e.props) != null && y.agreementLink && typeof e.props.agreementLink == "string" ? t.push({ title: "相关服务协议", url: e.props.agreementLink }) : t.push({
    title: "相关服务协议",
    content: (e == null ? void 0 : e.label) || ((C = e == null ? void 0 : e.props) == null ? void 0 : C.guideText) || "请阅读并同意相关服务协议。"
  }));
  return (k = e == null ? void 0 : e.props) != null && k.agreementLink && typeof e.props.agreementLink == "string" && t.length === 0 && t.push({ title: "查看协议", url: e.props.agreementLink }), t;
}
function ol(e, t) {
  var S, v;
  const l = ((S = e == null ? void 0 : e.extra) == null ? void 0 : S.nodeProps) || {}, r = Object.prototype.hasOwnProperty.call(l, "true_value") && l.true_value !== void 0, i = Object.prototype.hasOwnProperty.call(l, "false_value") && l.false_value !== void 0, c = r || i, f = r ? l.true_value : !0, y = t && "defaultFalseValue" in t ? t.defaultFalseValue : !1, C = i ? l.false_value : y, k = sl(e), _ = (e == null ? void 0 : e.label) && String(e.label).trim() || ((v = e == null ? void 0 : e.props) == null ? void 0 : v.guideText) && String(e.props.guideText).trim() || "请阅读并同意相关协议";
  return {
    hasCustomValues: c,
    trueValue: f,
    falseValue: C,
    displayLabel: _,
    agreements: k,
    hasAgreementLinks: k.length > 0
  };
}
function ul(e, t) {
  return t.hasCustomValues && (e === t.trueValue || t.trueValue != null && e != null && e !== "" && String(e) === String(t.trueValue)) ? !0 : e === !0 || e === "true" || e === "1" || e === 1;
}
const Yt = {
  debounceMs: 300,
  minChars: 1,
  allowFreeText: !0,
  shape: "square"
};
function _o(e) {
  const t = e == null ? void 0 : e.debounceMs;
  return typeof t == "number" && t >= 0 ? t : Yt.debounceMs;
}
function So(e) {
  const t = e == null ? void 0 : e.minChars;
  return typeof t == "number" && t >= 0 ? t : Yt.minChars;
}
function cl(e) {
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") {
    const t = e;
    if (Array.isArray(t.data)) return t.data;
    if (Array.isArray(t.list)) return t.list;
    if (t.data && typeof t.data == "object" && Array.isArray(t.data.list))
      return t.data.list;
  }
  return [];
}
function dl(e, t) {
  const l = (t == null ? void 0 : t.valueCustomKey) || "name";
  return cl(e).map((r) => {
    if (r == null) return null;
    if (typeof r == "string")
      return { code: r, name: r, raw: { name: r, code: r } };
    if (typeof r != "object") return null;
    const i = r, c = String(i[l] ?? i.name ?? i.label ?? ""), f = String(i.code ?? i.value ?? i.id ?? c);
    return !c && !f ? null : { code: f || c, name: c || f, raw: i };
  }).filter(Boolean);
}
function fl(e, t) {
  const l = { code: e.code, name: e.name }, r = e.raw || {};
  for (const i of t || [])
    i === "code" || i === "name" || i in r && (l[i] = r[i]);
  return l;
}
function vl(e) {
  const t = (e || "").trim();
  return t ? { name: t, code: t } : "";
}
function Co(e, t, l) {
  const r = { keywords: e };
  t != null && t.searchType && (r.searchType = t.searchType);
  for (const i of (t == null ? void 0 : t.reqExtraKeys) || []) {
    const c = i == null ? void 0 : i.key;
    if (!c) continue;
    const f = i.sourcePath || c, y = l == null ? void 0 : l[f];
    if (y) {
      if (i.type === "address") {
        const C = y.value, k = y.city || Array.isArray(C) && C[1] && typeof C[1] == "object" && C[1].name || Array.isArray(C) && C[0] && typeof C[0] == "object" && C[0].name || y.showValue || (typeof C == "string" ? C : "");
        k && (r[c] = k);
        continue;
      }
      y.value !== void 0 && (r[c] = y.value);
    }
  }
  return r;
}
function ml(e) {
  return e && typeof e.allowFreeText == "boolean" ? e.allowFreeText : Yt.allowFreeText;
}
const gl = /* @__PURE__ */ new Set(["address", "address5", "addressPinyin"]), yt = {
  signature: "手写签名",
  business_agency: "业务办理机构",
  taxLink: "税务授权",
  taxLInk: "税务授权",
  tianxun_paas_auth: "天讯授权",
  standard_tianxun_paas_auth: "天讯授权",
  re_credit_living: "活体检测",
  face_verify_sign: "人脸核身签署",
  company_seal: "公司印章",
  houseDataSource: "房产数据源授权",
  owner_list: "关联方信息",
  navigate_h5_tax_copy: "复制税务链接",
  inqure_tax_administartion: "税务查询",
  h5_jump: "H5 跳转",
  xinge_authorize: "信鸽授权",
  business_info: "经营信息",
  contact_info: "联系人信息",
  card_info_auth: "身份证认证",
  outside_authorize: "外部授权",
  subForm: "子表单",
  checkCard: "绑卡验卡",
  wxBill: "微信账单",
  signDoc: "签章签署",
  auth_contract: "授权签署",
  bank_bill_files: "流水采集",
  map: "地图选点"
}, pl = new Set(
  Object.keys(yt).filter((e) => e !== "map")
);
function Kt(e) {
  return e === "re_credit_living" || e === "face_verify_sign" ? "CUSTOMER_TASK" : e === "navigate_h5_tax_copy" ? "inline" : "TASKS";
}
function yl(e) {
  if (!e) return null;
  const t = String(e.type || "");
  if (gl.has(t)) return null;
  const l = e.props || {}, r = typeof l.taskType == "string" ? l.taskType.trim() : "", i = typeof l.taskCategory == "string" ? l.taskCategory.trim() : "", c = String(e.key || "");
  if (t === "task" || t === "signature") {
    const f = r || (t === "signature" ? "signature" : c || "subForm");
    return {
      isTask: !0,
      taskType: f,
      taskCategory: i || Kt(f),
      label: yt[f] || "外跳任务"
    };
  }
  if (r || i) {
    const f = r || c || "subForm";
    return {
      isTask: !0,
      taskType: f,
      taskCategory: i || Kt(f),
      label: yt[f] || "外跳任务"
    };
  }
  return c && pl.has(c) ? {
    isTask: !0,
    taskType: c,
    taskCategory: Kt(c),
    label: yt[c] || "外跳任务"
  } : null;
}
function ja(e) {
  if (!e) return !1;
  const t = e.value;
  return t === !0 ? !0 : typeof t == "string" ? t.trim().length > 0 : typeof t == "number" ? Number.isFinite(t) : Array.isArray(t) ? t.length > 0 : t && typeof t == "object" ? Object.values(t).some(
    (l) => l != null && String(l).trim().length > 0
  ) : !!(e.showValue && String(e.showValue).trim());
}
function hl(e, t, l) {
  const r = te(l);
  return t != null && t.showValue && String(t.showValue).trim() ? String(t.showValue).trim() : t != null && t.value && typeof t.value == "object" && t.value.name && String(t.value.name).trim() ? String(t.value.name).trim() : ja(t) ? r.taskCompleted : e.taskType === "signature" ? r.taskGoSignature : e.taskType === "map" ? r.taskGoMap : r.taskGoDefault;
}
const qa = {
  maxCount: 3,
  quality: 0.8
};
function bl(e) {
  const t = e == null ? void 0 : e.maxCount;
  return typeof t == "number" && t > 0 ? t : qa.maxCount;
}
function Fo(e) {
  const t = e == null ? void 0 : e.quality;
  return typeof t == "number" && t > 0 && t <= 1 ? t : qa.quality;
}
function xo(e) {
  return (Array.isArray(e) ? e : e ? [e] : []).map((l, r) => typeof l == "string" && l ? { url: l, name: `file-${r}`, status: "done" } : l && typeof l == "object" && l.url ? {
    url: String(l.url),
    name: String(l.name || `file-${r}`),
    status: l.status || "done"
  } : null).filter(Boolean);
}
function To(e) {
  return (e || []).map((t) => typeof t == "string" ? t : t.url || t.name || "").filter(Boolean);
}
function Ao(e) {
  const t = e == null ? void 0 : e.sourceType;
  return Array.isArray(t) && t.length ? t.map(String) : ["album", "camera"];
}
const zt = {
  countTime: 60,
  maxlength: 6,
  verifyText: "获取验证码"
};
function kl(e) {
  const t = e == null ? void 0 : e.countTime;
  return typeof t == "number" && t > 0 ? t : zt.countTime;
}
function _l(e) {
  const t = e == null ? void 0 : e.maxlength;
  return typeof t == "number" && t > 0 ? t : zt.maxlength;
}
function Sl(e) {
  const t = e == null ? void 0 : e.verifyText;
  return typeof t == "string" && t.trim() ? t.trim() : zt.verifyText;
}
const Cl = [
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
], Fl = [
  "custom",
  "signature",
  "task",
  "list"
], xl = new Set(Cl), Tl = new Set(Fl);
function Al(e) {
  return xl.has(e);
}
function wl(e) {
  return Tl.has(e);
}
const Dl = /* @__PURE__ */ new Set([
  "input",
  "textarea",
  "number",
  "idcard",
  "phone",
  "bankCard"
]), Ml = /* @__PURE__ */ new Set(["address", "address5", "addressPinyin"]);
function El(e) {
  if (!Al(e))
    return wl(e) ? {
      controlId: "_unsupported",
      type: e,
      supported: !1,
      reason: "explicitly_unsupported"
    } : {
      controlId: "_unsupported",
      type: e,
      supported: !1,
      reason: "unknown_type"
    };
  let t = "input-control";
  return e === "select" ? t = "select-control" : e === "cascader" ? t = "cascader-control" : e === "search" ? t = "search-control" : Ml.has(e) ? t = "address-control" : e === "agreement" ? t = "agreement-control" : e === "date" ? t = "date-control" : e === "dateRange" ? t = "date-range-control" : e === "slider" ? t = "slider-control" : e === "verifyCode" ? t = "verify-code-control" : e === "imageUpload" ? t = "image-upload-control" : e === "fileUpload" ? t = "file-upload-control" : e === "switch" ? t = "switch-control" : e === "radioGroup" ? t = "radio-group-control" : e === "checkboxGroup" ? t = "checkbox-group-control" : e === "stepper" ? t = "stepper-control" : e === "rate" ? t = "rate-control" : Dl.has(e) || (t = "input-control"), {
    controlId: t,
    type: e,
    supported: !0,
    supportedType: e
  };
}
const Ll = {
  71e4: 1,
  81e4: 2,
  82e4: 2
};
function Il(e, t = 3) {
  return Ll[e] ?? t;
}
function Ba(e, t) {
  if (!(e != null && e.length)) return [];
  const l = (t == null ? void 0 : t.lazy) !== !1, r = (t == null ? void 0 : t.level) ?? 1, i = (t == null ? void 0 : t.maxLevel) ?? 3;
  return e.map((c) => {
    const f = String(c.adcode), y = Il(f, i), C = r < y && r < i, k = {
      label: c.name,
      value: f
    };
    return C && l && (k.children = !0), k;
  });
}
function $l(e) {
  return {
    province_code: e[0] ? String(e[0].value) : "",
    city_code: e[1] ? String(e[1].value) : "",
    district_code: e[2] ? String(e[2].value) : "",
    town_code: e[3] ? String(e[3].value) : ""
  };
}
function Bl(e, t) {
  if (e)
    return {
      mode: "host",
      fetchRoot: async (r, i) => (await e(null, { url: r, level: 1, path: [] })).map((f) => ({
        ...f,
        children: f.children === !0 || Array.isArray(f.children) && f.children.length ? f.children : !0
      })),
      loadChild: async (r, i) => {
        const c = [...i.path, { value: r.value, label: String(r.label || "") }];
        return e(
          { value: r.value, label: r.label },
          { url: i.url, level: c.length + 1, path: c }
        );
      }
    };
  const l = t == null ? void 0 : t._linkageFetcher;
  return l ? {
    mode: "fetcher",
    fetchRoot: async (r, i) => {
      const c = await l(
        { province_code: "", city_code: "", district_code: "" },
        r
      );
      return Ba(c.data, { lazy: !0, level: 1, maxLevel: i });
    },
    loadChild: async (r, i) => {
      const c = [...i.path, { value: r.value, label: String(r.label || "") }], f = $l(c), y = await l(f, i.url);
      return y.data === null ? [] : Ba(y.data, {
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
const Vt = [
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
], Nl = [
  "Acme Cloud Technologies Inc.",
  "Northstar Digital Labs LLC",
  "Prism Open Systems Ltd."
];
function wo(e) {
  return {
    pasteClean: (e == null ? void 0 : e.pasteClean) !== !1,
    deterministicIdCardDerive: (e == null ? void 0 : e.deterministicIdCardDerive) !== !1,
    preserveHiddenDraft: (e == null ? void 0 : e.preserveHiddenDraft) !== !1,
    localDraft: (e == null ? void 0 : e.localDraft) === !0,
    leaveGuard: (e == null ? void 0 : e.leaveGuard) === !0,
    repeatableUndoMs: typeof (e == null ? void 0 : e.repeatableUndoMs) == "number" && Number.isFinite(e.repeatableUndoMs) ? Math.max(0, Math.min(15e3, Math.round(e.repeatableUndoMs))) : 4e3,
    autoAdvanceSingle: (e == null ? void 0 : e.autoAdvanceSingle) !== !1
  };
}
function Do(e) {
  const t = String(e ?? "").trim();
  if (!t) return "";
  let r = t.replace(/^[\s(（]*(\+86|0086)[\s)）-]*/i, "").replace(/\D/g, "");
  return r.length === 13 && r.startsWith("86") && /^1[3-9]\d{9}$/.test(r.slice(2)) && (r = r.slice(2)), r.slice(0, 11);
}
function Mo(e, t = 19) {
  return String(e ?? "").replace(/\D/g, "").slice(0, Math.max(1, t));
}
function Eo(e) {
  const t = String(e ?? "").replace(/[^0-9xX]/g, "").toUpperCase();
  if (t.length !== 18 || !Ka(t).valid) return null;
  const r = t.slice(6, 10), i = t.slice(10, 12), c = t.slice(12, 14), y = parseInt(t.charAt(16), 10) % 2 === 1;
  return {
    normalizedId: t,
    birthDate: `${r}-${i}-${c}`,
    gender: y ? "男" : "女",
    genderCode: y ? "M" : "F"
  };
}
function Lo(e, t) {
  const l = Array.isArray(e.initOptions) ? e.initOptions : [];
  if (!l.length) return t.gender;
  const r = t.genderCode === "M";
  for (const i of l) {
    const c = String(i.code ?? i.value ?? ""), f = String(i.name ?? i.label ?? "");
    if (r) {
      if (/^(男|male|m)$/i.test(f) || /^(male|m|男)$/i.test(c)) return c || f;
    } else if (/^(女|female|f)$/i.test(f) || /^(female|f|女)$/i.test(c)) return c || f;
  }
  return "";
}
function Io(e) {
  let t = null, l = null;
  for (const r of e) {
    if (!r || !r.key) continue;
    const i = `${r.key} ${r.label || ""}`.toLowerCase();
    !t && /(birth|birthday|born|出生日期|生日)/.test(i) && (r.type === "date" || r.type === "input") && (t = r.key), !l && /(gender|sex|性别)/.test(i) && (l = r);
  }
  return { birthKey: t, genderItem: l };
}
const Rl = /* @__PURE__ */ new Set(["verifyCode", "signature", "task"]);
function Pl(e, t) {
  const l = /* @__PURE__ */ new Set();
  for (const i of t)
    i != null && i.key && (Rl.has(String(i.type || "")) && l.add(i.key), /verify_?code|sms_?code|otp|password|pwd|captcha/i.test(i.key) && l.add(i.key));
  const r = {};
  for (const [i, c] of Object.entries(e || {}))
    l.has(i) || c == null || c === "" || (r[i] = c);
  return r;
}
function $o(e) {
  const t = `apf_draft::${e.storageKey}`, l = e.schemaVersion || "1.0.0", r = typeof e.ttlMs == "number" ? e.ttlMs : 30 * 60 * 1e3, i = e.storage !== void 0 ? e.storage : typeof globalThis < "u" && "localStorage" in globalThis ? globalThis.localStorage : null;
  return {
    key: t,
    load(c) {
      if (!i) return null;
      try {
        const f = i.getItem(t);
        if (!f) return null;
        const y = JSON.parse(f);
        if (!y || typeof y != "object" || !y.values) return null;
        if (r > 0 && y.savedAt) {
          const C = Date.now() - Date.parse(y.savedAt);
          if (Number.isFinite(C) && C > r)
            return i.removeItem(t), null;
        }
        if (c && c.size > 0) {
          const C = {};
          for (const [k, _] of Object.entries(y.values))
            c.has(k) && (C[k] = _);
          return { ...y, values: C };
        }
        return y;
      } catch {
        return null;
      }
    },
    save(c, f) {
      if (!i) return !1;
      try {
        const y = Pl(c, f);
        if (Object.keys(y).length === 0)
          return i.removeItem(t), !1;
        const C = {
          schemaVersion: l,
          savedAt: (/* @__PURE__ */ new Date()).toISOString(),
          values: y
        };
        return i.setItem(t, JSON.stringify(C)), !0;
      } catch {
        return !1;
      }
    },
    clear() {
      if (i)
        try {
          i.removeItem(t);
        } catch {
        }
    }
  };
}
const Ya = Symbol("formRenderModernSkin"), Ol = Symbol("formRenderModernThemeOverride"), Ul = Symbol("formRenderModernCollapsible"), Kl = Symbol("formRenderModernKeyboardPolicy"), Vl = Symbol("formRenderModernReadonly"), jl = Symbol("formRenderModernTelemetry"), Qe = Symbol("formRenderModernLocale"), ql = Symbol("formRenderModernCustomControls"), Yl = ["aria-label"], zl = { class: "fs-sheet__header" }, Gl = { class: "fs-sheet__title" }, Hl = {
  key: 1,
  class: "fs-sheet__spacer"
}, Wl = {
  key: 0,
  class: "fs-sheet__search-wrap"
}, Xl = ["value", "placeholder"], Jl = { class: "fs-sheet__body" }, Ql = /* @__PURE__ */ Re({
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
  setup(e, { emit: t }) {
    const l = e, r = W(Qe, "zh-CN"), i = p(() => te(Pe(X(r)))), c = t, f = N("");
    Ne(
      () => l.visible,
      (S) => {
        S || (f.value = "", c("search", ""));
      }
    );
    function y(S) {
      const v = S.target.value;
      f.value = v, c("search", v);
    }
    function C() {
      c("update:visible", !1), c("cancel");
    }
    function k() {
      c("confirm");
    }
    const _ = p(() => l.showConfirm === !0);
    return (S, v) => (o(), me(jt, { to: "body" }, [
      e.visible ? (o(), u("div", {
        key: 0,
        class: "fs-sheet-mask",
        onClick: ue(C, ["self"])
      }, [
        d("div", {
          class: "fs-sheet",
          role: "dialog",
          "aria-label": e.title
        }, [
          v[0] || (v[0] = d(
            "div",
            { class: "fs-sheet__handle" },
            null,
            -1
            /* CACHED */
          )),
          d("div", zl, [
            d(
              "button",
              {
                type: "button",
                class: "fs-sheet__action",
                onClick: C
              },
              g(e.cancelText || i.value.cancel),
              1
              /* TEXT */
            ),
            d(
              "div",
              Gl,
              g(e.title),
              1
              /* TEXT */
            ),
            _.value ? (o(), u(
              "button",
              {
                key: 0,
                type: "button",
                class: "fs-sheet__action fs-sheet__action--primary",
                onClick: k
              },
              g(e.confirmText || i.value.confirm),
              1
              /* TEXT */
            )) : (o(), u("span", Hl))
          ]),
          e.searchable ? (o(), u("div", Wl, [
            d("input", {
              value: f.value,
              type: "search",
              class: "fs-sheet__search",
              placeholder: e.searchPlaceholder || i.value.searchPlaceholder,
              onInput: y
            }, null, 40, Xl)
          ])) : b("v-if", !0),
          d("div", Jl, [
            En(S.$slots, "default", {}, void 0, !0)
          ])
        ], 8, Yl)
      ])) : b("v-if", !0)
    ]));
  }
}), Ze = (e, t) => {
  const l = e.__vccOpts || e;
  for (const [r, i] of t)
    l[r] = i;
  return l;
}, Je = /* @__PURE__ */ Ze(Ql, [["__scopeId", "data-v-9bdedf4e"]]), Zl = ["data-keyboard-kind"], er = ["aria-label"], tr = { class: "fs-kb-head" }, ar = { class: "fs-kb-head__left" }, nr = { class: "fs-kb-title" }, lr = {
  key: 0,
  class: "fs-kb-field"
}, rr = { class: "fs-kb-head__right" }, ir = { class: "fs-kb-preview" }, sr = {
  key: 0,
  class: "fs-kb-preview__len"
}, or = { class: "fs-kb-grid" }, ur = ["data-kb-key", "onClick"], cr = /* @__PURE__ */ Re({
  __name: "ModernNumberKeyboard",
  props: {
    visible: { type: Boolean },
    kind: {},
    label: { default: "" },
    displayValue: { default: "" },
    maxlength: { default: void 0 }
  },
  emits: ["update:visible", "key", "backspace", "clear", "done", "switch-native"],
  setup(e, { emit: t }) {
    const l = e, r = t, i = W(Qe, "zh-CN"), c = p(() => Pe(X(i))), f = p(() => te(c.value)), y = p(() => Ua(l.kind, c.value)), C = p(() => [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      y.value.extraKey || "__clear__",
      "0",
      "__del__"
    ]);
    function k(S) {
      S === "__del__" ? r("backspace") : S === "__clear__" ? r("clear") : r("key", S);
    }
    function _() {
      r("done"), r("update:visible", !1);
    }
    return (S, v) => (o(), me(jt, { to: "body" }, [
      Xe(Ln, { name: "fs-kb-slide" }, {
        default: Be(() => [
          e.visible ? (o(), u("div", {
            key: 0,
            class: "fs-kb-wrap",
            "data-testid": "modern-number-keyboard",
            "data-keyboard-kind": e.kind
          }, [
            d("div", {
              class: "fs-kb-backdrop",
              onClick: _
            }),
            d("div", {
              class: "fs-kb-panel",
              role: "dialog",
              "aria-label": y.value.title
            }, [
              d("div", tr, [
                d("div", ar, [
                  v[2] || (v[2] = d(
                    "span",
                    { class: "fs-kb-shield" },
                    "🛡",
                    -1
                    /* CACHED */
                  )),
                  d(
                    "span",
                    nr,
                    g(y.value.title),
                    1
                    /* TEXT */
                  ),
                  e.label ? (o(), u(
                    "span",
                    lr,
                    "· " + g(e.label),
                    1
                    /* TEXT */
                  )) : b("v-if", !0)
                ]),
                d("div", rr, [
                  d(
                    "button",
                    {
                      type: "button",
                      class: "fs-kb-native",
                      "data-testid": "modern-kb-switch-native",
                      onClick: v[0] || (v[0] = (E) => r("switch-native"))
                    },
                    g(f.value.systemKeyboard),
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
                    g(f.value.done),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              d("div", ir, [
                d(
                  "span",
                  {
                    class: O(["fs-kb-preview__val", { "is-empty": !e.displayValue }])
                  },
                  g(e.displayValue || f.value.keyboardTapHint),
                  3
                  /* TEXT, CLASS */
                ),
                e.maxlength ? (o(), u(
                  "span",
                  sr,
                  g(e.displayValue.replace(/\s+/g, "").length) + "/" + g(e.maxlength),
                  1
                  /* TEXT */
                )) : b("v-if", !0)
              ]),
              d("div", or, [
                (o(!0), u(
                  A,
                  null,
                  Y(C.value, (E) => (o(), u("button", {
                    key: E,
                    type: "button",
                    class: O(["fs-kb-key", {
                      "is-fn": E === "__del__" || E === "__clear__" || E === "X" || E === "."
                    }]),
                    "data-kb-key": E,
                    onMousedown: v[1] || (v[1] = ue(() => {
                    }, ["prevent"])),
                    onClick: (G) => k(E)
                  }, [
                    E === "__del__" ? (o(), u(
                      A,
                      { key: 0 },
                      [
                        ce("⌫")
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    )) : E === "__clear__" ? (o(), u(
                      A,
                      { key: 1 },
                      [
                        ce(
                          g(f.value.clear),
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
                        ce(
                          g(E),
                          1
                          /* TEXT */
                        )
                      ],
                      64
                      /* STABLE_FRAGMENT */
                    ))
                  ], 42, ur))),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ], 8, er)
          ], 8, Zl)) : b("v-if", !0)
        ]),
        _: 1
        /* STABLE */
      })
    ]));
  }
}), Na = /* @__PURE__ */ Ze(cr, [["__scopeId", "data-v-22ae0c63"]]), dr = {
  class: "fs-sig",
  "data-testid": "modern-signature-pad"
}, fr = { class: "fs-sig__hint" }, vr = { class: "fs-sig__box" }, mr = {
  key: 0,
  class: "fs-sig__watermark"
}, gr = { class: "fs-sig__actions" }, pr = { class: "fs-sig__tip" }, yr = /* @__PURE__ */ Re({
  __name: "ModernSignaturePad",
  props: {
    visible: { type: Boolean },
    title: { default: "" }
  },
  emits: ["update:visible", "confirm"],
  setup(e, { emit: t }) {
    const l = e, r = W(Qe, "zh-CN"), i = p(() => te(Pe(X(r)))), c = t, f = N(null), y = N(!1);
    let C = !1, k = null;
    function _() {
      const I = f.value;
      if (!I) return;
      const L = I.getBoundingClientRect(), x = Math.max(window.devicePixelRatio || 1, 2), R = Math.max(280, Math.round(L.width || 320)), j = 190;
      I.width = R * x, I.height = j * x, k = I.getContext("2d"), k && (k.scale(x, x), k.fillStyle = "#FFFFFF", k.fillRect(0, 0, R, j), k.strokeStyle = "#0F172A", k.lineWidth = 2.6, k.lineCap = "round", k.lineJoin = "round", y.value = !1);
    }
    Ne(
      () => l.visible,
      async (I) => {
        I && (await In(), _());
      }
    );
    function S(I) {
      const x = f.value.getBoundingClientRect();
      return { x: I.clientX - x.left, y: I.clientY - x.top };
    }
    function v(I) {
      var x, R;
      if (!k || !f.value) return;
      (R = (x = f.value).setPointerCapture) == null || R.call(x, I.pointerId), C = !0;
      const L = S(I);
      k.beginPath(), k.moveTo(L.x, L.y), k.lineTo(L.x + 0.1, L.y + 0.1), k.stroke(), y.value = !0;
    }
    function E(I) {
      if (!C || !k) return;
      const L = S(I);
      k.lineTo(L.x, L.y), k.stroke();
    }
    function G() {
      C = !1;
    }
    function V() {
      _();
    }
    function D() {
      if (!f.value || !y.value) return;
      const I = f.value.toDataURL("image/png");
      c("confirm", I), c("update:visible", !1);
    }
    return (I, L) => (o(), me(Je, {
      visible: e.visible,
      title: e.title || i.value.signatureTitle,
      "show-confirm": !0,
      "confirm-text": i.value.signatureConfirm,
      "onUpdate:visible": L[0] || (L[0] = (x) => c("update:visible", x)),
      onConfirm: D
    }, {
      default: Be(() => [
        d("div", dr, [
          d(
            "div",
            fr,
            g(i.value.signatureHint),
            1
            /* TEXT */
          ),
          d("div", vr, [
            d(
              "canvas",
              {
                ref_key: "canvasRef",
                ref: f,
                class: "fs-sig__canvas",
                onPointerdown: v,
                onPointermove: E,
                onPointerup: G,
                onPointercancel: G
              },
              null,
              544
              /* NEED_HYDRATION, NEED_PATCH */
            ),
            y.value ? b("v-if", !0) : (o(), u(
              "span",
              mr,
              g(i.value.signatureWatermark),
              1
              /* TEXT */
            ))
          ]),
          d("div", gr, [
            d(
              "button",
              {
                type: "button",
                class: "fs-sig__clear",
                onClick: V
              },
              g(i.value.signatureClear),
              1
              /* TEXT */
            ),
            d(
              "span",
              pr,
              g(y.value ? i.value.signatureReadyTip : i.value.signatureEmptyTip),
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
}), hr = /* @__PURE__ */ Ze(yr, [["__scopeId", "data-v-db67d4e9"]]), br = ["data-modern-skin", "data-field-key", "data-has-error"], kr = {
  key: 0,
  class: "fs-review",
  "data-testid": "modern-review-row"
}, _r = { class: "fs-review__head" }, Sr = { class: "fs-review__label" }, Cr = {
  key: 0,
  class: "fs-review__val-row"
}, Fr = ["src", "alt"], xr = {
  key: 1,
  class: "fs-review__val-row"
}, Tr = {
  key: 0,
  class: "fs-upload-grid"
}, Ar = ["src", "alt"], wr = {
  key: 1,
  class: "fs-review__empty"
}, Dr = {
  key: 2,
  class: "fs-review__list"
}, Mr = {
  key: 0,
  class: "fs-review__empty"
}, Er = { class: "fs-review__subhead" }, Lr = { class: "fs-review__subk" }, Ir = { class: "fs-review__subv" }, $r = { class: "fs-task-row__left" }, Br = {
  key: 0,
  viewBox: "0 0 16 16",
  fill: "none"
}, Nr = {
  key: 1,
  viewBox: "0 0 16 16",
  fill: "none"
}, Rr = { class: "fs-task-row__meta" }, Pr = { class: "fs-task-row__label" }, Or = {
  key: 0,
  class: "fs-req"
}, Ur = { class: "fs-task-row__sub" }, Kr = { class: "fs-task-row__right" }, Vr = ["src", "alt"], jr = {
  key: 0,
  class: "fs-chevron"
}, qr = { class: "fs-agree" }, Yr = ["disabled"], zr = {
  key: 0,
  viewBox: "0 0 14 14",
  fill: "none"
}, Gr = { class: "fs-agree__body" }, Hr = {
  key: 0,
  class: "fs-req"
}, Wr = {
  key: 0,
  class: "fs-agree__links"
}, Xr = ["onClick"], Jr = { class: "fs-doc-body" }, Qr = { class: "fs-row" }, Zr = { class: "fs-label" }, ei = {
  key: 0,
  class: "fs-req"
}, ti = { class: "fs-control-wrap" }, ai = {
  key: 0,
  class: "fs-custom-control",
  "data-custom-control": "1"
}, ni = { class: "fs-input-box fs-input-box--area" }, li = ["value", "placeholder", "disabled", "maxlength"], ri = {
  key: 0,
  class: "fs-counter"
}, ii = {
  key: 0,
  class: "fs-affix fs-affix--prefix"
}, si = ["value", "type", "inputmode", "readonly", "placeholder", "disabled", "maxlength", "data-keyboard-kind"], oi = {
  key: 1,
  class: "fs-affix fs-affix--suffix"
}, ui = ["title"], ci = ["title"], di = ["aria-label"], fi = {
  key: 0,
  class: "fs-fintech-hint"
}, vi = {
  key: 0,
  class: "fs-sheet-empty"
}, mi = {
  key: 1,
  class: "fs-sheet-empty"
}, gi = {
  key: 2,
  class: "fs-opt-list"
}, pi = ["onClick"], yi = {
  key: 0,
  class: "fs-opt-check"
}, hi = { class: "fs-cascader-tabs" }, bi = ["onClick"], ki = {
  key: 0,
  class: "fs-sheet-empty"
}, _i = {
  key: 1,
  class: "fs-sheet-empty is-err"
}, Si = {
  key: 2,
  class: "fs-opt-list"
}, Ci = ["onClick"], Fi = {
  key: 0,
  class: "fs-opt-check"
}, xi = { class: "fs-search-wrap" }, Ti = { class: "fs-input-box fs-input-box--search" }, Ai = ["value", "placeholder", "disabled"], wi = {
  key: 0,
  class: "fs-search-pop"
}, Di = {
  key: 0,
  class: "fs-search-pop__empty"
}, Mi = ["onMousedown"], Ei = {
  key: 0,
  class: "fs-daterange",
  "data-testid": "modern-daterange-control"
}, Li = ["disabled"], Ii = { class: "fs-daterange__sep" }, $i = ["disabled"], Bi = {
  key: 0,
  class: "fs-date-bounds"
}, Ni = { class: "fs-date-cols" }, Ri = { class: "fs-date-col" }, Pi = { class: "fs-date-col__head" }, Oi = { class: "fs-date-col__list" }, Ui = ["onClick"], Ki = {
  key: 0,
  class: "fs-date-col"
}, Vi = { class: "fs-date-col__head" }, ji = { class: "fs-date-col__list" }, qi = ["onClick"], Yi = {
  key: 1,
  class: "fs-date-col"
}, zi = { class: "fs-date-col__head" }, Gi = { class: "fs-date-col__list" }, Hi = ["onClick"], Wi = ["value", "inputmode", "readonly", "placeholder", "maxlength", "disabled"], Xi = ["disabled"], Ji = { class: "fs-upload-grid" }, Qi = ["src", "alt", "onClick"], Zi = ["onClick"], es = {
  key: 0,
  class: "fs-upload-add"
}, ts = ["accept"], as = { class: "fs-upload-add__txt" }, ns = ["src", "alt"], ls = {
  class: "fs-files",
  "data-testid": "modern-file-upload"
}, rs = { class: "fs-file-row__name" }, is = ["onClick"], ss = {
  key: 0,
  class: "fs-file-add"
}, os = ["accept"], us = {
  class: "fs-switch-row",
  "data-testid": "modern-switch-control"
}, cs = ["aria-checked", "disabled"], ds = { class: "fs-switch__txt" }, fs = {
  class: "fs-chips",
  "data-testid": "modern-radio-group"
}, vs = ["disabled", "onClick"], ms = {
  class: "fs-chips",
  "data-testid": "modern-checkbox-group"
}, gs = ["disabled", "onClick"], ps = {
  key: 0,
  class: "fs-chip__chk"
}, ys = {
  class: "fs-stepper-ctrl",
  "data-testid": "modern-stepper-control"
}, hs = ["disabled"], bs = { class: "fs-stepper-num" }, ks = {
  key: 0,
  style: { "font-size": "12px", color: "#64748b", "margin-left": "3px", "font-weight": "400" }
}, _s = ["disabled"], Ss = {
  class: "fs-rate",
  "data-testid": "modern-rate-control"
}, Cs = ["disabled", "onClick"], Fs = {
  key: 0,
  class: "fs-rate-txt"
}, xs = { class: "fs-slider-row" }, Ts = ["value", "min", "max", "step", "disabled"], As = { class: "fs-slider-val" }, ws = {
  class: "fs-list",
  "data-testid": "modern-list-control"
}, Ds = {
  key: 0,
  class: "fs-list__empty"
}, Ms = ["data-list-index"], Es = { class: "fs-list__card-head" }, Ls = { class: "fs-list__card-title" }, Is = ["onClick"], $s = { class: "fs-list__subfields" }, Bs = { class: "fs-list__sublabel" }, Ns = {
  key: 0,
  class: "fs-req"
}, Rs = ["value", "disabled", "onChange"], Ps = { value: "" }, Os = ["value"], Us = {
  key: 1,
  class: "fs-chips"
}, Ks = ["disabled", "onClick"], Vs = ["disabled", "onClick"], js = ["value", "disabled", "onInput"], qs = ["value", "type", "inputmode", "maxlength", "placeholder", "disabled", "onInput"], Ys = {
  key: 5,
  class: "fs-list__suberr",
  "data-testid": "modern-list-suberr"
}, zs = {
  key: 1,
  class: "fs-list__undo",
  role: "status",
  "aria-live": "polite",
  "data-testid": "modern-list-undo-bar"
}, Gs = { class: "fs-trigger-box" }, Hs = { class: "fs-trigger-val is-placeholder" }, Ws = {
  key: 1,
  class: "fs-help"
}, Xs = /* @__PURE__ */ Re({
  __name: "ModernFormItem",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(e) {
    const t = e, l = W(nl, void 0), r = W(al, void 0), i = W(Ya, "fin-minimal"), c = W(Kl, "auto"), f = W(Vl, !1), y = W(jl, null), C = W(Qe, "zh-CN"), k = W(ql, null), _ = W("customControls", void 0), S = p(() => Pe(X(C))), v = p(() => te(S.value)), E = p(() => {
      const a = X(_) || {}, n = X(k) || {};
      return Vn({ ...a, ...n }, t.item);
    });
    function G(a, n) {
      z.value = "";
      const s = se.value === "error";
      $(a, n, n ? void 0 : { skipVerify: !s });
    }
    function V(a) {
      var s;
      const n = a !== void 0 ? a : (s = t.field) == null ? void 0 : s.value;
      $(n, "inputBlur");
    }
    const D = p(() => {
      const a = X(i);
      return a && Q[a] ? a : "fin-minimal";
    }), I = p(
      () => X(c) || "auto"
    ), L = p(() => !!X(f)), x = p(() => {
      const a = X(y);
      return typeof a == "function" ? a : null;
    });
    let R = 0;
    function j(a, n) {
      var s;
      (s = x.value) == null || s.call(x, {
        type: a,
        timestamp: Date.now(),
        fieldKey: t.item.key,
        fieldType: t.item.type,
        ...n
      });
    }
    const re = p(() => zn(t.item)), Oe = N(!1), Z = p(
      () => r ? X(r) : null
    ), Gt = p(
      () => l ? X(l) : qt
    ), P = p(() => El(t.item.type)), ee = p(() => yl(t.item)), h = p(() => t.item.props || {}), T = p(() => {
      var a;
      return !!((a = t.field) != null && a.disabled || t.item.disabled);
    }), ht = p(() => {
      var a, n;
      return typeof ((a = t.field) == null ? void 0 : a.required) == "boolean" ? t.field.required : t.item.required === !0 || ((n = t.item.rules) == null ? void 0 : n.some((s) => s.type === "required"));
    }), Ga = p(
      () => ll(t.item.labelPosition, Gt.value)
    ), Ht = p(() => t.item.type === "textarea" || t.item.type === "imageUpload" || t.item.type === "fileUpload" || t.item.type === "agreement" || t.item.type === "list" || t.item.type === "radioGroup" || t.item.type === "checkboxGroup" || t.item.type === "dateRange" ? !0 : Ga.value === "top"), Ha = p(
      () => rl(t.item.labelWidth, Gt.value)
    ), z = N(""), ae = N(!1), de = N(!1), ie = N(!1), Wt = p(() => {
      var n, s;
      if ((n = t.field) != null && n.errMsg || z.value || ae.value && ie.value && !de.value) return "";
      const a = el(t.item, (s = t.field) == null ? void 0 : s.value, S.value);
      return a.valid ? "" : a.reason || "";
    }), se = p(() => {
      var a, n;
      return (a = t.field) != null && a.errMsg || z.value || Wt.value ? "error" : (n = t.field) != null && n.warningMsg ? "warning" : "default";
    });
    function Wa(a) {
      return a ? /共用业务|高频独立|fieldKey=|语料|绑定\s*\d+\s*个字段/.test(a) : !1;
    }
    const bt = p(() => {
      const a = String(t.item.help || "").trim();
      return !a || Wa(a) ? "" : a;
    }), et = p(() => {
      var n, s;
      const a = ((n = t.field) == null ? void 0 : n.errMsg) || z.value || Wt.value || ((s = t.field) == null ? void 0 : s.warningMsg) || "";
      return S.value === "en-US" && a === "字段不能为空" ? "This field is required" : a;
    }), K = N("");
    Ne(
      () => {
        var a;
        return (a = t.field) == null ? void 0 : a.value;
      },
      (a) => {
        a && typeof a == "object" && "name" in a ? K.value = String(a.name ?? "") : K.value = a == null ? "" : String(a);
      },
      { immediate: !0 }
    );
    function $(a, n, s) {
      t.formCore.setControlData(t.item.key, a, {
        eventType: n,
        ...s != null && s.skipVerify ? { skipVerify: !0 } : {},
        ...s != null && s.skipRelation ? { skipRelation: !0 } : {}
      }), j("field_change");
    }
    Ne(
      () => {
        var a;
        return (a = t.field) == null ? void 0 : a.errMsg;
      },
      (a, n) => {
        a && a !== n && j("field_error", { errorMessage: String(a) });
      }
    );
    const Fe = p(() => jn(t.item)), kt = p(() => Ua(Fe.value, S.value)), tt = N(!1), Xt = N(null), Jt = p(
      () => !T.value && !L.value && qn(Fe.value, I.value)
    ), ne = p(
      () => Jt.value && !tt.value
    );
    function _t() {
      ie.value = !1, tt.value = !0, setTimeout(() => {
        var a;
        (a = Xt.value) == null || a.focus();
      }, 30);
    }
    function Xa() {
      tt.value = !1, ae.value = !0, ie.value = !0;
    }
    const Ja = p(() => {
      const a = String(h.value.keyboardType || "").toLowerCase();
      return a === "number" || a === "digit" ? "text" : t.item.type === "phone" ? "tel" : "text";
    }), Qa = p(() => {
      if (ne.value) return "none";
      const a = String(h.value.keyboardType || "").toLowerCase();
      return a === "digit" ? "decimal" : a === "number" ? "numeric" : t.item.type === "number" ? "decimal" : t.item.type === "phone" || t.item.type === "bankCard" ? "numeric" : "text";
    }), xe = p(
      () => typeof h.value.maxlength == "number" ? h.value.maxlength : void 0
    ), Qt = p(
      () => typeof h.value.decimalPlaces == "number" ? h.value.decimalPlaces : 2
    ), Za = p(() => h.value.clearable !== !1), Zt = p(
      () => On(K.value, t.item.label)
    ), ea = p(() => ae.value && !ne.value ? K.value : Ia(K.value, t.item));
    function ta() {
      de.value = se.value === "error", ae.value = !0, R = Date.now(), j("field_focus"), ne.value && (ie.value = !0);
    }
    function aa() {
      ne.value && (ae.value || (de.value = se.value === "error"), ae.value = !0, R || (R = Date.now(), j("field_focus")), ie.value = !0);
    }
    function St(a) {
      const n = a.target;
      if (t.item.type === "textarea") {
        K.value = n.value, (se.value === "error" || de.value) && (z.value = "", $(n.value, void 0, { skipRelation: !0 }));
        return;
      }
      const s = Yn(n.value, Fe.value), F = La(s, Fe.value, {
        maxlength: xe.value,
        decimalPlaces: Qt.value
      });
      K.value = F, n.value !== F && (n.value = F), (se.value === "error" || de.value) && (z.value = "", $(F, void 0, { skipRelation: !0 }));
    }
    function Ct() {
      ie.value || (ae.value = !1, de.value = !1, z.value = "", R && (j("field_blur", { durationMs: Date.now() - R }), R = 0), $((K.value || "").trim(), "inputBlur"));
    }
    function Ft() {
      K.value = "", z.value = "", $("", "inputBlur");
    }
    function na(a) {
      const n = La(`${K.value}${a}`, Fe.value, {
        maxlength: xe.value,
        decimalPlaces: Qt.value
      });
      K.value = n, z.value = "";
      const s = se.value === "error" || de.value;
      $(n, void 0, { skipVerify: !s, skipRelation: !0 });
    }
    function la() {
      const a = K.value.slice(0, -1);
      K.value = a, z.value = "";
      const n = se.value === "error" || de.value;
      $(a, void 0, { skipVerify: !n, skipRelation: !0 });
    }
    function ra() {
      K.value = "", z.value = "";
      const a = se.value === "error" || de.value;
      $("", void 0, { skipVerify: !a, skipRelation: !0 });
    }
    function ia() {
      ie.value = !1, ae.value = !1, de.value = !1, R && (j("field_blur", { durationMs: Date.now() - R }), R = 0), $((K.value || "").trim(), "inputBlur");
    }
    const Ue = p(() => ja(t.field)), sa = p(
      () => ee.value ? hl(ee.value, t.field, S.value) : v.value.taskGoDefault
    ), at = N(!1), nt = p(() => {
      var n;
      const a = (n = t.field) == null ? void 0 : n.value;
      return a && typeof a == "object" && typeof a.signatureDataUrl == "string" ? String(a.signatureDataUrl) : "";
    });
    function en(a) {
      $(
        {
          code: "signed",
          name: v.value.signatureDoneName,
          signatureDataUrl: a
        },
        "pickChange"
      );
    }
    async function tn() {
      var n;
      if (T.value || L.value || !ee.value) return;
      const a = (n = Z.value) == null ? void 0 : n.launchTask;
      if (typeof a == "function") {
        try {
          const s = await a({
            key: t.item.key,
            taskType: ee.value.taskType,
            taskCategory: ee.value.taskCategory,
            item: t.item,
            field: t.field
          });
          if (s && typeof s == "object" && s.useBuiltInSignaturePad) {
            at.value = !0;
            return;
          }
          s !== void 0 && $(s, "pickChange");
        } catch {
        }
        return;
      }
      ee.value.taskType === "signature" && (at.value = !0);
    }
    const oa = N([]), xt = N(!1), Ke = N(!1), ua = N(""), ye = N([]), lt = p(
      () => h.value.isSingle === !1 || h.value.multiple === !0
    ), he = p(() => {
      var s;
      const a = (s = t.field) == null ? void 0 : s.options;
      if (Array.isArray(a) && a.length) return a;
      const n = t.item.initOptions;
      return Array.isArray(n) && n.length ? n : oa.value;
    }), ca = p(() => {
      const a = ua.value.trim().toLowerCase();
      return a ? he.value.filter(
        (n) => String(n.name || "").toLowerCase().includes(a) || String(n.code || "").toLowerCase().includes(a)
      ) : he.value;
    }), Tt = p(() => {
      var n;
      const a = (n = t.field) == null ? void 0 : n.value;
      if (Array.isArray(a))
        return a.map((s) => {
          if (s && typeof s == "object") return s.name || s.code;
          const F = he.value.find((B) => String(B.code) === String(s));
          return F ? F.name : s;
        }).filter(Boolean).join(S.value === "en-US" ? ", " : "、");
      if (a && typeof a == "object" && "name" in a) return String(a.name || "");
      if (a != null && a !== "") {
        const s = he.value.find((F) => String(F.code) === String(a));
        return String(s ? s.name : a);
      }
      return "";
    });
    async function an() {
      var a, n;
      if (!T.value) {
        if (!he.value.length && typeof ((a = Z.value) == null ? void 0 : a.loadSelectOptions) == "function") {
          xt.value = !0;
          try {
            const s = await Z.value.loadSelectOptions({
              key: t.item.key,
              item: t.item,
              formCore: t.formCore
            });
            Array.isArray(s) && (oa.value = s);
          } finally {
            xt.value = !1;
          }
        }
        if (lt.value) {
          const s = (n = t.field) == null ? void 0 : n.value;
          ye.value = Array.isArray(s) ? s.map((F) => String(F && typeof F == "object" ? F.code : F)).filter(Boolean) : [];
        }
        Ke.value = !0;
      }
    }
    function da(a) {
      var F;
      if (lt.value) return ye.value.includes(String(a));
      const n = (F = t.field) == null ? void 0 : F.value, s = n && typeof n == "object" ? n.code : n;
      return s != null && String(s) === String(a);
    }
    function nn(a) {
      if (lt.value) {
        const s = String(a.code);
        ye.value.includes(s) ? ye.value = ye.value.filter((F) => F !== s) : ye.value = [...ye.value, s];
        return;
      }
      const n = t.item.valueType === "object" ? { code: a.code, name: a.name } : String(a.code);
      $(n, "pickChange"), Ke.value = !1;
    }
    function ln() {
      const a = he.value.filter(
        (s) => ye.value.includes(String(s.code))
      ), n = t.item.valueType === "object" ? a.map((s) => ({ code: s.code, name: s.name })) : a.map((s) => String(s.code));
      $(n, "pickChange"), Ke.value = !1;
    }
    const rt = N(!1), Ve = N(!1), Me = N(""), be = N([]), oe = N([]), fe = N(0), rn = p(
      () => P.value.controlId === "address-control" && h.value.taskType === "map"
    ), At = p(() => {
      var n;
      const a = (n = t.field) == null ? void 0 : n.value;
      return Array.isArray(a) && a.length ? a.map((s) => s && typeof s == "object" ? s.name || s.code : s).join(" / ") : a && typeof a == "object" && Array.isArray(a.pathNames) ? a.pathNames.join(" / ") : a && typeof a == "object" && "name" in a ? String(a.name || "") : typeof a == "string" ? a : "";
    });
    function ke(a) {
      return (a || []).map((n) => {
        const s = Array.isArray(n.children) ? ke(n.children) : Array.isArray(n.child) ? ke(n.child) : void 0, F = s != null && s.length || n.children === !0 || n.hasChildren === !0 || n.isLeaf === !1 ? !0 : n.children === !1 || n.hasChildren === !1 || n.isLeaf === !0 ? !1 : void 0;
        return {
          code: String(n.value ?? n.code ?? n.adcode ?? n.name ?? n.label ?? ""),
          name: String(n.label ?? n.name ?? n.value ?? n.code ?? ""),
          ...s ? { child: s } : {},
          ...F !== void 0 ? { hasChildren: F } : {}
        };
      });
    }
    function fa() {
      var B, q, U;
      const a = P.value.controlId === "address-control", n = String(h.value.linkageUrl || h.value.asyncUrl || h.value.url || ""), s = a ? (B = Z.value) == null ? void 0 : B.loadAddressChildren : ((q = Z.value) == null ? void 0 : q.loadCascaderChildren) || (h.value.dict === "cn-regions" ? (U = Z.value) == null ? void 0 : U.loadAddressChildren : void 0), F = a || n ? t.formCore : void 0;
      return Bl(
        s ? (H, pe) => s(H, { ...pe, item: t.item }) : void 0,
        F
      );
    }
    async function sn() {
      if (T.value) return;
      rt.value = !0, Me.value = "", be.value = [], fe.value = 0;
      const a = t.item.initOptions;
      if (Array.isArray(a) && a.length) {
        oe.value = [ke(a)];
        return;
      }
      const n = fa(), s = String(h.value.linkageUrl || h.value.asyncUrl || h.value.url || ""), F = Number(h.value.maxLevel || h.value.mapLevel || 3);
      if (n.mode !== "sample") {
        Ve.value = !0;
        try {
          const B = await n.fetchRoot(s, F), q = P.value.controlId === "address-control" || h.value.dict === "cn-regions" ? ke(Vt) : [];
          oe.value = [B.length ? ke(B) : q];
        } catch {
          P.value.controlId === "address-control" || h.value.dict === "cn-regions" ? oe.value = [ke(Vt)] : (Me.value = v.value.regionLoadFailed, oe.value = [[]]);
        } finally {
          Ve.value = !1;
        }
        return;
      }
      oe.value = [
        P.value.controlId === "address-control" || h.value.dict === "cn-regions" ? ke(Vt) : []
      ];
    }
    async function on(a) {
      const n = fe.value, s = [...be.value.slice(0, n), { code: a.code, name: a.name }];
      be.value = s;
      const F = Number(h.value.maxLevel || h.value.mapLevel || 3);
      if (Array.isArray(a.child) && a.child.length) {
        oe.value = [...oe.value.slice(0, n + 1), a.child], fe.value = n + 1;
        return;
      }
      const B = fa(), q = String(h.value.linkageUrl || h.value.asyncUrl || h.value.url || "");
      if (B.mode !== "sample" && a.hasChildren !== !1 && s.length < F && (P.value.controlId === "address-control" || a.hasChildren === !0 || !(Array.isArray(t.item.initOptions) && t.item.initOptions.length))) {
        Ve.value = !0, Me.value = "";
        try {
          const H = await B.loadChild(
            { value: a.code, label: a.name },
            {
              url: q,
              path: s.slice(0, -1).map((We) => ({ value: We.code, label: We.name })),
              maxLevel: F
            }
          ), pe = ke(H);
          if (pe.length) {
            oe.value = [...oe.value.slice(0, n + 1), pe], fe.value = n + 1;
            return;
          }
        } catch {
          Me.value = v.value.regionLoadFailed;
          return;
        } finally {
          Ve.value = !1;
        }
      }
      $(s, "pickChange"), rt.value = !1;
    }
    async function un() {
      var n;
      if (T.value) return;
      const a = (n = Z.value) == null ? void 0 : n.launchTask;
      if (typeof a == "function")
        try {
          const s = await a({
            key: t.item.key,
            taskType: "map",
            taskCategory: "TASKS",
            item: t.item,
            field: t.field
          });
          s !== void 0 && $(s, "pickChange");
        } catch {
        }
    }
    const Te = N([]), it = N(!1), Ee = N(!1);
    let je = null;
    function cn(a) {
      const n = a.target.value;
      K.value = n, je && clearTimeout(je);
      const s = n.trim();
      if (!s) {
        Te.value = [], Ee.value = !1;
        return;
      }
      Ee.value = !0, je = setTimeout(async () => {
        var F;
        it.value = !0;
        try {
          if (typeof ((F = Z.value) == null ? void 0 : F.searchSuggest) == "function") {
            const B = await Z.value.searchSuggest(s, { item: t.item });
            Te.value = dl(B, h.value.valueCustomKey);
          } else
            Te.value = Nl.filter((B) => B.includes(s)).map((B, q) => ({
              code: `SAMPLE_${q}`,
              name: B,
              raw: { code: `SAMPLE_${q}`, name: B }
            }));
        } finally {
          it.value = !1;
        }
      }, 180);
    }
    function dn(a) {
      K.value = a.name, Ee.value = !1, Te.value = [], $(fl(a, h.value.extraResKeys), "searchChange");
    }
    function fn() {
      ae.value = !1, setTimeout(() => {
        Ee.value = !1;
      }, 160), ml(h.value) && $(vl(K.value), "searchChange");
    }
    const Ae = p(() => il(t.item)), qe = N(!1), wt = N("single"), Dt = /* @__PURE__ */ new Date(), we = N(Dt.getFullYear()), Le = N(Dt.getMonth() + 1), st = N(Dt.getDate()), ot = p(() => String(h.value.minDate || "").trim()), ut = p(() => String(h.value.maxDate || "").trim()), va = p(() => !!(h.value.allowLongTerm ?? t.item.type === "dateRange")), ve = p(() => {
      var n;
      const a = (n = t.field) == null ? void 0 : n.value;
      return Array.isArray(a) ? [String(a[0] || ""), String(a[1] || "")] : a && typeof a == "object" ? [String(a.start || ""), String(a.end || "")] : ["", ""];
    }), vn = p(() => {
      const a = (/* @__PURE__ */ new Date()).getFullYear(), n = ot.value && Number(ot.value.slice(0, 4)) || a - 60, s = ut.value && Number(ut.value.slice(0, 4)) || a + 20, F = [];
      for (let B = s; B >= n; B--) F.push(B);
      return F;
    }), mn = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], gn = p(() => {
      const a = new Date(we.value, Le.value, 0).getDate();
      return Array.from({ length: a }, (n, s) => s + 1);
    });
    function Mt(a = "single") {
      var F;
      if (T.value) return;
      wt.value = a;
      const s = (a === "start" ? ve.value[0] : a === "end" ? ve.value[1] : String(((F = t.field) == null ? void 0 : F.value) || "")).match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?/);
      s && (we.value = Number(s[1]), s[2] && (Le.value = Number(s[2])), s[3] && (st.value = Number(s[3]))), qe.value = !0;
    }
    function pn() {
      const a = (s) => String(s).padStart(2, "0");
      let n = `${we.value}-${a(Le.value)}-${a(st.value)}`;
      Ae.value.granularity === "year" ? n = String(we.value) : Ae.value.granularity === "month" && (n = `${we.value}-${a(Le.value)}`), wt.value === "start" ? $([n, ve.value[1]], "pickChange") : wt.value === "end" ? $([ve.value[0], n], "pickChange") : $(n, "pickChange"), qe.value = !1;
    }
    const ma = p(() => t.item.placeholder ? t.item.placeholder : S.value === "en-US" ? Ae.value.granularity === "year" ? v.value.datePlaceholderYear : Ae.value.granularity === "month" ? v.value.datePlaceholderMonth : v.value.datePlaceholderDay : Ae.value.placeholder);
    function Et(a) {
      return a === "长期" || a === "long_term" || a === "Long-term";
    }
    function Lt(a, n = "") {
      return a ? Et(a) ? v.value.dateLongTerm : a : n;
    }
    function ga() {
      if (T.value) return;
      const a = v.value.dateLongTermValue;
      t.item.type === "dateRange" ? $([ve.value[0], a], "pickChange") : $(a, "pickChange"), qe.value = !1;
    }
    const _e = p(
      () => ol(t.item, { defaultFalseValue: "" })
    ), ct = p(
      () => {
        var a;
        return ul((a = t.field) == null ? void 0 : a.value, _e.value);
      }
    ), Ie = N(null), pa = p({
      get: () => !!Ie.value,
      set: (a) => {
        a || (Ie.value = null);
      }
    });
    function ya() {
      T.value || $(
        ct.value ? _e.value.falseValue : _e.value.trueValue,
        "pickChange"
      );
    }
    const It = p(() => {
      var a;
      return Number(((a = t.field) == null ? void 0 : a.value) ?? h.value.min ?? 0);
    });
    function yn(a) {
      $(Number(a.target.value), "pickChange");
    }
    const dt = p(() => ({
      countdownSeconds: kl(h.value),
      maxlength: _l(h.value),
      buttonText: h.value.verifyText || h.value.btnText || h.value.sendText ? Sl(h.value) : v.value.verifyCodeButton
    })), De = N(0);
    let $e = null;
    async function hn() {
      var F, B;
      if (T.value || De.value > 0) return;
      z.value = "";
      const a = h.value.mobileKey || h.value.bindMobileKey || h.value.phoneFieldKey, n = ((F = t.formCore) == null ? void 0 : F.fields) || {}, s = a || (n.mobile ? "mobile" : n.phone ? "phone" : "");
      if (s && n[s]) {
        const q = String(n[s].value ?? "").trim(), U = q ? Va(q, {
          allowInternational: !!(h.value.allowInternational || S.value === "en-US"),
          locale: S.value
        }) : { valid: !1, reason: v.value.valMobileRequiredBeforeCode };
        if (!U.valid) {
          z.value = U.reason || v.value.valMobileRequiredBeforeCode;
          return;
        }
      }
      typeof ((B = Z.value) == null ? void 0 : B.sendVerifyCode) == "function" && await Z.value.sendVerifyCode({
        item: t.item
      }), De.value = dt.value.countdownSeconds, $e = setInterval(() => {
        De.value -= 1, De.value <= 0 && $e && (clearInterval($e), $e = null);
      }, 1e3);
    }
    const ge = p(() => ({
      maxCount: bl(h.value),
      maxSizeMB: typeof h.value.maxSizeMB == "number" ? h.value.maxSizeMB : 10,
      accept: Array.isArray(h.value.accept) ? h.value.accept : typeof h.value.accept == "string" ? h.value.accept.split(",").map((a) => a.trim()).filter(Boolean) : void 0
    })), ft = N(""), Se = p(() => {
      var n;
      const a = (n = t.field) == null ? void 0 : n.value;
      return Array.isArray(a) ? a.map(
        (s) => typeof s == "string" ? { url: s } : { url: s.url || s.path || "", name: s.name, size: s.size }
      ) : [];
    });
    async function ha(a) {
      var q, U;
      const n = a.target, s = (q = n.files) == null ? void 0 : q[0];
      if (n.value = "", !s || T.value) return;
      z.value = "";
      const F = Zn(
        { name: s.name, size: s.size, type: s.type },
        { maxSizeMB: ge.value.maxSizeMB, accept: ge.value.accept, locale: S.value }
      );
      if (!F.valid) {
        z.value = F.reason || v.value.uploadGuardFallback;
        return;
      }
      let B = URL.createObjectURL(s);
      if (typeof ((U = Z.value) == null ? void 0 : U.uploadFile) == "function") {
        const H = await Z.value.uploadFile(
          { name: s.name, size: s.size, raw: s },
          { item: t.item }
        );
        H != null && H.url && (B = H.url);
      }
      $([...Se.value, { url: B, name: s.name, size: s.size }], "pickChange");
    }
    function ba(a) {
      T.value || (z.value = "", $(
        Se.value.filter((n, s) => s !== a),
        "pickChange"
      ));
    }
    const ka = p(() => h.value.activeValue !== void 0 ? h.value.activeValue : !0), bn = p(() => h.value.inactiveValue !== void 0 ? h.value.inactiveValue : !1), vt = p(() => {
      var a;
      return ((a = t.field) == null ? void 0 : a.value) === ka.value;
    });
    function kn() {
      T.value || $(vt.value ? bn.value : ka.value, "pickChange");
    }
    const $t = p(
      () => he.value
    );
    function _n(a) {
      if (T.value || a.disabled) return;
      const n = t.item.valueType === "object" ? { code: a.code, name: a.name } : String(a.code);
      $(n, "pickChange");
    }
    function Sn(a) {
      var F;
      const n = (F = t.field) == null ? void 0 : F.value, s = n && typeof n == "object" ? n.code : n;
      return s != null && String(s) === String(a);
    }
    const Bt = p(() => {
      var n;
      const a = (n = t.field) == null ? void 0 : n.value;
      return Array.isArray(a) ? a.map((s) => String(s && typeof s == "object" ? s.code : s)).filter(Boolean) : [];
    });
    function Cn(a) {
      if (T.value || a.disabled) return;
      z.value = "";
      const n = String(a.code), s = Bt.value;
      let F;
      if (s.includes(n)) {
        const U = typeof h.value.minSelect == "number" ? h.value.minSelect : 0;
        if (s.length - 1 < U) {
          z.value = v.value.minSelectError(U);
          return;
        }
        F = s.filter((H) => H !== n);
      } else {
        const U = typeof h.value.maxSelect == "number" ? h.value.maxSelect : 999;
        if (s.length >= U) {
          z.value = v.value.maxSelectError(U);
          return;
        }
        F = [...s, n];
      }
      const B = $t.value.filter((U) => F.includes(String(U.code))), q = t.item.valueType === "object" ? B.map((U) => ({ code: U.code, name: U.name })) : B.map((U) => String(U.code));
      $(q, "pickChange");
    }
    const mt = p(() => typeof h.value.min == "number" ? h.value.min : 0), _a = p(() => typeof h.value.max == "number" ? h.value.max : 9999), Sa = p(() => typeof h.value.step == "number" && h.value.step > 0 ? h.value.step : 1), gt = p(() => {
      var s;
      const a = (s = t.field) == null ? void 0 : s.value;
      if (a == null || a === "") return mt.value;
      const n = Number(a);
      return Number.isFinite(n) ? n : mt.value;
    });
    function Ca(a) {
      if (T.value) return;
      const n = Math.min(_a.value, Math.max(mt.value, gt.value + a));
      $(n, "pickChange");
    }
    const Fa = p(() => {
      const a = typeof h.value.max == "number" ? h.value.max : h.value.count;
      return typeof a == "number" && a > 0 ? a : 5;
    }), Nt = p(() => {
      var n;
      const a = Number((n = t.field) == null ? void 0 : n.value);
      return Number.isFinite(a) ? a : 0;
    });
    function Fn(a) {
      T.value || $(a, "pickChange");
    }
    const Rt = p(() => {
      var n;
      const a = t.item.subItems || ((n = t.item.props) == null ? void 0 : n.subItems);
      return Array.isArray(a) ? a : [];
    }), Ye = p(
      () => {
        var a;
        return t.item.listMeta || ((a = t.item.props) == null ? void 0 : a.listMeta) || {};
      }
    ), le = p(
      () => {
        var a;
        return Array.isArray((a = t.field) == null ? void 0 : a.value) ? t.field.value : [];
      }
    ), xn = p(() => Number(Ye.value.minItems ?? 0)), Tn = p(
      () => Ye.value.maxItems != null ? Number(Ye.value.maxItems) : 20
    ), xa = p(
      () => !T.value && le.value.length < Tn.value
    ), Ta = p(
      () => !T.value && Ye.value.removable !== !1 && le.value.length > xn.value
    ), Aa = p(
      () => tl(t.item, le.value, S.value)
    );
    function ze(a, n) {
      const s = a == null ? void 0 : a[n.key];
      return s && typeof s == "object" ? String(s.code ?? s.name ?? "") : s == null ? "" : String(s);
    }
    function Ge(a, n, s) {
      const F = le.value.map((B, q) => {
        if (q !== a) return B;
        let U = s;
        if (n.type === "select" && Array.isArray(n.initOptions) && n.valueType === "object") {
          const H = n.initOptions.find((pe) => String(pe.code) === String(s));
          U = H ? { code: H.code, name: H.name } : s;
        }
        return { ...B || {}, [n.key]: U };
      });
      $(F, "inputBlur");
    }
    function An() {
      if (!xa.value) return;
      const a = {};
      for (const n of Rt.value)
        n.defaultValue !== void 0 && (a[n.key] = n.defaultValue);
      $([...le.value, a], "pickChange");
    }
    const Ce = N(null);
    let He = null;
    function Pt() {
      He && (clearTimeout(He), He = null);
    }
    function wn(a) {
      if (!Ta.value) return;
      const n = le.value[a];
      n && (Pt(), Ce.value = { index: a, row: { ...n } }, He = setTimeout(() => {
        Ce.value = null, He = null;
      }, 4e3)), $(
        le.value.filter((s, F) => F !== a),
        "pickChange"
      );
    }
    function Dn() {
      if (!Ce.value || T.value) return;
      Pt();
      const { index: a, row: n } = Ce.value;
      Ce.value = null;
      const s = [...le.value];
      s.splice(Math.min(Math.max(0, a), s.length), 0, n), $(s, "pickChange");
    }
    Ma(Pt);
    const Ot = p(() => {
      if (P.value.controlId === "select-control") return Tt.value;
      if (P.value.controlId === "address-control" || P.value.controlId === "cascader-control")
        return At.value;
      if (P.value.controlId === "agreement-control")
        return ct.value ? v.value.agreementChecked : v.value.agreementUnchecked;
      if (P.value.controlId === "slider-control")
        return String(It.value);
      const a = K.value.trim();
      return a ? Ia(a, t.item) : "";
    }), Mn = p(() => {
      const a = Ot.value;
      return a ? re.value && !Oe.value ? Gn(K.value, t.item) : a : v.value.reviewEmpty;
    });
    return Ma(() => {
      je && clearTimeout(je), $e && clearInterval($e);
    }), (a, n) => {
      var s, F, B, q, U, H, pe, We, wa;
      return o(), u("div", {
        class: O(["fs-field", [
          Ht.value ? "fs-field--top" : "fs-field--inline",
          `fs-field--${se.value}`,
          { "is-focused": ae.value, "is-disabled": T.value }
        ]]),
        "data-modern-skin": D.value,
        "data-field-key": e.item.key,
        "data-has-error": se.value === "error" ? "1" : void 0,
        style: Ra({ "--fs-label-width": Ha.value })
      }, [
        b(" 0. 只读审阅与脱敏态（Review Mode：高对比度，适合信贷复核与确认页） "),
        L.value ? (o(), u("div", kr, [
          d("div", _r, [
            d(
              "span",
              Sr,
              g(e.item.label || ((s = ee.value) == null ? void 0 : s.label) || _e.value.displayLabel),
              1
              /* TEXT */
            ),
            re.value && Ot.value ? (o(), u(
              "button",
              {
                key: 0,
                type: "button",
                class: "fs-review__eye",
                "data-testid": "review-mask-toggle",
                onClick: n[0] || (n[0] = (m) => Oe.value = !Oe.value)
              },
              g(Oe.value ? v.value.reviewHide : v.value.reviewReveal),
              1
              /* TEXT */
            )) : b("v-if", !0)
          ]),
          ee.value ? (o(), u("div", Cr, [
            nt.value ? (o(), u("img", {
              key: 0,
              src: nt.value,
              class: "fs-sig-thumb",
              alt: v.value.signatureAltSigned
            }, null, 8, Fr)) : b("v-if", !0),
            d(
              "span",
              {
                class: O(["fs-task-pill", { "is-done": Ue.value }])
              },
              g(sa.value),
              3
              /* TEXT, CLASS */
            )
          ])) : P.value.controlId === "image-upload-control" ? (o(), u("div", xr, [
            Se.value.length ? (o(), u("div", Tr, [
              (o(!0), u(
                A,
                null,
                Y(Se.value, (m, M) => (o(), u("div", {
                  key: m.url + M,
                  class: "fs-upload-thumb"
                }, [
                  d("img", {
                    src: m.url,
                    alt: m.name || v.value.uploadImageAlt
                  }, null, 8, Ar)
                ]))),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : (o(), u(
              "span",
              wr,
              g(v.value.reviewNotUploaded),
              1
              /* TEXT */
            ))
          ])) : e.item.type === "list" || P.value.controlId === "list-control" ? (o(), u("div", Dr, [
            le.value.length ? b("v-if", !0) : (o(), u(
              "div",
              Mr,
              g(v.value.reviewNoItems),
              1
              /* TEXT */
            )),
            (o(!0), u(
              A,
              null,
              Y(le.value, (m, M) => (o(), u("div", {
                key: M,
                class: "fs-review__subcard"
              }, [
                d(
                  "div",
                  Er,
                  g(v.value.listItemTitle(M + 1)),
                  1
                  /* TEXT */
                ),
                (o(!0), u(
                  A,
                  null,
                  Y(Rt.value, (w) => (o(), u("div", {
                    key: w.key,
                    class: "fs-review__subline"
                  }, [
                    d(
                      "span",
                      Lr,
                      g(w.label || w.key),
                      1
                      /* TEXT */
                    ),
                    d(
                      "span",
                      Ir,
                      g(ze(m, w) || "—"),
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
              class: O(["fs-review__val", { "is-empty": !Ot.value }])
            },
            g(Mn.value),
            3
            /* TEXT, CLASS */
          ))
        ])) : ee.value && !E.value ? (o(), u(
          A,
          { key: 1 },
          [
            b(" 1. 外跳任务与签名：金融级状态卡片行（支持内置 Canvas 手写签名板；若宿主通过 customControls 显式覆写则让位） "),
            d("div", {
              class: "fs-task-row",
              onClick: tn
            }, [
              d("div", $r, [
                d(
                  "span",
                  {
                    class: O(["fs-task-row__icon", { "is-done": Ue.value }])
                  },
                  [
                    Ue.value ? (o(), u("svg", Br, [...n[21] || (n[21] = [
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
                    ])])) : (o(), u("svg", Nr, [...n[22] || (n[22] = [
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
                d("div", Rr, [
                  d("div", Pr, [
                    ht.value ? (o(), u("span", Or, "*")) : b("v-if", !0),
                    ce(
                      g(e.item.label || ee.value.label),
                      1
                      /* TEXT */
                    )
                  ]),
                  d(
                    "div",
                    Ur,
                    g(ee.value.taskCategory) + " · " + g(ee.value.taskType),
                    1
                    /* TEXT */
                  )
                ])
              ]),
              d("div", Kr, [
                nt.value ? (o(), u("img", {
                  key: 0,
                  src: nt.value,
                  class: "fs-sig-thumb",
                  alt: v.value.signatureAltPreview
                }, null, 8, Vr)) : b("v-if", !0),
                d(
                  "span",
                  {
                    class: O(["fs-task-pill", { "is-done": Ue.value }])
                  },
                  [
                    ce(
                      g(sa.value) + " ",
                      1
                      /* TEXT */
                    ),
                    !Ue.value && !T.value ? (o(), u("span", jr, "›")) : b("v-if", !0)
                  ],
                  2
                  /* CLASS */
                )
              ]),
              ee.value.taskType === "signature" ? (o(), me(hr, {
                key: 0,
                visible: at.value,
                "onUpdate:visible": n[1] || (n[1] = (m) => at.value = m),
                title: e.item.label || v.value.signatureTitle,
                onConfirm: en
              }, null, 8, ["visible", "title"])) : b("v-if", !0)
            ])
          ],
          2112
          /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
        )) : P.value.controlId === "agreement-control" && !E.value ? (o(), u(
          A,
          { key: 2 },
          [
            b(" 2. 协议确认（若宿主通过 customControls 显式覆写则让位） "),
            d("div", qr, [
              d("button", {
                type: "button",
                class: O(["fs-agree__check", { "is-checked": ct.value }]),
                disabled: T.value,
                onClick: ya
              }, [
                ct.value ? (o(), u("svg", zr, [...n[23] || (n[23] = [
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
              ], 10, Yr),
              d("div", Gr, [
                d("div", {
                  class: "fs-agree__text",
                  onClick: ya
                }, [
                  ht.value ? (o(), u("span", Hr, "*")) : b("v-if", !0),
                  ce(
                    g(_e.value.displayLabel),
                    1
                    /* TEXT */
                  )
                ]),
                _e.value.hasAgreementLinks ? (o(), u("div", Wr, [
                  (o(!0), u(
                    A,
                    null,
                    Y(_e.value.agreements, (m) => (o(), u("button", {
                      key: m.title,
                      type: "button",
                      class: "fs-agree__link",
                      onClick: (M) => Ie.value = m
                    }, g(S.value === "en-US" ? m.title : `《${m.title}》`), 9, Xr))),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ])) : b("v-if", !0)
              ]),
              Xe(Je, {
                visible: pa.value,
                "onUpdate:visible": n[2] || (n[2] = (m) => pa.value = m),
                title: ((F = Ie.value) == null ? void 0 : F.title) || v.value.agreementDetailTitle,
                "cancel-text": v.value.close
              }, {
                default: Be(() => {
                  var m, M;
                  return [
                    d(
                      "div",
                      Jr,
                      g(((m = Ie.value) == null ? void 0 : m.content) || ((M = Ie.value) == null ? void 0 : M.url) || _e.value.displayLabel),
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
            d("div", Qr, [
              d("label", Zr, [
                ht.value ? (o(), u("span", ei, "*")) : b("v-if", !0),
                ce(
                  g(e.item.label),
                  1
                  /* TEXT */
                )
              ]),
              d("div", ti, [
                b(" 3.0 宿主自定义控件插槽（按 item.key → item.type → item.render 优先匹配） "),
                E.value ? (o(), u("div", ai, [
                  (o(), me(Pa(E.value), {
                    item: e.item,
                    field: e.field,
                    value: (B = e.field) == null ? void 0 : B.value,
                    "model-value": (q = e.field) == null ? void 0 : q.value,
                    disabled: T.value,
                    readonly: L.value,
                    "err-msg": et.value,
                    locale: S.value,
                    "form-core": e.formCore,
                    "host-handlers": Z.value,
                    "on-change": G,
                    "on-blur": V,
                    "onUpdate:modelValue": n[3] || (n[3] = (m) => G(m)),
                    onChange: n[4] || (n[4] = (m, M) => G(m, M)),
                    onBlur: n[5] || (n[5] = (m) => V(m))
                  }, null, 40, ["item", "field", "value", "model-value", "disabled", "readonly", "err-msg", "locale", "form-core", "host-handlers"]))
                ])) : P.value.controlId === "input-control" && e.item.type === "textarea" ? (o(), u(
                  A,
                  { key: 1 },
                  [
                    b(" 3a. Textarea "),
                    d("div", ni, [
                      d("textarea", {
                        value: K.value,
                        class: "fs-textarea",
                        rows: "3",
                        placeholder: e.item.placeholder || v.value.inputPlaceholder,
                        disabled: T.value,
                        maxlength: xe.value,
                        onFocus: n[6] || (n[6] = (m) => ae.value = !0),
                        onInput: St,
                        onBlur: Ct
                      }, null, 40, li),
                      xe.value ? (o(), u(
                        "div",
                        ri,
                        g(K.value.length) + "/" + g(xe.value),
                        1
                        /* TEXT */
                      )) : b("v-if", !0)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "input-control" ? (o(), u(
                  A,
                  { key: 2 },
                  [
                    b(" 3b. Input / Number / Phone / Idcard / BankCard (支持前后缀单位槽) "),
                    d("div", {
                      class: "fs-input-box",
                      onClick: aa
                    }, [
                      h.value.prefix ? (o(), u(
                        "span",
                        ii,
                        g(h.value.prefix),
                        1
                        /* TEXT */
                      )) : b("v-if", !0),
                      d("input", {
                        ref_key: "inputElRef",
                        ref: Xt,
                        value: ea.value,
                        type: Ja.value,
                        inputmode: Qa.value,
                        readonly: ne.value,
                        class: O(["fs-input", { "is-custom-kb": ne.value }]),
                        placeholder: e.item.placeholder || v.value.inputPlaceholder,
                        disabled: T.value,
                        maxlength: ne.value ? void 0 : xe.value,
                        "data-keyboard-kind": Fe.value,
                        onFocus: ta,
                        onInput: St,
                        onBlur: Ct
                      }, null, 42, si),
                      h.value.suffix || h.value.unit ? (o(), u(
                        "span",
                        oi,
                        g(h.value.suffix || h.value.unit),
                        1
                        /* TEXT */
                      )) : b("v-if", !0),
                      ne.value && kt.value.badge ? (o(), u("button", {
                        key: 2,
                        type: "button",
                        class: "fs-kb-tag",
                        title: v.value.keyboardHintWithSystem(kt.value.title),
                        onClick: ue(_t, ["stop"])
                      }, g(kt.value.badge), 9, ui)) : Jt.value && tt.value ? (o(), u("button", {
                        key: 3,
                        type: "button",
                        class: "fs-kb-tag",
                        title: v.value.switchToSoftKeyboardTitle,
                        onClick: ue(Xa, ["stop"])
                      }, g(v.value.switchToSoftKeyboard), 9, ci)) : b("v-if", !0),
                      Za.value && K.value && !T.value ? (o(), u("button", {
                        key: 4,
                        type: "button",
                        class: "fs-clear-btn",
                        "aria-label": v.value.clear,
                        onMousedown: ue(Ft, ["prevent"]),
                        onClick: ue(Ft, ["stop"])
                      }, " × ", 40, di)) : b("v-if", !0)
                    ]),
                    Zt.value ? (o(), u(
                      "div",
                      fi,
                      g(Zt.value),
                      1
                      /* TEXT */
                    )) : b("v-if", !0),
                    ne.value ? (o(), me(Na, {
                      key: 1,
                      visible: ie.value,
                      "onUpdate:visible": n[7] || (n[7] = (m) => ie.value = m),
                      kind: Fe.value,
                      label: e.item.label,
                      "display-value": ea.value,
                      maxlength: xe.value,
                      onKey: na,
                      onBackspace: la,
                      onClear: ra,
                      onDone: ia,
                      onSwitchNative: _t
                    }, null, 8, ["visible", "kind", "label", "display-value", "maxlength"])) : b("v-if", !0)
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "select-control" ? (o(), u(
                  A,
                  { key: 3 },
                  [
                    b(" 3c. Select (single / multi) "),
                    d("div", {
                      class: "fs-trigger-box",
                      onClick: an
                    }, [
                      d(
                        "span",
                        {
                          class: O(["fs-trigger-val", { "is-placeholder": !Tt.value }])
                        },
                        g(Tt.value || e.item.placeholder || v.value.selectPlaceholder),
                        3
                        /* TEXT, CLASS */
                      ),
                      n[24] || (n[24] = d(
                        "span",
                        { class: "fs-chevron" },
                        "›",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    Xe(Je, {
                      visible: Ke.value,
                      "onUpdate:visible": n[8] || (n[8] = (m) => Ke.value = m),
                      title: h.value.dialogTitle || e.item.label || v.value.selectPlaceholder,
                      "show-confirm": lt.value,
                      searchable: he.value.length > 6,
                      onSearch: n[9] || (n[9] = (m) => ua.value = m),
                      onConfirm: ln
                    }, {
                      default: Be(() => [
                        xt.value ? (o(), u(
                          "div",
                          vi,
                          g(v.value.loadingOptions),
                          1
                          /* TEXT */
                        )) : ca.value.length ? (o(), u("div", gi, [
                          (o(!0), u(
                            A,
                            null,
                            Y(ca.value, (m) => (o(), u("button", {
                              key: String(m.code),
                              type: "button",
                              class: O(["fs-opt-item", { "is-active": da(m.code) }]),
                              onClick: (M) => nn(m)
                            }, [
                              d(
                                "span",
                                null,
                                g(m.name),
                                1
                                /* TEXT */
                              ),
                              da(m.code) ? (o(), u("span", yi, "✓")) : b("v-if", !0)
                            ], 10, pi))),
                            128
                            /* KEYED_FRAGMENT */
                          ))
                        ])) : (o(), u(
                          "div",
                          mi,
                          g(v.value.noOptions),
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
                )) : P.value.controlId === "address-control" || P.value.controlId === "cascader-control" ? (o(), u(
                  A,
                  { key: 4 },
                  [
                    b(" 3d. Address & Cascader "),
                    d("div", {
                      class: "fs-trigger-box",
                      onClick: sn
                    }, [
                      d(
                        "span",
                        {
                          class: O(["fs-trigger-val", { "is-placeholder": !At.value }])
                        },
                        g(At.value || e.item.placeholder || (P.value.controlId === "address-control" ? v.value.selectAddressPlaceholder : v.value.selectPlaceholder)),
                        3
                        /* TEXT, CLASS */
                      ),
                      rn.value ? (o(), u(
                        "button",
                        {
                          key: 0,
                          type: "button",
                          class: "fs-map-pill",
                          onClick: ue(un, ["stop"])
                        },
                        g(v.value.mapPicker),
                        1
                        /* TEXT */
                      )) : b("v-if", !0),
                      n[25] || (n[25] = d(
                        "span",
                        { class: "fs-chevron" },
                        "›",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    Xe(Je, {
                      visible: rt.value,
                      "onUpdate:visible": n[11] || (n[11] = (m) => rt.value = m),
                      title: h.value.dialogTitle || e.item.label || v.value.selectRegionTitle
                    }, {
                      default: Be(() => [
                        d("div", hi, [
                          (o(!0), u(
                            A,
                            null,
                            Y(be.value, (m, M) => (o(), u("button", {
                              key: m.code,
                              type: "button",
                              class: O(["fs-ctab", { "is-active": fe.value === M }]),
                              onClick: (w) => fe.value = M
                            }, g(m.name), 11, bi))),
                            128
                            /* KEYED_FRAGMENT */
                          )),
                          oe.value.length > be.value.length ? (o(), u(
                            "button",
                            {
                              key: 0,
                              type: "button",
                              class: "fs-ctab is-active",
                              onClick: n[10] || (n[10] = (m) => fe.value = be.value.length)
                            },
                            g(v.value.selectPlaceholder),
                            1
                            /* TEXT */
                          )) : b("v-if", !0)
                        ]),
                        Ve.value ? (o(), u(
                          "div",
                          ki,
                          g(v.value.loadingRegion),
                          1
                          /* TEXT */
                        )) : Me.value ? (o(), u(
                          "div",
                          _i,
                          g(Me.value),
                          1
                          /* TEXT */
                        )) : (o(), u("div", Si, [
                          (o(!0), u(
                            A,
                            null,
                            Y(oe.value[fe.value] || [], (m) => {
                              var M, w;
                              return o(), u("button", {
                                key: m.code,
                                type: "button",
                                class: O(["fs-opt-item", { "is-active": ((M = be.value[fe.value]) == null ? void 0 : M.code) === m.code }]),
                                onClick: (Ut) => on(m)
                              }, [
                                d(
                                  "span",
                                  null,
                                  g(m.name),
                                  1
                                  /* TEXT */
                                ),
                                ((w = be.value[fe.value]) == null ? void 0 : w.code) === m.code ? (o(), u("span", Fi, " ✓ ")) : b("v-if", !0)
                              ], 10, Ci);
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
                )) : P.value.controlId === "search-control" ? (o(), u(
                  A,
                  { key: 5 },
                  [
                    b(" 3e. Search "),
                    d("div", xi, [
                      d("div", Ti, [
                        n[26] || (n[26] = d(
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
                          value: K.value,
                          type: "text",
                          class: "fs-input",
                          placeholder: e.item.placeholder || v.value.searchInputPlaceholder,
                          disabled: T.value,
                          onFocus: n[12] || (n[12] = (m) => {
                            ae.value = !0, Te.value.length && (Ee.value = !0);
                          }),
                          onInput: cn,
                          onBlur: fn
                        }, null, 40, Ai),
                        K.value && !T.value ? (o(), u(
                          "button",
                          {
                            key: 0,
                            type: "button",
                            class: "fs-clear-btn",
                            onMousedown: ue(Ft, ["prevent"])
                          },
                          " × ",
                          32
                          /* NEED_HYDRATION */
                        )) : b("v-if", !0)
                      ]),
                      Ee.value && (it.value || Te.value.length) ? (o(), u("div", wi, [
                        it.value ? (o(), u(
                          "div",
                          Di,
                          g(v.value.searching),
                          1
                          /* TEXT */
                        )) : b("v-if", !0),
                        (o(!0), u(
                          A,
                          null,
                          Y(Te.value, (m) => (o(), u("button", {
                            key: m.code,
                            type: "button",
                            class: "fs-search-pop__item",
                            onMousedown: ue((M) => dn(m), ["prevent"])
                          }, g(m.name), 41, Mi))),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ])) : b("v-if", !0)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "date-control" || P.value.controlId === "date-range-control" ? (o(), u(
                  A,
                  { key: 6 },
                  [
                    b(" 3f. Date & DateRange (含 minDate/maxDate 与“长期有效”快捷项) "),
                    P.value.controlId === "date-range-control" ? (o(), u("div", Ei, [
                      d("button", {
                        type: "button",
                        class: "fs-daterange__btn",
                        disabled: T.value,
                        onClick: n[13] || (n[13] = (m) => Mt("start"))
                      }, [
                        d(
                          "span",
                          {
                            class: O({ "is-placeholder": !ve.value[0] })
                          },
                          g(Lt(ve.value[0], v.value.dateStart)),
                          3
                          /* TEXT, CLASS */
                        )
                      ], 8, Li),
                      d(
                        "span",
                        Ii,
                        g(v.value.dateTo),
                        1
                        /* TEXT */
                      ),
                      d("button", {
                        type: "button",
                        class: "fs-daterange__btn",
                        disabled: T.value,
                        onClick: n[14] || (n[14] = (m) => Mt("end"))
                      }, [
                        d(
                          "span",
                          {
                            class: O({ "is-placeholder": !ve.value[1] })
                          },
                          g(Lt(ve.value[1], v.value.dateEnd)),
                          3
                          /* TEXT, CLASS */
                        )
                      ], 8, $i),
                      va.value && !T.value ? (o(), u(
                        "button",
                        {
                          key: 0,
                          type: "button",
                          class: O(["fs-longterm-btn", { "is-active": Et(ve.value[1]) }]),
                          "data-testid": "modern-date-longterm",
                          onClick: ga
                        },
                        g(v.value.dateLongTerm),
                        3
                        /* TEXT, CLASS */
                      )) : b("v-if", !0)
                    ])) : (o(), u("div", {
                      key: 1,
                      class: "fs-trigger-box",
                      onClick: n[15] || (n[15] = (m) => Mt("single"))
                    }, [
                      d(
                        "span",
                        {
                          class: O(["fs-trigger-val", { "is-placeholder": !((U = e.field) != null && U.value) }])
                        },
                        g(Lt((H = e.field) != null && H.value ? String(e.field.value) : "", ma.value)),
                        3
                        /* TEXT, CLASS */
                      ),
                      va.value && !T.value ? (o(), u(
                        "button",
                        {
                          key: 0,
                          type: "button",
                          class: O(["fs-longterm-btn", { "is-active": Et(String(((pe = e.field) == null ? void 0 : pe.value) || "")) }]),
                          onClick: ue(ga, ["stop"])
                        },
                        g(v.value.dateLongTerm),
                        3
                        /* TEXT, CLASS */
                      )) : b("v-if", !0),
                      n[27] || (n[27] = d(
                        "span",
                        { class: "fs-chevron" },
                        "›",
                        -1
                        /* CACHED */
                      ))
                    ])),
                    Xe(Je, {
                      visible: qe.value,
                      "onUpdate:visible": n[16] || (n[16] = (m) => qe.value = m),
                      title: e.item.label || ma.value,
                      "show-confirm": !0,
                      onConfirm: pn
                    }, {
                      default: Be(() => [
                        ot.value || ut.value ? (o(), u(
                          "div",
                          Bi,
                          g(v.value.dateRangeBounds(ot.value || v.value.dateUnlimited, ut.value || v.value.dateUnlimited)),
                          1
                          /* TEXT */
                        )) : b("v-if", !0),
                        d("div", Ni, [
                          d("div", Ri, [
                            d(
                              "div",
                              Pi,
                              g(v.value.dateYearHead),
                              1
                              /* TEXT */
                            ),
                            d("div", Oi, [
                              (o(!0), u(
                                A,
                                null,
                                Y(vn.value, (m) => (o(), u("button", {
                                  key: m,
                                  type: "button",
                                  class: O(["fs-date-opt", { "is-active": we.value === m }]),
                                  onClick: (M) => we.value = m
                                }, g(v.value.dateYearOption(m)), 11, Ui))),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ])
                          ]),
                          Ae.value.granularity !== "year" ? (o(), u("div", Ki, [
                            d(
                              "div",
                              Vi,
                              g(v.value.dateMonthHead),
                              1
                              /* TEXT */
                            ),
                            d("div", ji, [
                              (o(), u(
                                A,
                                null,
                                Y(mn, (m) => d("button", {
                                  key: m,
                                  type: "button",
                                  class: O(["fs-date-opt", { "is-active": Le.value === m }]),
                                  onClick: (M) => Le.value = m
                                }, g(v.value.dateMonthOption(m)), 11, qi)),
                                64
                                /* STABLE_FRAGMENT */
                              ))
                            ])
                          ])) : b("v-if", !0),
                          Ae.value.granularity === "day" ? (o(), u("div", Yi, [
                            d(
                              "div",
                              zi,
                              g(v.value.dateDayHead),
                              1
                              /* TEXT */
                            ),
                            d("div", Gi, [
                              (o(!0), u(
                                A,
                                null,
                                Y(gn.value, (m) => (o(), u("button", {
                                  key: m,
                                  type: "button",
                                  class: O(["fs-date-opt", { "is-active": st.value === m }]),
                                  onClick: (M) => st.value = m
                                }, g(v.value.dateDayOption(m)), 11, Hi))),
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
                )) : P.value.controlId === "verify-code-control" ? (o(), u(
                  A,
                  { key: 7 },
                  [
                    b(" 3g. VerifyCode "),
                    d("div", {
                      class: "fs-input-box",
                      onClick: aa
                    }, [
                      d("input", {
                        value: K.value,
                        type: "tel",
                        inputmode: ne.value ? "none" : "numeric",
                        readonly: ne.value,
                        autocomplete: "one-time-code",
                        class: "fs-input",
                        placeholder: e.item.placeholder || v.value.verifyCodePlaceholder,
                        maxlength: dt.value.maxlength,
                        disabled: T.value,
                        onFocus: ta,
                        onInput: St,
                        onBlur: Ct
                      }, null, 40, Wi),
                      d("button", {
                        type: "button",
                        class: "fs-code-btn",
                        disabled: T.value || De.value > 0,
                        onClick: ue(hn, ["stop"])
                      }, g(De.value > 0 ? `${De.value}s` : dt.value.buttonText), 9, Xi)
                    ]),
                    ne.value ? (o(), me(Na, {
                      key: 0,
                      visible: ie.value,
                      "onUpdate:visible": n[17] || (n[17] = (m) => ie.value = m),
                      kind: "number",
                      label: e.item.label || v.value.verifyCodeLabel,
                      "display-value": K.value,
                      maxlength: dt.value.maxlength,
                      onKey: na,
                      onBackspace: la,
                      onClear: ra,
                      onDone: ia,
                      onSwitchNative: _t
                    }, null, 8, ["visible", "label", "display-value", "maxlength"])) : b("v-if", !0)
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "image-upload-control" ? (o(), u(
                  A,
                  { key: 8 },
                  [
                    b(" 3h. ImageUpload (支持点击大图预览与大小/格式前端拦截) "),
                    d("div", Ji, [
                      (o(!0), u(
                        A,
                        null,
                        Y(Se.value, (m, M) => (o(), u("div", {
                          key: m.url + M,
                          class: "fs-upload-thumb"
                        }, [
                          d("img", {
                            src: m.url,
                            alt: m.name || v.value.uploadImageAlt,
                            onClick: (w) => ft.value = m.url
                          }, null, 8, Qi),
                          T.value ? b("v-if", !0) : (o(), u("button", {
                            key: 0,
                            type: "button",
                            class: "fs-upload-del",
                            onClick: (w) => ba(M)
                          }, " × ", 8, Zi))
                        ]))),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      !T.value && Se.value.length < ge.value.maxCount ? (o(), u("label", es, [
                        d("input", {
                          type: "file",
                          accept: ge.value.accept ? ge.value.accept.join(",") : "image/*",
                          hidden: "",
                          onChange: ha
                        }, null, 40, ts),
                        n[28] || (n[28] = d(
                          "span",
                          { class: "fs-upload-add__plus" },
                          "+",
                          -1
                          /* CACHED */
                        )),
                        d(
                          "span",
                          as,
                          g(v.value.uploadAddText),
                          1
                          /* TEXT */
                        )
                      ])) : b("v-if", !0)
                    ]),
                    (o(), me(jt, { to: "body" }, [
                      ft.value ? (o(), u("div", {
                        key: 0,
                        class: "fs-lightbox",
                        onClick: n[18] || (n[18] = (m) => ft.value = "")
                      }, [
                        d("img", {
                          src: ft.value,
                          alt: v.value.uploadLightboxAlt
                        }, null, 8, ns)
                      ])) : b("v-if", !0)
                    ]))
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "file-upload-control" ? (o(), u(
                  A,
                  { key: 9 },
                  [
                    b(" 3h2. FileUpload (PDF/Word/Excel 通用附件上传) "),
                    d("div", ls, [
                      (o(!0), u(
                        A,
                        null,
                        Y(Se.value, (m, M) => (o(), u("div", {
                          key: m.url + M,
                          class: "fs-file-row"
                        }, [
                          d(
                            "span",
                            rs,
                            "📄 " + g(m.name || m.url),
                            1
                            /* TEXT */
                          ),
                          T.value ? b("v-if", !0) : (o(), u("button", {
                            key: 0,
                            type: "button",
                            class: "fs-list__del",
                            onClick: (w) => ba(M)
                          }, g(v.value.delete), 9, is))
                        ]))),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      !T.value && Se.value.length < ge.value.maxCount ? (o(), u("label", ss, [
                        d("input", {
                          type: "file",
                          accept: ge.value.accept ? ge.value.accept.join(",") : ".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg",
                          hidden: "",
                          onChange: ha
                        }, null, 40, os),
                        d(
                          "span",
                          null,
                          g(v.value.uploadFileAdd(ge.value.maxSizeMB)),
                          1
                          /* TEXT */
                        )
                      ])) : b("v-if", !0)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "switch-control" ? (o(), u(
                  A,
                  { key: 10 },
                  [
                    b(" 3i. Switch (开关) "),
                    d("div", us, [
                      d("button", {
                        type: "button",
                        role: "switch",
                        "aria-checked": vt.value,
                        class: O(["fs-switch", { "is-on": vt.value }]),
                        disabled: T.value,
                        onClick: kn
                      }, [...n[29] || (n[29] = [
                        d(
                          "span",
                          { class: "fs-switch__thumb" },
                          null,
                          -1
                          /* CACHED */
                        )
                      ])], 10, cs),
                      d(
                        "span",
                        ds,
                        g(vt.value ? h.value.activeText || v.value.switchOn : h.value.inactiveText || v.value.switchOff),
                        1
                        /* TEXT */
                      )
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "radio-group-control" ? (o(), u(
                  A,
                  { key: 11 },
                  [
                    b(" 3i2. RadioGroup (平铺单选标签组) "),
                    d("div", fs, [
                      (o(!0), u(
                        A,
                        null,
                        Y($t.value, (m) => (o(), u("button", {
                          key: String(m.code),
                          type: "button",
                          class: O(["fs-chip", { "is-active": Sn(m.code) }]),
                          disabled: T.value || m.disabled,
                          onClick: (M) => _n(m)
                        }, g(m.name), 11, vs))),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "checkbox-group-control" ? (o(), u(
                  A,
                  { key: 12 },
                  [
                    b(" 3i3. CheckboxGroup (平铺多选标签组) "),
                    d("div", ms, [
                      (o(!0), u(
                        A,
                        null,
                        Y($t.value, (m) => (o(), u("button", {
                          key: String(m.code),
                          type: "button",
                          class: O(["fs-chip", { "is-active": Bt.value.includes(String(m.code)) }]),
                          disabled: T.value || m.disabled,
                          onClick: (M) => Cn(m)
                        }, [
                          Bt.value.includes(String(m.code)) ? (o(), u("span", ps, "✓")) : b("v-if", !0),
                          ce(
                            " " + g(m.name),
                            1
                            /* TEXT */
                          )
                        ], 10, gs))),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "stepper-control" ? (o(), u(
                  A,
                  { key: 13 },
                  [
                    b(" 3i4. Stepper (步进器) "),
                    d("div", ys, [
                      d("button", {
                        type: "button",
                        class: "fs-stepper-btn",
                        disabled: T.value || gt.value <= mt.value,
                        onClick: n[19] || (n[19] = (m) => Ca(-Sa.value))
                      }, "−", 8, hs),
                      d("span", bs, [
                        ce(
                          g(gt.value),
                          1
                          /* TEXT */
                        ),
                        h.value.unit ? (o(), u(
                          "span",
                          ks,
                          g(h.value.unit),
                          1
                          /* TEXT */
                        )) : b("v-if", !0)
                      ]),
                      d("button", {
                        type: "button",
                        class: "fs-stepper-btn",
                        disabled: T.value || gt.value >= _a.value,
                        onClick: n[20] || (n[20] = (m) => Ca(Sa.value))
                      }, "+", 8, _s)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "rate-control" ? (o(), u(
                  A,
                  { key: 14 },
                  [
                    b(" 3i5. Rate (星级评分) "),
                    d("div", Ss, [
                      (o(!0), u(
                        A,
                        null,
                        Y(Fa.value, (m) => (o(), u("button", {
                          key: m,
                          type: "button",
                          class: O(["fs-rate-star", { "is-on": m <= Nt.value }]),
                          disabled: T.value,
                          onClick: (M) => Fn(m)
                        }, " ★ ", 10, Cs))),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      Nt.value > 0 ? (o(), u(
                        "span",
                        Fs,
                        g(Nt.value) + " / " + g(Fa.value),
                        1
                        /* TEXT */
                      )) : b("v-if", !0)
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : P.value.controlId === "slider-control" ? (o(), u(
                  A,
                  { key: 15 },
                  [
                    b(" 3i6. Slider "),
                    d("div", xs, [
                      d("input", {
                        type: "range",
                        class: "fs-slider",
                        value: It.value,
                        min: h.value.min ?? 0,
                        max: h.value.max ?? 100,
                        step: h.value.step ?? 1,
                        disabled: T.value,
                        onInput: yn
                      }, null, 40, Ts),
                      d(
                        "span",
                        As,
                        g(It.value),
                        1
                        /* TEXT */
                      )
                    ])
                  ],
                  64
                  /* STABLE_FRAGMENT */
                )) : e.item.type === "list" || P.value.controlId === "list-control" ? (o(), u(
                  A,
                  { key: 16 },
                  [
                    b(" 3j. Repeatable List (紧急联系人/共借人/多条记录) "),
                    d("div", ws, [
                      le.value.length ? b("v-if", !0) : (o(), u(
                        "div",
                        Ds,
                        g(v.value.listEmpty),
                        1
                        /* TEXT */
                      )),
                      (o(!0), u(
                        A,
                        null,
                        Y(le.value, (m, M) => (o(), u("div", {
                          key: M,
                          class: "fs-list__card",
                          "data-list-index": M
                        }, [
                          d("div", Es, [
                            d(
                              "span",
                              Ls,
                              g(v.value.listItemTitle(M + 1)),
                              1
                              /* TEXT */
                            ),
                            Ta.value ? (o(), u("button", {
                              key: 0,
                              type: "button",
                              class: "fs-list__del",
                              onClick: (w) => wn(M)
                            }, g(v.value.delete), 9, Is)) : b("v-if", !0)
                          ]),
                          d("div", $s, [
                            (o(!0), u(
                              A,
                              null,
                              Y(Rt.value, (w) => {
                                var Ut, Da;
                                return o(), u("div", {
                                  key: w.key,
                                  class: "fs-list__subrow"
                                }, [
                                  d("label", Bs, [
                                    w.required ? (o(), u("span", Ns, "*")) : b("v-if", !0),
                                    ce(
                                      g(w.label || w.key),
                                      1
                                      /* TEXT */
                                    )
                                  ]),
                                  w.type === "select" && Array.isArray(w.initOptions) ? (o(), u("select", {
                                    key: 0,
                                    class: "fs-list__subselect",
                                    value: ze(m, w),
                                    disabled: T.value,
                                    onChange: (J) => Ge(M, w, J.target.value)
                                  }, [
                                    d(
                                      "option",
                                      Ps,
                                      g(w.placeholder || v.value.selectPlaceholder),
                                      1
                                      /* TEXT */
                                    ),
                                    (o(!0), u(
                                      A,
                                      null,
                                      Y(w.initOptions, (J) => (o(), u("option", {
                                        key: String(J.code),
                                        value: String(J.code)
                                      }, g(J.name), 9, Os))),
                                      128
                                      /* KEYED_FRAGMENT */
                                    ))
                                  ], 40, Rs)) : w.type === "radioGroup" && Array.isArray(w.initOptions) ? (o(), u("div", Us, [
                                    (o(!0), u(
                                      A,
                                      null,
                                      Y(w.initOptions, (J) => (o(), u("button", {
                                        key: String(J.code),
                                        type: "button",
                                        class: O(["fs-chip fs-chip--sm", { "is-active": ze(m, w) === String(J.code) }]),
                                        disabled: T.value,
                                        onClick: (so) => Ge(M, w, String(J.code))
                                      }, g(J.name), 11, Ks))),
                                      128
                                      /* KEYED_FRAGMENT */
                                    ))
                                  ])) : w.type === "switch" ? (o(), u("button", {
                                    key: 2,
                                    type: "button",
                                    class: O(["fs-switch", { "is-on": !!(m != null && m[w.key]) }]),
                                    disabled: T.value,
                                    onClick: (J) => Ge(M, w, m != null && m[w.key] ? "" : "1")
                                  }, [...n[30] || (n[30] = [
                                    d(
                                      "span",
                                      { class: "fs-switch__thumb" },
                                      null,
                                      -1
                                      /* CACHED */
                                    )
                                  ])], 10, Vs)) : w.type === "date" ? (o(), u("input", {
                                    key: 3,
                                    class: "fs-list__subinput",
                                    type: "date",
                                    value: ze(m, w),
                                    disabled: T.value,
                                    onInput: (J) => Ge(M, w, J.target.value)
                                  }, null, 40, js)) : (o(), u("input", {
                                    key: 4,
                                    class: "fs-list__subinput",
                                    value: ze(m, w),
                                    type: w.type === "phone" ? "tel" : "text",
                                    inputmode: w.type === "phone" ? "numeric" : w.type === "number" ? "decimal" : "text",
                                    maxlength: (Ut = w.props) == null ? void 0 : Ut.maxlength,
                                    placeholder: w.placeholder || v.value.inputPlaceholder,
                                    disabled: T.value,
                                    onInput: (J) => Ge(M, w, J.target.value)
                                  }, null, 40, qs)),
                                  (Da = Aa.value.rowErrors[M]) != null && Da[w.key] ? (o(), u(
                                    "p",
                                    Ys,
                                    g(Aa.value.rowErrors[M][w.key]),
                                    1
                                    /* TEXT */
                                  )) : b("v-if", !0)
                                ]);
                              }),
                              128
                              /* KEYED_FRAGMENT */
                            ))
                          ])
                        ], 8, Ms))),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      Ce.value ? (o(), u("div", zs, [
                        d(
                          "span",
                          null,
                          g(S.value === "en-US" ? `Removed item #${Ce.value.index + 1}` : `已删除第 ${Ce.value.index + 1} 项`),
                          1
                          /* TEXT */
                        ),
                        d(
                          "button",
                          {
                            type: "button",
                            class: "fs-list__undo-btn",
                            "data-testid": "modern-list-undo-btn",
                            onClick: Dn
                          },
                          g(S.value === "en-US" ? "Undo" : "撤销"),
                          1
                          /* TEXT */
                        )
                      ])) : b("v-if", !0),
                      xa.value ? (o(), u(
                        "button",
                        {
                          key: 2,
                          type: "button",
                          class: "fs-list__add",
                          "data-testid": "modern-list-add-btn",
                          onClick: An
                        },
                        g(Ye.value.addButtonText || v.value.listAddDefault),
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
                    d("div", Gs, [
                      d(
                        "span",
                        Hs,
                        g(((We = e.field) == null ? void 0 : We.showValue) || ((wa = e.field) == null ? void 0 : wa.value) || v.value.fallbackControl(e.item.type)),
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
        !L.value && (et.value || bt.value) ? (o(), u(
          "div",
          {
            key: 4,
            class: O(["fs-feedback", { "is-inline": !Ht.value && !ee.value && P.value.controlId !== "agreement-control" }])
          },
          [
            et.value ? (o(), u(
              "p",
              {
                key: 0,
                class: O(["fs-msg", `is-${se.value}`])
              },
              [
                n[31] || (n[31] = d(
                  "span",
                  { class: "fs-msg__dot" },
                  null,
                  -1
                  /* CACHED */
                )),
                ce(
                  g(et.value),
                  1
                  /* TEXT */
                )
              ],
              2
              /* CLASS */
            )) : b("v-if", !0),
            bt.value ? (o(), u(
              "p",
              Ws,
              g(bt.value),
              1
              /* TEXT */
            )) : b("v-if", !0)
          ],
          2
          /* CLASS */
        )) : b("v-if", !0)
      ], 14, br);
    };
  }
}), Js = /* @__PURE__ */ Ze(Xs, [["__scopeId", "data-v-25ac048c"]]), za = /* @__PURE__ */ Re({
  __name: "ModernFormItemBridge",
  props: {
    item: {},
    field: {},
    formCore: {}
  },
  setup(e) {
    const t = e, l = p(() => {
      const r = t.item;
      return (r == null ? void 0 : r.raw) || r;
    });
    return (r, i) => (o(), me(Js, {
      item: l.value,
      field: e.field,
      formCore: e.formCore
    }, null, 8, ["item", "field", "formCore"]));
  }
}), Qs = ["data-modern-skin", "data-group-key"], Zs = {
  key: 0,
  class: "fs-trust-bar"
}, eo = { class: "fs-group__title-wrap" }, to = { class: "fs-group__title" }, ao = {
  key: 0,
  class: "fs-group__err-badge"
}, no = { class: "fs-group__head-right" }, lo = { class: "fs-group__card" }, ro = /* @__PURE__ */ Re({
  __name: "ModernFormGroup",
  props: {
    group: {},
    fields: {},
    formCore: {}
  },
  setup(e) {
    const t = e, l = W(
      "FormItemComponent",
      void 0
    ), r = W(Ya, "fin-minimal"), i = W(Ol, null), c = W(Ul, !1), f = W(Qe, "zh-CN"), y = p(() => te(Pe(X(f)))), C = p(() => {
      const x = X(r);
      return x && Q[x] ? x : "fin-minimal";
    }), k = p(() => {
      const x = X(i);
      return x && typeof x == "object" ? x : null;
    }), _ = p(() => Rn(C.value, k.value)), S = p(() => Pn(C.value, k.value)), v = p(() => !!X(c)), E = N(!1), G = p(
      () => l ? X(l) : za
    ), V = p(
      () => t.group.items.filter((x) => {
        const R = t.fields[x.key];
        return !R || R.visible !== !1;
      })
    ), D = p(() => {
      var R;
      let x = 0;
      for (const j of V.value)
        Oa((R = t.fields[j.key]) == null ? void 0 : R.value) && (x += 1);
      return x;
    }), I = p(() => {
      var R;
      let x = 0;
      for (const j of V.value)
        (R = t.fields[j.key]) != null && R.errMsg && (x += 1);
      return x;
    });
    Ne(I, (x) => {
      x > 0 && E.value && (E.value = !1);
    }), Ne(v, (x) => {
      x || (E.value = !1);
    });
    function L() {
      v.value && (E.value = !E.value);
    }
    return (x, R) => V.value.length > 0 ? (o(), u("section", {
      key: 0,
      class: O(["fs-group", { "is-collapsed": E.value }]),
      "data-modern-skin": C.value,
      "data-group-key": e.group.key,
      style: Ra(_.value)
    }, [
      S.value ? (o(), u("div", Zs, [
        R[0] || (R[0] = d(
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
          g(y.value.trustBarText),
          1
          /* TEXT */
        )
      ])) : b("v-if", !0),
      e.group.title || v.value ? (o(), u(
        "header",
        {
          key: 1,
          class: O(["fs-group__head", { "is-collapsible": v.value }]),
          onClick: L
        },
        [
          d("div", eo, [
            d(
              "span",
              to,
              g(e.group.title || y.value.defaultGroupTitle),
              1
              /* TEXT */
            ),
            I.value > 0 ? (o(), u(
              "span",
              ao,
              g(y.value.groupErrorBadge(I.value)),
              1
              /* TEXT */
            )) : b("v-if", !0)
          ]),
          d("div", no, [
            d(
              "span",
              {
                class: O(["fs-group__progress", { "is-done": D.value === V.value.length }])
              },
              g(D.value) + "/" + g(V.value.length),
              3
              /* TEXT, CLASS */
            ),
            v.value ? (o(), u(
              "span",
              {
                key: 0,
                class: O(["fs-group__chevron", { "is-folded": E.value }]),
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
      $n(d(
        "div",
        lo,
        [
          (o(!0), u(
            A,
            null,
            Y(V.value, (j, re) => (o(), me(Pa(G.value), {
              key: j.key,
              item: j,
              field: e.fields[j.key],
              formCore: e.formCore,
              "data-last-item": re === V.value.length - 1 ? "1" : void 0
            }, null, 8, ["item", "field", "formCore", "data-last-item"]))),
            128
            /* KEYED_FRAGMENT */
          ))
        ],
        512
        /* NEED_PATCH */
      ), [
        [Bn, !E.value]
      ])
    ], 14, Qs)) : b("v-if", !0);
  }
}), io = /* @__PURE__ */ Ze(ro, [["__scopeId", "data-v-5558d5c1"]]);
function Bo() {
  return {
    FormGroupComponent: io,
    FormItemComponent: za
  };
}
export {
  uo as BRAND_THEME_PRESETS,
  Nn as CONTROLLED_RENDER_ENUMS,
  qt as FORM_LAYOUT_DEFAULTS,
  al as FORM_UI_HOST_HANDLERS_KEY,
  nl as FORM_UI_LAYOUT_KEY,
  pl as KNOWN_TASK_KEYS,
  Ul as MODERN_COLLAPSIBLE_KEY,
  ql as MODERN_CUSTOM_CONTROLS_KEY,
  Kl as MODERN_KEYBOARD_POLICY_KEY,
  Qe as MODERN_LOCALE_KEY,
  Vl as MODERN_READONLY_KEY,
  Ya as MODERN_SHELL_SKIN_KEY,
  Q as MODERN_SKINS,
  co as MODERN_SKIN_LIST,
  jl as MODERN_TELEMETRY_KEY,
  Ol as MODERN_THEME_OVERRIDE_KEY,
  Je as ModernBottomSheet,
  io as ModernFormGroup,
  Js as ModernFormItem,
  za as ModernFormItemBridge,
  Na as ModernNumberKeyboard,
  hr as ModernSignaturePad,
  Yt as SEARCH_DEFAULTS,
  Cl as SUPPORTED_CONTROL_TYPES,
  yt as TASK_TYPE_LABELS,
  fo as UNIFIED_SKIN_LIST,
  Fl as UNSUPPORTED_CONTROL_TYPES,
  qa as UPLOAD_DEFAULTS,
  zt as VERIFY_DEFAULTS,
  Co as buildSearchFetchInjects,
  Mo as cleanPastedBankCard,
  Do as cleanPastedPhone,
  mo as computeFormProgress,
  go as createAsyncValidationGuard,
  yo as createFormTelemetryCollector,
  $o as createLocalDraftStore,
  Eo as deriveFromCnIdCard,
  po as evaluateDerivedSummaries,
  cl as extractSearchList,
  Io as findIdCardDeriveTargetKeys,
  On as formatFintechNumberPreview,
  Ia as formatInputDisplayValue,
  hl as formatTaskStatusText,
  Ua as getKeyboardMeta,
  te as getModernMessages,
  Bo as getModernShellComponents,
  ul as isAgreementChecked,
  wl as isExplicitlyUnsupported,
  Oa as isFieldFilledValue,
  zn as isSensitiveField,
  Al as isSupportedControlType,
  ja as isTaskValueCompleted,
  ko as labelPositionToAlign,
  vl as mapFreeTextToSearchValue,
  fl as mapSearchPickToValue,
  Gn as maskSensitiveValue,
  Lo as matchGenderOptionValue,
  vo as normalizeControlledSkin,
  wo as normalizeManualPolicies,
  Pe as normalizeModernLocale,
  dl as normalizeSearchResults,
  ol as resolveAgreementConfig,
  ml as resolveAllowFreeText,
  Vn as resolveCustomControl,
  il as resolveDateGranularity,
  rl as resolveLabelWidth,
  jn as resolveModernKeyboardKind,
  Rn as resolveModernThemeVars,
  _o as resolveSearchDebounceMs,
  So as resolveSearchMinChars,
  Pn as resolveShowTrustBar,
  Ao as resolveSourceTypes,
  yl as resolveTaskMeta,
  ll as resolveTdLabelAlign,
  bl as resolveUploadMaxCount,
  Fo as resolveUploadQuality,
  kl as resolveVerifyCountTime,
  _l as resolveVerifyMaxlength,
  Sl as resolveVerifyText,
  el as runFieldAlgorithmCheck,
  La as sanitizeByKeyboardKind,
  Pl as sanitizeDraftValues,
  qn as shouldUseCustomKeyboard,
  Yn as stripDisplayFormatting,
  bo as toInputContentAlign,
  ho as toInputLayout,
  To as uploadFilesToUrls,
  xo as urlsToUploadFiles,
  Xn as validateBankCardLuhn,
  Ka as validateCnIdcardChecksum,
  Va as validateCnMobile,
  Qn as validateDateRangeValue,
  tl as validateListSubItems,
  Jn as validateNumericRange,
  Zn as validateUploadFile
};
