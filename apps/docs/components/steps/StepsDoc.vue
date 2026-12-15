<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Interactive from "./interactive.vue";
import { basicCodes, extraCodes, interactiveCodes } from "./codes";
import { stepItemPropRows, stepsEventRows, stepsPropRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Steps 步骤条</h1>
    <p class="demo-intro">引导用户按流程完成任务。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        <code>current</code> /
        <code>v-model:current</code
        >（<code>active</code>）；连接线随完成态变色。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="方向与风格">垂直 / 点状 / 箭头分隔</h2>
      <p class="demo-desc">
        <code>direction|layout|vertical</code
        >、<code>theme=dot</code>、<code>separator</code>（line / dashed /
        arrow）。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="可点击与图标">可点击 / 图标 / 顺序</h2>
      <p class="demo-desc">
        非 <code>readonly</code> 时可点切换；支持自定义
        <code>icon</code>、<code>sequence=reverse</code>、<code>size</code>
      </p>
      <DemoBlock :codes="interactiveCodes"><Interactive /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="steps-api">Steps API</h2>
      <ApiTable title="Steps Props" :rows="stepsPropRows" />
      <ApiTable title="StepItem 字段" :rows="stepItemPropRows" />
      <ApiTable title="Steps Events" :rows="stepsEventRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>分步表单、向导、审批进度</li>
        <li>需要让用户清楚当前所处阶段</li>
      </ul>
      <h2 id="对照四库">对照四库</h2>
      <ul>
        <li>
          ✅ TD current·layout·options·readonly·separator·sequence·theme·change
        </li>
        <li>
          ✅ Ant current·direction·items·status·dot·size·onChange·disabled
        </li>
        <li>✅ EP active·process/finish-status·align-center·simple·space</li>
        <li>✅ Naive current·status·size·vertical·content-placement</li>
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
  color: var(--yp-color-text-secondary, rgba(0, 0, 0, 0.6));
  font-size: 14px;
  line-height: 1.6;
}
.demo-desc code {
  font-size: 13px;
}
</style>
