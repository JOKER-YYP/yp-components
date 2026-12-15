<template>
  <div class="yp-drawer-demo-box">
    <div class="yp-drawer-demo-inner">
      <YpDrawer
        v-model="open"
        title="抽屉标题"
        attach=".yp-drawer-demo-inner"
        show-in-attached-element
        :placement="placement"
        :mode="mode"
        :footer="true"
        @ok="open = false"
        @cancel="open = false"
      >
        <p>在当前父容器内展示（showInAttachedElement）。</p>
      </YpDrawer>
      <div class="demo-line">
        <span>抽屉弹出方向：</span>
        <YpRadioGroup v-model="placement" option-type="button" size="sm">
          <YpRadioButton value="left">左侧</YpRadioButton>
          <YpRadioButton value="right">右侧</YpRadioButton>
          <YpRadioButton value="top">上方</YpRadioButton>
          <YpRadioButton value="bottom">下方</YpRadioButton>
        </YpRadioGroup>
      </div>
      <div class="demo-line">
        <span>抽屉弹出模式：</span>
        <YpRadioGroup v-model="mode" option-type="button" size="sm">
          <YpRadioButton value="overlay">overlay</YpRadioButton>
          <YpRadioButton value="push">push</YpRadioButton>
        </YpRadioGroup>
      </div>
      <YpButton @click="open = true">打开抽屉</YpButton>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import type { DrawerMode, DrawerPlacement } from "yp-shared";
const open = ref(false);
const placement = ref<DrawerPlacement>("right");
const mode = ref<DrawerMode>("overlay");
</script>
<style scoped>
.yp-drawer-demo-box {
  position: relative;
  height: 360px;
  overflow: hidden;
  border: 1px solid var(--yp-color-border, #ebedf0);
  border-radius: 4px;
}
.yp-drawer-demo-inner {
  position: relative;
  height: 100%;
  padding: 24px;
  box-sizing: border-box;
  transition: margin 300ms cubic-bezier(0.7, 0.3, 0.1, 1);
}
.demo-line {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 12px;
}
</style>
