<script setup lang="ts">
import { ref } from "vue";
const a = ref("");
const b = ref("");
const c = ref("");
const d = ref("");
const e = ref("提示文案");
</script>

<template>
  <div class="demo-col">
    <YpInput v-model="a" variant="outlined" placeholder="outlined" clearable />
    <YpInput v-model="b" variant="filled" placeholder="filled" clearable />
    <YpInput
      v-model="c"
      variant="borderless"
      placeholder="borderless"
      clearable
    />
    <YpInput
      v-model="d"
      variant="underlined"
      placeholder="underlined"
      clearable
    />
    <YpInput v-model="a" round placeholder="圆形 round" clearable />
    <YpInput v-model="a" loading placeholder="加载中" />
    <YpInput v-model="a" align="center" placeholder="居中对齐" />
    <YpInput v-model="e" status="danger" tips="请输入正确内容" clearable />
    <YpInput v-model="e" status="warning" tips="注意格式" />
    <YpInput v-model="e" status="success" tips="校验通过" />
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
