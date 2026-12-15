<script setup lang="ts">
import { ref } from "vue";
import {
  MENU_ICON_DASHBOARD,
  MENU_ICON_SERVER,
  MENU_ICON_USER,
} from "yp-shared";
const value = ref("profile");
const expanded = ref(["user"]);
const items = [
  { key: "dashboard", label: "仪表盘", icon: MENU_ICON_DASHBOARD },
  {
    key: "user",
    label: "个人中心",
    icon: MENU_ICON_USER,
    children: [
      { key: "profile", label: "个人资料" },
      {
        key: "account",
        label: "账号管理",
        children: [
          { key: "security", label: "安全设置" },
          { key: "notify", label: "消息通知" },
        ],
      },
    ],
  },
  { key: "resource", label: "资源列表", icon: MENU_ICON_SERVER },
  {
    key: "disabled",
    label: "禁用菜单",
    icon: MENU_ICON_SERVER,
    disabled: true,
  },
];
</script>

<template>
  <div class="demo-side">
    <YpMenu
      v-model="value"
      v-model:expanded="expanded"
      :items="items"
      :width="['232px', '64px']"
      expand-mutex
    >
      <template #logo> <strong class="demo-logo">YP Design</strong> </template>
      <template #operations>
        <YpButton size="sm" variant="outline">操作</YpButton>
      </template>
    </YpMenu>
  </div>
</template>
<style scoped>
.demo-side {
  height: 420px;
  border: 1px solid var(--yp-color-border, #e7e7e7);
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}
.demo-logo {
  font-size: 16px;
  color: var(--yp-color-primary, #0052d9);
}
</style>
