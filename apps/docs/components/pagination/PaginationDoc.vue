<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Simple from "./simple.vue";
import Size from "./size.vue";
import Background from "./background.vue";
import Hide from "./hide.vue";
import Disabled from "./disabled.vue";
import {
  basicCodes,
  extraCodes,
  simpleCodes,
  sizeCodes,
  backgroundCodes,
  hideCodes,
  disabledCodes,
} from "./codes";
import {
  paginationPropRows,
  paginationEventRows,
  paginationSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Pagination 分页</h1>
    <p class="demo-intro">数据量较大时分页浏览。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="完整配置">总数 / 每页条数 / 跳转</h2>
      <p class="demo-note">
        <code>showTotal</code
        >、<code>showSizeChanger</code>、<code>showQuickJumper</code>； 亦支持
        <code>showPageSize</code> / <code>showJumper</code>、<code
          >showSizePicker</code
        >
        / <code>itemCount</code>
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="简洁模式">简洁模式</h2>
      <DemoBlock :codes="simpleCodes"><Simple /></DemoBlock>
      <h2 id="尺寸与底色">尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="底色">带底色页码</h2>
      <p class="demo-note">
        <code>background</code>；可用 <code>pagerCount</code> /
        <code>pageSlot</code> / <code>showLessItems</code> 控制页码按钮数量。
      </p>
      <DemoBlock :codes="backgroundCodes"><Background /></DemoBlock>
      <h2 id="单页隐藏">仅一页时隐藏</h2>
      <DemoBlock :codes="hideCodes"><Hide /></DemoBlock>
      <h2 id="禁用">禁用</h2>
      <DemoBlock :codes="disabledCodes"><Disabled /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="pagination-api">Pagination API</h2>
      <ApiTable title="Pagination Props" :rows="paginationPropRows" />
      <ApiTable title="Pagination Slots" :rows="paginationSlotRows" />
      <ApiTable title="Pagination Events" :rows="paginationEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>表格、列表数据分页</li>
        <li>需要切换每页条数、快速跳转时打开对应开关</li>
        <li>空间紧张时用 <code>simple</code> / <code>theme="simple"</code></li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          当前页：<code>current-page</code>；<code>current</code>；<code
            >page</code
          >
        </li>
        <li>总数：Ant·EP·<code>total</code>；<code>item-count</code></li>
        <li>
          每页条数选择：<code>showSizeChanger</code>；<code>showPageSize</code>；<code
            >show-size-picker</code
          >
        </li>
        <li>跳转：<code>showQuickJumper</code>；<code>showJumper</code></li>
        <li>总数文案：<code>showTotal</code>；<code>totalContent</code></li>
        <li>简洁：Ant·<code>simple</code>；<code>theme="simple"</code></li>
        <li>
          页码数量：<code>pager-count</code>；<code>page-slot</code>；<code>showLessItems</code>；<code
            >maxPageBtn</code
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
.demo-note {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
