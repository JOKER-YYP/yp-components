<template>
  <div class="demo-col">
    <div class="demo-line">
      <span>抽屉弹出模式：</span>
      <YpRadioGroup v-model="mode" option-type="button" size="sm">
        <YpRadioButton value="overlay">overlay</YpRadioButton>
        <YpRadioButton value="push">push</YpRadioButton>
      </YpRadioGroup>
    </div>
    <YpButton @click="open = true">打开抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      attach="body"
      :mode="mode"
      placement="right"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>当前 mode：{{ mode }}；整页 push 需 attach="body"。</p>
    </YpDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import type { DrawerMode } from "yp-shared";
const open = ref(false);
const mode = ref<DrawerMode>("push");
</script>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.demo-line {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
</style>
