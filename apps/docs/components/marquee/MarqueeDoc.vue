<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import AutoFill from "./auto-fill.vue";
import Direction from "./direction.vue";
import Gradient from "./gradient.vue";
import Controls from "./controls.vue";
import {
  basicCodes,
  autoFillCodes,
  directionCodes,
  gradientCodes,
  controlsCodes,
} from "./codes";
import {
  marqueePropRows,
  marqueeEventRows,
  marqueeSlotRows,
  marqueeExposeRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Marquee 跑马灯</h1>
    <p class="demo-intro">内容无缝滚动。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        <code>speed</code> 为像素每秒（Naive）；默认悬停暂停。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="自动铺满">自动铺满</h2>
      <p class="demo-desc">
        <code>autoFill</code> 用内容重复填满容器空白（Naive）。
      </p>
      <DemoBlock :codes="autoFillCodes"><AutoFill /></DemoBlock>
      <h2 id="滚动方向">滚动方向</h2>
      <p class="demo-desc">
        <code>direction</code> 支持 left / right / up / down。
      </p>
      <DemoBlock :codes="directionCodes"><Direction /></DemoBlock>
      <h2 id="渐变遮罩">渐变遮罩</h2>
      <p class="demo-desc">
        <code>gradient</code> 两端淡出，对齐 react-fast-marquee。
      </p>
      <DemoBlock :codes="gradientCodes"><Gradient /></DemoBlock>
      <h2 id="播放控制">播放控制</h2>
      <p class="demo-desc">
        <code>v-model:play</code> 或调用 <code>play</code> / <code>pause</code>
      </p>
      <DemoBlock :codes="controlsCodes"><Controls /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="marquee-api">Marquee API</h2>
      <ApiTable title="Marquee Props" :rows="marqueePropRows" />
      <ApiTable title="Events" :rows="marqueeEventRows" />
      <ApiTable title="Slots" :rows="marqueeSlotRows" />
      <ApiTable title="Exposes" :rows="marqueeExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>公告条、标签云、logo 墙等需要水平/垂直滚动展示</li>
        <li>内容超出容器宽度时希望无缝循环</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li><code>speed</code> 单位为 <strong>px/s</strong>（不是动画秒数）</li>
        <li>纵向滚动请给容器明确高度</li>
        <li><code>loop</code> 为 0 或 -1 时无限循环；正整数为有限次数</li>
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
