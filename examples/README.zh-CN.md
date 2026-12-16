# AgentPrismForm-Renderers 多端宿主接入示例

> **语言**：[English](./README.md) | **简体中文**

消费 [`AgentPrismForm`](https://github.com/Wangjian-damon/AgentPrismForm) 生成的 `FormSchema` / `form.bundle.json` 的官方多端接入样板：

| 示例目录 | 适用场景 | 安装包 |
|---|---|---|
| [`vue3-host-adapter/`](./vue3-host-adapter/README.zh-CN.md) | 嵌入现有 Vue 3 / H5 / App WebView 项目，接管短信、上传、地图、中英双语与 `customControls` | `@agentprismform/render-vue` |
| [`react18-host-adapter/`](./react18-host-adapter/README.zh-CN.md) | 嵌入现有 React 18 / Next.js / Vite Web 应用（支持 `customControls` 与 `renderControl` 局部换件） | `@agentprismform/render-web` |
| [`miniapp-host-adapter/`](./miniapp-host-adapter/README.zh-CN.md) | 嵌入原生微信小程序，接管 `wx.uploadFile` 与 `wx.chooseLocation` | `@agentprismform/render-miniapp` |
| [`custom-renderer-headless/`](./custom-renderer-headless/README.zh-CN.md) | **自定义渲染器（BYO-UI）**：仅用无头 `@agentprismform/core` + `@agentprismform/render` 对接自有组件库，或按 `key`/`type` 局部换件 | `@agentprismform/core` + `@agentprismform/render` |
