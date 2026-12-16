# AgentPrismForm-Renderers

[![npm](https://img.shields.io/npm/v/%40agentprismform%2Frender-web?color=cb3837&label=npm)](https://www.npmjs.com/org/agentprismform) ![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg) ![Platforms: Vue 3 · React 18 · WeChat Miniapp](https://img.shields.io/badge/Platforms-Vue_3_%7C_React_18_%7C_Miniapp-0ea5e9.svg) ![6 Unified Skins](https://img.shields.io/badge/UI-6_Unified_Skins_%7C_Zero_UI_Deps-0f172a.svg)

> **Language**: **English** | [简体中文](./README.zh-CN.md)  
> **Official zero-dependency multi-platform UI reference renderers (Vue 3, React 18, WeChat Miniapp) for [`AgentPrismForm`](https://github.com/Wangjian-damon/AgentPrismForm) `FormSchema`.**  
> [Core Repo (`AgentPrismForm`)](https://github.com/Wangjian-damon/AgentPrismForm) · [Live Render Showcase](https://wangjian-damon.github.io/AgentPrismForm/playground/render.html?lang=en) · [Host Adapter Examples](./examples/)

## Design Philosophy

- **Pure schema-driven renderers, zero container lock-in**: Page routing, modals, drawers, and navigation shells belong to your host app. Every renderer mounts cleanly inside any parent container.
- **One package per platform**: Install only the single package matching your stack — internal state/task/UI layers resolve automatically.
- **Never locked in**: Override any single control via `customControls`, or consume `@agentprismform/core` + `@agentprismform/render` headlessly to drive Shadcn, AntD, Element Plus, TDesign, or Vant.

## Packages (6 Packages in This Repo)

### Direct Platform Packages (Install One)

| Package | Platform | Description |
|---|---|---|
| `@agentprismform/render-vue` | Vue 3 / H5 / WebView | One-package `<PrismForm>` renderer + `createFetchHostHandlers` (pulls internal deps automatically) |
| `@agentprismform/render-web` | React 18 / Web / WebView | One-package `<PrismForm>` renderer with full `en-US` / `zh-CN` i18n |
| `@agentprismform/render-miniapp` | WeChat Miniapp | Native WXML/WXSS renderer (24 controls, incremental `setData` diffing) |

### Shared Internal Layers (Installed Automatically)

| Package | Role |
|---|---|
| `@agentprismform/render` | Headless multi-platform render state, dynamic visibility, theme token bridge & `createFetchHostHandlers` |
| `@agentprismform/render-task` | Platform-agnostic external task routing contract (signature, map picker, verification, custom tasks) |
| `@agentprismform/render-ui` | Zero-dependency Vue 3 Modern UI kit (**6 unified skins**, EN/ZH i18n, X-keypad, Retina signature pad, 24 controls) |

## 5-Line Drop-In Quickstart

```bash
# React 18
npm install @agentprismform/render-web

# Vue 3
npm install @agentprismform/render-vue

# WeChat Miniapp
npm install @agentprismform/render-miniapp
```

```tsx
import { PrismForm, createFetchHostHandlers } from '@agentprismform/render-web'
import bundle from './form.bundle.json'

const handlers = createFetchHostHandlers({ smsUrl: '/api/sms', uploadUrl: '/api/upload' })
export default () => <PrismForm bundle={bundle} locale="en-US" hostHandlers={handlers} onSubmit={(data) => console.log(data)} />
```

See [`examples/`](./examples/) for complete Vue 3, React 18, WeChat Miniapp, and 100% Headless BYO-UI integration templates. Run `npm test` right after cloning to verify all 6 prebuilt renderer packages.

## License

MIT
