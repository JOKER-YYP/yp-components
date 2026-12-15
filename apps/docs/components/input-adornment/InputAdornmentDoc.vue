<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Alias from "./alias.vue";
import Size from "./size.vue";
import Extra from "./extra.vue";
import { basicCodes, aliasCodes, sizeCodes, extraCodes } from "./codes";
import { inputAdornmentPropRows, inputAdornmentSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>InputAdornment 输入装饰</h1>
    <p class="demo-intro">为表单控件添加前后装饰。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        通过 <code>prepend</code> / <code>append</code> 包裹 Input。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="别名与插槽">别名与插槽</h2>
      <p class="demo-note">
        <code>addonBefore</code> / <code>addonAfter</code>，或 风格插槽
        <code>#prepend</code> / <code>#append</code>
      </p>
      <DemoBlock :codes="aliasCodes"><Alias /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="状态与下拉">状态 / 无边框 / 下拉装饰</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="InputAdornment Props" :rows="inputAdornmentPropRows" />
      <ApiTable title="InputAdornment Slots" :rows="inputAdornmentSlotRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="input-adornment-api">InputAdornment API</h2>
      <ApiTable title="InputAdornment Props" :rows="inputAdornmentPropRows" />
      <ApiTable title="InputAdornment Slots" :rows="inputAdornmentSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>域名、金额、单位等需要固定前后缀文案</li>
        <li>装饰内容为 Select / 按钮等可交互节点</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>
          主体：<code>InputAdornment</code>（<code>prepend</code> /
          <code>append</code>）
        </li>
      </ul>
      <h2 id="与-input-插槽">与 Input 内置插槽的区别</h2>
      <ul>
        <li>
          <code>Input</code> 的 <code>prefix</code> /
          <code>suffix</code>：框内图标区
        </li>
        <li>
          <code>InputAdornment</code>：框外拼接装饰，视觉上与 Input Group 一致
        </li>
      </ul>
    </div>
  </div>
</template>
