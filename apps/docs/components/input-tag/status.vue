<script setup lang="ts">
import { ref } from "vue";
const tags = ref(["error"]);
const tags2 = ref(["warning"]);
</script>

<template>
  <div class="demo-col">
    <YpInputTag v-model="tags" status="error" style="max-width: 360px" />
    <YpInputTag v-model="tags2" status="warning" style="max-width: 360px" />
    <YpInputTag :model-value="['disabled']" disabled style="max-width: 360px" />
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
