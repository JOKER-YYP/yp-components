<script setup lang="ts">
import { ref } from "vue";
const active = ref("a");
</script>

<template>
  <div class="demo-col">
    <YpTabs v-model="active" type="card">
      <YpTabPane tab-key="a" label="卡片一">卡片样式 A</YpTabPane>
      <YpTabPane tab-key="b" label="卡片二">卡片样式 B</YpTabPane>
    </YpTabs>
    <YpTabs v-model="active" type="border-card">
      <YpTabPane tab-key="a" label="边框卡片一">border-card A（EP）</YpTabPane>
      <YpTabPane tab-key="b" label="边框卡片二">border-card B</YpTabPane>
    </YpTabs>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>
