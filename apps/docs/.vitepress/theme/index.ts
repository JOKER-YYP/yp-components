import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import YpPlus from 'yp-plus'
// 开发态 yp-plus 走源码时，样式由 yp-plus → yp-theme/index.css 引入（见 vite alias）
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
