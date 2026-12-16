/**
 * 传统表单 · 用户自主操作核心纯函数（零框架依赖，供 Vue / React / 小程序 / 离线预览共用）：
 * 1. 粘贴脏数据自动清洗（剥离 +86 / 0086、空格、横杠与中文杂质）
 * 2. 18 位中国居民身份证 Mod-11 校验通过后 0ms 本地确定性推导出生日期与性别
 * 3. 本地草稿安全清洗与版本隔离存取（自动排除验证码、签名等敏感临时项）
 * 4. 传统手填操作策略标准化
 */
import type { ManualOperationPolicies } from './modern-theme';
export interface DerivedCnIdCardInfo {
    /** 18 位标准大写身份证号 */
    normalizedId: string;
    /** ISO 日期格式 YYYY-MM-DD */
    birthDate: string;
    /** 中文性别：男 | 女 */
    gender: '男' | '女';
    /** 标准编码：M | F */
    genderCode: 'M' | 'F';
}
export interface ManualPolicyDefaults {
    pasteClean: boolean;
    deterministicIdCardDerive: boolean;
    preserveHiddenDraft: boolean;
    localDraft: boolean;
    leaveGuard: boolean;
    repeatableUndoMs: number;
    autoAdvanceSingle: boolean;
}
export declare function normalizeManualPolicies(raw?: ManualOperationPolicies | null): ManualPolicyDefaults;
/**
 * 清洗从微信/短信复制的脏手机号（如 "+86 138-0013 8000（本人）" → "13800138000"）。
 * 不会把中国区号 86 误算进前 11 位而截断真正末两位。
 */
export declare function cleanPastedPhone(raw: string): string;
/** 清洗银行卡号（剥离空格、横杠与非数字杂质） */
export declare function cleanPastedBankCard(raw: string, maxLen?: number): string;
/**
 * 仅在 18 位身份证号通过 GB 11643-1999 Mod-11 真实校验位与真实日历日期校验后，
 * 0ms 本地确定性推导出生日期与性别；不合法绝不胡猜。
 */
export declare function deriveFromCnIdCard(raw: string): DerivedCnIdCardInfo | null;
export interface SchemaItemMetaLike {
    key: string;
    type?: string;
    label?: string;
    initOptions?: Array<{
        code?: string;
        value?: string;
        name?: string;
        label?: string;
    }>;
}
/**
 * 根据派生出的性别匹配目标单选/下拉选项的合法枚举码（支持 男/女、M/F、male/female、1/2 等常见码表）。
 */
export declare function matchGenderOptionValue(item: SchemaItemMetaLike, info: DerivedCnIdCardInfo): string;
/**
 * 扫描表单可见字段，找出可由身份证号确定性填充的出生日期与性别目标字段键。
 */
export declare function findIdCardDeriveTargetKeys(items: readonly SchemaItemMetaLike[]): {
    birthKey: string | null;
    genderItem: SchemaItemMetaLike | null;
};
/**
 * 本地草稿安全清洗：剔除短信验证码、手写签名、外跳任务以及不可序列化的临时对象。
 */
export declare function sanitizeDraftValues(values: Record<string, unknown>, items: readonly SchemaItemMetaLike[]): Record<string, unknown>;
export interface DraftEnvelope {
    schemaVersion: string;
    savedAt: string;
    values: Record<string, unknown>;
}
export interface DraftStorageLike {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
}
export declare function createLocalDraftStore(opts: {
    storageKey: string;
    schemaVersion?: string;
    ttlMs?: number;
    storage?: DraftStorageLike | null;
}): {
    key: string;
    load(allowedKeys?: ReadonlySet<string>): DraftEnvelope | null;
    save(values: Record<string, unknown>, items: readonly SchemaItemMetaLike[]): boolean;
    clear(): void;
};
