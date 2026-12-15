<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Collapse from "./collapse.vue";
import Interactive from "./interactive.vue";
import {
  basicCodes,
  collapseCodes,
  extraCodes,
  interactiveCodes,
} from "./codes";
import {
  breadcrumbEventRows,
  breadcrumbItemPropRows,
  breadcrumbPropRows,
  breadcrumbSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Breadcrumb 面包屑</h1>
    <p class="demo-intro">显示当前页面在系统层级中的位置。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        <code>items</code>（Ant）与
        <code>options</code>（TD）等价；末项默认非链接。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="分隔符与图标">分隔符 / 图标 / 超长省略</h2>
      <p class="demo-desc">
        <code>separator</code>、<code>separatorIcon</code>（EP）、
        <code>maxItemWidth</code> / 项 <code>maxWidth</code>（TD）。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="折叠省略">带省略的面包屑</h2>
      <p class="demo-desc">
        <code>maxItems</code> + <code>itemsBeforeCollapse</code> /
        <code>itemsAfterCollapse</code>；点击 <code>···</code> 展开。
      </p>
      <DemoBlock :codes="collapseCodes"><Collapse /></DemoBlock>
      <h2 id="跳转点击">跳转 / 禁用 / 点击</h2>
      <p class="demo-desc">
        支持 <code>href</code>、<code>to</code>、<code>target</code>、
        <code>disabled</code> 与项级 <code>onClick</code> / 组件
        <code>@click</code>
      </p>
      <DemoBlock :codes="interactiveCodes"><Interactive /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="breadcrumb-api">Breadcrumb API</h2>
      <ApiTable title="Breadcrumb Props" :rows="breadcrumbPropRows" />
      <ApiTable title="BreadcrumbItem 字段" :rows="breadcrumbItemPropRows" />
      <ApiTable title="Breadcrumb Slots" :rows="breadcrumbSlotRows" />
      <ApiTable title="Breadcrumb Events" :rows="breadcrumbEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>系统超过两级层级，需要让用户了解当前位置</li>
        <li>需要快速返回任意上级页面</li>
        <li>路径很长时用 <code>maxItems</code> 折叠中间层级</li>
      </ul>
      <h2 id="对照四库">对照四库</h2>
      <ul>
        <li>
          ✅ TD
          options·separator·maxItemWidth·maxItems·collapse·disabled·icon·href/to
        </li>
        <li>✅ Ant items·separator·title/href/onClick</li>
        <li>✅ EP separator / separator-icon / to·replace</li>
        <li>✅ Naive separator</li>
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
.demo-desc {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, rgba(0, 0, 0, 0.6));
  font-size: 14px;
  line-height: 1.6;
}
.demo-desc code {
  font-size: 13px;
}
</style>
