<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Clearable from "./clearable.vue";
import CheckStrictly from "./check-strictly.vue";
import Hover from "./hover.vue";
import Filterable from "./filterable.vue";
import Multiple from "./multiple.vue";
import CustomField from "./custom-field.vue";
import ShowPath from "./show-path.vue";
import Status from "./status.vue";
import {
  basicCodes,
  clearableCodes,
  checkStrictlyCodes,
  hoverCodes,
  filterableCodes,
  multipleCodes,
  customFieldCodes,
  showPathCodes,
  statusCodes,
} from "./codes";
import {
  cascaderPropRows,
  cascaderEventRows,
  cascaderMethodRows,
  cascaderOptionRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Cascader 级联选择</h1>
    <p class="demo-intro">用来选一些树型信息。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        多级关联数据选择；禁用项通过 <code>options[].disabled</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="可清空">可清空</h2>
      <p class="demo-note"><code>clearable</code> / <code>allowClear</code></p>
      <DemoBlock :codes="clearableCodes"><Clearable /></DemoBlock>
      <h2 id="可选任意一级">可选任意一级</h2>
      <p class="demo-note">
        <code>change-on-select</code>（EP/Ant）≡
        <code>check-strictly</code>（TD/EP props）。
      </p>
      <DemoBlock :codes="checkStrictlyCodes"><CheckStrictly /></DemoBlock>
      <h2 id="悬停展开">悬停展开</h2>
      <p class="demo-note">
        <code>expand-trigger="hover"</code>（EP / Ant / Naive）。
      </p>
      <DemoBlock :codes="hoverCodes"><Hover /></DemoBlock>
      <h2 id="可搜索">可搜索</h2>
      <p class="demo-note"><code>filterable</code> / <code>showSearch</code></p>
      <DemoBlock :codes="filterableCodes"><Filterable /></DemoBlock>
      <h2 id="多选">多选</h2>
      <p class="demo-note">
        <code>multiple</code> + <code>max-tag-count</code> /
        <code>collapse-tags</code>
      </p>
      <DemoBlock :codes="multipleCodes"><Multiple /></DemoBlock>
      <h2 id="自定义字段">自定义字段</h2>
      <p class="demo-note">
        <code>label-field</code> / <code>value-field</code> /
        <code>children-field</code>
      </p>
      <DemoBlock :codes="customFieldCodes"><CustomField /></DemoBlock>
      <h2 id="路径展示">路径展示</h2>
      <p class="demo-note">
        <code>show-all-levels</code> / <code>show-path</code>、<code
          >separator</code
        >
      </p>
      <DemoBlock :codes="showPathCodes"><ShowPath /></DemoBlock>
      <h2 id="尺寸状态">尺寸 / 状态</h2>
      <p class="demo-note">
        <code>size</code
        >、<code>status</code>、<code>borderless</code>、<code>show-arrow</code>、<code
          >loading</code
        >
      </p>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="cascader-api">Cascader API</h2>
      <ApiTable title="Cascader Props" :rows="cascaderPropRows" />
      <ApiTable title="Cascader Events" :rows="cascaderEventRows" />
      <ApiTable title="Cascader Methods" :rows="cascaderMethodRows" />
      <ApiTable title="CascaderOption" :rows="cascaderOptionRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>选项为树形结构（省市区、类目等）</li>
        <li>需要多级关联选择，或任意一级可选</li>
        <li>选项较多时开启搜索或远程加载</li>
      </ul>
      <h2 id="命名与别名">命名与别名</h2>
      <ul>
        <li><code>clearable</code> ≡ <code>allowClear</code></li>
        <li><code>filterable</code> ≡ <code>showSearch</code></li>
        <li><code>changeOnSelect</code> ≡ <code>checkStrictly</code></li>
        <li><code>showAllLevels</code> ≡ <code>showPath</code></li>
        <li>
          <code>labelField</code> / <code>valueField</code> /
          <code>childrenField</code> ≡ <code>fieldNames</code> /
          <code>keys</code>
        </li>
        <li>
          多选值为路径数组 <code>CascaderPath[]</code>；单选为
          <code>CascaderPath</code>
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
.demo-note {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
  line-height: 1.6;
}
</style>
