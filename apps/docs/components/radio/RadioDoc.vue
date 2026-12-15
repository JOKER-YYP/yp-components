<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import { basicCodes, extraCodes } from "./codes";
import {
  radioPropRows,
  radioGroupPropRows,
  radioEventRows,
  radioGroupEventRows,
  radioSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Radio 单选框</h1>
    <p class="demo-intro">从一组互斥选项中选中一项。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="按钮与布局">按钮样式 / 竖排 / 可取消</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="radio-api">Radio API</h2>
      <ApiTable title="Radio / RadioButton Props" :rows="radioPropRows" />
      <ApiTable title="Radio Events" :rows="radioEventRows" />
      <ApiTable title="Radio Slots" :rows="radioSlotRows" />
      <ApiTable title="RadioGroup Props" :rows="radioGroupPropRows" />
      <ApiTable title="RadioGroup Events" :rows="radioGroupEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>互斥的单项选择</li>
        <li>切换视图模式、排序方式、筛选维度等</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li><code>bordered</code> ≡ <code>border</code></li>
        <li>
          <code>optionType="button"</code> ≡ <code>type="button"</code>（EP）
        </li>
        <li>
          <code>vertical</code> ≡ <code>direction="vertical"</code> ≡
          <code>orientation="vertical"</code>
        </li>
        <li>
          React：<code>Radio.Group</code> /
          <code>Radio.Button</code>；Vue：<code>RadioButton</code>
        </li>
        <li>Vue2 Group 内可用 <code>label</code> 作为选项值（兼容）</li>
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
