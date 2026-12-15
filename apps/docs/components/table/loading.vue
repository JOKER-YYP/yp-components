<script setup lang="ts">
import { ref } from 'vue'
const loading = ref(false)
const columns = [ { title: 'Name', dataIndex: 'name' }, { title: 'Email', dataIndex: 'email', ellipsis: true }, ]
const data = ref([ { key: '1', name: 'Tom', email: 'tom@example.com' }, { key: '2', name: 'Jerry', email: 'jerry@example.com' }, ])
function reload() { loading.value = true
setTimeout(() => { loading.value = false }, 1200) }
</script>

<template>
  <div class="demo-stack">
    <YpButton size="sm" @click="reload">重新加载</YpButton>
    <YpTable
      :columns="columns"
      :data-source="data"
      :loading="loading"
      empty-text="暂无数据"
    />
  </div>
</template>
<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
}
.demo-stack :deep(.yp-table) {
  width: 100%;
}
</style>
