<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import { basicCodes, extraCodes } from "./codes";
import { switchPropRows, switchEventRows, switchSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Switch 开关</h1>
    <p class="demo-intro">表示两种对立状态的切换，多用于立即生效的配置项。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="尺寸与状态">尺寸 / 状态 / 异步</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="switch-api">Switch API</h2>
      <ApiTable title="Switch Props" :rows="switchPropRows" />
      <ApiTable title="Switch Events" :rows="switchEventRows" />
      <ApiTable title="SwitchSlots" :rows="switchSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>开/关类配置，无需提交按钮</li>
        <li>与 Checkbox 相比更强调即时切换</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li>
          <code>activeValue</code> ≡ <code>checkedValue</code> ≡
          <code>trueValue</code> ≡ <code>customValue[0]</code>
        </li>
        <li>
          <code>inactiveValue</code> ≡ <code>uncheckedValue</code> ≡
          <code>falseValue</code> ≡ <code>customValue[1]</code>
        </li>
        <li>
          <code>activeText</code> ≡ <code>checkedChildren</code>；<code
            >inactiveText</code
          >
          ≡ <code>unCheckedChildren</code>
        </li>
        <li>
          默认外侧文案（EP）；<code>inlinePrompt</code> 改为轨道内侧（风格）
        </li>
        <li>
          Vue2：<code>v-model</code> → <code>value</code> + <code>input</code>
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
