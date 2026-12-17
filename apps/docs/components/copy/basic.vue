<script setup lang="ts">
const text = 'YP Copy — hello from clipboard'
</script>

<template>
  <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
    <code>{{ text }}</code>
    <YpCopy :text="text" />
  </div>
</template>
