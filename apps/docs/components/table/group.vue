<script setup lang="ts">
const columns = [ { title: '姓名', dataIndex: 'name', width: 120 }, { title: '语文', children: [ { title: '期中', dataIndex: 'chineseMid', align: 'right' as const, width: 90 }, { title: '期末', dataIndex: 'chineseFinal', align: 'right' as const, width: 90 }, ], }, { title: '数学', children: [ { title: '期中', dataIndex: 'mathMid', align: 'right' as const, width: 90 }, { title: '期末', dataIndex: 'mathFinal', align: 'right' as const, width: 90 }, ], }, ]
const data = [ { key: '1', name: 'Tom', chineseMid: 88, chineseFinal: 92, mathMid: 95, mathFinal: 97, }, { key: '2', name: 'Jerry', chineseMid: 76, chineseFinal: 80, mathMid: 82, mathFinal: 85, }, ]
</script>

<template><YpTable :columns="columns" :data-source="data" bordered /></template>
