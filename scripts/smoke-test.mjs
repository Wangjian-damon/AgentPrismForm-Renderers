#!/usr/bin/env node
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const requiredFiles = [
  'packages/render-task/dist/index.js',
  'packages/render-task/dist/index.mjs',
  'packages/render-task/dist/index.d.ts',
  'packages/render/dist/index.js',
  'packages/render/dist/index.mjs',
  'packages/render/dist/index.d.ts',
  'packages/render-ui/dist/index.mjs',
  'packages/render-ui/dist/index.cjs',
  'packages/render-ui/dist/style.css',
  'packages/render-ui/dist/index.d.ts',
  'packages/render-vue/dist/index.mjs',
  'packages/render-vue/dist/index.cjs',
  'packages/render-vue/dist/style.css',
  'packages/render-vue/dist/index.d.ts',
  'packages/render-web/dist/index.mjs',
  'packages/render-web/dist/index.cjs',
  'packages/render-web/dist/index.d.ts',
  'packages/render-miniapp/src/index.js',
  'examples/vue3-host-adapter/App.vue',
  'examples/react18-host-adapter/App.tsx',
  'examples/miniapp-host-adapter/pages/apply/index.js',
  'examples/custom-renderer-headless/HeadlessFormRenderer.tsx',
]
for (const rel of requiredFiles) {
  const full = path.join(root, rel)
  assert.ok(fs.existsSync(full), `Missing renderer artifact: ${rel}`)
  assert.ok(fs.statSync(full).size > 0, `Empty renderer artifact: ${rel}`)
}

const pkgs = ['render-task', 'render', 'render-ui', 'render-vue', 'render-web', 'render-miniapp']
for (const name of pkgs) {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'packages', name, 'package.json'), 'utf8'))
  assert.equal(pkg.name, `@agentprismform/${name}`)
  assert.equal(pkg.license, 'MIT')
  assert.ok(pkg.repository?.url?.includes('AgentPrismForm-Renderers.git'))
}

const vueCss = fs.readFileSync(path.join(root, 'packages/render-vue/dist/style.css'), 'utf8')
assert.ok(vueCss.includes("@import '@agentprismform/render-ui/style.css';"))

console.log('AgentPrismForm-Renderers smoke tests passed (6 packages + 4 host adapter examples).')
