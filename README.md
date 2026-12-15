# my-components

跨框架组件库 Monorepo。对外三套独立 npm 包（安装体验对齐 Element / Ant Design）：

| 包名 | 框架 | 安装 | 对标 |
|------|------|------|------|
| `yp-ui` | Vue 2.7 | `npm i yp-ui` | element-ui |
| `yp-plus` | Vue 3 | `npm i yp-plus` | element-plus |
| `yp-react` | React 18 | `npm i yp-react` | antd |

规划文档见 [docs/规划方案.md](./docs/规划方案.md)。

## 开发

```bash
pnpm install
pnpm build
pnpm dev        # 文档演示站 http://localhost:5170
pnpm dev:vue2   # http://localhost:5172
pnpm dev:vue3   # http://localhost:5173
pnpm dev:react  # http://localhost:5174
```

## 仓库结构

```
packages/
  yp-tokens / yp-theme / yp-shared   # 共享基建
  yp-ui / yp-plus / yp-react         # 对外 UI 包
apps/
  docs                               # Element 风格文档演示站
  playground-vue2 / vue3 / react     # 各端演示
```
