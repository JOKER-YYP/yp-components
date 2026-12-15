<script setup lang="ts">
import { ref } from "vue";
const val = ref("a");
const bordered = ref("1");
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="val">
      <YpRadio value="a">选项 A</YpRadio> <YpRadio value="b">选项 B</YpRadio>
      <YpRadio value="c" disabled>禁用项</YpRadio>
    </YpRadioGroup>
    <YpRadioGroup v-model="bordered" size="sm">
      <YpRadio value="1" border>边框 A</YpRadio>
      <YpRadio value="2" border>边框 B</YpRadio>
      <YpRadio value="3" border disabled>禁用</YpRadio>
    </YpRadioGroup>
    <YpRadioGroup v-model="val" :options="['苹果', '香蕉', '橙子']" />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
</style>
