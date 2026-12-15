<script setup lang="ts">
const columns = [ { title: 'Name', key: 'name', dataIndex: 'name' }, { title: 'Age', key: 'age', dataIndex: 'age', width: 100 }, { title: 'Address', key: 'address', dataIndex: 'address' },
]
const data = [ { key: 0, name: 'Tom', age: 24, address: 'New York No. 1 Lake Park' }, { key: 1, name: 'Jerry', age: 25, address: 'London No. 1 Lake Park' }, { key: 2, name: 'Spike', age: 26, address: 'Sydney No. 1 Lake Park' }, { key: 3, name: 'Tyke', age: 22, address: 'Tokyo No. 1 Lake Park' },
]
</script>

<template><YpTable :columns="columns" :data="data" /></template>
