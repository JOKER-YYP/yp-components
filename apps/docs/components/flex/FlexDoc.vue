<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Vertical from "./vertical.vue";
import Align from "./align.vue";
import Gap from "./gap.vue";
import Wrap from "./wrap.vue";
import Inline from "./inline.vue";
import Reverse from "./reverse.vue";
import ComponentDemo from "./component.vue";
import {
  basicCodes,
  verticalCodes,
  alignCodes,
  gapCodes,
  wrapCodes,
  inlineCodes,
  reverseCodes,
  componentCodes,
} from "./codes";
import { flexPropRows, flexSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Flex 弹性布局</h1>
    <p class="demo-intro">基于 CSS Flexbox 的布局容器，不包裹子节点。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="垂直布局">垂直布局</h2>
      <p><code>vertical</code> 或 <code>orientation="vertical"</code></p>
      <DemoBlock :codes="verticalCodes"><Vertical /></DemoBlock>
      <h2 id="对齐方式">对齐方式</h2>
      <p>
        支持短名（<code>between</code>）与 CSS
        原值（<code>space-between</code>）。
      </p>
      <DemoBlock :codes="alignCodes"><Align /></DemoBlock>
      <h2 id="间距">间距 gap / size</h2>
      <p>
        <code>gap</code>（含 middle）与 <code>size</code>；数组为
        <code>[horizontal, vertical]</code>
      </p>
      <DemoBlock :codes="gapCodes"><Gap /></DemoBlock>
      <h2 id="自动换行">自动换行</h2>
      <p>默认不换行；需要换行时设 <code>wrap</code></p>
      <DemoBlock :codes="wrapCodes"><Wrap /></DemoBlock>
      <h2 id="行内布局">行内布局</h2>
      <p><code>inline</code> → <code>inline-flex</code></p>
      <DemoBlock :codes="inlineCodes"><Inline /></DemoBlock>
      <h2 id="反转">反转</h2>
      <p><code>reverse</code></p>
      <DemoBlock :codes="reverseCodes"><Reverse /></DemoBlock>
      <h2 id="自定义标签">自定义标签</h2>
      <p><code>component</code> / <code>tag</code></p>
      <DemoBlock :codes="componentCodes"><ComponentDemo /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="flex-api">Flex API</h2>
      <ApiTable title="Flex Props" :rows="flexPropRows" />
      <ApiTable title="Flex Slots" :rows="flexSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要控制主轴 / 交叉轴对齐、换行、间距的块级布局</li>
        <li>
          与 Space 相比：Flex 不包裹子节点，更适合复杂布局；等距行内排列可用
          Space
        </li>
        <li>栅格场景优先 Row / Col；简单间距优先 Space</li>
      </ul>
      <h2 id="默认行为">默认行为</h2>
      <ul>
        <li>水平模式交叉轴默认向上对齐（align-items: flex-start）</li>
        <li>垂直模式交叉轴默认拉伸（align-items: stretch）</li>
        <li>默认不换行；习惯换行时可显式 <code>wrap</code></li>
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
