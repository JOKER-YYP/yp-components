<script setup lang="ts">
import { ref } from "vue";
import { MENU_ICON_HOME } from "yp-shared";
const lightValue = ref("home");
const darkValue = ref("home");
const items = [
  { key: "home", label: "首页", icon: MENU_ICON_HOME },
  {
    key: "docs",
    label: "文档",
    children: [
      { key: "guide", label: "指南" },
      { key: "api", label: "API" },
    ],
  },
  { key: "about", label: "关于" },
  { key: "disabled", label: "禁用", disabled: true },
];
</script>

<template>
  <div class="demo-head">
    <YpMenu
      v-model="lightValue"
      mode="horizontal"
      theme="light"
      expand-type="popup"
      :items="items"
    >
      <template #logo> <span class="demo-logo">YP</span> </template>
      <template #operations>
        <YpButton size="sm" variant="text">搜索</YpButton>
        <YpButton size="sm" variant="text">消息</YpButton>
      </template>
    </YpMenu>
    <div class="demo-head__gap" />
    <YpMenu
      v-model="darkValue"
      mode="horizontal"
      theme="dark"
      expand-type="popup"
      :items="items"
    >
      <template #logo>
        <span class="demo-logo demo-logo--dark">YP</span>
      </template>
      <template #operations> <span class="demo-ops">操作区</span> </template>
    </YpMenu>
  </div>
</template>
<style scoped>
.demo-head {
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 8px;
  overflow: visible;
}
.demo-head__gap {
  height: 16px;
  background: var(--yp-color-bg-page, #f5f5f5);
}
.demo-logo {
  display: inline-flex;
  align-items: center;
  height: 32px;
  font-size: 16px;
  font-weight: 600;
  line-height: 32px;
  color: var(--yp-color-primary, #0052d9);
}
.demo-logo--dark {
  color: #fff;
}
.demo-ops {
  display: inline-flex;
  align-items: center;
  height: 32px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  line-height: 32px;
  padding-right: 8px;
} /* 顶栏操作按钮与菜单项同高 */
.demo-head :deep(.yp-menu--head .yp-menu__operations .yp-btn) {
  height: 32px;
  min-height: 32px;
  padding-top: 0;
  padding-bottom: 0;
  line-height: 32px;
  display: inline-flex;
  align-items: center;
}
</style>
