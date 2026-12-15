<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Extra from "./extra.vue";
import Shape from "./shape.vue";
import Container from "./container.vue";
import { basicCodes, extraCodes, shapeCodes, containerCodes } from "./codes";
import { backTopPropRows, backTopEventRows, backTopSlotRows } from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>BackTop 回到顶部</h1>
    <p class="demo-intro">长页面快捷返回顶部。</p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        在演示滚动区内向下滚动，超过
        <code>visibilityHeight</code> 后右下角出现按钮。
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="位置自定义">位置与内容</h2>
      <p class="demo-desc">
        自定义插槽内容与 <code>theme</code>；同样监听演示区内滚动。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
      <h2 id="形状主题">形状与主题</h2>
      <p class="demo-desc">
        <code>shape</code> / <code>theme</code> / <code>size</code>；
        <code>:show="true"</code> 常显便于预览。
      </p>
      <DemoBlock :codes="shapeCodes"><Shape /></DemoBlock>
      <h2 id="滚动容器">指定滚动容器</h2>
      <p class="demo-desc">
        <code>container</code> / <code>listenTo</code> /
        <code>target</code> 监听自定义区域。
      </p>
      <DemoBlock :codes="containerCodes"><Container /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="back-top-api">BackTop API</h2>
      <ApiTable title="BackTop Props" :rows="backTopPropRows" />
      <ApiTable title="BackTop Events" :rows="backTopEventRows" />
      <ApiTable title="BackTop Slots" :rows="backTopSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>文档、列表、长表单等长页面</li>
        <li>局部滚动容器内返回顶部</li>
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
