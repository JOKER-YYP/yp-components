<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Clearable from "./clearable.vue";
import Remote from "./remote.vue";
import Extra from "./extra.vue";
import Status from "./status.vue";
import {
  basicCodes,
  clearableCodes,
  remoteCodes,
  extraCodes,
  statusCodes,
} from "./codes";
import {
  autoCompletePropRows,
  autoCompleteEventRows,
  autoCompleteMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>AutoComplete 自动完成</h1>
    <p class="demo-intro">带联想候选的输入框。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        根据输入过滤 <code>options</code>；支持键盘上下选择与 Enter 确认。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="可清空">可清空</h2>
      <p class="demo-note">
        <code>clearable</code> / <code>allowClear</code>；匹配关键字默认高亮。
      </p>
      <DemoBlock :codes="clearableCodes"><Clearable /></DemoBlock>
      <h2 id="远程搜索">远程搜索</h2>
      <p class="demo-note">
        <code>fetchSuggestions</code> + <code>debounce</code>；可用
        <code>loading</code> 展示加载。
      </p>
      <DemoBlock :codes="remoteCodes"><Remote /></DemoBlock>
      <h2 id="尺寸与禁用">尺寸与禁用</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="校验状态">校验状态</h2>
      <p class="demo-note">
        <code>status</code>：<code>error</code> / <code>warning</code>
      </p>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="AutoComplete Props" :rows="autoCompletePropRows" />
      <ApiTable title="AutoComplete Events" :rows="autoCompleteEventRows" />
      <ApiTable title="AutoComplete Methods" :rows="autoCompleteMethodRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="auto-complete-api">AutoComplete 自动完成 API</h2>
      <ApiTable title="AutoComplete Props" :rows="autoCompletePropRows" />
      <ApiTable title="AutoComplete Events" :rows="autoCompleteEventRows" />
      <ApiTable title="AutoComplete Methods" :rows="autoCompleteMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要输入联想、补全，但不强制只能从列表里选（区别于 Select）</li>
        <li>
          本地 <code>options</code> 过滤，或
          <code>fetchSuggestions</code> 远程拉取
        </li>
      </ul>
      <h2 id="别名">跨库别名</h2>
      <ul>
        <li><code>options</code> ≡ <code>dataSource</code>（Ant）</li>
        <li><code>clearable</code> ≡ <code>allowClear</code></li>
        <li>
          <code>filterOption</code> ≡ <code>filter</code>（TD）；关闭过滤用
          <code>false</code>
        </li>
        <li><code>fetchSuggestions</code> + <code>debounce</code>（远程）</li>
        <li>
          <code>defaultActiveFirstOption</code> ≡
          <code>highlightFirstItem</code>（EP）
        </li>
        <li><code>fitInputWidth</code> ≡ <code>popupMatchSelectWidth</code></li>
        <li>
          <code>notFoundContent</code> ≡ <code>empty</code> /
          <code>noDataText</code>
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
