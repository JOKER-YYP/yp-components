<template>
  <div class="demo-col">
    <YpRadioGroup v-model="size" option-type="button" size="sm">
      <YpRadioButton value="small">小</YpRadioButton>
      <YpRadioButton value="medium">中</YpRadioButton>
      <YpRadioButton value="large">大</YpRadioButton>
      <YpRadioButton value="200">200</YpRadioButton>
      <YpRadioButton value="400px">400px</YpRadioButton>
      <YpRadioButton value="50%">50%</YpRadioButton>
    </YpRadioGroup>
    <YpButton @click="open = true">打开抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      placement="right"
      :size="size"
      :footer="true"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>当前 size：{{ size }}</p>
    </YpDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
const size = ref("small");
</script>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
