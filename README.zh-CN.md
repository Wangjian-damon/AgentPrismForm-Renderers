# AgentPrismForm-Renderers（官方多端参考渲染器套件）

[![npm](https://img.shields.io/npm/v/%40agentprismform%2Frender-web?color=cb3837&label=npm)](https://www.npmjs.com/org/agentprismform) ![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg) ![多端支持: Vue 3 · React 18 · 微信小程序](https://img.shields.io/badge/%E5%A4%9A%E7%AB%AF%E6%94%AF%E6%8C%81-Vue_3_%7C_React_18_%7C_Miniapp-0ea5e9.svg) ![6套统一皮肤](https://img.shields.io/badge/UI-6%E5%A5%97%E7%BB%9F%E4%B8%80%E7%9A%AE%E8%82%A4_%7C_%E9%9B%B6UI%E4%BE%9D%E8%B5%96-0f172a.svg)

> **语言**：[English](./README.md) | **简体中文**  
> **面向 [`AgentPrismForm`](https://github.com/Wangjian-damon/AgentPrismForm) `FormSchema` 的官方零依赖多端 UI 参考渲染器套件（Vue 3 / React 18 / 微信小程序原生）。**  
> [核心主仓（`AgentPrismForm`）](https://github.com/Wangjian-damon/AgentPrismForm) · [多端渲染展台](https://wangjian-damon.github.io/AgentPrismForm/playground/render.html?lang=zh) · [宿主接入示例](./examples/README.zh-CN.md)

## 设计原则

- **容器归宿主，渲染器只管表单**：页面路由、弹窗、抽屉与导航壳由业务宿主自行掌控，渲染器保持纯净自适应嵌入。
- **每端只装 1 个包**：按目标工程安装单个端侧包即可，内部状态层、外跳任务契约与控件层自动解析。
- **绝不绑死 UI**：支持 `customControls` 按字段局部替换控件，也可直接基于 `@agentprismform/core` + `@agentprismform/render` 无头驱动自有组件库。

## 包含包清单（本仓共 6 个包）

### 端侧直接安装包（按目标任选 1 个）

| 包名 | 目标端 | 说明 |
|---|---|---|
| `@agentprismform/render-vue` | Vue 3 / H5 / App WebView | 单包开箱 `<PrismForm>` 渲染器与 `createFetchHostHandlers`（自动拉取内部依赖） |
| `@agentprismform/render-web` | React 18 / Web / WebView | 单包开箱 `<PrismForm>` 渲染器，完整中英双语 |
| `@agentprismform/render-miniapp` | 微信小程序 | 原生 WXML/WXSS 渲染器（24 种控件、增量 `setData` diff） |

### 内部共享层（自动作为依赖安装，无需手动安装）

| 包名 | 职责 |
|---|---|
| `@agentprismform/render` | 跨端无头渲染状态层、动态显隐分组、主题 Token 桥接与 `createFetchHostHandlers` |
| `@agentprismform/render-task` | 跨端外跳任务路由契约（电子签名、地图选点、实名核验与自定义任务） |
| `@agentprismform/render-ui` | 零依赖 Vue 3 Modern UI 套件（**6 套统一皮肤**、中英双语、带 X 软键盘、Retina 签名板、24 种控件） |

## 5 行代码开箱接入

```bash
# React 18
npm install @agentprismform/render-web

# Vue 3
npm install @agentprismform/render-vue

# 微信小程序
npm install @agentprismform/render-miniapp
```

```tsx
import { PrismForm, createFetchHostHandlers } from '@agentprismform/render-web'
import bundle from './form.bundle.json'

const handlers = createFetchHostHandlers({ smsUrl: '/api/sms', uploadUrl: '/api/upload' })
export default () => <PrismForm bundle={bundle} locale="zh-CN" hostHandlers={handlers} onSubmit={(data) => console.log(data)} />
```

完整 Vue 3 / React 18 / 微信小程序与 100% 无头自定义渲染接入代码请查看 [`examples/`](./examples/README.zh-CN.md)。克隆仓库后可直接运行 `npm test` 一键验证全部 6 个渲染器包产物。

## 开源协议

MIT
