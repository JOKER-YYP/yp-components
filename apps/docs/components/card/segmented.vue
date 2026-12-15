<script setup lang="ts">
import { ref } from "vue";
const visible = ref(true);
</script>

<template>
  <YpCard
    v-if="visible"
    title="分段与可关闭"
    closable
    :header-bordered="false"
    :segmented="{ content: true, footer: 'soft', action: true }"
    style="max-width: 400px"
    @close="visible = false"
  >
    <template #extra>Extra</template> Naive segmented：content / footer / action
    可分段或 soft。 <template #footer>Footer</template>
    <template #action>
      <YpButton size="sm" variant="outline">取消</YpButton>
      <YpButton size="sm">操作</YpButton>
    </template>
  </YpCard>
  <YpButton v-else size="sm" @click="visible = true">重新打开</YpButton>
</template>
