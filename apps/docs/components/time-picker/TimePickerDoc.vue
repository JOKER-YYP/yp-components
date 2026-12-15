<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Clearable from "./clearable.vue";
import Range from "./range.vue";
import Steps from "./steps.vue";
import DisabledTime from "./disabled-time.vue";
import Status from "./status.vue";
import {
  basicCodes,
  clearableCodes,
  rangeCodes,
  stepsCodes,
  disabledTimeCodes,
  statusCodes,
} from "./codes";
import {
  timePickerPropRows,
  timePickerEventRows,
  timePickerMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>TimePicker 时间选择</h1>
    <p class="demo-intro">用于选择或输入时间。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">弹出时分秒面板；绑定值为格式化字符串。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="可清空">可清空</h2>
      <p class="demo-note"><code>clearable</code> / <code>allowClear</code></p>
      <DemoBlock :codes="clearableCodes"><Clearable /></DemoBlock>
      <h2 id="时间范围">时间范围</h2>
      <p class="demo-note">
        <code>is-range</code> / <code>range</code>；React 可用
        <code>TimePicker.RangePicker</code>
      </p>
      <DemoBlock :codes="rangeCodes"><Range /></DemoBlock>
      <h2 id="步长">步长</h2>
      <p class="demo-note">
        <code>hour-step</code> / <code>minute-step</code> /
        <code>second-step</code>
      </p>
      <DemoBlock :codes="stepsCodes"><Steps /></DemoBlock>
      <h2 id="禁用时间">禁用时间</h2>
      <p class="demo-note">
        <code>disabled-hours</code> / <code>disabled-minutes</code> /
        <code>disabled-seconds</code>
      </p>
      <DemoBlock :codes="disabledTimeCodes"><DisabledTime /></DemoBlock>
      <h2 id="校验状态">校验状态</h2>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="time-picker-api">TimePicker API</h2>
      <ApiTable title="TimePicker Props" :rows="timePickerPropRows" />
      <ApiTable title="TimePicker Events" :rows="timePickerEventRows" />
      <ApiTable title="TimePicker Methods" :rows="timePickerMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要选择某一时刻或时间范围</li>
        <li>需要限制可选时分秒或步长</li>
      </ul>
      <h2 id="别名">别名</h2>
      <ul>
        <li><code>clearable</code> ≡ <code>allowClear</code></li>
        <li><code>is-range</code> ≡ <code>range</code></li>
        <li><code>needConfirm</code> ≡ <code>showConfirm</code></li>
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
