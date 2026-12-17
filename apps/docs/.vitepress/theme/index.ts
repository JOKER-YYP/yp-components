import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import YpPlus from 'yp-plus'
// 保证文档始终带上组件样式（不依赖 yp-plus 入口是否拆出 CSS）
import 'yp-theme/index.css'
import DemoBlock from './components/DemoBlock.vue'
import ComponentTabs from './components/ComponentTabs.vue'
import ButtonPlayground from './components/ButtonPlayground.vue'
import './styles/custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(YpPlus)
    app.component('DemoBlock', DemoBlock)
    app.component('ComponentTabs', ComponentTabs)
    app.component('ButtonPlayground', ButtonPlayground)
  },
} satisfies Theme
