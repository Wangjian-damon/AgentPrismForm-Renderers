/**
 * Task 注册表 — 23 种 taskType 的元数据
 * 对标 docs/form-schema-design.md §3.10.4
 */
import type { TaskHandlerMeta } from './types'

export const SUB_FORM_PAGE = '/pages/dynamic-form/sub-form'
export const WEBVIEW_PAGE = '/pages/forms/webview'

// ─── navigate 模式（7 个） ────────────────────────────────────

const navigateTasks: Record<string, TaskHandlerMeta> = {
  signature: {
    jumpMode: 'navigate',
    page: '/pages/forms/tasks/signature',
    callbackKey: 'signatureData',
    category: 'TASKS',
    uiCategory: 'native',
  },
  map: {
    jumpMode: 'navigate',
    page: '/pages/forms/tasks/map',
    callbackKey: 'selectMapItem',
    category: 'TASKS',
    uiCategory: 'native',
  },
  checkCard: {
    jumpMode: 'navigate',
    page: '/pages/forms/tasks/card-verify',
    callbackKey: 'checkCardData',
    category: 'TASKS',
    uiCategory: 'native',
  },
  wallet_bill: {
    jumpMode: 'navigate',
    page: '/pages/forms/tasks/wallet-bill',
    callbackKey: 'wxbillRecordId',
    category: 'TASKS',
    uiCategory: 'native',
  },
  signDoc: {
    jumpMode: 'navigate',
    page: '/pages/forms/tasks/sign-doc?needCallBack=1',
    callbackKey: 'hasSignDoc',
    category: 'TASKS',
    uiCategory: 'native',
  },
  auth_contract: {
    jumpMode: 'navigate',
    page: '/pages/forms/tasks/auth-contract',
    callbackKey: 'auth_contract',
    category: 'TASKS',
    uiCategory: 'native',
  },
  external_msg_auth: {
    jumpMode: 'navigate',
    callbackKey: 'xinge_auth_data',
    category: 'TASKS',
    uiCategory: 'native',
  },
}

// ─── subForm 模式（5 个） ─────────────────────────────────────

const subFormTasks: Record<string, TaskHandlerMeta> = {
  contact_info: {
    jumpMode: 'subForm',
    page: SUB_FORM_PAGE,
    callbackKey: 'contact_info',
    category: 'TASKS',
    uiCategory: 'subForm',
  },
  business_info: {
    jumpMode: 'subForm',
    page: SUB_FORM_PAGE,
    callbackKey: 'business_info',
    category: 'TASKS',
    uiCategory: 'subForm',
  },
  card_info_auth: {
    jumpMode: 'subForm',
    page: SUB_FORM_PAGE,
    callbackKey: 'card_info_auth',
    category: 'TASKS',
    uiCategory: 'subForm',
  },
  outside_authorize: {
    jumpMode: 'subForm',
    page: SUB_FORM_PAGE,
    callbackKey: 'outside_authorize',
    category: 'TASKS',
    uiCategory: 'subForm',
  },
  subForm: {
    jumpMode: 'subForm',
    page: SUB_FORM_PAGE,
    category: 'TASKS',
    uiCategory: 'subForm',
  },
}

// ─── webview 模式（4 个） ─────────────────────────────────────

const webviewTasks: Record<string, TaskHandlerMeta> = {
  taxLink: {
    jumpMode: 'webview',
    page: WEBVIEW_PAGE,
    callbackKey: 'taxHandleData',
    category: 'TASKS',
    uiCategory: 'h5',
  },
  external_paas_auth: {
    jumpMode: 'webview',
    page: WEBVIEW_PAGE,
    category: 'TASKS',
    uiCategory: 'h5',
  },
  provider_paas_auth: {
    jumpMode: 'webview',
    callbackKey: 'provider_paas_auth',
    category: 'TASKS',
    uiCategory: 'h5',
  },
  h5_jump: {
    jumpMode: 'webview',
    page: WEBVIEW_PAGE,
    category: 'TASKS',
    uiCategory: 'h5',
  },
}

// ─── inline 模式（6 个） ──────────────────────────────────────

const inlineTasks: Record<string, TaskHandlerMeta> = {
  business_agency: {
    jumpMode: 'inline',
    callbackKey: 'userAllotInfo',
    category: 'inline',
    uiCategory: 'api',
  },
  bank_bill_files: {
    jumpMode: 'inline',
    page: '/pages/forms/tasks/collect-files',
    callbackKey: 'collect_bill_data',
    category: 'TASKS',
    uiCategory: 'native',
  },
  tax_record_query: {
    jumpMode: 'inline',
    category: 'inline',
    uiCategory: 'api',
  },
  liveness_check: {
    jumpMode: 'inline',
    callbackKey: 'reCreditLiving',
    category: 'CUSTOMER_TASK',
    uiCategory: 'customer',
  },
  biometric_sign: {
    jumpMode: 'inline',
    callbackKey: 'creditApplyFaceSignResult',
    category: 'CUSTOMER_TASK',
    uiCategory: 'customer',
  },
  copy_auth_link: {
    jumpMode: 'inline',
    category: 'inline',
    uiCategory: 'inline',
  },
}

// ─── actionSheet 模式（1 个） ─────────────────────────────────

const actionSheetTasks: Record<string, TaskHandlerMeta> = {
  company_seal: {
    jumpMode: 'actionSheet',
    callbackKey: 'company_seal_info',
    actions: [
      { label: '拍摄', type: 'navigate', page: '/packageSub/pages/auth/companySeal/card-photo?cardType=font' },
      { label: '从手机相册中选择', type: 'chooseImage' },
    ],
    category: 'TASKS',
    uiCategory: 'api',
  },
}

// ─── 完整注册表 ────────────────────────────────────────────────

export const taskRegistry: Record<string, TaskHandlerMeta> = {
  ...navigateTasks,
  ...subFormTasks,
  ...webviewTasks,
  ...inlineTasks,
  ...actionSheetTasks,
}

/** 获取指定 taskType 的元数据 */
export function getTaskMeta(taskType: string): TaskHandlerMeta | undefined {
  return taskRegistry[taskType]
}

/** 判断是否为已知的 taskType */
export function isKnownTaskType(taskType: string): boolean {
  return taskType in taskRegistry
}
