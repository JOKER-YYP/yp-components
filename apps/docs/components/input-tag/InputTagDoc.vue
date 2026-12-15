<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Clearable from "./clearable.vue";
import Delimiter from "./delimiter.vue";
import Collapse from "./collapse.vue";
import Extra from "./extra.vue";
import Status from "./status.vue";
import {
  basicCodes,
  clearableCodes,
  delimiterCodes,
  collapseCodes,
  extraCodes,
  statusCodes,
} from "./codes";
import {
  inputTagPropRows,
  inputTagEventRows,
  inputTagSlotRows,
  inputTagMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>InputTag 标签输入</h1>
    <p class="demo-intro">以标签形式录入多个字符串。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">回车添加；Backspace 删除最后一个；默认去重。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="可清空">可清空</h2>
      <p class="demo-note"><code>clearable</code> / <code>allowClear</code></p>
      <DemoBlock :codes="clearableCodes"><Clearable /></DemoBlock>
      <h2 id="分隔符">分隔符</h2>
      <p class="demo-note">
        <code>delimiter</code> /
        <code>separators</code>：输入逗号等即可拆分添加。
      </p>
      <DemoBlock :codes="delimiterCodes"><Delimiter /></DemoBlock>
      <h2 id="折叠标签">折叠标签</h2>
      <p class="demo-note">
        <code>collapseTags</code> + <code>maxCollapseTags</code>；可开
        <code>collapseTagsTooltip</code>
      </p>
      <DemoBlock :codes="collapseCodes"><Collapse /></DemoBlock>
      <h2 id="数量限制">数量限制</h2>
      <p class="demo-note"><code>max</code> / <code>maxCount</code></p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="状态">状态</h2>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="InputTag Props" :rows="inputTagPropRows" />
      <ApiTable title="InputTag Events" :rows="inputTagEventRows" />
      <ApiTable title="InputTag Slots" :rows="inputTagSlotRows" />
      <ApiTable title="InputTag Methods" :rows="inputTagMethodRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="input-tag-api">InputTag 标签输入 API</h2>
      <ApiTable title="InputTag Props" :rows="inputTagPropRows" />
      <ApiTable title="InputTag Events" :rows="inputTagEventRows" />
      <ApiTable title="InputTag Slots" :rows="inputTagSlotRows" />
      <ApiTable title="InputTag Methods" :rows="inputTagMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>关键词、邮箱、技能等多值自由录入</li>
        <li>需要标签形态展示，而非下拉选择（区别于 Select multiple）</li>
      </ul>
      <h2 id="别名">跨库别名</h2>
      <ul>
        <li><code>max</code> ≡ <code>maxCount</code></li>
        <li><code>clearable</code> ≡ <code>allowClear</code></li>
        <li><code>delimiter</code> ≡ <code>separators</code>（TD）</li>
        <li><code>draggable</code> ≡ <code>dragSort</code>（TD）</li>
        <li>
          <code>maxCollapseTags</code> ≡ <code>minCollapsedNum</code>（TD）
        </li>
        <li><code>saveOnBlur</code>（EP）：失焦自动成标签</li>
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
