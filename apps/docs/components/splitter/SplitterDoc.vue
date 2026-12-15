<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Vertical from "./vertical.vue";
import Panels from "./panels.vue";
import Collapsible from "./collapsible.vue";
import Lazy from "./lazy.vue";
import {
  basicCodes,
  verticalCodes,
  panelsCodes,
  collapsibleCodes,
  lazyCodes,
} from "./codes";
import {
  splitterPropRows,
  splitterPanelPropRows,
  splitterEventRows,
  splitterMethodRows,
  splitterSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Splitter 分隔面板</h1>
    <p class="demo-intro">可拖拽调整多区域布局。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        双面板可用 <code>#first</code> / <code>#second</code>（或
        <code>#1</code> / <code>#2</code>）。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="垂直布局">垂直布局</h2>
      <p class="demo-desc">
        <code>layout="vertical"</code>（也可用 <code>direction</code> /
        <code>orientation</code>）。
      </p>
      <DemoBlock :codes="verticalCodes"><Vertical /></DemoBlock>
      <h2 id="多面板">多面板</h2>
      <p class="demo-desc">
        使用 <code>YpSplitterPanel</code> 组合多个区域，支持 <code>min</code> /
        <code>max</code>
      </p>
      <DemoBlock :codes="panelsCodes"><Panels /></DemoBlock>
      <h2 id="可折叠">可折叠</h2>
      <p class="demo-desc">
        <code>collapsible</code> 后悬停分隔条可快速折叠 / 展开。
      </p>
      <DemoBlock :codes="collapsibleCodes"><Collapsible /></DemoBlock>
      <h2 id="延迟更新">延迟更新</h2>
      <p class="demo-desc">
        <code>lazy</code> 拖拽过程中显示指示线，松手后再更新面板尺寸。
      </p>
      <DemoBlock :codes="lazyCodes"><Lazy /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="splitter-api">Splitter API</h2>
      <ApiTable title="Splitter Props" :rows="splitterPropRows" />
      <ApiTable title="SplitterPanel Props" :rows="splitterPanelPropRows" />
      <ApiTable title="Events" :rows="splitterEventRows" />
      <ApiTable title="Methods" :rows="splitterMethodRows" />
      <ApiTable title="Slots" :rows="splitterSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>编辑区 + 预览、主从布局、多栏工作台</li>
        <li>需要限制最小/最大尺寸，或快速折叠某一侧</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>多面板模式请使用 <code>YpSplitterPanel</code> 作为直接子节点</li>
        <li>双面板模式</li>
      </ul>
    </div>
  </div>
</template>
