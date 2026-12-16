import type { OptionItem } from '@agentprismform/core';
import type { FetchLinkageFn } from './types';
export interface RegionOption {
    code: string;
    name: string;
    child?: RegionOption[];
}
export interface CascadeTreeNode {
    label: string;
    value: string;
    children?: CascadeTreeNode[] | true;
}
/** 台湾一级截断；港澳二级截断 */
export declare const REGION_LEVEL_CAP: Record<string, number>;
/**
 * 轻量示意中国省市区（覆盖全国 34 个省级行政区 + 代表城市与重点区县）。
 * 仅作零配置默认兜底，宿主注入 loadAddressChildren / _linkageFetcher 或配置 initOptions 后自动覆盖。
 */
export declare const DEFAULT_CN_REGIONS: RegionOption[];
export declare function toCascadeTreeOptions(nodes: Array<{
    code?: string | number;
    value?: string | number;
    name?: string;
    label?: string;
    child?: any[];
    children?: any[];
}>): CascadeTreeNode[];
/**
 * 基于轻量省市区（或自定义 OptionItem 树）构造标准按级异步 FetchLinkageFn。
 * 仅供未注入宿主接口时的默认示意兜底；data=null 表示已达叶子层级。
 */
export declare function createDefaultLinkageFetcher(options?: Array<RegionOption | OptionItem>, delayMs?: number): FetchLinkageFn;
