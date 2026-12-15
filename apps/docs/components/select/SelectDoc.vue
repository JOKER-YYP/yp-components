<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Size from "./size.vue";
import Multiple from "./multiple.vue";
import Filterable from "./filterable.vue";
import Tag from "./tag.vue";
import Clearable from "./clearable.vue";
import Remote from "./remote.vue";
import MaxTagCount from "./max-tag-count.vue";
import Group from "./group.vue";
import CustomField from "./custom-field.vue";
import ManyOptions from "./many-options.vue";
import Events from "./events.vue";
import Status from "./status.vue";
import {
  basicCodes,
  sizeCodes,
  multipleCodes,
  filterableCodes,
  tagCodes,
  clearableCodes,
  remoteCodes,
  maxTagCodes,
  groupCodes,
  customFieldCodes,
  manyCodes,
  eventsCodes,
  statusCodes,
} from "./codes";
import {
  selectPropRows,
  selectEventRows,
  selectMethodRows,
  selectOptionRows,
  selectGroupOptionRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Select 选择器</h1>
    <p class="demo-intro">选点啥！演示与配置对齐 ， 同时。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        选择器的基础用法；禁用项通过 <code>options[].disabled</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <p class="demo-note">
        <code>size</code>：<code>small</code> / <code>medium</code> /
        <code>large</code>
      </p>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="多选">多选</h2>
      <p class="demo-note">
        <code>multiple</code>（可用 <code>mode="multiple"</code>）。
      </p>
      <DemoBlock :codes="multipleCodes"><Multiple /></DemoBlock>
      <h2 id="可过滤">可过滤</h2>
      <p class="demo-note">
        <code>filterable</code>（<code>showSearch</code>）。可用
        <code>filter</code> / <code>filterMethod</code> /
        <code>filterOption</code> 自定义。
      </p>
      <DemoBlock :codes="filterableCodes"><Filterable /></DemoBlock>
      <h2 id="可创建">可创建</h2>
      <p class="demo-note">
        <code>tag</code> ≡ <code>allow-create</code> ≡
        <code>mode="tags"</code>，需配合 <code>filterable</code>
      </p>
      <DemoBlock :codes="tagCodes"><Tag /></DemoBlock>
      <h2 id="可清空">可清空</h2>
      <p class="demo-note"><code>clearable</code> / <code>allowClear</code></p>
      <DemoBlock :codes="clearableCodes"><Clearable /></DemoBlock>
      <h2 id="远程搜索">远程搜索</h2>
      <p class="demo-note">
        <code>remote</code> + <code>remoteMethod</code> +
        <code>loading</code>；设定 remote 后由你全权控制
        <code>options</code>（本地 filter/tag 不再生效）。
      </p>
      <DemoBlock :codes="remoteCodes"><Remote /></DemoBlock>
      <h2 id="最大标签数">最大标签数</h2>
      <p class="demo-note">
        <code>max-tag-count</code> / <code>maxTagCount</code> /
        <code>collapse-tags</code>
      </p>
      <DemoBlock :codes="maxTagCodes"><MaxTagCount /></DemoBlock>
      <h2 id="选项组">选项组</h2>
      <p class="demo-note">
        分组：<code>{ type: 'group', label, key, children }</code>
      </p>
      <DemoBlock :codes="groupCodes"><Group /></DemoBlock>
      <h2 id="自定义字段">自定义字段</h2>
      <p class="demo-note">
        <code>label-field</code> / <code>value-field</code> /
        <code>children-field</code>（或 <code>fieldNames</code> /
        <code>keys</code>）。
      </p>
      <DemoBlock :codes="customFieldCodes"><CustomField /></DemoBlock>
      <h2 id="大量选项">大量选项</h2>
      <p class="demo-note">配合过滤与 <code>max-height</code> 控制下拉高度。</p>
      <DemoBlock :codes="manyCodes"><ManyOptions /></DemoBlock>
      <h2 id="事件">事件</h2>
      <p class="demo-note">
        <code>on-update:value</code> / <code>on-search</code> /
        <code>on-clear</code> / <code>on-update:show</code>
      </p>
      <DemoBlock :codes="eventsCodes"><Events /></DemoBlock>
      <h2 id="状态">状态</h2>
      <p class="demo-note">
        <code>status</code
        >、<code>disabled</code>、<code>readonly</code>、<code>borderless</code>、<code>show-arrow</code>、<code
          >loading</code
        >
      </p>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="select-api">Select API</h2>
      <ApiTable title="Select Props" :rows="selectPropRows" />
      <ApiTable title="Select Events" :rows="selectEventRows" />
      <ApiTable title="Select Methods" :rows="selectMethodRows" />
      <ApiTable title="SelectOption" :rows="selectOptionRows" />
      <ApiTable title="SelectGroupOption" :rows="selectGroupOptionRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>在弹层中展示选项并选择一项或多项</li>
        <li>选项较多时开启过滤或远程加载</li>
        <li>
          需要创建新条目时开启 <code>tag</code> / <code>allowCreate</code>
        </li>
      </ul>
      <h2 id="命名与别名">命名与别名（含 Naive）</h2>
      <ul>
        <li><code>clearable</code> ≡ <code>allowClear</code>（Ant）</li>
        <li><code>filterable</code> ≡ <code>showSearch</code>（Ant）</li>
        <li>
          <code>filter</code>（Naive）≡ <code>filterMethod</code> ≡
          <code>filterOption</code> 函数形式
        </li>
        <li>
          <code>tag</code>（Naive）≡ <code>allowCreate</code> ≡
          <code>mode="tags"</code>
        </li>
        <li><code>multiple</code> ≡ <code>mode="multiple"</code></li>
        <li><code>maxTagCount</code> ≡ <code>collapseTags</code></li>
        <li>
          <code>labelField</code> / <code>valueField</code> /
          <code>childrenField</code> ≡ <code>fieldNames</code> /
          <code>keys</code>
        </li>
        <li>
          <code>clearFilterAfterSelect</code>：多选过滤后是否清空关键词（默认
          true）
        </li>
        <li>尺寸/禁用可继承 Form</li>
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
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
  line-height: 1.6;
}
</style>
