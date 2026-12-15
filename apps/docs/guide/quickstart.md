# 快速开始

## 完整引入（推荐起步）

### Vue 3

```ts
import { createApp } from 'vue'
import YpPlus from 'yp-plus'
import 'yp-plus/dist/index.css'
import App from './App.vue'

createApp(App).use(YpPlus).mount('#app')
```

```vue
<template>
  <YpButton type="primary">按钮</YpButton>
</template>
```

### Vue 2

```js
import Vue from 'vue'
import YpUI from 'yp-ui'
import 'yp-ui/dist/index.css'

Vue.use(YpUI)
```

### React

```tsx
import { Button } from 'yp-react'
import 'yp-react/dist/index.css'

export function App() {
  return <Button type="primary">按钮</Button>
}
```

## 下一步

打开 [Button 按钮](/component/button) 查看 Element 风格的交互演示与三端源码。
