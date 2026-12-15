<script setup lang="ts">
import { ref } from "vue";
const sizeVal = ref(false);
const asyncVal = ref(false);
const pending = ref(false);
async function beforeChange() {
  pending.value = true;
  await new Promise((r) => setTimeout(r, 600));
  pending.value = false;
  return true;
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpSwitch v-model="sizeVal" size="sm" /> <YpSwitch v-model="sizeVal" />
      <YpSwitch v-model="sizeVal" size="lg" />
      <YpSwitch v-model="sizeVal" :round="false" />
    </div>
    <div class="demo-list">
      <div class="demo-item">
        <YpSwitch :model-value="true" loading />
        <span class="demo-item__label">loading（不可点）</span>
      </div>
      <div class="demo-item">
        <YpSwitch :model-value="true" disabled />
        <span class="demo-item__label">disabled</span>
      </div>
      <div class="demo-item">
        <YpSwitch :model-value="true" readonly />
        <span class="demo-item__label">readonly（不可切换）</span>
      </div>
      <div class="demo-item">
        <YpSwitch
          v-model="asyncVal"
          :loading="pending"
          :before-change="beforeChange"
        />
        <span class="demo-item__label">beforeChange（可切换，先 loading）</span>
      </div>
    </div>
    <YpSwitch
      v-model="sizeVal"
      inline-prompt
      checked-children="ON"
      un-checked-children="OFF"
      :width="56"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
.demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}
.demo-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
.demo-item {
  display: flex;
  align-items: center;
  gap: 10px;
}
.demo-item__label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
