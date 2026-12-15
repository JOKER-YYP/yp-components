<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Primary from "./primary.vue";
import Controlled from "./controlled.vue";
import NoMask from "./no-mask.vue";
import {
  basicCodes,
  primaryCodes,
  controlledCodes,
  noMaskCodes,
} from "./codes";
import {
  tourPropRows,
  tourStepPropRows,
  tourEventRows,
  tourSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Tour 漫游引导</h1>
    <p class="demo-intro">分步引导用户熟悉界面。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        通过 <code>steps</code> 配置目标与文案，<code>v-model:open</code>
        控制开关。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="主色风格">主色风格</h2>
      <p class="demo-desc"><code>type="primary"</code> 使用主题色卡片。</p>
      <DemoBlock :codes="primaryCodes"><Primary /></DemoBlock>
      <h2 id="受控步骤">受控步骤</h2>
      <p class="demo-desc"><code>v-model:current</code> 外部控制步骤。</p>
      <DemoBlock :codes="controlledCodes"><Controlled /></DemoBlock>
      <h2 id="关闭遮罩">关闭遮罩</h2>
      <p class="demo-desc">
        默认带遮罩高亮目标；设置 <code>:mask="false"</code>（或
        <code>:show-overlay="false"</code>）可关闭遮罩。
      </p>
      <DemoBlock :codes="noMaskCodes"><NoMask /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="tour-api">Tour API</h2>
      <ApiTable title="Tour Props" :rows="tourPropRows" />
      <ApiTable title="TourStep" :rows="tourStepPropRows" />
      <ApiTable title="Events" :rows="tourEventRows" />
      <ApiTable title="Slots" :rows="tourSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>新功能上线、复杂表单或后台系统首次引导</li>
        <li>需要高亮页面元素并分步说明</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li>
          <code>target</code> /
          <code>element</code> 支持选择器、元素或返回元素的函数；为空则居中
        </li>
        <li>默认带遮罩；可用 <code>:mask="false"</code> 关闭</li>
        <li>点击遮罩默认不关闭；可通过关闭按钮、跳过、完成或 ESC 结束</li>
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
