<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Unit from "./unit.vue";
import Trend from "./trend.vue";
import Prefix from "./prefix.vue";
import Color from "./color.vue";
import Animation from "./animation.vue";
import Extra from "./extra.vue";
import Countdown from "./countdown.vue";
import {
  basicCodes,
  unitCodes,
  trendCodes,
  prefixCodes,
  colorCodes,
  animationCodes,
  extraCodes,
  countdownCodes,
} from "./codes";
import {
  statisticPropRows,
  statisticSlotRows,
  statisticExposeRows,
  countdownPropRows,
  countdownEventRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Statistic 统计数值</h1>
    <p class="demo-intro">突出展示统计数字。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础">基础</h2>
      <p class="demo-desc">
        <code>title</code> / <code>label</code>；支持 <code>loading</code>、
        <code>tabularNums</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="单位与趋势">单位与趋势</h2>
      <p class="demo-desc">
        <code>unit</code>、<code>trend</code>；可与 <code>color</code> 组合。
      </p>
      <DemoBlock :codes="unitCodes"><Unit /></DemoBlock>
      <h2 id="趋势位置">趋势位置</h2>
      <p class="demo-desc">
        <code>trendPlacement</code>：left / right；有 <code>prefix</code>/<code
          >suffix</code
        >
        时优先前后缀。
      </p>
      <DemoBlock :codes="trendCodes"><Trend /></DemoBlock>
      <h2 id="前后缀与分隔">前后缀与分隔</h2>
      <p class="demo-desc">
        <code>prefix</code> / <code>suffix</code>；
        <code>precision</code>、<code>groupSeparator</code>、<code
          >decimalSeparator</code
        >
      </p>
      <DemoBlock :codes="prefixCodes"><Prefix /></DemoBlock>
      <h2 id="颜色">颜色</h2>
      <p class="demo-desc">
        预设 black / blue / red / orange / green，或任意 CSS 色。
      </p>
      <DemoBlock :codes="colorCodes"><Color /></DemoBlock>
      <h2 id="动画">动画</h2>
      <p class="demo-desc">
        <code>animation</code> + <code>animationStart</code> 滚动计数。
      </p>
      <DemoBlock :codes="animationCodes"><Animation /></DemoBlock>
      <h2 id="额外内容">额外内容</h2>
      <p class="demo-desc"><code>extra</code> / <code>#extra</code></p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="倒计时">倒计时</h2>
      <p class="demo-desc">
        <code>YpStatisticCountdown</code>：目标时间戳 +
        <code>format</code>；事件 <code>change</code> / <code>finish</code>
      </p>
      <DemoBlock :codes="countdownCodes"><Countdown /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="statistic-api">Statistic API</h2>
      <ApiTable title="Statistic Props" :rows="statisticPropRows" />
      <ApiTable title="Statistic Slots" :rows="statisticSlotRows" />
      <ApiTable title="Statistic Exposes" :rows="statisticExposeRows" />
      <h2 id="countdown-api">StatisticCountdown API</h2>
      <ApiTable title="Countdown Props" :rows="countdownPropRows" />
      <ApiTable title="Countdown Events" :rows="countdownEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>仪表盘指标、活动数据总览</li>
        <li>需要趋势、单位或倒计时的数值展示</li>
      </ul>
      <h2 id="别名说明">别名说明</h2>
      <ul>
        <li><code>label</code>（Naive）→ <code>title</code></li>
        <li><code>decimalPlaces</code>（TD）→ <code>precision</code></li>
        <li><code>separator</code>（TD）→ <code>groupSeparator</code></li>
        <li><code>format</code>（TD）→ <code>formatter</code></li>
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
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 14px;
}
</style>
