<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Vertical from "./vertical.vue";
import Size from "./size.vue";
import Align from "./align.vue";
import Wrap from "./wrap.vue";
import Separator from "./separator.vue";
import Fill from "./fill.vue";
import Compact from "./compact.vue";
import {
  basicCodes,
  verticalCodes,
  sizeCodes,
  alignCodes,
  wrapCodes,
  separatorCodes,
  fillCodes,
  compactCodes,
} from "./codes";
import { spacePropRows, spaceSlotRows, spaceCompactPropRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Space 间距</h1>
    <p class="demo-intro">设置组件之间的间距。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="垂直间距">垂直间距</h2>
      <p>可用 <code>direction="vertical"</code> 或 <code>vertical</code></p>
      <DemoBlock :codes="verticalCodes"><Vertical /></DemoBlock>
      <h2 id="间距大小">间距大小</h2>
      <p>
        预设 small / medium / large，也可传数字或
        <code>[horizontal, vertical]</code>
      </p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="对齐">对齐</h2>
      <DemoBlock :codes="alignCodes"><Align /></DemoBlock>
      <h2 id="自动换行">自动换行</h2>
      <p><code>wrap</code> / <code>breakLine</code>。</p>
      <DemoBlock :codes="wrapCodes"><Wrap /></DemoBlock>
      <h2 id="分隔符">分隔符</h2>
      <p>
        <code>separator</code> / <code>spacer</code> / <code>split</code>，或
        <code>#separator</code> 插槽。
      </p>
      <DemoBlock :codes="separatorCodes"><Separator /></DemoBlock>
      <h2 id="填充容器">填充容器</h2>
      <p><code>fill</code> + <code>fillRatio</code></p>
      <DemoBlock :codes="fillCodes"><Fill /></DemoBlock>
      <h2 id="紧凑布局">紧凑布局 Compact</h2>
      <p><code>Space.Compact</code>：合并相邻边框，适合输入框 + 按钮组合。</p>
      <DemoBlock :codes="compactCodes"><Compact /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="space-api">Space API</h2>
      <ApiTable title="Space Props" :rows="spacePropRows" />
      <ApiTable title="Space Slots" :rows="spaceSlotRows" />
      <ApiTable title="SpaceCompact Props" :rows="spaceCompactPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>行内 / 块级多个子元素需要统一间距</li>
        <li>
          与 Flex 相比：Space 会包裹子项，更适合等距排列；复杂布局优先 Flex
        </li>
        <li>表单控件需要贴合边框时，使用 SpaceCompact</li>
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
