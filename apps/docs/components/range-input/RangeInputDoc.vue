<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Separator from "./separator.vue";
import Size from "./size.vue";
import Extra from "./extra.vue";
import { basicCodes, separatorCodes, sizeCodes, extraCodes } from "./codes";
import {
  rangeInputPropRows,
  rangeInputEventRows,
  rangeInputSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>RangeInput 范围输入</h1>
    <p class="demo-intro">双输入框组成的范围录入。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        绑定 <code>[string, string]</code>，默认分隔符为「至」。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="分隔符与占位">分隔符与占位</h2>
      <p class="demo-note">
        <code>separator</code> / <code>rangeSeparator</code>、<code
          >placeholder</code
        >
        元组，以及 <code>#separator</code> 插槽。
      </p>
      <DemoBlock :codes="separatorCodes"><Separator /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="禁用状态透传">禁用 / 状态 / 透传</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="RangeInput Props" :rows="rangeInputPropRows" />
      <ApiTable title="RangeInput Events" :rows="rangeInputEventRows" />
      <ApiTable title="RangeInput Slots" :rows="rangeInputSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="range-input-api">RangeInput API</h2>
      <ApiTable title="RangeInput Props" :rows="rangeInputPropRows" />
      <ApiTable title="RangeInput Events" :rows="rangeInputEventRows" />
      <ApiTable title="RangeInput Slots" :rows="rangeInputSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>价格、数量、日期文案等「起止」成对录入</li>
        <li>需要统一清空、校验态与分隔符展示</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>主体：<code>RangeInput</code></li>
        <li>
          EP / Ant / Naive：无独立组件 → 双 <code>Input</code> + 分隔符组合
        </li>
        <li>
          分隔符：<code>separator</code>（别名 <code>rangeSeparator</code>）
        </li>
        <li>清空：TD·EP·<code>clearable</code> / <code>allowClear</code></li>
        <li>
          占位：<code>placeholder</code> 字符串或元组；亦可
          <code>startPlaceholder</code> / <code>endPlaceholder</code>
        </li>
        <li>
          透传：<code>inputProps</code>，或 <code>startInputProps</code> /
          <code>endInputProps</code>
        </li>
      </ul>
    </div>
  </div>
</template>
