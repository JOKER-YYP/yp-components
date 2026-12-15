<script setup lang="ts">
const columns = [ { title: 'Date', dataIndex: 'date', width: 140 }, { title: 'Name', dataIndex: 'name', width: 120, resizable: true }, { title: 'City', dataIndex: 'city', width: 100 }, { title: 'Address', dataIndex: 'address', minWidth: 160 }, ]
const data = [ { key: '1', date: '2016-05-03', name: 'Tom', city: 'LA', address: 'No. 189, Grove St, Los Angeles' }, { key: '2', date: '2016-05-02', name: 'Jerry', city: 'NY', address: 'Broadway 221B' }, { key: '3', date: '2016-05-04', name: 'Spike', city: 'LA', address: 'Sunset Blvd.' }, ]
</script>

<template>
  <YpTable :columns="columns" :data-source="data" bordered />
  <p class="hint">
    开启 border 后，在表头列分隔处拖拽可调整列宽（列
    <code>resizable: false</code> 可禁用）。
  </p>
</template>
<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
