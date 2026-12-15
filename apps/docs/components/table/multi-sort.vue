<script setup lang="ts">
const columns = [ { title: '姓名', dataIndex: 'name', sorter: { compare: (a, b) => String(a.name).localeCompare(String(b.name)), multiple: 1, }, width: 120, }, { title: '部门', dataIndex: 'dept', sorter: { compare: (a, b) => String(a.dept).localeCompare(String(b.dept)), multiple: 2, }, width: 120, }, { title: '工龄', dataIndex: 'years', sorter: { compare: (a, b) => Number(a.years) - Number(b.years), multiple: 3, }, align: 'right' as const, width: 100, }, ]
const data = [ { key: '1', name: 'Tom', dept: '研发', years: 5 }, { key: '2', name: 'Jerry', dept: '市场', years: 3 }, { key: '3', name: 'Spike', dept: '研发', years: 8 }, { key: '4', name: 'Tyke', dept: '研发', years: 2 }, ]
</script>

<template>
  <YpTable :columns="columns" :data-source="data" />
  <p class="hint">
    列 <code>sorter.multiple</code> 越小优先级越高，可同时多列排序。
  </p>
</template>
<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
