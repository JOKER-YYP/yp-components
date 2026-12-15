<template>
  <div class="demo-row">
    <YpButton theme="primary" @click="open = true">打开抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="抽屉标题"
      :footer="true"
      :closable="true"
      @ok="onConfirm"
      @cancel="open = false"
    >
      <p>抽屉的内容。可承载展示性信息，在页面空间有限时增大扩展性。</p>
    </YpDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
function onConfirm() {
  open.value = false;
}
</script>
<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}
</style>
