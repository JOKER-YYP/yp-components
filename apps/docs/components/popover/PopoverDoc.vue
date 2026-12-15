<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import SlotDemo from "./slot.vue";
import { basicCodes, extraCodes, slotCodes } from "./codes";
import { popoverPropRows, popoverEventRows, popoverSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Popover 气泡卡片</h1>
    <p class="demo-intro">
      点击 / 悬停 / 聚焦时弹出的卡片，可承载标题与富内容。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        默认 <code>trigger="click"</code>；支持 <code>placement</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="触发方式">触发方式</h2>
      <p class="demo-note">hover / focus / contextmenu / disabled。</p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="自定义内容">自定义内容</h2>
      <p class="demo-note">
        <code>content</code> 插槽、<code>width</code>、箭头开关。
      </p>
      <DemoBlock :codes="slotCodes"><SlotDemo /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Popover Props" :rows="popoverPropRows" />
      <ApiTable title="Popover Events" :rows="popoverEventRows" />
      <ApiTable title="Popover Slots" :rows="popoverSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="popover-api">Popover API</h2>
      <ApiTable title="Popover Props" :rows="popoverPropRows" />
      <ApiTable title="Popover Events" :rows="popoverEventRows" />
      <ApiTable title="Popover Slots" :rows="popoverSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要轻量浮层展示说明、操作或表单片段</li>
        <li>比 Tooltip 承载更多信息与交互</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          展开：<code>open</code> / <code>visible</code> / <code>show</code>
        </li>
        <li>触发：hover / click / focus / contextmenu（默认 click）</li>
        <li>
          延迟：秒 / <code>show-after</code>·<code>hide-after</code> /
          <code>delay</code>·<code>duration</code>
        </li>
        <li>
          箭头：<code>show-arrow</code> / <code>arrow</code> /
          <code>show-arrow</code>
        </li>
        <li>宽度：<code>width</code></li>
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
