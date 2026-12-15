<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Mode from "./mode.vue";
import Layout from "./layout.vue";
import Reverse from "./reverse.vue";
import Color from "./color.vue";
import Pending from "./pending.vue";
import Item from "./item.vue";
import {
  basicCodes,
  modeCodes,
  layoutCodes,
  reverseCodes,
  colorCodes,
  pendingCodes,
  itemCodes,
} from "./codes";
import {
  timelinePropRows,
  timelineItemPropRows,
  timelineSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Timeline 时间线</h1>
    <p class="demo-intro">垂直或水平展示时间流。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础">基础</h2>
      <p class="demo-desc">
        通过 <code>items</code> 配置节点；可用 <code>type</code> 着色。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="模式">模式</h2>
      <p class="demo-desc">
        <code>mode</code>：left / right / alternate / alternate-reverse（含 Ant
        start/end、TD same 别名）。
      </p>
      <DemoBlock :codes="modeCodes"><Mode /></DemoBlock>
      <h2 id="方向">方向</h2>
      <p class="demo-desc">
        <code>layout</code> / <code>orientation</code> / <code>horizontal</code>
      </p>
      <DemoBlock :codes="layoutCodes"><Layout /></DemoBlock>
      <h2 id="倒序">倒序</h2>
      <p class="demo-desc"><code>reverse</code> 翻转节点顺序。</p>
      <DemoBlock :codes="reverseCodes"><Reverse /></DemoBlock>
      <h2 id="颜色">颜色与空心</h2>
      <p class="demo-desc">
        <code>type</code> / <code>color</code> / <code>hollow</code>
      </p>
      <DemoBlock :codes="colorCodes"><Color /></DemoBlock>
      <h2 id="等待">等待态</h2>
      <p class="demo-desc"><code>pending</code>；单项 <code>loading</code></p>
      <DemoBlock :codes="pendingCodes"><Pending /></DemoBlock>
      <h2 id="声明式">声明式节点</h2>
      <p class="demo-desc">
        使用 <code>TimelineItem</code>；支持 <code>#dot</code>、<code
          >#footer</code
        >
      </p>
      <DemoBlock :codes="itemCodes"><Item /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="timeline-api">Timeline API</h2>
      <ApiTable title="Timeline Props" :rows="timelinePropRows" />
      <ApiTable title="Timeline Slots" :rows="timelineSlotRows" />
      <ApiTable title="TimelineItem Props" :rows="timelineItemPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>订单轨迹、审批流转</li>
        <li>需要正序/倒序、水平或交替布局的时间流</li>
      </ul>
      <h2 id="别名说明">别名说明</h2>
      <ul>
        <li>
          <code>start</code>/<code>end</code>（Ant/EP）→ <code>left</code>/<code
            >right</code
          >
        </li>
        <li>
          <code>orientation</code> / <code>horizontal</code> →
          <code>layout</code>
        </li>
        <li><code>itemPlacement</code>（Naive）→ <code>mode</code></li>
        <li>
          <code>timestamp</code>/<code>time</code>/<code>title</code> →
          <code>label</code>
        </li>
        <li><code>dotColor</code>（TD）→ <code>color</code></li>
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
