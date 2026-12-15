<template>
  <YpFlex component="section" gap="md" justify="center" class="panel">
    <YpTag>component="section"</YpTag>
    <YpTag theme="primary">自定义根节点</YpTag>
  </YpFlex>
</template>
<script setup lang="ts">
import { Flex as YpFlex, Tag as YpTag } from "yp-plus";
</script>
<style scoped>
.panel {
  padding: 16px;
  background: var(--yp-color-fill-secondary, #f5f5f5);
  border-radius: 8px;
}
</style>
