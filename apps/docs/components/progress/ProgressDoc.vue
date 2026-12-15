<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Status from "./status.vue";
import Circle from "./circle.vue";
import Inside from "./inside.vue";
import Custom from "./custom.vue";
import Size from "./size.vue";
import {
  basicCodes,
  statusCodes,
  circleCodes,
  insideCodes,
  customCodes,
  sizeCodes,
} from "./codes";
import { progressPropRows, progressSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Progress 进度条</h1>
    <p class="demo-intro">展示操作的当前进度。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="状态">状态</h2>
      <p class="demo-note">
        <code>success</code> / <code>warning</code> /
        <code>exception</code>；亦支持 TD·<code>error</code>→exception。
      </p>
      <DemoBlock :codes="statusCodes"><Status /></DemoBlock>
      <h2 id="环形">环形 / 仪表盘</h2>
      <DemoBlock :codes="circleCodes"><Circle /></DemoBlock>
      <h2 id="内嵌文案">内嵌文案 / plump</h2>
      <p class="demo-note">
        <code>textInside</code>；<code>indicatorPlacement="inside"</code>；<code
          >theme="plump"</code
        >
      </p>
      <DemoBlock :codes="insideCodes"><Inside /></DemoBlock>
      <h2 id="自定义">颜色 / 格式 / 分段 / 条纹</h2>
      <DemoBlock :codes="customCodes"><Custom /></DemoBlock>
      <h2 id="尺寸">尺寸</h2>
      <DemoBlock :codes="sizeCodes"><Size /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="progress-api">Progress API</h2>
      <ApiTable title="Progress Props" :rows="progressPropRows" />
      <ApiTable title="Progress Slots" :rows="progressSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>上传、导入等耗时操作</li>
        <li>步骤完成度、任务进度展示</li>
      </ul>
      <h2 id="别名对照">别名对照</h2>
      <ul>
        <li>百分比：<code>percent</code>；EP·TD·<code>percentage</code></li>
        <li>类型：Ant·EP·<code>type</code>；<code>theme</code>（含 plump）</li>
        <li>
          显示文案：<code>showInfo</code>；<code>showText</code>；<code>showIndicator</code>；<code
            >label</code
          >
        </li>
        <li>
          颜色：<code>strokeColor</code> /
          <code>railColor</code>；EP·<code>color</code>；<code>trackColor</code>
        </li>
        <li>
          不确定：<code>indeterminate</code>；<code>processing</code>；<code
            >status="active"</code
          >
        </li>
        <li>状态：<code>exception</code>；TD·<code>error</code></li>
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
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
