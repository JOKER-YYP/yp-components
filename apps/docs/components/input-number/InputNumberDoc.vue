<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Theme from "./theme.vue";
import { basicCodes, extraCodes, themeCodes } from "./codes";
import {
  inputNumberPropRows,
  inputNumberEventRows,
  inputNumberSlotRows,
  inputNumberMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>InputNumber 数字输入</h1>
    <p class="demo-intro">仅允许输入标准数字值，带步进控制。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="精度格式化">精度 / 无按钮 / 格式化</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="布局与状态">布局 theme / 圆角 / 状态</h2>
      <DemoBlock :codes="themeCodes"><Theme /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="input-number-api">InputNumber API</h2>
      <ApiTable title="InputNumber Props" :rows="inputNumberPropRows" />
      <ApiTable title="InputNumber Events" :rows="inputNumberEventRows" />
      <ApiTable title="InputNumber Slots" :rows="inputNumberSlotRows" />
      <ApiTable title="InputNumber Methods" :rows="inputNumberMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>数量、金额、步进配置等数值录入</li>
        <li>需要限制 min/max、步长或小数精度时</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li><code>showButton</code> ≡ <code>controls</code></li>
        <li><code>decimalPlaces</code> ≡ <code>precision</code></li>
        <li>
          <code>allowClear</code> ≡ <code>clearable</code>；<code
            >format/parse</code
          >
          ≡ <code>formatter/parser</code>
        </li>
        <li>
          <code>theme="normal"</code> / <code>controls=false</code> 均隐藏按钮
        </li>
        <li>
          <code>buttonPlacement="both"</code> ≡ <code>theme="row"</code>；<code
            >error</code
          >
          ≡ <code>danger</code>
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
