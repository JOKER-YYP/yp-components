<script setup lang="ts">
const columns = [ { title: '部门 / 小组', dataIndex: 'name', width: 280 }, { title: '负责人', dataIndex: 'leader', width: 120 }, { title: '人数', dataIndex: 'count', align: 'right' as const, width: 100 }, ]
const data = [ { key: '1', name: '研发中心', leader: 'Alice', count: 42, children: [ { key: '1-1', name: '前端组', leader: 'Bob', count: 12 }, { key: '1-2', name: '后端组', leader: 'Carol', count: 18, children: [ { key: '1-2-1', name: '基础架构', leader: 'Dave', count: 6 }, { key: '1-2-2', name: '业务研发', leader: 'Eve', count: 12 }, ], }, ], }, { key: '2', name: '市场部', leader: 'Frank', count: 15 }, ]
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    default-expand-all-rows
    bordered
  />
</template>
