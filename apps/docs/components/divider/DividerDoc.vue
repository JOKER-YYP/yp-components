<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import TextDemo from "./text.vue";
import Variant from "./variant.vue";
import Vertical from "./vertical.vue";
import Size from "./size.vue";
import {
  basicCodes,
  textCodes,
  variantCodes,
  verticalCodes,
  sizeCodes,
} from "./codes";
import { dividerPropRows, dividerSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Divider 分割线</h1>
    <p class="demo-intro">区隔内容的分割线。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="带文字">带文字</h2>
      <p>
        支持 <code>contentPosition</code> / <code>titlePlacement</code> /
        <code>align</code>； <code>plain</code> 使用正文弱样式。
      </p>
      <DemoBlock :codes="textCodes"><TextDemo /></DemoBlock>
      <h2 id="线型">线型</h2>
      <p>
        <code>dashed</code
        >、<code>borderStyle</code>（Element）、<code>variant</code>（Ant）。
      </p>
      <DemoBlock :codes="variantCodes"><Variant /></DemoBlock>
      <h2 id="垂直分割线">垂直分割线</h2>
      <p>
        可用 <code>direction="vertical"</code>、<code>vertical</code>、<code
          >layout="vertical"</code
        >
        等。
      </p>
      <DemoBlock :codes="verticalCodes"><Vertical /></DemoBlock>
      <h2 id="间距">间距</h2>
      <p>
        <code>size</code> 控制外边距；<code>orientationMargin</code>
        控制标题相对端点距离。
      </p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="divider-api">Divider API</h2>
      <ApiTable title="Divider Props" :rows="dividerPropRows" />
      <ApiTable title="Divider Slots" :rows="dividerSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>对不同章节的文本段落进行分割</li>
        <li>对行内文字 / 链接进行分割（垂直分割线）</li>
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
