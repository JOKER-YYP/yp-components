<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import ExpandClick from "./expand-click.vue";
import TooltipDemo from "./tooltip.vue";
import {
  basicCodes,
  extraCodes,
  expandClickCodes,
  tooltipCodes,
} from "./codes";
import {
  ellipsisPropRows,
  ellipsisEventRows,
  ellipsisSlotRows,
  ellipsisExposeRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Ellipsis 文本省略</h1>
    <p class="demo-intro">单行/多行文本溢出省略。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        单行省略；可用 <code>maxWidth</code> 限制宽度。默认溢出时显示 Tooltip。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="多行省略">多行省略与展开</h2>
      <p class="demo-desc">
        <code>lines</code> / <code>lineClamp</code> 控制行数；
        <code>expandable</code> 显示展开/收起按钮。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="点击展开">点击文本展开</h2>
      <p class="demo-desc">
        <code>expandTrigger="click"</code>：点击文本切换展开，建议关闭 tooltip。
      </p>
      <DemoBlock :codes="expandClickCodes"><ExpandClick /></DemoBlock>
      <h2 id="tooltip">Tooltip</h2>
      <p class="demo-desc">
        <code>tooltip</code>（别名
        <code>tooltipOnOverflow</code>）默认开启，仅在真正截断时生效。
      </p>
      <DemoBlock :codes="tooltipCodes"><TooltipDemo /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="ellipsis-api">Ellipsis API</h2>
      <ApiTable title="Ellipsis Props" :rows="ellipsisPropRows" />
      <ApiTable title="Ellipsis Events" :rows="ellipsisEventRows" />
      <ApiTable title="Ellipsis Slots" :rows="ellipsisSlotRows" />
      <ApiTable title="Ellipsis Exposes" :rows="ellipsisExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>表格单元格、卡片摘要、列表标题等空间受限场景</li>
        <li>需要悬停查看全文或点击展开时</li>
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
  font-size: 14px;
  color: var(--yp-color-text-secondary, #5c6778);
  line-height: 1.6;
}
.demo-desc code {
  font-size: 13px;
}
</style>
