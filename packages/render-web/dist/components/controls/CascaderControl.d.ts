import React from 'react';
interface ControlProps {
    item: any;
    field?: {
        value?: any;
        disabled?: boolean;
        showValue?: string;
    };
    onChange?: (value: any, eventType?: string) => void;
    formCore?: any;
}
/**
 * 级联选择控件 — TDesign Cell + 底部 Cascader 弹出层
 * 支持三层数据源与每级异步加载：
 * 1. 宿主 loadCascaderChildren / formCore._linkageFetcher（按级异步，支持加载态、缓存与重试）
 * 2. Schema 静态树 item.initOptions（支持静态与混合异步节点）
 * 3. props.dict === 'cn-regions' 时回退内置轻量省市区
 */
export default function CascaderControl({ item, field, onChange, formCore }: ControlProps): React.JSX.Element;
export {};
