<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Range from "./range.vue";
import Vertical from "./vertical.vue";
import Marks from "./marks.vue";
import Input from "./input.vue";
import {
  basicCodes,
  extraCodes,
  rangeCodes,
  verticalCodes,
  marksCodes,
  inputCodes,
} from "./codes";
import { sliderPropRows, sliderEventRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Slider 滑块</h1>
    <p class="demo-intro">在数值区间内通过拖动选取单值或区间； 常用。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="步长与间断点">步长与间断点</h2>
      <p class="demo-note">
        间断点（<code>show-stops</code>）建议配合较大 <code>step</code>（如
        10）使用； <code>step=1</code> 时过密会自动隐藏，避免铺满整条轨道。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="区间选择">区间选择</h2>
      <DemoBlock :codes="rangeCodes"><Range /></DemoBlock>
      <h2 id="垂直方向">垂直方向</h2>
      <DemoBlock :codes="verticalCodes"><Vertical /></DemoBlock>
      <h2 id="刻度标记">刻度标记</h2>
      <DemoBlock :codes="marksCodes"><Marks /></DemoBlock>
      <h2 id="输入框">输入框</h2>
      <DemoBlock :codes="inputCodes"><Input /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Slider Props" :rows="sliderPropRows" />
      <ApiTable title="Slider Events" :rows="sliderEventRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="slider-api">Slider 滑块 API</h2>
      <ApiTable title="Slider Props" :rows="sliderPropRows" />
      <ApiTable title="Slider Events" :rows="sliderEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要在连续或离散区间内快速选取数值</li>
        <li>需要双滑块选择区间（range）</li>
        <li>需要刻度、间断点、垂直布局或拖动结束回调</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          垂直：<code>vertical</code> / <code>layout</code> /
          <code>orientation</code>
        </li>
        <li>
          间断点：<code>show-stops</code> / <code>showStep</code> /
          <code>dots</code>
        </li>
        <li>
          提示：<code>show-tooltip</code> + <code>format-tooltip</code> /
          <code>tooltip</code> / <code>tooltip</code> / <code>label</code>
        </li>
        <li>
          结束回调：<code>change</code>（抬起）对齐为
          <code>changeEnd</code>；<code>afterChange</code>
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
