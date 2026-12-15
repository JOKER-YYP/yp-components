<script setup lang="ts">
const columns = [ { title: '商品', dataIndex: 'name', width: 160 }, { title: '单价', dataIndex: 'price', align: 'right' as const, width: 120 }, { title: '数量', dataIndex: 'qty', align: 'right' as const, width: 100 }, { title: '小计', dataIndex: 'total', align: 'right' as const, width: 120 }, ]
const data = [ { key: '1', name: '键盘', price: 299, qty: 2, total: 598 }, { key: '2', name: '鼠标', price: 89, qty: 3, total: 267 }, { key: '3', name: '显示器', price: 1299, qty: 1, total: 1299 }, ]
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    show-summary
    sum-text="合计"
    bordered
  />
</template>
