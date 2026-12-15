<script setup lang="ts">
import { ref } from "vue";
const checked = ref(true);
const custom = ref("yes");
</script>

<template>
  <div class="demo-col">
    <YpCheckbox v-model="checked">同意协议</YpCheckbox>
    <YpCheckbox v-model="checked" size="sm">小尺寸</YpCheckbox>
    <YpCheckbox v-model="checked" size="lg">大尺寸</YpCheckbox>
    <YpCheckbox v-model="checked" border>带边框</YpCheckbox>
    <YpCheckbox disabled>禁用未选</YpCheckbox>
    <YpCheckbox :model-value="true" disabled>禁用已选</YpCheckbox>
    <YpCheckbox v-model="custom" true-value="yes" false-value="no">
      自定义选中值：{{ custom }}
    </YpCheckbox>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
