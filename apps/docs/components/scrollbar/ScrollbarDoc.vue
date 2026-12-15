<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Horizontal from "./horizontal.vue";
import MaxHeight from "./max-height.vue";
import Trigger from "./trigger.vue";
import Manual from "./manual.vue";
import {
  basicCodes,
  horizontalCodes,
  maxHeightCodes,
  triggerCodes,
  manualCodes,
} from "./codes";
import {
  scrollbarPropRows,
  scrollbarEventRows,
  scrollbarMethodRows,
  scrollbarSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Scrollbar 滚动条</h1>
    <p class="demo-intro">用于替换浏览器原生滚动条，统一视觉与交互。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">通过 <code>height</code> 设置固定高度。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="横向滚动">横向滚动</h2>
      <p class="demo-desc">
        内容宽度超出时出现横向滚动条（可用 <code>xScrollable</code> 关闭）。
      </p>
      <DemoBlock :codes="horizontalCodes"><Horizontal /></DemoBlock>
      <h2 id="最大高度">最大高度</h2>
      <p class="demo-desc"><code>maxHeight</code> 仅在内容溢出时滚动。</p>
      <DemoBlock :codes="maxHeightCodes"><MaxHeight /></DemoBlock>
      <h2 id="显示时机">显示时机</h2>
      <p class="demo-desc">
        <code>trigger</code> / <code>visibility</code>：hover（默认）、always /
        none、hide；也可用 <code>always</code>
      </p>
      <DemoBlock :codes="triggerCodes"><Trigger /></DemoBlock>
      <h2 id="手动滚动">手动滚动</h2>
      <p class="demo-desc">
        通过实例方法 <code>setScrollTop</code> /
        <code>scrollTo</code> 控制位置，默认
        <code>behavior: 'smooth'</code> 平滑过渡；监听 <code>scroll</code>
      </p>
      <DemoBlock :codes="manualCodes"><Manual /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="scrollbar-api">Scrollbar API</h2>
      <ApiTable title="Scrollbar Props" :rows="scrollbarPropRows" />
      <ApiTable title="Events" :rows="scrollbarEventRows" />
      <ApiTable title="Methods" :rows="scrollbarMethodRows" />
      <ApiTable title="Slots" :rows="scrollbarSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>固定高度列表、侧栏、弹层内容区需要统一滚动条样式</li>
        <li>需要手动控制滚动位置或监听触底加载</li>
        <li>需要 hover / always / hide 显示策略</li>
      </ul>
      <h2 id="注意">注意</h2>
      <ul>
        <li><code>native</code> 时回退为系统滚动条样式，不再渲染自定义滑块</li>
        <li>
          容器尺寸不变时可设
          <code>noresize</code> 以减少观察开销；内容变更后可调用
          <code>update</code>
        </li>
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
