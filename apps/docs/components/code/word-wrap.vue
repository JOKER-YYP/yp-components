<script setup lang="ts">
const snippet =
  "const veryLongVariableName = 'This is a very long string that would normally overflow the container and force horizontal scrolling without word-wrap enabled'";
</script>

<template><YpCode :code="snippet" language="javascript" word-wrap /></template>
