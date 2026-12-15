<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Inline from "./inline.vue";
import LineNumbers from "./line-numbers.vue";
import WordWrap from "./word-wrap.vue";
import Header from "./header.vue";
import Dark from "./dark.vue";
import Editable from "./editable.vue";
import {
  basicCodes,
  inlineCodes,
  lineNumbersCodes,
  wordWrapCodes,
  headerCodes,
  darkCodes,
  editableCodes,
} from "./codes";
import {
  codePropRows,
  codeEventRows,
  codeSlotRows,
  codeExposeRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Code 代码展示</h1>
    <p class="demo-intro">行内 / 块级代码展示。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        通过 <code>code</code> + <code>language</code> 展示块级代码；
        <code>copyable</code> 开启复制。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="行内代码">行内代码</h2>
      <p class="demo-desc">
        <code>inline</code>（或
        <code>:block="false"</code>）用于段落中的短代码。
      </p>
      <DemoBlock :codes="inlineCodes"><Inline /></DemoBlock>
      <h2 id="行号">行号</h2>
      <p class="demo-desc">
        <code>showLineNumbers</code>；在 <code>inline</code> /
        <code>wordWrap</code> 下不生效（Naive）。
      </p>
      <DemoBlock :codes="lineNumbersCodes"><LineNumbers /></DemoBlock>
      <h2 id="自动换行">自动换行</h2>
      <p class="demo-desc"><code>wordWrap</code> 避免横向滚动。</p>
      <DemoBlock :codes="wordWrapCodes"><WordWrap /></DemoBlock>
      <h2 id="头部与复制">头部与复制</h2>
      <p class="demo-desc">
        <code>showHeader</code> 显示语言标签；可配置
        <code>copyable.tooltips</code>
      </p>
      <DemoBlock :codes="headerCodes"><Header /></DemoBlock>
      <h2 id="黑色背景">黑色背景</h2>
      <p class="demo-desc">
        <code>theme="dark"</code> 或 <code>dark</code> 启用黑底代码块。
      </p>
      <DemoBlock :codes="darkCodes"><Dark /></DemoBlock>
      <h2 id="可编辑">可编辑</h2>
      <p class="demo-desc">
        <code>editable</code> 后块级变为可输入；配合
        <code>v-model:code</code>（React 用 <code>onChange</code>）。编辑态暂不应用语法高亮。
      </p>
      <DemoBlock :codes="editableCodes"><Editable /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="code-api">Code API</h2>
      <ApiTable title="Props" :rows="codePropRows" />
      <ApiTable title="Events" :rows="codeEventRows" />
      <ApiTable title="Slots" :rows="codeSlotRows" />
      <ApiTable title="Exposes" :rows="codeExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>文档、示例、配置片段等需要展示代码</li>
        <li>段落中标注 API、命令或变量名（行内）</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>
          与 一致，<strong>不内置 highlight.js</strong>；可通过
          <code>hljs</code> 或 <code>highlighter</code> 注入高亮
        </li>
        <li>
          <code>showLineNumbers</code> 在 <code>inline</code> /
          <code>wordWrap</code> 时自动关闭
        </li>
        <li>
          开启 <code>showHeader</code> 时默认带复制按钮（可用
          <code>:copyable="false"</code> 关闭）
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
