<script setup lang="ts">
import { ref } from "vue";
import { MENU_ICON_HOME, MENU_ICON_LIST, MENU_ICON_SETTING } from "yp-shared";
const current = ref(1);
const items = [
  {
    title: "登录",
    description: "账号校验",
    icon: MENU_ICON_HOME,
    value: "login",
  },
  {
    title: "填写",
    description: "表单信息",
    icon: MENU_ICON_LIST,
    value: "form",
    subTitle: "Left 00:00:08",
  },
  {
    title: "设置",
    description: "偏好配置",
    icon: MENU_ICON_SETTING,
    value: "setting",
    disabled: true,
  },
  { title: "完成", description: "提交成功", value: "done" },
];
</script>

<template>
  <div class="demo-steps">
    <YpSteps
      v-model:current="current"
      :items="items"
      size="small"
      status="process"
      finish-status="finish"
    />
    <p class="demo-steps__hint">
      点击步骤可切换（禁用项不可点）。当前：{{ current }}
    </p>
    <YpSteps
      :current="1"
      sequence="reverse"
      separator="dashed"
      :items="[
        { title: '正向第一步' },
        { title: '正向第二步' },
        { title: '正向第三步' },
      ]"
    />
  </div>
</template>
<style scoped>
.demo-steps {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 760px;
}
.demo-steps__hint {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, rgba(0, 0, 0, 0.6));
}
</style>
