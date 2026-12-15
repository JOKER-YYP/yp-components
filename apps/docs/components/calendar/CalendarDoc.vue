<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Mode from "./mode.vue";
import Theme from "./theme.vue";
import Weekend from "./weekend.vue";
import Disabled from "./disabled.vue";
import Cell from "./cell.vue";
import Multiple from "./multiple.vue";
import Lunar from "./lunar.vue";
import {
  basicCodes,
  modeCodes,
  themeCodes,
  weekendCodes,
  disabledCodes,
  cellCodes,
  multipleCodes,
  lunarCodes,
} from "./codes";
import { calendarPropRows, calendarEventRows, calendarSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Calendar 日历</h1>
    <p class="demo-intro">按月/年展示日期。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础">基础</h2>
      <p class="demo-desc">
        <code>v-model</code> 绑定选中日；<code>theme="card"</code> 卡片风格。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="模式">月 / 年</h2>
      <p class="demo-desc">
        <code>mode</code>：month / year（控制器亦可切换）。
      </p>
      <DemoBlock :codes="modeCodes"><Mode /></DemoBlock>
      <h2 id="风格">风格</h2>
      <p class="demo-desc">
        <code>theme</code> full / card；<code>fullscreen</code>
      </p>
      <DemoBlock :codes="themeCodes"><Theme /></DemoBlock>
      <h2 id="周起始与周末">周起始与周末</h2>
      <p class="demo-desc">
        <code>firstDayOfWeek</code>；控制器
        <code>controllerConfig.weekend</code> 可隐藏周末。
      </p>
      <DemoBlock :codes="weekendCodes"><Weekend /></DemoBlock>
      <h2 id="禁用">禁用日期</h2>
      <p class="demo-desc">
        <code>disabledDate</code> / <code>isDateDisabled</code>
      </p>
      <DemoBlock :codes="disabledCodes"><Disabled /></DemoBlock>
      <h2 id="单元格">自定义单元格</h2>
      <p class="demo-desc">
        <code>#cell</code> / <code>#date-cell</code> / <code>#cellAppend</code>
      </p>
      <DemoBlock :codes="cellCodes"><Cell /></DemoBlock>
      <h2 id="多选">多选</h2>
      <p class="demo-desc"><code>multiple</code></p>
      <DemoBlock :codes="multipleCodes"><Multiple /></DemoBlock>
      <h2 id="农历与节假日">农历与节假日</h2>
      <p class="demo-desc">
        <code>showLunar</code> /
        <code>showHoliday</code>
        本地计算标注（节假日含二十四节气）；<code>theme</code> 为
        <code>full</code> / <code>card</code> 均生效。也可直接调用
        <code>solarToLunar</code
        >、<code>getHoliday</code>、<code>getSolarTerm</code>、<code
          >getCalendarDayExtra</code
        >
      </p>
      <DemoBlock :codes="lunarCodes"><Lunar /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="calendar-api">Calendar API</h2>
      <ApiTable title="Calendar Props" :rows="calendarPropRows" />
      <ApiTable title="Calendar Events" :rows="calendarEventRows" />
      <ApiTable title="Calendar Slots" :rows="calendarSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>排班、活动日历、日程占位</li>
        <li>需要月/年切换与单元格自定义的场景</li>
      </ul>
      <h2 id="别名说明">别名说明</h2>
      <ul>
        <li><code>fullscreen=false</code>（Ant）→ <code>theme=card</code></li>
        <li><code>validRange</code>（Ant）↔ <code>range</code></li>
        <li><code>isDateDisabled</code>（Naive）↔ <code>disabledDate</code></li>
        <li><code>date-cell</code>（EP）↔ <code>cell</code></li>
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
.demo-desc {
  margin: 0 0 12px;
  color: var(--yp-color-text-secondary, #5c6778);
  font-size: 14px;
}
</style>
