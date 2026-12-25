/**
 * Web 端复合语义卡片与贷款参考试算 helper（零外部依赖，与 form-render-ui/src/contracts/compound-cards.ts 语义一致）
 */
export type WebLoanRepayMethod = 'equal_pi' | 'equal_p' | 'interest_only';
export declare const WEB_LOAN_QUOTE_DISCLAIMER = "\u53C2\u8003\u8BD5\u7B97\uFF0C\u4EE5\u5B9E\u9645\u5BA1\u6279\u4E3A\u51C6";
export declare const WEB_DEFAULT_ANNUAL_RATE = 0.06;
export declare function resolveWebGroupPresentation(group: any): any | null;
export declare function computeWebLoanQuotePreview(input: {
    amount: number;
    termMonths: number;
    annualRate?: number;
    method: WebLoanRepayMethod;
}): {
    ok: boolean;
    disclaimer: string;
    method?: undefined;
    principal?: undefined;
    termMonths?: undefined;
    annualRate?: undefined;
    monthlyPayment?: undefined;
    firstMonthPayment?: undefined;
    lastMonthPayment?: undefined;
    totalInterest?: undefined;
    totalPayment?: undefined;
} | {
    ok: boolean;
    method: "equal_pi";
    principal: number;
    termMonths: number;
    annualRate: number;
    monthlyPayment: number;
    firstMonthPayment: number;
    lastMonthPayment: number;
    totalInterest: number;
    totalPayment: number;
    disclaimer: string;
} | {
    ok: boolean;
    method: "equal_p";
    principal: number;
    termMonths: number;
    annualRate: number;
    monthlyPayment: number;
    firstMonthPayment: number;
    lastMonthPayment: number;
    totalInterest: number;
    totalPayment: number;
    disclaimer: string;
} | {
    ok: boolean;
    method: "interest_only";
    principal: number;
    termMonths: number;
    annualRate: number;
    monthlyPayment: number;
    firstMonthPayment: number;
    lastMonthPayment: number;
    totalInterest: number;
    totalPayment: number;
    disclaimer: string;
};
export declare function resolveWebLoanQuoteFromFields(config: any, fields: Record<string, any> | undefined): {
    ok: boolean;
    disclaimer: string;
    method?: undefined;
    principal?: undefined;
    termMonths?: undefined;
    annualRate?: undefined;
    monthlyPayment?: undefined;
    firstMonthPayment?: undefined;
    lastMonthPayment?: undefined;
    totalInterest?: undefined;
    totalPayment?: undefined;
} | {
    ok: boolean;
    method: "equal_pi";
    principal: number;
    termMonths: number;
    annualRate: number;
    monthlyPayment: number;
    firstMonthPayment: number;
    lastMonthPayment: number;
    totalInterest: number;
    totalPayment: number;
    disclaimer: string;
} | {
    ok: boolean;
    method: "equal_p";
    principal: number;
    termMonths: number;
    annualRate: number;
    monthlyPayment: number;
    firstMonthPayment: number;
    lastMonthPayment: number;
    totalInterest: number;
    totalPayment: number;
    disclaimer: string;
} | {
    ok: boolean;
    method: "interest_only";
    principal: number;
    termMonths: number;
    annualRate: number;
    monthlyPayment: number;
    firstMonthPayment: number;
    lastMonthPayment: number;
    totalInterest: number;
    totalPayment: number;
    disclaimer: string;
};
