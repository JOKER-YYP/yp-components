<script setup lang="ts">
import { ref } from "vue";
const active = ref("1");
</script>

<template>
  <YpTabs v-model="active" centered>
    <template #extra>
      <YpButton size="sm" variant="outline">操作</YpButton>
    </template>
    <YpTabPane tab-key="1" label="概览">带 extra / 居中导航</YpTabPane>
    <YpTabPane tab-key="2" label="明细">明细内容</YpTabPane>
  </YpTabs>
</template>
