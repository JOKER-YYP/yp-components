<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Nested from "./nested.vue";
import Horizontal from "./horizontal.vue";
import Extra from "./extra.vue";
import { basicCodes, nestedCodes, horizontalCodes, extraCodes } from "./codes";
import {
  anchorPropRows,
  anchorItemRows,
  anchorEventRows,
  anchorSlotRows,
  anchorExposeRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Anchor 锚点</h1>
    <p class="demo-intro">页面内目录导航，滚动高亮与点击定位。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        配置 <code>items</code>；在演示滚动区内滚动或点击，自动高亮并平滑定位。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="多级锚点">多级锚点</h2>
      <p class="demo-desc">
        <code>items.children</code> 嵌套；水平模式不建议使用子级。
      </p>
      <DemoBlock :codes="nestedCodes"><Nested /></DemoBlock>
      <h2 id="水平模式">水平模式</h2>
      <p class="demo-desc">
        <code>direction="horizontal"</code> + <code>type="underline"</code>（Ant
        / EP）。
      </p>
      <DemoBlock :codes="horizontalCodes"><Horizontal /></DemoBlock>
      <h2 id="吸顶与块状">吸顶与块状</h2>
      <p class="demo-desc">
        <code>affix</code> 吸顶；<code>type="block"</code> +
        <code>showBackground</code>（Naive）。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="anchor-api">Anchor API</h2>
      <ApiTable title="Anchor Props" :rows="anchorPropRows" />
      <ApiTable title="AnchorItem" :rows="anchorItemRows" />
      <ApiTable title="Anchor Events" :rows="anchorEventRows" />
      <ApiTable title="Anchor Slots" :rows="anchorSlotRows" />
      <ApiTable title="Anchor Exposes" :rows="anchorExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>长文档、规范页、FAQ 的侧栏 / 顶栏目录</li>
        <li>局部滚动容器内的章节跳转</li>
      </ul>
      <h2 id="对照要点">对照要点</h2>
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
.demo-desc {
  margin: 0 0 12px;
  color: var(--yp-demo-muted, #5c6778);
  font-size: 14px;
}
</style>
