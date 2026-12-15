<script setup lang="ts">
import { ref } from "vue";
import { basicTreeData } from "./options";
const checked = ref<Array<string | number>>([]);
</script>

<template>
  <div>
    <YpTree
      v-model:checked-keys="checked"
      checkable
      check-strictly
      default-expand-all
      :tree-data="basicTreeData"
      style="max-width: 360px"
    />
    <p class="hint">父子不联动：{{ checked.join(", ") || "无" }}</p>
  </div>
</template>
<style scoped>
.hint {
  margin-top: 8px;
  font-size: 14px;
  color: var(--yp-color-text-secondary);
}
</style>
