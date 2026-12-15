# 安装

按业务框架只安装对应的一套包，与 Element / Ant Design 的安装心智一致。

## yp-ui（Vue 2）

```bash
npm install yp-ui
```

```js
import Vue from 'vue'
import YpUI from 'yp-ui'
import 'yp-ui/dist/index.css'

Vue.use(YpUI)
```

## yp-plus（Vue 3）

```bash
npm install yp-plus
```

```ts
import { createApp } from 'vue'
import YpPlus from 'yp-plus'
import 'yp-plus/dist/index.css'
import App from './App.vue'

createApp(App).use(YpPlus).mount('#app')
```

## yp-react（React）

```bash
npm install yp-react
```

```tsx
import { Button } from 'yp-react'
import 'yp-react/dist/index.css'
```

## 说明

- `vue` / `react` / `react-dom` 为 peerDependencies，需由业务项目自行安装。
- 主题样式会随 UI 包一起带入，一般无需再单独安装 `yp-theme`。
