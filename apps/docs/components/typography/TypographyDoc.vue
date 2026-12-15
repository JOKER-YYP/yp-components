<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Ellipsis from "./ellipsis.vue";
import Interactive from "./interactive.vue";
import {
  basicCodes,
  extraCodes,
  ellipsisCodes,
  interactiveCodes,
} from "./codes";
import { titlePropRows, textPropRows, linkPropRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Typography 排版</h1>
    <p class="demo-intro">
      文本的基本格式，包含 Typography / Title / Text / Paragraph / Link。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="标题">标题 Title</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="文本样式">文本样式</h2>
      <p>类型色、装饰、尺寸（EP）、深度（Naive）、keyboard（Ant/TD）。</p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="省略">省略 Ellipsis</h2>
      <p>
        支持 <code>ellipsis</code>（Ant/TD）、<code>truncated</code> /
        <code>line-clamp</code>（EP），以及多行展开收起。
      </p>
      <DemoBlock :codes="ellipsisCodes"><Ellipsis /></DemoBlock>
      <h2 id="可复制可编辑">可复制 / 可编辑</h2>
      <DemoBlock :codes="interactiveCodes"><Interactive /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="typography-api">Typography API</h2>
      <ApiTable title="Title Props" :rows="titlePropRows" />
      <ApiTable title="Text / Paragraph Props" :rows="textPropRows" />
      <ApiTable title="Link Props" :rows="linkPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>页面标题、说明文案、内联链接与长文省略</li>
        <li>需要统一字色、语义样式或可复制 / 可编辑文本时</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li>主名：Title / Text / Paragraph / Link；容器 Typography</li>
        <li>
          别名：<code>theme</code> ≡ <code>type</code>；<code>delete</code> ≡
          <code>deleted</code>；<code>error</code> ≡ <code>danger</code>
        </li>
        <li>
          React：<code>Typography.Title</code> / <code>Typography.Text</code> 等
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
