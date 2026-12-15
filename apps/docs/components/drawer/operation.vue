<template>
  <div class="demo-row">
    <YpButton @click="open = true">打开可操作抽屉</YpButton>
    <YpDrawer
      v-model="open"
      title="编辑信息"
      :footer="true"
      size="medium"
      @ok="onOk"
      @cancel="open = false"
    >
      <div class="field">
        <span class="label">标签 A</span>
        <YpInput v-model="form.a" placeholder="请输入" block />
      </div>
      <div class="field">
        <span class="label">标签 B</span>
        <YpInput v-model="form.b" placeholder="请输入" block />
      </div>
      <div class="field">
        <span class="label">标签 C</span>
        <YpInput v-model="form.c" placeholder="请输入" block />
      </div>
    </YpDrawer>
  </div>
</template>
<script setup lang="ts">
import { reactive, ref } from "vue";
const open = ref(false);
const form = reactive({ a: "", b: "", c: "" });
function onOk() {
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
.field {
  margin-bottom: 20px;
}
.field:last-child {
  margin-bottom: 0;
}
.label {
  display: block;
  margin-bottom: 8px;
  color: var(--yp-color-text-secondary, #666);
  font-size: 13px;
}
</style>
