<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Gutter from "./gutter.vue";
import Offset from "./offset.vue";
import Order from "./order.vue";
import Align from "./align.vue";
import FlexDemo from "./flex.vue";
import Responsive from "./responsive.vue";
import {
  basicCodes,
  gutterCodes,
  offsetCodes,
  orderCodes,
  alignCodes,
  flexCodes,
  responsiveCodes,
} from "./codes";
import { rowPropRows, colPropRows, gridSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Grid 栅格</h1>
    <p class="demo-intro">
      采用 24 栅格系统进行布局，将区域进行 24 等分。演示结构对齐。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基本使用">基本使用</h2>
      <p>以 12 份示意等分（底层 24 栅格：单位 × 2 = span）。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="区块间隔">区块间隔</h2>
      <p>
        Row 的 <code>gutter</code> 可设数字、响应式对象或
        <code>[水平, 垂直]</code>
      </p>
      <DemoBlock :codes="gutterCodes"><Gutter /></DemoBlock>
      <h2 id="左右偏移">左右偏移</h2>
      <DemoBlock :codes="offsetCodes"><Offset /></DemoBlock>
      <h2 id="排序">排序</h2>
      <p>
        <code>order</code> 调整 flex 顺序；<code>push</code> /
        <code>pull</code> 进行列位移。
      </p>
      <DemoBlock :codes="orderCodes"><Order /></DemoBlock>
      <h2 id="对齐">对齐</h2>
      <DemoBlock :codes="alignCodes"><Align /></DemoBlock>
      <h2 id="flex-填充">Flex 填充</h2>
      <DemoBlock :codes="flexCodes"><FlexDemo /></DemoBlock>
      <h2 id="响应式布局">响应式布局</h2>
      <DemoBlock :codes="responsiveCodes"><Responsive /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="grid-api">Row / Col API</h2>
      <ApiTable title="Row Props" :rows="rowPropRows" />
      <ApiTable title="Col Props" :rows="colPropRows" />
      <ApiTable title="Slots" :rows="gridSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>页面分栏、表单多列、卡片栅格</li>
        <li>需要 24 列响应式排布时优先 Row/Col</li>
        <li>简单间距用 Space；更自由的弹性布局用 Flex</li>
      </ul>
      <h2 id="断点">断点</h2>
      <ul>
        <li>xs：默认</li>
        <li>sm ≥ 576px</li>
        <li>md ≥ 768px</li>
        <li>lg ≥ 992px</li>
        <li>xl ≥ 1200px</li>
        <li>xxl ≥ 1600px</li>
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
