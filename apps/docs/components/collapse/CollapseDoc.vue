<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Borderless from "./borderless.vue";
import IconRight from "./icon-right.vue";
import Operations from "./operations.vue";
import Size from "./size.vue";
import {
  basicCodes,
  extraCodes,
  borderlessCodes,
  iconRightCodes,
  operationsCodes,
  sizeCodes,
} from "./codes";
import {
  collapsePropRows,
  collapseEventRows,
  collapsePanelPropRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Collapse 折叠面板</h1>
    <p class="demo-intro">
      可以将较多或较复杂的内容进行分组，分组内容区可以折叠展开或隐藏。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础折叠面板</h2>
      <p class="demo-desc">
        基础折叠面板，可自定义面板内容；支持嵌套与 <code>defaultExpandAll</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="手风琴">手风琴模式</h2>
      <p class="demo-desc">
        <code>accordion</code> / <code>expandMutex</code>：同一时间只展开一项。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="图标位置">可设置图标</h2>
      <p class="demo-desc">
        <code>expandIconPlacement</code> 控制左右；
        <code>expandOnRowClick=false</code> 时仅图标响应点击。
      </p>
      <DemoBlock :codes="iconRightCodes"><IconRight /></DemoBlock>
      <h2 id="右侧操作">右侧操作区域</h2>
      <p class="demo-desc">
        面板 <code>#extra</code> / <code>extra</code> /
        <code>headerRightContent</code> 放置操作区，点击不会触发展开。
      </p>
      <DemoBlock :codes="operationsCodes"><Operations /></DemoBlock>
      <h2 id="模式切换">不同模式</h2>
      <p class="demo-desc">
        <code>borderless</code> 无边框、<code>disabled</code> 全部禁用、
        <code>expandIcon</code> 控制箭头显隐；亦支持
        <code>displayDirective</code> / <code>destroyOnCollapse</code> /
        <code>beforeCollapse</code>
      </p>
      <DemoBlock :codes="borderlessCodes"><Borderless /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <p class="demo-desc">
        <code>size</code>：small / medium（middle） / large，
      </p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="collapse-api">Collapse API</h2>
      <ApiTable title="Collapse Props" :rows="collapsePropRows" />
      <ApiTable title="Collapse Events" :rows="collapseEventRows" />
      <ApiTable title="CollapsePanel Props" :rows="collapsePanelPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>FAQ、设置分组、详情分区等需要节省纵向空间的场景</li>
        <li>手风琴模式适合互斥阅读；多开模式适合对照多段内容</li>
      </ul>
      <h2 id="对照四库">对照四库</h2>
      <ul>
        <li>
          ✅ TD
          value·expandMutex·borderless·expandIconPlacement·expandOnRowClick·defaultExpandAll·destroyOnCollapse·headerRightContent
        </li>
        <li>
          ✅ Ant
          activeKey·accordion·bordered·ghost·size·collapsible·items·extra·destroyOnHidden·forceRender·start/end
        </li>
        <li>
          ✅ EP v-model·accordion·expand-icon-position·title·name·beforeCollapse
        </li>
        <li>
          ✅ Naive
          expanded-names·accordion·arrow-placement·display-directive·trigger-areas·item-header-click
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
.demo-desc {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
  line-height: 1.6;
}
</style>
