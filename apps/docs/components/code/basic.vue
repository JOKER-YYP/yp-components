<script setup lang="ts">
const snippet = `function greet(name) { return 'Hello, ' + name
} greet('YP')`;
</script>

<template><YpCode :code="snippet" language="javascript" copyable /></template>
