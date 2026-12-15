<script setup lang="ts">
const columns = [ { title: 'Name', dataIndex: 'name', filters: [ { text: 'Tom', value: 'Tom' }, { text: 'Jerry', value: 'Jerry' }, ], filterMethod: (value: string | number | boolean, row: Record<string, unknown>) => row.name === value, }, { title: 'City', dataIndex: 'city', filters: [ { text: 'LA', value: 'LA' }, { text: 'NY', value: 'NY' }, { text: 'SF', value: 'SF' }, ], }, { title: 'Score', dataIndex: 'score', align: 'right' as const, width: 100 }, ]
const data = [ { key: '1', name: 'Tom', city: 'LA', score: 90 }, { key: '2', name: 'Jerry', city: 'NY', score: 75 }, { key: '3', name: 'Tom', city: 'SF', score: 88 }, { key: '4', name: 'Spike', city: 'LA', score: 82 }, ]
</script>

<template><YpTable :columns="columns" :data-source="data" /></template>
