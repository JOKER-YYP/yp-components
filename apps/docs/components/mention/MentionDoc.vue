<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Prefix from "./prefix.vue";
import Async from "./async.vue";
import Field from "./field.vue";
import Type from "./type.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  prefixCodes,
  asyncCodes,
  fieldCodes,
  typeCodes,
  extraCodes,
} from "./codes";
import { mentionPropRows, mentionEventRows, mentionSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Mention 提及</h1>
    <p class="demo-intro">输入触发字符后弹出候选项，快速提及用户或标签。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        <code>options</code> 提供候选项；输入
        <code>@</code> 触发面板，支持键盘上下选择与 Enter 确认。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="自定义触发字符">自定义触发字符</h2>
      <p class="demo-note">
        <code>prefix</code> 支持字符串或数组；在
        <code>@search</code> 中按前缀切换数据源。
      </p>
      <DemoBlock :codes="prefixCodes"><Prefix /></DemoBlock>
      <h2 id="异步加载">异步加载</h2>
      <p class="demo-note">
        <code>loading</code> + <code>:filter-option="false"</code>，在
        <code>search</code> 中远程拉取。
      </p>
      <DemoBlock :codes="asyncCodes"><Async /></DemoBlock>
      <h2 id="字段映射">字段映射</h2>
      <p class="demo-note">
        <code>props</code> / <code>keys</code> / 通用
        <code>fieldNames</code> 映射
        <code>label</code>、<code>value</code>、<code>disabled</code>
      </p>
      <DemoBlock :codes="fieldCodes"><Field /></DemoBlock>
      <h2 id="输入形态">输入形态</h2>
      <p class="demo-note">
        <code>type="text"</code> 单行；默认多行支持 <code>autosize</code
        ><code>clearable</code>、<code>whole</code>（Backspace
        先整串选中再删除）、 <code>highlight</code> /
        <code>highlightColor</code>（补全串高亮）、 <code>status</code> 校验态。
      </p>
      <DemoBlock :codes="typeCodes"><Type /></DemoBlock>
      <h2 id="禁用只读">禁用 / 只读</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="Mention Props" :rows="mentionPropRows" />
      <ApiTable title="Mention Events" :rows="mentionEventRows" />
      <ApiTable title="Mention Slots" :rows="mentionSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="mention-api">Mention API</h2>
      <ApiTable title="Mention Props" :rows="mentionPropRows" />
      <ApiTable title="Mention Events" :rows="mentionEventRows" />
      <ApiTable title="Mention Slots" :rows="mentionSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>评论、协作场景中 @ 用户</li>
        <li>需要 # 标签等多触发字符</li>
        <li>候选项需远程搜索或自定义字段</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>值：<code>v-model</code> / Ant·<code>value</code></li>
        <li>触发：三库均为 <code>prefix</code></li>
        <li>分隔：EP·<code>split</code> / <code>separator</code></li>
        <li>过滤：EP·<code>filterOption</code> / <code>filter</code></li>
        <li>
          字段：<code>props</code> / 风格 <code>keys</code> /
          <code>fieldNames</code>
        </li>
        <li>清空：EP·<code>clearable</code> / <code>allowClear</code></li>
        <li>高度：<code>autosize</code> / <code>autoSize</code></li>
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
.demo-note {
  margin: 0 0 12px;
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
</style>
