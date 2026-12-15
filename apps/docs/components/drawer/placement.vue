<template>
  <div class="demo-col">
    <YpRadioGroup v-model="placement" option-type="button" size="sm">
      <YpRadioButton value="left">左侧</YpRadioButton>
      <YpRadioButton value="right">右侧</YpRadioButton>
      <YpRadioButton value="top">上方</YpRadioButton>
      <YpRadioButton value="bottom">下方</YpRadioButton>
    </YpRadioGroup>
    <YpButton @click="open = true">打开抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      :placement="placement"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>当前 placement：{{ placement }}</p>
      <p>也支持 <code>direction</code>（rtl / ltr / ttb / btt）。</p>
    </YpDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import type { DrawerPlacement } from "yp-shared";
const open = ref(false);
const placement = ref<DrawerPlacement>("right");
</script>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
