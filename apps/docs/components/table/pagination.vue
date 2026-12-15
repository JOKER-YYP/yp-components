<script setup lang="ts">
const columns = [ { title: 'ID', dataIndex: 'id', width: 80 }, { title: 'Name', dataIndex: 'name', width: 120 }, { title: 'Status', dataIndex: 'status', width: 100 }, { title: 'Address', dataIndex: 'address' }, ]
const data = Array.from({ length: 23 }, (_, i) => ({ key: String(i + 1), id: i + 1, name: `User ${i + 1}`, status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Pending' : 'Closed', address: 'No. 189, Grove St, Los Angeles', }))
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    :pagination="{ pageSize: 5, showQuickJumper: true, showSizeChanger: true }"
    :max-height="280"
    stripe
  />
</template>
