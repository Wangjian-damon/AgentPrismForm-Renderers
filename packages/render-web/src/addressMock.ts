import type { OptionItem } from '@agentprismform/core'
import { createDefaultLinkageFetcher } from '@agentprismform/render'

export interface PreviewLinkageOption {
  adcode: string
  name: string
  brother?: PreviewLinkageOption[]
}

export type PreviewFetchLinkageFn = (
  params: {
    province_code: string
    city_code: string
    district_code: string
    town_code?: string
  },
  url: string,
) => Promise<{ data: PreviewLinkageOption[] | null }>

/**
 * createPreviewAddressFetcher（预览地址拉取）
 * 复用 @agentprismform/render 的轻量示意省市区（34 省级行政区 + 代表城市与重点区县）；
 * 若字段提供 initOptions 则优先使用字段静态树；data=null 表示层级结束。
 */
export function createPreviewAddressFetcher(options?: OptionItem[]): PreviewFetchLinkageFn {
  return createDefaultLinkageFetcher(options)
}
