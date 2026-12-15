<script setup lang="ts">
import { ref } from "vue";
const active = ref("1");
</script>

<template>
  <YpTabs v-model="active">
    <YpTabPane tab-key="1" label="概览">概览内容</YpTabPane>
    <YpTabPane tab-key="2" label="明细">明细内容</YpTabPane>
    <YpTabPane tab-key="3" label="设置" disabled>禁用项</YpTabPane>
  </YpTabs>
</template>
