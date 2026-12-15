<script setup lang="ts">
const snippet = `export function add(a: number, b: number) { return a + b
}`;
</script>

<template>
  <YpCode
    :code="snippet"
    language="typescript"
    show-header
    :copyable="{ tooltips: ['复制代码', '已复制'] }"
  />
</template>
