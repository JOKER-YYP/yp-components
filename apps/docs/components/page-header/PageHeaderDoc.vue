<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Content from "./content.vue";
import Breadcrumb from "./breadcrumb.vue";
import { basicCodes, extraCodes, contentCodes, breadcrumbCodes } from "./codes";
import {
  pageHeaderPropRows,
  pageHeaderEventRows,
  pageHeaderSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>PageHeader 页头</h1>
    <p class="demo-intro">页头用于突出页面主题、展示关键信息与操作。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">标准页头，含返回、标题与副标题。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="操作区">操作区</h2>
      <p class="demo-desc"><code>#extra</code> 放置页面级操作按钮。</p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="面包屑">面包屑</h2>
      <p class="demo-desc"><code>#breadcrumb</code> 适合更深层级页面。</p>
      <DemoBlock :codes="breadcrumbCodes"><Breadcrumb /></DemoBlock>
      <h2 id="内容与页脚">内容与页脚</h2>
      <p class="demo-desc">
        默认插槽为内容区，<code>#footer</code> 常用于 Tabs。
      </p>
      <DemoBlock :codes="contentCodes"><Content /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="page-header-api">PageHeader API</h2>
      <ApiTable title="Props" :rows="pageHeaderPropRows" />
      <ApiTable title="Events" :rows="pageHeaderEventRows" />
      <ApiTable title="Slots" :rows="pageHeaderSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>详情页、设置页等需要明确页面主题与返回导航</li>
        <li>需要在标题行放置操作按钮、标签或摘要信息</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>
          监听 <code>@back</code> 或设置
          <code>back</code> 才会显示返回按钮；<code>backIcon=false</code> 可隐藏
        </li>
        <li>
          <code>content</code> 对应本库标题；返回文案可用
          <code>backText</code> / 同时传 <code>title</code>+<code>content</code>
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
