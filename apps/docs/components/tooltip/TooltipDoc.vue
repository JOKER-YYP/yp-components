<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Theme from "./theme.vue";
import Delay from "./delay.vue";
import { basicCodes, extraCodes, themeCodes, delayCodes } from "./codes";
import { tooltipPropRows, tooltipEventRows, tooltipSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Tooltip 文字提示</h1>
    <p class="demo-intro">鼠标悬停、聚焦或点击时展示的简短说明。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        <code>title</code> / <code>content</code> 与 <code>placement</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="触发方式">触发方式</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="主题与颜色">主题与颜色</h2>
      <p class="demo-note">
        <code>effect</code>、<code>color</code>、箭头开关。
      </p>
      <DemoBlock :codes="themeCodes"><Theme /></DemoBlock>
      <h2 id="延迟">延迟</h2>
      <p class="demo-note">
        <code>delay</code> / <code>duration</code>；秒级
        <code>mouseEnterDelay</code> 会自动换算。
      </p>
      <DemoBlock :codes="delayCodes"><Delay /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Tooltip Props" :rows="tooltipPropRows" />
      <ApiTable title="Tooltip Events" :rows="tooltipEventRows" />
      <ApiTable title="Tooltip Slots" :rows="tooltipSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="tooltip-api">Tooltip API</h2>
      <ApiTable title="Tooltip Props" :rows="tooltipPropRows" />
      <ApiTable title="Tooltip Events" :rows="tooltipEventRows" />
      <ApiTable title="Tooltip Slots" :rows="tooltipSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>控件含义不明确时补充说明</li>
        <li>不宜展示过长或复杂内容（复杂内容用 Popover）</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>内容：Ant·TD·<code>title</code> / <code>content</code></li>
        <li>
          展开：<code>open</code> / <code>visible</code> / <code>show</code>
        </li>
        <li>
          延迟：秒 / <code>show-after</code>·<code>hide-after</code> /
          <code>delay</code>·<code>duration</code>（ms）
        </li>
        <li>
          主题：<code>effect</code>（<code>dark</code> / <code>light</code>）
        </li>
        <li>颜色：<code>color</code></li>
        <li>
          箭头：<code>show-arrow</code> / <code>arrow</code> /
          <code>show-arrow</code>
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
