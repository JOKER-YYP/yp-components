<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Variant from "./variant.vue";
import Addon from "./addon.vue";
import { basicCodes, extraCodes, variantCodes, addonCodes } from "./codes";
import {
  inputPropRows,
  inputEventRows,
  inputSlotRows,
  inputMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Input 输入框</h1>
    <p class="demo-intro">通过鼠标或键盘输入字符。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="密码与多行">密码与多行</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="变体与状态">变体 / 圆角 / 状态</h2>
      <DemoBlock :codes="variantCodes"><Variant /></DemoBlock>
      <h2 id="前后缀">前后缀与组合</h2>
      <DemoBlock :codes="addonCodes"><Addon /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="input-api">Input API</h2>
      <ApiTable title="Input Props" :rows="inputPropRows" />
      <ApiTable title="Input Events" :rows="inputEventRows" />
      <ApiTable title="Input Slots" :rows="inputSlotRows" />
      <ApiTable title="Input Methods" :rows="inputMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>表单中录入单行或多行文本</li>
        <li>搜索框、筛选关键词、密码与校验反馈</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li><code>allowClear</code> ≡ <code>clearable</code></li>
        <li>
          <code>showWordLimit</code> / <code>showLimitNumber</code> ≡
          <code>showCount</code>
        </li>
        <li>
          <code>maxLength</code> ≡ <code>maxlength</code>；<code
            >minLength</code
          >
          ≡ <code>minlength</code>
        </li>
        <li>
          <code>borderless</code> / <code>bordered=false</code> ≡
          <code>variant="borderless"</code>
        </li>
        <li>
          <code>error</code> ≡ <code>danger</code>；<code>prepend/append</code>
          ≡ <code>addonBefore/addonAfter</code>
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
