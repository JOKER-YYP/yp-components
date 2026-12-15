<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import SizeShape from "./size-shape.vue";
import Extra from "./extra.vue";
import Color from "./color.vue";
import { basicCodes, sizeShapeCodes, extraCodes, colorCodes } from "./codes";
import { tagPropRows, tagSlotRows, tagEventRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Tag 标签</h1>
    <p class="demo-intro">进行标记和分类的小标签。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">主题与变体</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="尺寸形状">尺寸与形状</h2>
      <DemoBlock :codes="sizeShapeCodes"><SizeShape /></DemoBlock>
      <h2 id="可关闭可选中">可关闭 / 可选中</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="颜色省略链接">自定义色 / 省略 / 链接</h2>
      <DemoBlock :codes="colorCodes"><Color /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="tag-api">Tag API</h2>
      <ApiTable title="Tag Props" :rows="tagPropRows" />
      <ApiTable title="Tag Slots" :rows="tagSlotRows" />
      <ApiTable title="Tag Events" :rows="tagEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>标记实体属性、筛选条件、状态展示</li>
        <li>需要可关闭、可选中或自定义色的标签组</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li>
          <code>type</code> ≡ <code>theme</code>；<code>error</code> ≡
          <code>danger</code>
        </li>
        <li>
          <code>effect</code>（EP）≡ <code>variant</code>；<code
            >plain/outlined</code
          >
          ≡ <code>outline</code>；<code>filled</code> ≡ <code>light</code>
        </li>
        <li>
          <code>round</code> ≡ <code>shape="round"</code>；React：<code
            >Tag.CheckableTag</code
          >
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
