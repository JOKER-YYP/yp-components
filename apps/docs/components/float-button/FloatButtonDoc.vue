<script setup lang="ts">
import { ref } from "vue";
import ComponentTabs from "../../.vitepress/theme/components/ComponentTabs.vue";
import DemoBlock from "../../.vitepress/theme/components/DemoBlock.vue";
import ApiTable from "../../.vitepress/theme/components/ApiTable.vue";
import Basic from "./basic.vue";
import Shape from "./shape.vue";
import BadgeDemo from "./badge.vue";
import Drag from "./drag.vue";
import Extra from "./extra.vue";
import {
  basicCodes,
  shapeCodes,
  badgeCodes,
  dragCodes,
  extraCodes,
} from "./codes";
import {
  floatButtonPropRows,
  floatButtonGroupPropRows,
  floatButtonEventRows,
  floatButtonSlotRows,
} from "./api";
const tab = ref<"demo" | "api" | "guide">("demo");
</script>

<template>
  <div class="component-doc">
    <h1>FloatButton 悬浮按钮</h1>
    <p class="demo-intro">
      固定在页面边缘的快捷操作按钮，支持按钮组与菜单模式。
    </p>
    <ComponentTabs v-model="tab" />
    <div v-show="tab === 'demo'">
      <h2 id="基础用法">基础用法</h2>
      <p class="demo-desc">
        <code>type</code> 切换默认 / 主色；演示区内使用
        <code>position="absolute"</code>
      </p>
      <DemoBlock :codes="basicCodes"><Basic /></DemoBlock>
      <h2 id="形状与描述">形状与描述</h2>
      <p class="demo-desc">
        <code>shape="square"</code> 时可展示 <code>description</code>（Ant
        content / TD text）。
      </p>
      <DemoBlock :codes="shapeCodes"><Shape /></DemoBlock>
      <h2 id="徽标">徽标</h2>
      <p class="demo-desc">
        <code>badge</code> 数字或 <code>true</code> 圆点。
      </p>
      <DemoBlock :codes="badgeCodes"><BadgeDemo /></DemoBlock>
      <h2 id="拖拽吸附">拖拽与贴边吸附</h2>
      <p class="demo-desc">
        <code>draggable</code> 开启拖拽；<code>magnet</code> 默认左右贴边， 可设
        <code>'y'</code> 上下或 <code>'xy'</code> 四边；
        <code>magnetDistance</code> 自定义贴边距离；<code>bounds</code>
        限制不超出内容区。
      </p>
      <DemoBlock :codes="dragCodes"><Drag /></DemoBlock>
      <h2 id="按钮组">按钮组与菜单</h2>
      <p class="demo-desc">
        未设 <code>trigger</code> 为平铺组；设
        <code>trigger="click|hover"</code> 进入菜单模式（Ant / Naive）。
      </p>
      <DemoBlock :codes="extraCodes"><Extra /></DemoBlock>
    </div>
    <div v-show="tab === 'api'">
      <h2 id="float-button-api">FloatButton API</h2>
      <ApiTable title="FloatButton Props" :rows="floatButtonPropRows" />
      <ApiTable
        title="FloatButtonGroup Props"
        :rows="floatButtonGroupPropRows"
      />
      <ApiTable title="Events" :rows="floatButtonEventRows" />
      <ApiTable title="Slots" :rows="floatButtonSlotRows" />
    </div>
    <div v-show="tab === 'guide'" class="vp-doc">
      <h2 id="何时使用">何时使用</h2>
      <ul>
        <li>全局客服、帮助、快速创建</li>
        <li>一组相关快捷操作（菜单展开）</li>
      </ul>
      <h2 id="对照要点">对照要点</h2>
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
  color: var(--yp-demo-muted, #5c6778);
  font-size: 14px;
}
</style>
