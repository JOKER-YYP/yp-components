<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Sider from "./sider.vue";
import TopSider from "./top-sider.vue";
import Collapse from "./collapse.vue";
import Custom from "./custom.vue";
import {
  basicCodes,
  siderCodes,
  topSiderCodes,
  collapseCodes,
  customCodes,
} from "./codes";
import {
  layoutPropRows,
  headerPropRows,
  footerPropRows,
  contentPropRows,
  siderPropRows,
  siderEventRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Layout 布局</h1>
    <p class="demo-intro">
      页面级框架布局，包含 Header / Sider（Aside）/ Content / Footer。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p>
        常见页面框架：上-中-下、顶栏+侧栏、侧栏在右、侧栏贯通整高（样式
        Layout）。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="侧边导航">侧边导航</h2>
      <DemoBlock :codes="siderCodes"><Sider /></DemoBlock>
      <h2 id="顶部侧边导航">顶部 + 侧边</h2>
      <DemoBlock :codes="topSiderCodes"><TopSider /></DemoBlock>
      <h2 id="顶部导航布局">顶部导航布局</h2>
      <p>
        主要包含顶部区域、内容区域。横向空间展示效率高，适合操作集中在内容区的页面。
      </p>
      <DemoBlock :codes="customCodes"><Custom /></DemoBlock>
      <h2 id="侧边导航布局">侧边导航布局</h2>
      <p>
        主要包含侧边导航、内容区域。页面切换效率高，适合导航层级较深的场景。侧栏支持
        <code>collapsible</code> / <code>v-model:collapsed</code>
      </p>
      <DemoBlock :codes="collapseCodes"><Collapse /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="layout-api">Layout API</h2>
      <ApiTable title="Layout Props" :rows="layoutPropRows" />
      <ApiTable title="Header Props" :rows="headerPropRows" />
      <ApiTable title="Footer Props" :rows="footerPropRows" />
      <ApiTable title="Content Props" :rows="contentPropRows" />
      <ApiTable title="Sider / Aside Props" :rows="siderPropRows" />
      <ApiTable title="Sider Events" :rows="siderEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>中后台整体框架：顶栏、侧栏、内容区、底栏</li>
        <li>需要可折叠 / 响应式侧栏时用 LayoutSider</li>
        <li>风格容器命名请用 Container 组件</li>
      </ul>
      <h2 id="命名">命名</h2>
      <ul>
        <li>主名：LayoutHeader / LayoutSider / LayoutContent / LayoutFooter</li>
        <li>别名：LayoutAside ≡ LayoutSider</li>
        <li>
          React：<code>Layout.Header</code> / <code>Layout.Sider</code> 等
        </li>
      </ul>
    </div>
  </div>
</template>
<style scoped>
.component-doc :deep(h1) {
  margin-top: 0;
}
.component-doc :deep(h2) {
  margin-top: 2rem;
  border-top: 0;
}
</style>
