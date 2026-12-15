<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Layouts from "./layouts.vue";
import Aside from "./aside.vue";
import { basicCodes, layoutsCodes, asideCodes } from "./codes";
import {
  containerPropRows,
  headerPropRows,
  footerPropRows,
  asidePropRows,
  mainPropRows,
  containerEventRows,
  containerSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Container 布局容器</h1>
    <p class="demo-intro">用于快速搭建页面骨架。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">含 Header/Footer 时自动纵向排列，否则横向。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="常见布局">常见页面布局</h2>
      <p class="demo-desc">
        可嵌套 <code>YpContainer</code> 组合顶栏、侧栏、主区、底栏。
      </p>
      <DemoBlock :codes="layoutsCodes"><Layouts /></DemoBlock>
      <h2 id="侧栏折叠">侧栏折叠</h2>
      <p class="demo-desc">
        <code>collapsible</code> + <code>v-model:collapsed</code>；可用
        <code>theme="dark"</code>
      </p>
      <DemoBlock :codes="asideCodes"><Aside /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="container-api">Container API</h2>
      <ApiTable title="Container Props" :rows="containerPropRows" />
      <ApiTable title="Header Props" :rows="headerPropRows" />
      <ApiTable title="Aside / Sider Props" :rows="asidePropRows" />
      <ApiTable title="Main / Content Props" :rows="mainPropRows" />
      <ApiTable title="Footer Props" :rows="footerPropRows" />
      <ApiTable title="Events" :rows="containerEventRows" />
      <ApiTable title="Slots" :rows="containerSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>后台管理、文档站等需要顶栏 / 侧栏 / 内容区骨架</li>
        <li>需要与 EP Container 类似的声明式嵌套布局</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>直接子节点应为 Header / Aside / Main / Footer / Container</li>
        <li>更复杂的响应式断点折叠可使用独立的 Layout / LayoutSider</li>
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
