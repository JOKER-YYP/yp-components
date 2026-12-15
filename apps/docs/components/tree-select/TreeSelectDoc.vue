<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import TreeSelectPlayground from "../../.vitepress/theme/components/TreeSelectPlayground.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Multiple from "./multiple.vue";
import Checkable from "./checkable.vue";
import Async from "./async.vue";
import Line from "./line.vue";
import Filterable from "./filterable.vue";
import {
  basicCodes,
  clearCodes,
  multipleCodes,
  checkableCodes,
  asyncCodes,
  lineCodes,
  filterableCodes,
} from "./codes";
import { treeSelectPropRows, treeSelectEventRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>TreeSelect 树选择</h1>
    <p class="demo-intro">下拉树形选择； 常用。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <TreeSelectPlayground />
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="连接线">连接线</h2>
      <p class="demo-note">使用 <code>show-line</code> 属性显示树的连接线。</p>
      <DemoBlock :codes="lineCodes"><Line /></DemoBlock>
      <h2 id="可过滤">可过滤</h2>
      <p class="demo-note">
        <code>filterable</code
        >（<code>showSearch</code>）开启后可关键词过滤；多选时选中项以标签展示。
      </p>
      <DemoBlock :codes="filterableCodes"><Filterable /></DemoBlock>
      <h2 id="可清空与搜索">可清空与搜索</h2>
      <DemoBlock :codes="clearCodes"><Extra /></DemoBlock>
      <h2 id="多选">多选</h2>
      <DemoBlock :codes="multipleCodes"><Multiple /></DemoBlock>
      <h2 id="勾选">勾选</h2>
      <p class="demo-note">
        开启 checkable / treeCheckable 后支持父子级联勾选（可用 checkStrictly
        取消关联）。
      </p>
      <DemoBlock :codes="checkableCodes"><Checkable /></DemoBlock>
      <h2 id="异步加载">异步加载</h2>
      <p class="demo-note">
        展开未加载节点时拉取子节点。支持 <code>lazy</code> +
        <code>load</code>、<code>loadData</code>、<code>onLoad</code>
      </p>
      <DemoBlock :codes="asyncCodes"><Async /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="TreeSelect Props" :rows="treeSelectPropRows" />
      <ApiTable title="TreeSelect Events" :rows="treeSelectEventRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="tree-select-api">TreeSelect 树选择 API</h2>
      <ApiTable title="TreeSelect Props" :rows="treeSelectPropRows" />
      <ApiTable title="TreeSelect Events" :rows="treeSelectEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>选项具有层级结构，需要在树中选取</li>
        <li>需要多选、勾选级联或关键词过滤</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          数据：EP·<code>data</code> / <code>treeData</code> /
          <code>options</code>
        </li>
        <li>
          勾选：<code>show-checkbox</code> / <code>treeCheckable</code> /
          <code>checkable</code>
        </li>
        <li>搜索：EP·TD·<code>filterable</code> / <code>showSearch</code></li>
        <li>
          连接线：EP·<code>show-line</code> / <code>showLine</code> / 别名
          <code>treeLine</code>
        </li>
        <li>
          无边框：TD·<code>borderless</code> / <code>bordered=false</code>
        </li>
        <li>清空：EP·Naive·<code>clearable</code> / <code>allowClear</code></li>
        <li>
          展开：EP·<code>default-expand-all</code> /
          <code>treeDefaultExpandAll</code>
        </li>
        <li>
          异步：<code>lazy</code>+<code>load</code> / <code>loadData</code> /
          <code>onLoad</code>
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
.demo-note {
  margin: 0 0 12px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
</style>
