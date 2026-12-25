// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/icons.ts
function getRightIcon(type) {
  switch (type) {
    case "select":
    case "cascader":
      return "arrow";
    case "address":
    case "address5":
    case "addressPinyin":
      return "location";
    case "search":
      return "search";
    default:
      return null;
  }
}

// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/helpers.ts
function shouldHideLabel(item) {
  return item.type === "task" || item.type === "agreement" || !item.label;
}
function filterVisibleItems(items, fields) {
  return items.filter((item) => {
    const field = fields[item.key];
    return !field || field.visible;
  });
}

// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/resolve.ts
import { isKnownTaskType } from "@agentprismform/render-task";
var AI_CARD_EXCLUDE_KEYS = [/contract/i];
function shouldExclude(item) {
  if (item.type === "agreement") return true;
  if (isKnownTaskType(item.key)) return true;
  if (AI_CARD_EXCLUDE_KEYS.some((p) => p.test(item.key))) return true;
  return false;
}
function resolveItemConfig(item, fieldState) {
  return {
    key: item.key,
    type: item.type,
    label: item.label || item.key,
    required: item.required === true,
    placeholder: item.placeholder || "",
    disabled: fieldState?.disabled === true,
    visible: fieldState?.visible !== false,
    rightIcon: getRightIcon(item.type),
    hideLabel: shouldHideLabel(item),
    raw: item
  };
}
function resolveSchema(schema, fieldStates, options) {
  const filter = options?.excludeTaskAndAgreement !== false;
  return schema.groups.map((group) => {
    const resolved = {
      key: group.key,
      title: group.title,
      items: group.items.filter((item) => !filter || !shouldExclude(item)).map((item) => resolveItemConfig(item, fieldStates?.[item.key]))
    };
    if (group.presentation !== void 0) {
      resolved.presentation = group.presentation;
    }
    return resolved;
  });
}

// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/composable.ts
function snapshotLayoutFields(fieldStates) {
  if (!fieldStates) return void 0;
  const snap = {};
  for (const key of Object.keys(fieldStates)) {
    const f = fieldStates[key];
    snap[key] = {
      disabled: f?.disabled === true,
      visible: f?.visible !== false
    };
  }
  return snap;
}
function createFormRenderState(schema, fieldStates, options) {
  let lastResolvedFields = snapshotLayoutFields(fieldStates);
  const renderState = {
    groups: resolveSchema(schema, fieldStates, options),
    update(fs) {
      const nextSnap = snapshotLayoutFields(fs);
      if (nextSnap && lastResolvedFields) {
        const prevKeys = Object.keys(lastResolvedFields);
        const nextKeys = Object.keys(nextSnap);
        if (prevKeys.length === nextKeys.length) {
          let hasLayoutChange = false;
          for (const key of nextKeys) {
            const prev = lastResolvedFields[key];
            const next = nextSnap[key];
            if (!prev || prev.visible !== next.visible || prev.disabled !== next.disabled) {
              hasLayoutChange = true;
              break;
            }
          }
          if (!hasLayoutChange) {
            return;
          }
        }
      }
      lastResolvedFields = nextSnap;
      renderState.groups = resolveSchema(schema, fs, options);
    }
  };
  return renderState;
}

// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/adapter.ts
function questionsToInitData(items, schema) {
  const itemMap = /* @__PURE__ */ new Map();
  for (const group of schema.groups) {
    for (const item of group.items) {
      itemMap.set(item.key, {
        initOptions: item.initOptions,
        type: item.type
      });
    }
  }
  const initData = {};
  const extraJsonMap = {};
  for (const q of items) {
    if (!q.answered || q.answer === void 0 || q.answer === null || q.answer === "") {
      continue;
    }
    const schemaItem = itemMap.get(q.item_key);
    const answer = q.answer;
    if (q.answer_extra_json) {
      try {
        extraJsonMap[q.item_key] = JSON.parse(q.answer_extra_json);
      } catch {
      }
    }
    if (schemaItem && /^address/.test(schemaItem.type) && q.answer_extra_json) {
      try {
        const extra = JSON.parse(q.answer_extra_json);
        const result = [];
        if (extra.province_code && extra.province_name) {
          result.push({ adcode: extra.province_code, name: extra.province_name });
        }
        if (extra.city_code && extra.city_name) {
          result.push({ adcode: extra.city_code, name: extra.city_name });
        }
        if (extra.district_code && extra.district_name) {
          result.push({ adcode: extra.district_code, name: extra.district_name });
        }
        initData[q.item_key] = result.length > 0 ? result : answer;
      } catch {
        initData[q.item_key] = answer;
      }
    } else if (schemaItem?.initOptions && (schemaItem.type === "select" || schemaItem.type === "cascader")) {
      initData[q.item_key] = resolveSelectValue(answer, schemaItem.initOptions, q.options);
    } else {
      initData[q.item_key] = answer;
    }
  }
  return { initData, extraJsonMap };
}
function resolveSelectValue(answer, initOptions, rawOptionsJson) {
  if (typeof answer === "string") {
    try {
      const parsed = JSON.parse(answer);
      if (parsed && typeof parsed === "object" && parsed.code) {
        return parsed;
      }
    } catch {
    }
    let options = initOptions;
    if (rawOptionsJson) {
      try {
        options = JSON.parse(rawOptionsJson);
      } catch {
      }
    }
    const found = options.find((o) => o.code === answer);
    if (found) return found;
  }
  if (typeof answer === "object" && answer !== null && answer.code) {
    return answer;
  }
  return answer;
}

// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/constants.ts
var FORM_MAX_WIDTH = 375;
var LABEL_WIDTH = 88;
var ITEM_GAP = 8;
var ITEM_PADDING_Y = 8;
var ITEM_PADDING_X = 20;
var ITEM_MIN_HEIGHT = 38;
var GROUP_MARGIN_Y = 8;
var GROUP_MARGIN_X = 12;
var GROUP_RADIUS = 12;
var FONT_SIZE_TITLE = 15;
var FONT_SIZE_GROUP = 13;
var FONT_SIZE_LABEL = 13;
var FONT_SIZE_VALUE = 13;
var FONT_SIZE_ICON = 14;
var FONT_SIZE_ERROR = 12;
var LINE_HEIGHT = 20;
var COLOR_BG_START = "#E8F4FD";
var COLOR_BG_END = "#F5FAFF";
var COLOR_CARD_BG = "#fff";
var COLOR_LABEL = "#333";
var COLOR_VALUE = "#333";
var COLOR_PLACEHOLDER = "#bfbfbf";
var COLOR_ERROR = "#e74c3c";
var COLOR_DIVIDER = "#EEEEEE";
var COLOR_ICON = "#bbb";
var COLOR_PRIMARY = "#1890ff";
var COLOR_GROUP_TITLE = "#666";

// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/theme.ts
var defaultFormTheme = {
  container: {
    maxWidth: FORM_MAX_WIDTH,
    background: `linear-gradient(180deg, ${COLOR_BG_START} 0%, ${COLOR_BG_END} 100%)`
  },
  group: {
    marginY: GROUP_MARGIN_Y,
    marginX: GROUP_MARGIN_X,
    radius: GROUP_RADIUS,
    title: {
      fontSize: FONT_SIZE_GROUP,
      color: COLOR_GROUP_TITLE
    }
  },
  label: {
    position: "left",
    width: LABEL_WIDTH,
    fontSize: FONT_SIZE_LABEL,
    color: COLOR_LABEL,
    requiredColor: COLOR_ERROR
  },
  control: {
    height: 32,
    radius: 4,
    borderColor: "#d9d9d9",
    fontSize: FONT_SIZE_VALUE,
    color: COLOR_VALUE,
    placeholderColor: COLOR_PLACEHOLDER,
    disabledBg: "#f5f5f5",
    disabledColor: "#999"
  },
  spacing: {
    itemGap: ITEM_GAP,
    itemPaddingY: ITEM_PADDING_Y,
    itemPaddingX: ITEM_PADDING_X,
    itemMinHeight: ITEM_MIN_HEIGHT
  },
  colors: {
    primary: COLOR_PRIMARY,
    error: COLOR_ERROR,
    errorBg: "#FFF2F0",
    success: "#52c41a",
    containerBg: "#f5f5f5",
    cardBg: COLOR_CARD_BG,
    divider: COLOR_DIVIDER,
    icon: COLOR_ICON
  }
};
var tdesignMobileTheme = {
  container: {
    maxWidth: FORM_MAX_WIDTH,
    background: "#F3F3F3"
  },
  group: {
    marginY: 8,
    marginX: 12,
    radius: 9,
    title: {
      fontSize: 14,
      color: "rgba(0, 0, 0, 0.6)"
    }
  },
  label: {
    position: "left",
    width: 96,
    fontSize: 16,
    color: "rgba(0, 0, 0, 0.9)",
    requiredColor: "#D54941"
  },
  control: {
    height: 24,
    radius: 6,
    borderColor: "#E7E7E7",
    fontSize: 16,
    color: "rgba(0, 0, 0, 0.9)",
    placeholderColor: "rgba(0, 0, 0, 0.4)",
    disabledBg: "transparent",
    disabledColor: "rgba(0, 0, 0, 0.26)"
  },
  spacing: {
    itemGap: 8,
    itemPaddingY: 16,
    itemPaddingX: 16,
    itemMinHeight: 56
  },
  colors: {
    primary: "#0052D9",
    error: "#D54941",
    errorBg: "transparent",
    success: "#2BA471",
    containerBg: "#F3F3F3",
    cardBg: "#FFFFFF",
    divider: "#E7E7E7",
    icon: "rgba(0, 0, 0, 0.4)"
  }
};
var bankRedTheme = {
  ...tdesignMobileTheme,
  colors: {
    ...tdesignMobileTheme.colors,
    primary: "#C41E3A",
    error: "#D54941"
  },
  label: {
    ...tdesignMobileTheme.label,
    requiredColor: "#D54941"
  }
};
var govDarkTheme = {
  ...tdesignMobileTheme,
  colors: {
    ...tdesignMobileTheme.colors,
    primary: "#1A365D",
    error: "#C53030"
  },
  label: {
    ...tdesignMobileTheme.label,
    requiredColor: "#C53030"
  }
};
function parseHexRgb(color) {
  const m = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const hex = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return [
    parseInt(hex.slice(0, 2), 16),
    parseInt(hex.slice(2, 4), 16),
    parseInt(hex.slice(4, 6), 16)
  ];
}
function mixRgb(a, b, weightB) {
  const wA = 1 - weightB;
  const toHex = (n) => Math.round(n).toString(16).padStart(2, "0");
  return `#${toHex(a[0] * wA + b[0] * weightB)}${toHex(a[1] * wA + b[1] * weightB)}${toHex(a[2] * wA + b[2] * weightB)}`;
}
function deriveBrandScale(primary) {
  const rgb = parseHexRgb(primary);
  if (!rgb) {
    return {
      light: `color-mix(in srgb, ${primary} 10%, #ffffff)`,
      active: `color-mix(in srgb, ${primary} 80%, #000000)`,
      disabled: `color-mix(in srgb, ${primary} 35%, #ffffff)`
    };
  }
  return {
    light: mixRgb(rgb, [255, 255, 255], 0.9),
    active: mixRgb(rgb, [0, 0, 0], 0.2),
    disabled: mixRgb(rgb, [255, 255, 255], 0.65)
  };
}
function themeToCssVars(theme) {
  const px = (v) => `${v}px`;
  const brand = deriveBrandScale(theme.colors.primary);
  return {
    "--fs-container-max-width": px(theme.container.maxWidth),
    "--fs-container-bg": theme.container.background,
    "--fs-group-margin-y": px(theme.group.marginY),
    "--fs-group-margin-x": px(theme.group.marginX),
    "--fs-group-radius": px(theme.group.radius),
    "--fs-group-title-font-size": px(theme.group.title.fontSize),
    "--fs-group-title-color": theme.group.title.color,
    "--fs-label-position": theme.label.position,
    "--fs-label-width": px(theme.label.width),
    "--fs-label-font-size": px(theme.label.fontSize),
    "--fs-label-color": theme.label.color,
    "--fs-label-required-color": theme.label.requiredColor,
    "--fs-control-height": px(theme.control.height),
    "--fs-control-radius": px(theme.control.radius),
    "--fs-control-border-color": theme.control.borderColor,
    "--fs-control-font-size": px(theme.control.fontSize),
    "--fs-control-color": theme.control.color,
    "--fs-control-placeholder-color": theme.control.placeholderColor,
    "--fs-control-disabled-bg": theme.control.disabledBg,
    "--fs-control-disabled-color": theme.control.disabledColor,
    "--fs-spacing-item-gap": px(theme.spacing.itemGap),
    "--fs-spacing-item-padding-y": px(theme.spacing.itemPaddingY),
    "--fs-spacing-item-padding-x": px(theme.spacing.itemPaddingX),
    "--fs-spacing-item-min-height": px(theme.spacing.itemMinHeight),
    "--fs-color-primary": theme.colors.primary,
    "--fs-color-error": theme.colors.error,
    "--fs-color-error-bg": theme.colors.errorBg,
    "--fs-color-success": theme.colors.success,
    "--fs-color-container-bg": theme.colors.containerBg,
    "--fs-color-card-bg": theme.colors.cardBg,
    "--fs-color-divider": theme.colors.divider,
    "--fs-color-icon": theme.colors.icon,
    "--td-brand-color": theme.colors.primary,
    "--td-brand-color-light": brand.light,
    "--td-brand-color-active": brand.active,
    "--td-brand-color-disabled": brand.disabled,
    "--td-error-color": theme.colors.error,
    "--td-warning-color": "#ED7B2F",
    "--td-success-color": theme.colors.success,
    "--td-text-color-primary": theme.control.color,
    "--td-text-color-secondary": "rgba(0, 0, 0, 0.6)",
    "--td-text-color-placeholder": theme.control.placeholderColor,
    "--td-text-color-disabled": theme.control.disabledColor,
    "--td-bg-color-page": theme.colors.containerBg,
    "--td-bg-color-container": theme.colors.cardBg,
    "--td-component-stroke": theme.colors.divider,
    "--td-font-size-body-large": "16px",
    "--td-font-size-body-small": "12px",
    "--td-radius-default": px(theme.control.radius),
    "--td-radius-large": px(theme.group.radius)
  };
}

// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/layout.ts
function resolveLabelPosition(itemPosition, themePosition) {
  if (itemPosition === "top" || itemPosition === "left") return itemPosition;
  if (themePosition === "top" || themePosition === "left") return themePosition;
  return "left";
}
var LAYOUT_DENSITY = {
  compact: {
    itemPaddingY: 4,
    itemPaddingX: 16,
    itemMinHeight: 32,
    itemGap: 4,
    controlHeight: 28
  },
  comfortable: {
    itemPaddingY: 14,
    itemPaddingX: 20,
    itemMinHeight: 52,
    itemGap: 12,
    controlHeight: 40
  }
};
function withLayoutDensity(theme, density) {
  const d = LAYOUT_DENSITY[density];
  return {
    ...theme,
    spacing: {
      ...theme.spacing,
      itemGap: d.itemGap,
      itemPaddingY: d.itemPaddingY,
      itemPaddingX: d.itemPaddingX,
      itemMinHeight: d.itemMinHeight
    },
    control: {
      ...theme.control,
      height: d.controlHeight
    }
  };
}
function inferLayoutDensity(theme) {
  const y = theme.spacing?.itemPaddingY;
  if (y === LAYOUT_DENSITY.compact.itemPaddingY) return "compact";
  if (y === LAYOUT_DENSITY.comfortable.itemPaddingY) return "comfortable";
  return "custom";
}

// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/fetchHostHandlers.ts
function appendQuery(baseUrl, params) {
  const entries = Object.entries(params).filter(
    ([, v]) => v !== void 0 && v !== null && String(v) !== ""
  );
  if (!entries.length) return baseUrl;
  const sep = baseUrl.includes("?") ? "&" : "?";
  return baseUrl + sep + entries.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join("&");
}
async function resolveHeaders(headers) {
  if (!headers) return {};
  if (typeof headers === "function") return await headers() || {};
  return { ...headers };
}
function normalizeOptionsList(raw) {
  const list = Array.isArray(raw) ? raw : Array.isArray(raw?.data) ? raw.data : Array.isArray(raw?.items) ? raw.items : Array.isArray(raw?.options) ? raw.options : [];
  return list.map((entry) => {
    if (typeof entry === "string" || typeof entry === "number") {
      return { code: entry, name: String(entry) };
    }
    if (!entry || typeof entry !== "object") return null;
    const code = entry.code ?? entry.value ?? entry.id ?? entry.key;
    const name = entry.name ?? entry.label ?? entry.title ?? (code !== void 0 ? String(code) : "");
    if (code === void 0 && !name) return null;
    return { code: code ?? name, name: String(name || code) };
  }).filter(Boolean);
}
function normalizeAddressList(raw) {
  const list = Array.isArray(raw) ? raw : Array.isArray(raw?.data) ? raw.data : Array.isArray(raw?.items) ? raw.items : [];
  return list.map((entry) => {
    if (!entry || typeof entry !== "object") return null;
    const value = String(entry.value ?? entry.adcode ?? entry.code ?? entry.id ?? "");
    const label = String(entry.label ?? entry.name ?? entry.title ?? value);
    if (!value && !label) return null;
    const rawChildren = Array.isArray(entry.children) ? entry.children : Array.isArray(entry.child) ? entry.child : void 0;
    const children = entry.children === true || entry.hasChildren === true || entry.isLeaf === false ? true : rawChildren ? normalizeAddressList(rawChildren) : entry.children === false || entry.hasChildren === false || entry.isLeaf === true ? false : void 0;
    return { label, value, ...children !== void 0 ? { children } : {} };
  }).filter(Boolean);
}
function createFetchHostHandlers(options = {}) {
  const getFetch = () => {
    const fn = options.fetchImpl || (typeof globalThis.fetch === "function" ? globalThis.fetch : void 0);
    if (!fn) throw new Error("fetch is not available in this environment; pass options.fetchImpl");
    return fn;
  };
  const handlers = {};
  if (options.smsUrl) {
    const smsUrl = options.smsUrl;
    handlers.sendVerifyCode = async ({ item, mobile }) => {
      const hdrs = await resolveHeaders(options.headers);
      const res = await getFetch()(smsUrl, {
        method: "POST",
        credentials: options.credentials,
        headers: { "Content-Type": "application/json", ...hdrs },
        body: JSON.stringify({ mobile: mobile || "", fieldKey: item?.key || "" })
      });
      if (!res.ok) throw new Error(`SMS request failed (HTTP ${res.status})`);
    };
  }
  if (options.uploadUrl) {
    const uploadUrl = options.uploadUrl;
    const fieldName = options.uploadFieldName || "file";
    handlers.uploadFile = async (file, { item }) => {
      const hdrs = await resolveHeaders(options.headers);
      const FormDataCtor = globalThis.FormData;
      const BlobCtor = globalThis.Blob;
      const formData = new FormDataCtor();
      if (BlobCtor && file?.raw instanceof BlobCtor) {
        formData.append(fieldName, file.raw, file.name || "upload");
      } else if (file?.raw !== void 0) {
        formData.append(fieldName, file.raw);
      }
      if (item?.key) formData.append("fieldKey", String(item.key));
      const res = await getFetch()(uploadUrl, {
        method: "POST",
        credentials: options.credentials,
        headers: hdrs,
        body: formData
      });
      if (!res.ok) throw new Error(`Upload failed (HTTP ${res.status})`);
      const json = await res.json();
      if (options.parseUploadResponse) {
        return options.parseUploadResponse(json, file);
      }
      const url = json?.url || json?.data?.url;
      const name = json?.name || json?.data?.name || file?.name;
      if (!url) throw new Error('Upload response missing "url"');
      return { url: String(url), ...name ? { name: String(name) } : {} };
    };
  }
  if (options.searchUrl) {
    const searchUrl = options.searchUrl;
    handlers.searchSuggest = async (query, { item }) => {
      const hdrs = await resolveHeaders(options.headers);
      const url = appendQuery(searchUrl, { q: query, key: item?.key });
      const res = await getFetch()(url, {
        method: "GET",
        credentials: options.credentials,
        headers: hdrs
      });
      if (!res.ok) throw new Error(`Search failed (HTTP ${res.status})`);
      return normalizeOptionsList(await res.json());
    };
  }
  if (options.addressUrl) {
    const addressUrl = options.addressUrl;
    handlers.loadAddressChildren = async (parent, ctx) => {
      const hdrs = await resolveHeaders(options.headers);
      const url = appendQuery(ctx?.url || addressUrl, {
        parent: parent?.value !== void 0 ? String(parent.value) : "",
        level: ctx?.level ?? 0,
        key: ctx?.item?.key
      });
      const res = await getFetch()(url, {
        method: "GET",
        credentials: options.credentials,
        headers: hdrs
      });
      if (!res.ok) throw new Error(`Address load failed (HTTP ${res.status})`);
      return normalizeAddressList(await res.json());
    };
  }
  if (options.cascaderUrl) {
    const cascaderUrl = options.cascaderUrl;
    handlers.loadCascaderChildren = async (parent, ctx) => {
      const hdrs = await resolveHeaders(options.headers);
      const url = appendQuery(ctx?.url || cascaderUrl, {
        parent: parent?.value !== void 0 ? String(parent.value) : "",
        level: ctx?.level ?? 0,
        key: ctx?.item?.key
      });
      const res = await getFetch()(url, {
        method: "GET",
        credentials: options.credentials,
        headers: hdrs
      });
      if (!res.ok) throw new Error(`Cascader load failed (HTTP ${res.status})`);
      return normalizeAddressList(await res.json());
    };
  }
  if (options.selectOptionsUrl) {
    const selectOptionsUrl = options.selectOptionsUrl;
    handlers.loadSelectOptions = async ({ item }) => {
      const hdrs = await resolveHeaders(options.headers);
      const url = appendQuery(selectOptionsUrl, { key: item?.key });
      const res = await getFetch()(url, {
        method: "GET",
        credentials: options.credentials,
        headers: hdrs
      });
      if (!res.ok) throw new Error(`Options load failed (HTTP ${res.status})`);
      return normalizeOptionsList(await res.json());
    };
  }
  if (options.launchTask) {
    handlers.launchTask = options.launchTask;
  }
  return handlers;
}

// output/oss-release/agentprismform-renderers-2.10.0/packages/render/src/defaultRegions.ts
var REGION_LEVEL_CAP = {
  "710000": 1,
  "810000": 2,
  "820000": 2
};
var DEFAULT_CN_REGIONS = [
  {
    code: "110000",
    name: "\u5317\u4EAC\u5E02",
    child: [
      {
        code: "110100",
        name: "\u5317\u4EAC\u5E02",
        child: [
          { code: "110101", name: "\u4E1C\u57CE\u533A" },
          { code: "110102", name: "\u897F\u57CE\u533A" },
          { code: "110105", name: "\u671D\u9633\u533A" },
          { code: "110108", name: "\u6D77\u6DC0\u533A" },
          { code: "110106", name: "\u4E30\u53F0\u533A" }
        ]
      }
    ]
  },
  {
    code: "310000",
    name: "\u4E0A\u6D77\u5E02",
    child: [
      {
        code: "310100",
        name: "\u4E0A\u6D77\u5E02",
        child: [
          { code: "310101", name: "\u9EC4\u6D66\u533A" },
          { code: "310104", name: "\u5F90\u6C47\u533A" },
          { code: "310106", name: "\u9759\u5B89\u533A" },
          { code: "310115", name: "\u6D66\u4E1C\u65B0\u533A" }
        ]
      }
    ]
  },
  {
    code: "440000",
    name: "\u5E7F\u4E1C\u7701",
    child: [
      {
        code: "440100",
        name: "\u5E7F\u5DDE\u5E02",
        child: [
          { code: "440103", name: "\u8354\u6E7E\u533A" },
          { code: "440104", name: "\u8D8A\u79C0\u533A" },
          { code: "440106", name: "\u5929\u6CB3\u533A" },
          { code: "440105", name: "\u6D77\u73E0\u533A" }
        ]
      },
      {
        code: "440300",
        name: "\u6DF1\u5733\u5E02",
        child: [
          { code: "440303", name: "\u7F57\u6E56\u533A" },
          { code: "440304", name: "\u798F\u7530\u533A" },
          { code: "440305", name: "\u5357\u5C71\u533A" },
          { code: "440306", name: "\u5B9D\u5B89\u533A" }
        ]
      },
      {
        code: "440600",
        name: "\u4F5B\u5C71\u5E02",
        child: [
          { code: "440604", name: "\u7985\u57CE\u533A" },
          { code: "440605", name: "\u5357\u6D77\u533A" },
          { code: "440606", name: "\u987A\u5FB7\u533A" }
        ]
      }
    ]
  },
  {
    code: "330000",
    name: "\u6D59\u6C5F\u7701",
    child: [
      {
        code: "330100",
        name: "\u676D\u5DDE\u5E02",
        child: [
          { code: "330102", name: "\u4E0A\u57CE\u533A" },
          { code: "330106", name: "\u897F\u6E56\u533A" },
          { code: "330108", name: "\u6EE8\u6C5F\u533A" },
          { code: "330110", name: "\u4F59\u676D\u533A" }
        ]
      },
      {
        code: "330200",
        name: "\u5B81\u6CE2\u5E02",
        child: [
          { code: "330203", name: "\u6D77\u66D9\u533A" },
          { code: "330212", name: "\u911E\u5DDE\u533A" }
        ]
      }
    ]
  },
  {
    code: "320000",
    name: "\u6C5F\u82CF\u7701",
    child: [
      {
        code: "320100",
        name: "\u5357\u4EAC\u5E02",
        child: [
          { code: "320102", name: "\u7384\u6B66\u533A" },
          { code: "320105", name: "\u5EFA\u90BA\u533A" },
          { code: "320106", name: "\u9F13\u697C\u533A" }
        ]
      },
      {
        code: "320500",
        name: "\u82CF\u5DDE\u5E02",
        child: [
          { code: "320505", name: "\u864E\u4E18\u533A" },
          { code: "320508", name: "\u59D1\u82CF\u533A" },
          { code: "320583", name: "\u6606\u5C71\u5E02" }
        ]
      }
    ]
  },
  {
    code: "510000",
    name: "\u56DB\u5DDD\u7701",
    child: [
      {
        code: "510100",
        name: "\u6210\u90FD\u5E02",
        child: [
          { code: "510104", name: "\u9526\u6C5F\u533A" },
          { code: "510107", name: "\u6B66\u4FAF\u533A" },
          { code: "510108", name: "\u6210\u534E\u533A" },
          { code: "510116", name: "\u53CC\u6D41\u533A" }
        ]
      }
    ]
  },
  {
    code: "420000",
    name: "\u6E56\u5317\u7701",
    child: [
      {
        code: "420100",
        name: "\u6B66\u6C49\u5E02",
        child: [
          { code: "420102", name: "\u6C5F\u5CB8\u533A" },
          { code: "420106", name: "\u6B66\u660C\u533A" },
          { code: "420111", name: "\u6D2A\u5C71\u533A" }
        ]
      }
    ]
  },
  {
    code: "610000",
    name: "\u9655\u897F\u7701",
    child: [
      {
        code: "610100",
        name: "\u897F\u5B89\u5E02",
        child: [
          { code: "610103", name: "\u7891\u6797\u533A" },
          { code: "610113", name: "\u96C1\u5854\u533A" },
          { code: "610112", name: "\u672A\u592E\u533A" }
        ]
      }
    ]
  },
  {
    code: "350000",
    name: "\u798F\u5EFA\u7701",
    child: [
      {
        code: "350100",
        name: "\u798F\u5DDE\u5E02",
        child: [
          { code: "350102", name: "\u9F13\u697C\u533A" },
          { code: "350103", name: "\u53F0\u6C5F\u533A" }
        ]
      },
      {
        code: "350200",
        name: "\u53A6\u95E8\u5E02",
        child: [
          { code: "350203", name: "\u601D\u660E\u533A" },
          { code: "350206", name: "\u6E56\u91CC\u533A" }
        ]
      }
    ]
  },
  {
    code: "370000",
    name: "\u5C71\u4E1C\u7701",
    child: [
      {
        code: "370100",
        name: "\u6D4E\u5357\u5E02",
        child: [
          { code: "370102", name: "\u5386\u4E0B\u533A" },
          { code: "370103", name: "\u5E02\u4E2D\u533A" }
        ]
      },
      {
        code: "370200",
        name: "\u9752\u5C9B\u5E02",
        child: [
          { code: "370202", name: "\u5E02\u5357\u533A" },
          { code: "370212", name: "\u5D02\u5C71\u533A" }
        ]
      }
    ]
  },
  {
    code: "120000",
    name: "\u5929\u6D25\u5E02",
    child: [
      {
        code: "120100",
        name: "\u5929\u6D25\u5E02",
        child: [
          { code: "120101", name: "\u548C\u5E73\u533A" },
          { code: "120104", name: "\u5357\u5F00\u533A" },
          { code: "120116", name: "\u6EE8\u6D77\u65B0\u533A" }
        ]
      }
    ]
  },
  {
    code: "500000",
    name: "\u91CD\u5E86\u5E02",
    child: [
      {
        code: "500100",
        name: "\u91CD\u5E86\u5E02",
        child: [
          { code: "500103", name: "\u6E1D\u4E2D\u533A" },
          { code: "500105", name: "\u6C5F\u5317\u533A" },
          { code: "500112", name: "\u6E1D\u5317\u533A" }
        ]
      }
    ]
  },
  {
    code: "230000",
    name: "\u9ED1\u9F99\u6C5F\u7701",
    child: [
      {
        code: "230100",
        name: "\u54C8\u5C14\u6EE8\u5E02",
        child: [
          { code: "230102", name: "\u9053\u91CC\u533A" },
          { code: "230103", name: "\u5357\u5C97\u533A" },
          { code: "230104", name: "\u9053\u5916\u533A" },
          { code: "230108", name: "\u5E73\u623F\u533A" }
        ]
      },
      {
        code: "230200",
        name: "\u9F50\u9F50\u54C8\u5C14\u5E02",
        child: [
          { code: "230202", name: "\u9F99\u6C99\u533A" },
          { code: "230203", name: "\u5EFA\u534E\u533A" }
        ]
      }
    ]
  },
  {
    code: "210000",
    name: "\u8FBD\u5B81\u7701",
    child: [
      {
        code: "210100",
        name: "\u6C88\u9633\u5E02",
        child: [
          { code: "210102", name: "\u548C\u5E73\u533A" },
          { code: "210103", name: "\u6C88\u6CB3\u533A" }
        ]
      },
      {
        code: "210200",
        name: "\u5927\u8FDE\u5E02",
        child: [
          { code: "210202", name: "\u4E2D\u5C71\u533A" },
          { code: "210204", name: "\u6C99\u6CB3\u53E3\u533A" }
        ]
      }
    ]
  },
  {
    code: "220000",
    name: "\u5409\u6797\u7701",
    child: [
      {
        code: "220100",
        name: "\u957F\u6625\u5E02",
        child: [
          { code: "220102", name: "\u5357\u5173\u533A" },
          { code: "220104", name: "\u671D\u9633\u533A" }
        ]
      }
    ]
  },
  {
    code: "130000",
    name: "\u6CB3\u5317\u7701",
    child: [
      {
        code: "130100",
        name: "\u77F3\u5BB6\u5E84\u5E02",
        child: [
          { code: "130102", name: "\u957F\u5B89\u533A" },
          { code: "130104", name: "\u6865\u897F\u533A" }
        ]
      }
    ]
  },
  {
    code: "140000",
    name: "\u5C71\u897F\u7701",
    child: [
      {
        code: "140100",
        name: "\u592A\u539F\u5E02",
        child: [
          { code: "140105", name: "\u5C0F\u5E97\u533A" },
          { code: "140106", name: "\u8FCE\u6CFD\u533A" }
        ]
      }
    ]
  },
  {
    code: "150000",
    name: "\u5185\u8499\u53E4\u81EA\u6CBB\u533A",
    child: [
      {
        code: "150100",
        name: "\u547C\u548C\u6D69\u7279\u5E02",
        child: [
          { code: "150102", name: "\u65B0\u57CE\u533A" },
          { code: "150105", name: "\u8D5B\u7F55\u533A" }
        ]
      }
    ]
  },
  {
    code: "340000",
    name: "\u5B89\u5FBD\u7701",
    child: [
      {
        code: "340100",
        name: "\u5408\u80A5\u5E02",
        child: [
          { code: "340103", name: "\u5E90\u9633\u533A" },
          { code: "340104", name: "\u8700\u5C71\u533A" }
        ]
      }
    ]
  },
  {
    code: "360000",
    name: "\u6C5F\u897F\u7701",
    child: [
      {
        code: "360100",
        name: "\u5357\u660C\u5E02",
        child: [
          { code: "360102", name: "\u4E1C\u6E56\u533A" },
          { code: "360113", name: "\u7EA2\u8C37\u6EE9\u533A" }
        ]
      }
    ]
  },
  {
    code: "410000",
    name: "\u6CB3\u5357\u7701",
    child: [
      {
        code: "410100",
        name: "\u90D1\u5DDE\u5E02",
        child: [
          { code: "410102", name: "\u4E2D\u539F\u533A" },
          { code: "410105", name: "\u91D1\u6C34\u533A" }
        ]
      }
    ]
  },
  {
    code: "430000",
    name: "\u6E56\u5357\u7701",
    child: [
      {
        code: "430100",
        name: "\u957F\u6C99\u5E02",
        child: [
          { code: "430102", name: "\u8299\u84C9\u533A" },
          { code: "430104", name: "\u5CB3\u9E93\u533A" }
        ]
      }
    ]
  },
  {
    code: "450000",
    name: "\u5E7F\u897F\u58EE\u65CF\u81EA\u6CBB\u533A",
    child: [
      {
        code: "450100",
        name: "\u5357\u5B81\u5E02",
        child: [
          { code: "450103", name: "\u9752\u79C0\u533A" },
          { code: "450107", name: "\u897F\u4E61\u5858\u533A" }
        ]
      }
    ]
  },
  {
    code: "460000",
    name: "\u6D77\u5357\u7701",
    child: [
      {
        code: "460100",
        name: "\u6D77\u53E3\u5E02",
        child: [
          { code: "460106", name: "\u9F99\u534E\u533A" },
          { code: "460108", name: "\u7F8E\u5170\u533A" }
        ]
      },
      {
        code: "460200",
        name: "\u4E09\u4E9A\u5E02",
        child: [
          { code: "460203", name: "\u5409\u9633\u533A" },
          { code: "460204", name: "\u5929\u6DAF\u533A" }
        ]
      }
    ]
  },
  {
    code: "520000",
    name: "\u8D35\u5DDE\u7701",
    child: [
      {
        code: "520100",
        name: "\u8D35\u9633\u5E02",
        child: [
          { code: "520102", name: "\u5357\u660E\u533A" },
          { code: "520115", name: "\u89C2\u5C71\u6E56\u533A" }
        ]
      }
    ]
  },
  {
    code: "530000",
    name: "\u4E91\u5357\u7701",
    child: [
      {
        code: "530100",
        name: "\u6606\u660E\u5E02",
        child: [
          { code: "530102", name: "\u4E94\u534E\u533A" },
          { code: "530103", name: "\u76D8\u9F99\u533A" }
        ]
      }
    ]
  },
  {
    code: "540000",
    name: "\u897F\u85CF\u81EA\u6CBB\u533A",
    child: [
      {
        code: "540100",
        name: "\u62C9\u8428\u5E02",
        child: [
          { code: "540102", name: "\u57CE\u5173\u533A" },
          { code: "540103", name: "\u5806\u9F99\u5FB7\u5E86\u533A" }
        ]
      }
    ]
  },
  {
    code: "620000",
    name: "\u7518\u8083\u7701",
    child: [
      {
        code: "620100",
        name: "\u5170\u5DDE\u5E02",
        child: [
          { code: "620102", name: "\u57CE\u5173\u533A" },
          { code: "620103", name: "\u4E03\u91CC\u6CB3\u533A" }
        ]
      }
    ]
  },
  {
    code: "630000",
    name: "\u9752\u6D77\u7701",
    child: [
      {
        code: "630100",
        name: "\u897F\u5B81\u5E02",
        child: [
          { code: "630103", name: "\u57CE\u4E2D\u533A" },
          { code: "630104", name: "\u57CE\u897F\u533A" }
        ]
      }
    ]
  },
  {
    code: "640000",
    name: "\u5B81\u590F\u56DE\u65CF\u81EA\u6CBB\u533A",
    child: [
      {
        code: "640100",
        name: "\u94F6\u5DDD\u5E02",
        child: [
          { code: "640104", name: "\u5174\u5E86\u533A" },
          { code: "640106", name: "\u91D1\u51E4\u533A" }
        ]
      }
    ]
  },
  {
    code: "650000",
    name: "\u65B0\u7586\u7EF4\u543E\u5C14\u81EA\u6CBB\u533A",
    child: [
      {
        code: "650100",
        name: "\u4E4C\u9C81\u6728\u9F50\u5E02",
        child: [
          { code: "650102", name: "\u5929\u5C71\u533A" },
          { code: "650103", name: "\u6C99\u4F9D\u5DF4\u514B\u533A" }
        ]
      }
    ]
  },
  { code: "710000", name: "\u53F0\u6E7E\u7701" },
  {
    code: "810000",
    name: "\u9999\u6E2F\u7279\u522B\u884C\u653F\u533A",
    child: [
      { code: "810001", name: "\u9999\u6E2F\u5C9B" },
      { code: "810002", name: "\u4E5D\u9F99" },
      { code: "810003", name: "\u65B0\u754C" }
    ]
  },
  {
    code: "820000",
    name: "\u6FB3\u95E8\u7279\u522B\u884C\u653F\u533A",
    child: [
      { code: "820001", name: "\u6FB3\u95E8\u534A\u5C9B" },
      { code: "820002", name: "\u79BB\u5C9B" }
    ]
  }
];
function toCascadeTreeOptions(nodes) {
  return (nodes || []).map((n) => {
    const rawChildren = Array.isArray(n.child) ? n.child : Array.isArray(n.children) ? n.children : void 0;
    return {
      label: String(n.name ?? n.label ?? n.code ?? n.value ?? ""),
      value: String(n.code ?? n.value ?? n.name ?? n.label ?? ""),
      ...rawChildren?.length ? { children: toCascadeTreeOptions(rawChildren) } : {}
    };
  });
}
function buildAdjacencyMap(nodes) {
  const tree = {};
  function walk(parent, list) {
    tree[parent] = list.map((opt) => ({ adcode: String(opt.code), name: opt.name }));
    for (const opt of list) {
      if (opt.child?.length) {
        walk(String(opt.code), opt.child);
      }
    }
  }
  walk("root", nodes);
  return tree;
}
function createDefaultLinkageFetcher(options, delayMs = 0) {
  const source = options?.length ? options : DEFAULT_CN_REGIONS;
  const tree = buildAdjacencyMap(source);
  return async (params) => {
    if (delayMs > 0) await new Promise((r) => setTimeout(r, delayMs));
    const parent = params.town_code || params.district_code || params.city_code || params.province_code || "root";
    const list = tree[parent];
    if (!list || list.length === 0) return { data: null };
    return { data: list };
  };
}
export {
  COLOR_BG_END,
  COLOR_BG_START,
  COLOR_CARD_BG,
  COLOR_DIVIDER,
  COLOR_ERROR,
  COLOR_GROUP_TITLE,
  COLOR_ICON,
  COLOR_LABEL,
  COLOR_PLACEHOLDER,
  COLOR_PRIMARY,
  COLOR_VALUE,
  DEFAULT_CN_REGIONS,
  FONT_SIZE_ERROR,
  FONT_SIZE_GROUP,
  FONT_SIZE_ICON,
  FONT_SIZE_LABEL,
  FONT_SIZE_TITLE,
  FONT_SIZE_VALUE,
  FORM_MAX_WIDTH,
  GROUP_MARGIN_X,
  GROUP_MARGIN_Y,
  GROUP_RADIUS,
  ITEM_GAP,
  ITEM_MIN_HEIGHT,
  ITEM_PADDING_X,
  ITEM_PADDING_Y,
  LABEL_WIDTH,
  LAYOUT_DENSITY,
  LINE_HEIGHT,
  REGION_LEVEL_CAP,
  bankRedTheme,
  createDefaultLinkageFetcher,
  createFetchHostHandlers,
  createFormRenderState,
  defaultFormTheme,
  filterVisibleItems,
  getRightIcon,
  govDarkTheme,
  inferLayoutDensity,
  questionsToInitData,
  resolveItemConfig,
  resolveLabelPosition,
  resolveSchema,
  shouldHideLabel,
  tdesignMobileTheme,
  themeToCssVars,
  toCascadeTreeOptions,
  withLayoutDensity
};
