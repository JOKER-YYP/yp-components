<script setup lang="ts">
const columns = [ { title: 'Name', dataIndex: 'name', width: 120, fixed: 'left' as const }, { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Address', dataIndex: 'address', width: 280 }, { title: 'Zip', dataIndex: 'zip', width: 100 }, { title: 'Action', dataIndex: 'action', width: 100, fixed: 'right' as const }, ]
const data = Array.from({ length: 20 }).map((_, i) => ({ key: String(i + 1), name: `User ${i + 1}`, date: `2016-05-${String((i % 28) + 1).padStart(2, '0')}`, address: 'No. 189, Grove St, Los Angeles', zip: `9000${i}`, action: '查看', }))
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    :scroll="{ x: 800, y: 240 }"
    bordered
  />
</template>
