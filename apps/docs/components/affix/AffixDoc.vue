<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Container from "./container.vue";
import Callback from "./callback.vue";
import Boundary from "./boundary.vue";
import {
  basicCodes,
  extraCodes,
  containerCodes,
  callbackCodes,
  boundaryCodes,
} from "./codes";
import { affixPropRows, affixEventRows, affixExposeRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>Affix 固钉</h1>
    <p class="demo-intro">将元素固定在可视区域。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">默认吸顶；可用 <code>offsetTop</code> 设置偏移。</p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="吸底">吸底</h2>
      <p class="demo-desc">
        <code>position="bottom"</code> + <code>offset</code>（EP），或
        <code>offsetBottom</code>（Ant / TD）。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="滚动容器">指定滚动容器</h2>
      <p class="demo-desc">
        <code>container</code> / <code>listenTo</code> / 函数式
        <code>target</code> 监听自定义滚动区域。
      </p>
      <DemoBlock :codes="containerCodes"><Container /></DemoBlock>
      <h2 id="边界容器">边界容器</h2>
      <p class="demo-desc">
        EP：<code>target</code> 传选择器时作为边界，固钉不超出该区域。
      </p>
      <DemoBlock :codes="boundaryCodes"><Boundary /></DemoBlock>
      <h2 id="回调">固定状态回调</h2>
      <DemoBlock :codes="callbackCodes"><Callback /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="affix-api">Affix API</h2>
      <ApiTable title="Affix Props" :rows="affixPropRows" />
      <ApiTable title="Affix Events" :rows="affixEventRows" />
      <ApiTable title="Affix Exposes" :rows="affixExposeRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>工具条、筛选条吸顶</li>
        <li>操作按钮吸底</li>
        <li>在局部滚动容器内固定</li>
      </ul>
      <h2 id="对照">对照要点</h2>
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
  margin: 0.5rem 0 1rem;
  color: var(--yp-color-text-secondary, #666);
  font-size: 14px;
}
</style>
