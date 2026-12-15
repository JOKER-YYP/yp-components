<script setup lang="ts">
const snippet = `function greet(name) {
  return 'Hello, ' + name
}
greet('YP')`
</script>

<template>
  <div class="demo-col">
    <YpCode
      :code="snippet"
      language="javascript"
      theme="dark"
      copyable
      show-header
    />
  </div>
</template>