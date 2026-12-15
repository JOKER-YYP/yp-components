<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Checkable from "./checkable.vue";
import CheckStrictly from "./check-strictly.vue";
import ShowLine from "./show-line.vue";
import Filterable from "./filterable.vue";
import Accordion from "./accordion.vue";
import CustomField from "./custom-field.vue";
import Extra from "./extra.vue";
import Lazy from "./lazy.vue";
import Draggable from "./draggable.vue";
import Virtual from "./virtual.vue";
import {
  basicCodes,
  checkableCodes,
  checkStrictlyCodes,
  showLineCodes,
  filterableCodes,
  accordionCodes,
  customFieldCodes,
  extraCodes,
  lazyCodes,
  draggableCodes,
  virtualCodes,
} from "./codes";
import {
  treePropRows,
  treeEventRows,
  treeMethodRows,
  treeNodeRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Tree 树形控件</h1>
    <p class="demo-intro">多层次结构数据的展示与选择。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        <code>treeData</code> / <code>data</code> /
        <code>options</code> 传入层级数据；
        <code>default-expand-all</code> 默认展开。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="可勾选">可勾选</h2>
      <p class="demo-note">
        <code>checkable</code
        >（<code>show-checkbox</code>）；父子默认联动，半选态自动计算。
      </p>
      <DemoBlock :codes="checkableCodes"><Checkable /></DemoBlock>
      <h2 id="父子不联动">父子不联动</h2>
      <p class="demo-note">
        <code>check-strictly</code
        >（<code>cascade=false</code>）时勾选互不影响。
      </p>
      <DemoBlock :codes="checkStrictlyCodes"><CheckStrictly /></DemoBlock>
      <h2 id="连接线">连接线</h2>
      <p class="demo-note">
        <code>show-line</code>（<code>showLine</code> / <code>line</code> /
        <code>show-line</code>）。
      </p>
      <DemoBlock :codes="showLineCodes"><ShowLine /></DemoBlock>
      <h2 id="可过滤">可过滤</h2>
      <p class="demo-note">
        <code>pattern</code>，或 <code>filter</code> +
        <code>filter-node-method</code>；命中节点会保留祖先路径并自动展开。
      </p>
      <DemoBlock :codes="filterableCodes"><Filterable /></DemoBlock>
      <h2 id="手风琴">手风琴</h2>
      <p class="demo-note">同级仅展开一个节点（<code>accordion</code>）。</p>
      <DemoBlock :codes="accordionCodes"><Accordion /></DemoBlock>
      <h2 id="自定义字段">自定义字段</h2>
      <p class="demo-note">
        <code>fieldNames</code> / <code>props</code> / <code>keys</code> 映射
        key、label、children。
      </p>
      <DemoBlock :codes="customFieldCodes"><CustomField /></DemoBlock>
      <h2 id="节点铺满">节点铺满</h2>
      <p class="demo-note"><code>blockNode</code> 让标题区域占满剩余宽度。</p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="懒加载">懒加载</h2>
      <p class="demo-note">
        <code>lazy</code> + <code>load</code>（<code>loadData</code> /
        <code>onLoad</code>）；节点 <code>children: true</code> 或
        <code>isLeaf: false</code> 可触发异步加载。
      </p>
      <DemoBlock :codes="lazyCodes"><Lazy /></DemoBlock>
      <h2 id="拖拽排序">拖拽排序</h2>
      <p class="demo-note">
        <code>draggable</code>；<code>@drop</code> / <code>onDrop</code> 回传
        <code>newData</code>，支持 prev / inner / next 落点。
      </p>
      <DemoBlock :codes="draggableCodes"><Draggable /></DemoBlock>
      <h2 id="虚拟滚动">虚拟滚动</h2>
      <p class="demo-note">
        <code>virtual</code> +
        <code>height</code
        >（<code>virtual-scroll</code>）；大数据量只渲染可视行。
      </p>
      <DemoBlock :codes="virtualCodes"><Virtual /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="tree-api">Tree API</h2>
      <ApiTable title="Tree Props" :rows="treePropRows" />
      <ApiTable title="Tree Events" :rows="treeEventRows" />
      <ApiTable title="Tree Methods" :rows="treeMethodRows" />
      <ApiTable title="TreeDataNode" :rows="treeNodeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>文件夹、组织架构、权限点等层级数据</li>
        <li>需要展开/折叠、单选/多选或勾选联动</li>
        <li>需要连接线、过滤、手风琴、懒加载、拖拽或虚拟滚动</li>
      </ul>
      <h2 id="别名">别名</h2>
      <ul>
        <li>
          数据：<code>data</code> · <code>treeData</code> · <code>options</code>
        </li>
        <li>勾选：<code>show-checkbox</code> · 通用 <code>checkable</code></li>
        <li>级联：<code>checkStrictly</code> · <code>cascade</code></li>
        <li>
          连线：<code>showLine</code> · <code>line</code> ·
          <code>show-line</code>
        </li>
        <li>
          懒加载：<code>lazy</code>+<code>load</code> · <code>loadData</code> ·
          <code>load</code> · <code>onLoad</code>
        </li>
        <li>拖拽：<code>draggable</code></li>
        <li>
          虚拟：<code>height</code>/<code>virtual</code> ·
          <code>scroll.virtual</code> · <code>virtual-scroll</code>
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
  margin: 0.5rem 0 1rem;
  font-size: 14px;
  color: var(--yp-color-text-secondary);
}
</style>
