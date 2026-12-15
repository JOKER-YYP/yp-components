<template>
  <div class="demo-row">
    <YpButton @click="open = true">打开对话框</YpButton>
    <YpModal
      v-model="open"
      title="基础对话框"
      @ok="open = false"
      @cancel="open = false"
    >
      <p>这是一段对话框内容，可放置表单或说明文字。</p>
    </YpModal>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
