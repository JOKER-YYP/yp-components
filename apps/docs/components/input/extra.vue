<script setup lang="ts">
import { ref } from "vue";
const pwd = ref("secret");
const area = ref("多行文本");
const auto = ref("自适应高度\n第二行");
</script>

<template>
  <div class="demo-col">
    <YpInput
      v-model="pwd"
      type="password"
      show-password
      placeholder="密码"
      clearable
    />
    <YpInput
      v-model="area"
      type="textarea"
      :rows="3"
      show-count
      :maxlength="100"
      placeholder="多行输入"
    />
    <YpInput
      v-model="auto"
      type="textarea"
      :autosize="{ minRows: 2, maxRows: 5 }"
      placeholder="autosize"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 360px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>
