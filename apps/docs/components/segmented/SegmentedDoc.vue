<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Vertical from "./vertical.vue";
import Shape from "./shape.vue";
import Variant from "./variant.vue";
import Alias from "./alias.vue";
import {
  basicCodes,
  extraCodes,
  verticalCodes,
  shapeCodes,
  variantCodes,
  aliasCodes,
} from "./codes";
import {
  segmentedPropRows,
  segmentedEventRows,
  segmentedSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Segmented 分段控制器</h1>
    <p class="demo-intro">在多个选项间单选，适合视图切换。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">三种尺寸；滑动指示条跟随选中项。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="块级禁用">块级与禁用</h2>
      <p class="demo-desc">
        <code>block</code> 撑满父宽；支持单项 / 整体禁用。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="垂直圆角">垂直与圆角</h2>
      <p class="demo-desc">
        <code>vertical</code> / <code>direction</code> 纵向；
        <code>shape="round"</code> 胶囊形（Ant）。
      </p>
      <DemoBlock :codes="verticalCodes"><Vertical /></DemoBlock>
      <h2 id="圆角形">圆角形状</h2>
      <DemoBlock :codes="shapeCodes"><Shape /></DemoBlock>
      <h2 id="变体">变体</h2>
      <p class="demo-desc">
        <code>primary-filled</code> / <code>outline</code> 按钮单选视觉。
      </p>
      <DemoBlock :codes="variantCodes"><Variant /></DemoBlock>
      <h2 id="字段别名">字段别名</h2>
      <p class="demo-desc">
        <code>props</code>（或 <code>fieldNames</code>）自定义 options 字段。
      </p>
      <DemoBlock :codes="aliasCodes"><Alias /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="segmented-api">Segmented API</h2>
      <ApiTable title="Segmented Props" :rows="segmentedPropRows" />
      <ApiTable title="Segmented Events" :rows="segmentedEventRows" />
      <ApiTable title="Segmented Slots" :rows="segmentedSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>视图模式切换（列表 / 看板 / 日历）</li>
        <li>轻量、同级选项的单选（替代部分 Tabs）</li>
      </ul>
      <h2 id="对照">对照要点</h2>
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
  margin: 0.5rem 0 1rem;
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
}
</style>
