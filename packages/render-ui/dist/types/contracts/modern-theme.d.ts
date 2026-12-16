/**
 * 跨端共享的 Modern Render 主题令牌、受控渲染组合单与长表单进度契约（零框架依赖，供 Vue / React / 小程序共用）。
 * 原则：FormSchema 为硬内核，UI-Render 仅允许从以下受控白名单中自由组合，严禁 AI 越界发明散装样式。
 */
export type UnifiedFormSkin = 'warm-paper' | 'bank-navy' | 'tdesign' | 'clean-outline' | 'fin-minimal' | 'dark-obsidian';
/** 向后兼容旧 ModernShellSkin（包含经典别名 'bank-card'）与统一 6 皮肤 */
export type ModernShellSkin = UnifiedFormSkin | 'bank-card';
export type FormContainerMode = 'inline' | 'sheet' | 'center' | 'full' | 'embedded';
export type FormRenderMode = 'flat' | 'collapsible' | 'step' | 'single';
export type FormFillMode = 'manual' | 'cognitive';
export type FormLabelPosition = 'top' | 'left';
export interface ManualOperationPolicies {
    /** 粘贴手机号/银行卡时自动清洗 +86、空格、横杠与非数字杂质（默认 true） */
    pasteClean?: boolean;
    /** 18 位中国身份证校验位通过后 0ms 本地推导出生日期与性别，仅填空白项（默认 true） */
    deterministicIdCardDerive?: boolean;
    /** 条件隐藏字段保留草稿值，仅在提交载荷里过滤隐藏键（默认 true） */
    preserveHiddenDraft?: boolean;
    /** 开启本地草稿自动暂存与恢复（默认 false，按业务显式开启） */
    localDraft?: boolean;
    /** 未提交且有改动时触发防误退轻挽留（默认 false，按业务显式开启） */
    leaveGuard?: boolean;
    /** 重复子表单删除后的限时撤销窗口（毫秒，默认 4000，0 表示关闭） */
    repeatableUndoMs?: number;
    /** 一屏一项（single）模式下单选命中后停顿 180ms 自动推进下一题（默认 true） */
    autoAdvanceSingle?: boolean;
}
export interface ControlledCapabilitiesConfig {
    voice?: boolean;
    scan?: boolean;
    textAssist?: boolean;
    vault?: boolean;
    relay?: boolean;
    piiToggle?: boolean;
}
export interface ControlledRenderConfig {
    version?: string;
    skin?: ModernShellSkin;
    override?: ModernThemeOverride | null;
    container?: FormContainerMode;
    formMode?: FormRenderMode;
    labelAlign?: FormLabelPosition;
    fillMode?: FormFillMode;
    showProgressBar?: boolean;
    readOnly?: boolean;
    keyboardPolicy?: 'auto' | 'always-custom' | 'native' | 'native-only';
    viewportMode?: 'mobile' | 'desktop';
    desktopColumns?: 1 | 2;
    submitText?: string;
    mode?: 'preview' | 'final';
    locale?: 'zh-CN' | 'en-US';
    capabilities?: ControlledCapabilitiesConfig;
    manualPolicies?: ManualOperationPolicies;
}
export declare const CONTROLLED_RENDER_ENUMS: {
    readonly skins: readonly ModernShellSkin[];
    readonly unifiedSkins: readonly UnifiedFormSkin[];
    readonly containers: readonly FormContainerMode[];
    readonly formModes: readonly FormRenderMode[];
    readonly labelAligns: readonly FormLabelPosition[];
    readonly fillModes: readonly FormFillMode[];
    readonly densities: readonly ("comfortable" | "compact")[];
};
export interface ModernThemeOverride {
    /** 覆盖品牌主色（例如合作银行主色 #C41E3A / #0B3D91 / #059669） */
    brandColor?: string;
    /** 覆盖品牌浅底色（省略时自动按 brandColor 生成透明浅底） */
    brandSoft?: string;
    /** 覆盖卡片圆角（如 '12px' | '16px' | '20px'） */
    cardRadius?: string;
    /** 强制显隐银行级加密信任背书条 */
    showTrustBar?: boolean;
    /** 布局密度：comfortable（舒适）| compact（紧凑，适合 B 端尽调长表） */
    density?: 'comfortable' | 'compact';
}
export interface ModernSkinDefinition {
    id: ModernShellSkin;
    name: string;
    shortName: string;
    tagline: string;
    inspiration: string;
    defaultLabelAlign: 'top' | 'left';
    showTrustBar?: boolean;
    vars: Record<string, string>;
}
export interface BrandThemePreset {
    id: string;
    label: string;
    brandColor: string;
    brandSoft: string;
}
export declare const BRAND_THEME_PRESETS: BrandThemePreset[];
export declare const MODERN_SKINS: Record<ModernShellSkin, ModernSkinDefinition>;
/** 保持经典 3 皮肤列表向后兼容 */
export declare const MODERN_SKIN_LIST: ModernSkinDefinition[];
/** 跨传统渲染与智能填写统一的 6 套标准作用域皮肤 */
export declare const UNIFIED_SKIN_LIST: ModernSkinDefinition[];
export declare function normalizeControlledSkin(raw?: string | null): ModernShellSkin;
/** 合并皮肤基础令牌与商户级动态覆盖令牌（Theme Config JSON） */
export declare function resolveModernThemeVars(skin: ModernShellSkin, override?: ModernThemeOverride | null): Record<string, string>;
export declare function resolveShowTrustBar(skin: ModernShellSkin, override?: ModernThemeOverride | null): boolean;
export declare function isFieldFilledValue(v: unknown): boolean;
export interface GroupProgressSummary {
    groupKey: string;
    title: string;
    total: number;
    filled: number;
    requiredTotal: number;
    requiredFilled: number;
    missingRequiredKeys: string[];
}
export interface FormProgressSummary {
    total: number;
    filled: number;
    percent: number;
    requiredTotal: number;
    requiredFilled: number;
    missingRequiredKeys: string[];
    firstMissingRequiredKey: string | null;
    groups: GroupProgressSummary[];
}
/** 计算长表单整体与各分组填写进度 + 未填必填项定位列表（兼容静态 required 与运行时动态 field.required） */
export declare function computeFormProgress(groups: Array<{
    key: string;
    title?: string;
    items: Array<{
        key: string;
        required?: boolean;
        rules?: Array<{
            type?: string;
        }>;
    }>;
}>, fields: Record<string, {
    value?: unknown;
    visible?: boolean;
    required?: boolean;
} | undefined>): FormProgressSummary;
/** 金额/收入类数字预览（千分位 + 轻量万元换算，提升金融填报准确度） */
export declare function formatFintechNumberPreview(raw: unknown, label?: string): string;
