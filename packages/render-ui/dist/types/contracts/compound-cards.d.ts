/**
 * 金融复合语义卡片契约（Compound Cards，零框架依赖）。
 *
 * 原则：底层 FormSchema 保持平铺字段（不改 src/types.ts 与后端提交契约），
 * 渲染层通过可选 `group.presentation` 聚合展示证照核验名片与实时月供试算卡。
 */
export type LoanRepayMethod = 'equal_pi' | 'equal_p' | 'interest_only';
export interface CredentialOcrCardConfig {
    type: 'credential-ocr-card';
    nameKey: string;
    idcardKey: string;
    expiryKey?: string;
    imageKey?: string;
    title?: string;
}
export interface LoanQuoteCardConfig {
    type: 'loan-quote-card';
    amountKey: string;
    termKey: string;
    repayMethodKey: string;
    referenceAnnualRate?: number;
    amountUnit?: 'yuan' | 'wan';
    repayMethodMap?: Record<string, LoanRepayMethod>;
}
export type GroupPresentationConfig = CredentialOcrCardConfig | LoanQuoteCardConfig;
export declare const LOAN_QUOTE_DISCLAIMER = "\u53C2\u8003\u8BD5\u7B97\uFF0C\u4EE5\u5B9E\u9645\u5BA1\u6279\u4E3A\u51C6";
export declare const DEFAULT_REFERENCE_ANNUAL_RATE = 0.06;
export interface LoanQuoteInput {
    amount: number;
    termMonths: number;
    annualRate?: number;
    method: LoanRepayMethod;
}
export interface LoanQuoteResult {
    ok: boolean;
    method?: LoanRepayMethod;
    principal?: number;
    termMonths?: number;
    annualRate?: number;
    monthlyPayment?: number;
    firstMonthPayment?: number;
    lastMonthPayment?: number;
    totalInterest?: number;
    totalPayment?: number;
    disclaimer: string;
}
/**
 * 解析分组复合呈现声明；缺少必需字段 key 时严格 fail-closed 返回 null。
 */
export declare function resolveGroupPresentation(group: any): GroupPresentationConfig | null;
/**
 * 标准贷款参考试算纯函数（支持 equal_pi / equal_p / interest_only）。
 * 非法输入一律返回 `{ ok: false, disclaimer }`，绝不产出 NaN / Infinity。
 */
export declare function computeLoanQuotePreview(input: LoanQuoteInput): LoanQuoteResult;
export declare function resolveLoanQuoteFromFields(config: LoanQuoteCardConfig, fields: Record<string, any> | undefined): LoanQuoteResult;
