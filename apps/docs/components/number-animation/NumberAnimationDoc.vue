<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Separator from "./separator.vue";
import Manual from "./manual.vue";
import TdAnimation from "./td-animation.vue";
import {
  basicCodes,
  separatorCodes,
  manualCodes,
  tdAnimationCodes,
} from "./codes";
import {
  numberAnimationPropRows,
  numberAnimationEventRows,
  numberAnimationExposeRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>NumberAnimation 数字动画</h1>
    <p class="demo-intro">数值过渡动画。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        <code>from</code> → <code>to</code>；<code>duration</code>
        单位为毫秒（默认 2000）。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="千分位与前后缀">千分位与前后缀</h2>
      <p class="demo-desc">
        <code>showSeparator</code> 或传入 <code>separator</code>；支持
        <code>prefix</code> / <code>suffix</code>
      </p>
      <DemoBlock :codes="separatorCodes"><Separator /></DemoBlock>
      <h2 id="手动播放">手动播放</h2>
      <p class="demo-desc">
        <code>:active="false"</code> 后调用 <code>play</code>，或切换
        <code>active</code>
      </p>
      <DemoBlock :codes="manualCodes"><Manual /></DemoBlock>
      <h2 id="td-写法">数字动画写法</h2>
      <p class="demo-desc">
        兼容 <code>animation</code> / <code>animationStart</code> /
        <code>value</code> / <code>decimalPlaces</code> / <code>start</code>
      </p>
      <DemoBlock :codes="tdAnimationCodes"><TdAnimation /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="number-animation-api">NumberAnimation API</h2>
      <ApiTable title="Props" :rows="numberAnimationPropRows" />
      <ApiTable title="Events" :rows="numberAnimationEventRows" />
      <ApiTable title="Exposes" :rows="numberAnimationExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>仪表盘、运营数据、资产金额等需要强调变化的数字</li>
        <li>进入视口或点击后播放一次过渡动画</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>
          <code>duration</code> 为<strong>毫秒</strong>（Naive /
          TD）；react-countup 文档常用秒，接入时请换算
        </li>
        <li>
          别名：<code>start/end</code>（CountUp）、<code>valueFrom/value</code>（TD）、
          <code>decimalPlaces/decimals</code>
        </li>
        <li>
          <code>animationStart</code> 仅在显式传入时生效，避免 Boolean 默认
          false 误关播放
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
