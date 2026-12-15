<script setup lang="ts">
import { ref } from "vue";
import { MENU_ICON_CHART, MENU_ICON_LIST } from "yp-shared";
const value = ref("1");
const expanded = ref(["sub"]);
const items = [
  { key: "1", label: "概况", icon: MENU_ICON_CHART },
  {
    key: "sub",
    label: "列表页",
    icon: MENU_ICON_LIST,
    children: [
      { key: "2", label: "基础列表" },
      { key: "3", label: "卡片列表" },
    ],
  },
  { type: "divider" },
  {
    type: "group",
    key: "g1",
    groupTitle: "分组",
    children: [
      { key: "4", label: "表单页" },
      { key: "5", label: "危险项", danger: true },
    ],
  },
];
</script>

<template>
  <div class="demo-dark">
    <YpMenu
      v-model="value"
      v-model:expanded="expanded"
      theme="dark"
      expand-mutex
      :width="232"
      :items="items"
    >
      <template #logo> <strong class="demo-logo">暗色侧栏</strong> </template>
      <template #operations> <span class="demo-ops">底部操作</span> </template>
    </YpMenu>
  </div>
</template>
<style scoped>
.demo-dark {
  height: 480px;
  border-radius: 8px;
  overflow: hidden;
  background: #242424;
}
.demo-logo,
.demo-ops {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}
.demo-ops {
  opacity: 0.65;
  font-size: 12px;
}
</style>
