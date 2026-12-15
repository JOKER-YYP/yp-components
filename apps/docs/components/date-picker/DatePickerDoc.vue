<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Clearable from "./clearable.vue";
import Range from "./range.vue";
import Month from "./month.vue";
import DisabledDate from "./disabled-date.vue";
import Shortcuts from "./shortcuts.vue";
import Status from "./status.vue";
import AllowEmpty from "./allow-empty.vue";
import Multiple from "./multiple.vue";
import Datetime from "./datetime.vue";
import {
  basicCodes,
  clearableCodes,
  rangeCodes,
  monthCodes,
  disabledDateCodes,
  shortcutsCodes,
  statusCodes,
  allowEmptyCodes,
  multipleCodes,
  datetimeCodes,
} from "./codes";
import {
  datePickerPropRows,
  datePickerEventRows,
  datePickerMethodRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>DatePicker 日期选择</h1>
    <p class="demo-intro">输入或选择日期的控件。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-note">
        点击选择器弹出日历面板；绑定值为 <code>YYYY-MM-DD</code> 字符串。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="日期时间">日期时间</h2>
      <p class="demo-note">
        <code>type="datetime"</code> 或 <code>showTime</code>：左侧日历 +
        右侧时分秒，点确定提交。
      </p>
      <DemoBlock :codes="datetimeCodes"><Datetime /></DemoBlock>
      <h2 id="可清空">可清空</h2>
      <p class="demo-note"><code>clearable</code> / <code>allowClear</code></p>
      <DemoBlock :codes="clearableCodes"><Clearable /></DemoBlock>
      <h2 id="日期范围">日期范围</h2>
      <p class="demo-note">
        <code>type="daterange"</code>；兼容旧 <code>mode="range"</code>；React
        可用 <code>DatePicker.RangePicker</code>
      </p>
      <DemoBlock :codes="rangeCodes"><Range /></DemoBlock>
      <h2 id="允许留空">允许留空</h2>
      <p class="demo-note">
        范围选择时可允许一端为空（<code>allowEmpty</code>），适合「至今」类场景。
      </p>
      <DemoBlock :codes="allowEmptyCodes"><AllowEmpty /></DemoBlock>
      <h2 id="日期多选">日期多选</h2>
      <p class="demo-note">
        <code>type="dates|weeks|quarters"</code> 或
        <code>multiple</code>；选中以标签展示，可逐个移除。
      </p>
      <DemoBlock :codes="multipleCodes"><Multiple /></DemoBlock>
      <h2 id="月与年">月 / 年</h2>
      <p class="demo-note">
        <code>type="month"</code> /
        <code>type="year"</code>（<code>picker</code>）。
      </p>
      <DemoBlock :codes="monthCodes"><Month /></DemoBlock>
      <h2 id="禁用日期">禁用日期</h2>
      <p class="demo-note">
        <code>disabled-date</code> / <code>disableDate</code>
      </p>
      <DemoBlock :codes="disabledDateCodes"><DisabledDate /></DemoBlock>
      <h2 id="快捷选项">快捷选项</h2>
      <p class="demo-note">
        <code>shortcuts</code>（EP）≡ <code>presets</code>（Ant）。
      </p>
      <DemoBlock :codes="shortcutsCodes"><Shortcuts /></DemoBlock>
      <h2 id="校验状态">校验状态</h2>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="date-picker-api">DatePicker API</h2>
      <ApiTable title="DatePicker Props" :rows="datePickerPropRows" />
      <ApiTable title="DatePicker Events" :rows="datePickerEventRows" />
      <ApiTable title="DatePicker Methods" :rows="datePickerMethodRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>需要从日历中选择单个日期或日期范围</li>
        <li>需要禁用部分日期、快捷区间或月/年粒度</li>
      </ul>
      <h2 id="别名">别名</h2>
      <ul>
        <li><code>clearable</code> ≡ <code>allowClear</code></li>
        <li><code>type</code> ≡ <code>mode</code> ≡ <code>picker</code></li>
        <li><code>shortcuts</code> ≡ <code>presets</code></li>
        <li><code>disabledDate</code> ≡ <code>disableDate</code></li>
        <li><code>mode="range"</code> ≡ <code>type="daterange"</code></li>
        <li><code>allowEmpty</code>：范围起止可分别留空</li>
        <li>
          <code>multiple</code> ≡ <code>type="dates|weeks|quarters"</code>
        </li>
        <li><code>showTime</code> ≡ <code>type="datetime"</code></li>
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
