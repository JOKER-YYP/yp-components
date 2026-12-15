<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import { basicCodes, extraCodes } from "./codes";
import {
  checkboxPropRows,
  checkboxGroupPropRows,
  checkboxEventRows,
  checkboxGroupEventRows,
  checkboxSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Checkbox 多选框</h1>
    <p class="demo-intro">在一组可选项中进行多项选择。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="组合与全选">组合 / options / 全选</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="checkbox-api">Checkbox API</h2>
      <ApiTable title="Checkbox Props" :rows="checkboxPropRows" />
      <ApiTable title="Checkbox Events" :rows="checkboxEventRows" />
      <ApiTable title="CheckboxSlots" :rows="checkboxSlotRows" />
      <ApiTable title="CheckboxGroup Props" :rows="checkboxGroupPropRows" />
      <ApiTable title="CheckboxGroup Events" :rows="checkboxGroupEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>多项配置可同时开启</li>
        <li>表单多选、权限勾选、全选/半选联动</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li><code>bordered</code> ≡ <code>border</code></li>
        <li>
          <code>checkedValue/trueLabel</code> ≡ <code>trueValue</code>；<code
            >uncheckedValue/falseLabel</code
          >
          ≡ <code>falseValue</code>
        </li>
        <li><code>vertical</code> ≡ <code>direction="vertical"</code></li>
        <li>
          React：<code>Checkbox.Group</code>；Vue2 Group 内可用
          <code>label</code> 作为选项值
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
