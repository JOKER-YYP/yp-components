<script setup lang="ts">
const data = {
  ok: true,
  code: 0,
  data: {
    user: { id: 12, name: 'Ada', roles: ['admin', 'editor'] },
    meta: { page: 1, total: 26 },
  },
  message: 'success',
}
</script>

<template>
  <YpJsonViewer :value="data" :default-expand-depth="2" />
</template>
