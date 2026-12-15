<script setup lang="ts">
import { ref } from 'vue'

const snippet = ref(`function greet(name) {
  return 'Hello, ' + name
}
greet('YP')`)
</script>

<template>
  <div class="demo-col">
    <YpCode
      v-model:code="snippet"
      language="javascript"
      editable
      show-line-numbers
      copyable
      theme="dark"
      show-header
    />
    <p class="demo-hint">当前长度：{{ snippet.length }} 字符（可直接在代码块内编辑）</p>
  </div>
</template>

<style scoped>
.demo-hint {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--yp-color-text-secondary, #888);
}
</style>