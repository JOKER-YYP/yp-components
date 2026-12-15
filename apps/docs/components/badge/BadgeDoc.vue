<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Ribbon from "./ribbon.vue";
import { basicCodes, extraCodes, ribbonCodes } from "./codes";
import { badgePropRows, badgeRibbonPropRows, badgeSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Badge 徽标</h1>
    <p class="demo-intro">图标或按钮右上角的数字 / 红点 / 状态标记。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="红点状态">红点 / 尺寸 / 状态</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="缎带">缎带 Ribbon</h2>
      <DemoBlock :codes="ribbonCodes"><Ribbon /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="badge-api">Badge API</h2>
      <ApiTable title="Badge Props" :rows="badgePropRows" />
      <ApiTable title="Badge Slots" :rows="badgeSlotRows" />
      <ApiTable title="BadgeRibbon Props" :rows="badgeRibbonPropRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>未读消息、待办数量提示</li>
        <li>列表项运行状态、角标缎带营销标记</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li>
          <code>value</code> ≡ <code>count</code>；<code>maxCount</code> /
          <code>overflowCount</code> ≡ <code>max</code>
        </li>
        <li>
          <code>isDot</code> ≡ <code>dot</code>；<code>hidden</code> ≡
          <code>show=false</code>
        </li>
        <li>
          <code>error</code> ≡ <code>danger</code>；React：<code
            >Badge.Ribbon</code
          >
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
