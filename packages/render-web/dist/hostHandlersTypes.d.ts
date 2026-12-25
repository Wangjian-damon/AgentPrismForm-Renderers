/**
 * Web 宿主注入契约类型（与 form-render-ui FormUiHostHandlers 对齐的子集）
 */
export interface FormWebUploadResult {
    url: string;
    name?: string;
}
export interface FormWebHostHandlers {
    /** 图片上传；未注入时仅本地 object URL 预览 */
    uploadFile?: (file: {
        path?: string;
        name?: string;
        size?: number;
        raw?: unknown;
    }, ctx: {
        item: any;
    }) => Promise<FormWebUploadResult>;
    /** 发送验证码；未注入时只跑倒计时 UI */
    sendVerifyCode?: (ctx: {
        item: any;
        mobile?: string;
    }) => Promise<void> | void;
    /** 外跳任务/签名启动；返回非 undefined 结果时回写 FormCore */
    launchTask?: (ctx: {
        key: string;
        taskType: string;
        taskCategory: string;
        item: any;
        field: any;
    }) => Promise<any> | any;
    /** 动态选择项加载；当 item.initOptions 为空时由宿主按字典拉取 */
    loadSelectOptions?: (ctx: {
        item: any;
    }) => Promise<Array<{
        code: string | number;
        name: string;
    }>> | Array<{
        code: string | number;
        name: string;
    }>;
    /** 远程联想搜索；未注入时继续使用 formCore.fetchApi */
    searchSuggest?: (query: string, ctx: {
        item: any;
    }) => Promise<Array<{
        code: string | number;
        name: string;
    }>> | Array<{
        code: string | number;
        name: string;
    }>;
    /** 地区/级联懒加载；未注入时继续使用 formCore._linkageFetcher */
    loadAddressChildren?: (parent: {
        value?: string | number;
        label?: string;
    } | null, ctx: {
        item: any;
        url: string;
        level: number;
        path: Array<{
            value: string | number;
            label: string;
        }>;
    }) => Promise<Array<{
        label: string;
        value: string;
        children?: any;
    }>>;
    /** 通用多级级联每级异步加载（parent=null 表示根级；返回空数组表示到达叶子） */
    loadCascaderChildren?: (parent: {
        value?: string | number;
        label?: string;
    } | null, ctx: {
        item: any;
        url: string;
        level: number;
        path: Array<{
            value: string | number;
            label: string;
        }>;
    }) => Promise<Array<{
        label: string;
        value: string;
        children?: any;
    }>>;
    /** 证照 OCR 识别钩子（供 credential-ocr-card 调用；未注入时仅提供手动填写） */
    recognizeCredentialOcr?: (ctx: {
        imagePath: string;
        groupKey?: string;
        presentation: any;
    }) => Promise<{
        name?: string;
        idcard?: string;
        expiry?: string | string[];
        isDemo?: boolean;
    }>;
    /** 借款实时试算钩子（供 loan-quote-card 优先异步调用；未注入时走内置参考纯函数） */
    calculateLoanQuote?: (ctx: {
        amount: number;
        termMonths: number;
        method: 'equal_pi' | 'equal_p' | 'interest_only';
        annualRate?: number;
    }) => Promise<{
        ok: boolean;
        monthlyPayment?: number;
        firstMonthPayment?: number;
        lastMonthPayment?: number;
        totalInterest?: number;
        totalPayment?: number;
        disclaimer?: string;
    }>;
}
