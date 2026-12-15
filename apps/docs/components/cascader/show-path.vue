<script setup lang="ts">
import { ref } from "vue";
import { regionOptions } from "./options";
const path = ref<Array<string | number>>(["zhejiang", "hangzhou", "xihu"]);
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">显示完整路径（默认）</span>
      <YpCascader
        v-model="path"
        :options="regionOptions"
        clearable
        style="width: 280px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label"
        >仅末级：show-all-levels=false / show-path=false</span
      >
      <YpCascader
        v-model="path"
        :options="regionOptions"
        :show-all-levels="false"
        clearable
        style="width: 280px"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">自定义分隔符 separator=" - "</span>
      <YpCascader
        v-model="path"
        :options="regionOptions"
        separator=" - "
        clearable
        style="width: 280px"
      />
    </div>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
