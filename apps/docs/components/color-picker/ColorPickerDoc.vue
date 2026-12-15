<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Alpha from "./alpha.vue";
import Predefine from "./predefine.vue";
import Size from "./size.vue";
import Modes from "./modes.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  alphaCodes,
  predefineCodes,
  sizeCodes,
  modesCodes,
  extraCodes,
} from "./codes";
import { colorPickerPropRows, colorPickerEventRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>ColorPicker 颜色选择</h1>
    <p class="demo-intro">支持面板选色、透明通道、预设色与多种格式。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="透明通道">透明通道</h2>
      <p class="demo-note">
        <code>show-alpha</code> / <code>enable-alpha</code> /
        <code>disabledAlpha={false}</code>
      </p>
      <DemoBlock :codes="alphaCodes"><Alpha /></DemoBlock>
      <h2 id="预定义颜色">预定义颜色</h2>
      <p class="demo-note">
        <code>predefine</code> / <code>swatches</code> /
        <code>swatchColors</code> / <code>presets</code>
      </p>
      <DemoBlock :codes="predefineCodes"><Predefine /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
      <h2 id="格式与操作">格式切换与操作按钮</h2>
      <p class="demo-note">
        <code>modes</code> + <code>actions</code>（含 confirm 时需点确定提交）。
      </p>
      <DemoBlock :codes="modesCodes"><Modes /></DemoBlock>
      <h2 id="禁用与触发">禁用 / 无边框 / 触发方式</h2>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="api">API</h2>
      <ApiTable title="ColorPicker Props" :rows="colorPickerPropRows" />
      <ApiTable title="ColorPicker Events" :rows="colorPickerEventRows" />
    </div>
    <div v-show="tab === 'api'">
      <h2 id="color-picker-api">ColorPicker API</h2>
      <ApiTable title="ColorPicker Props" :rows="colorPickerPropRows" />
      <ApiTable title="ColorPicker Events" :rows="colorPickerEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>主题色、标注色等需要可视化选色</li>
        <li>需要透明通道、预设色或多种色值格式</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>值：<code>v-model</code> / Ant·Naive·<code>value</code></li>
        <li>
          透明：EP·<code>showAlpha</code> / <code>enableAlpha</code> /
          <code>disabledAlpha</code>
        </li>
        <li>
          格式：<code>colorFormat</code> / Ant·<code>format</code> /
          <code>modes</code>
        </li>
        <li>
          预设：<code>predefine</code> / <code>swatches</code> /
          <code>swatchColors</code> / <code>presets</code>
        </li>
        <li>清空：EP·TD·<code>clearable</code> / <code>allowClear</code></li>
        <li>弹出：<code>open</code> / <code>show</code></li>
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
