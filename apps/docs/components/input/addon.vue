<script setup lang="ts">
import { ref } from "vue";
const val = ref("");
const url = ref("yp-ui.com");
</script>

<template>
  <div class="demo-col">
    <YpInput v-model="val" placeholder="前后缀图标" clearable>
      <template #prefix>🔍</template> <template #suffix>元</template>
    </YpInput>
    <YpInput v-model="url" placeholder="域名">
      <template #prepend>https://</template> <template #append>.com</template>
    </YpInput>
    <YpInput v-model="val" placeholder="组合 addon" clearable>
      <template #addonBefore>http://</template>
      <template #addonAfter>Go</template>
    </YpInput>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
  max-width: 420px;
}
.demo-col :deep(.yp-input-wrap) {
  width: 100%;
}
</style>
