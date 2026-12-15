<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Pair from "./pair.vue";
import Limit from "./limit.vue";
import Custom from "./custom.vue";
import { basicCodes, pairCodes, limitCodes, customCodes } from "./codes";
import {
  dynamicInputPropRows,
  dynamicInputEventRows,
  dynamicInputSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>DynamicInput 动态输入</h1>
    <p class="demo-intro">可增删排序的动态表单行。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        默认 <code>preset="input"</code>，值为 <code>string[]</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="键值对">键值对预设</h2>
      <p class="demo-note">
        <code>preset="pair"</code>，值为 <code>&#123; key, value &#125;[]</code>
      </p>
      <DemoBlock :codes="pairCodes"><Pair /></DemoBlock>
      <h2 id="数量与排序">数量限制与排序</h2>
      <p class="demo-note">
        <code>min</code> /
        <code>max</code>、<code>showSortButton</code>、禁用态。
      </p>
      <DemoBlock :codes="limitCodes"><Limit /></DemoBlock>
      <h2 id="自定义内容">自定义行内容</h2>
      <p class="demo-note">
        默认插槽自定义每一行；配合 <code>onCreate</code> 与
        <code>keyField</code>
      </p>
      <DemoBlock :codes="customCodes"><Custom /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="DynamicInput Props" :rows="dynamicInputPropRows" />
      <ApiTable title="DynamicInput Events" :rows="dynamicInputEventRows" />
      <ApiTable title="DynamicInput Slots" :rows="dynamicInputSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="dynamic-input-api">DynamicInput API</h2>
      <ApiTable title="DynamicInput Props" :rows="dynamicInputPropRows" />
      <ApiTable title="DynamicInput Events" :rows="dynamicInputEventRows" />
      <ApiTable title="DynamicInput Slots" :rows="dynamicInputSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要用户自行增删多行文本 / 键值对</li>
        <li>表单中动态字段列表（可配合 Form）</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>主体：<code>n-dynamic-input</code></li>
      </ul>
      <h2 id="自定义提示">自定义内容提示</h2>
      <ul>
        <li>使用默认插槽时，请用 <code>onCreate</code> 返回完整初始对象</li>
        <li>对象列表建议设置 <code>keyField</code>，避免排序后 DOM 复用错乱</li>
      </ul>
    </div>
  </div>
</template>
