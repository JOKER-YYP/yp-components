<script setup lang="ts">
const columns = [ { label: 'Date', prop: 'date', width: 150 }, { label: 'Name', prop: 'name', width: 120 }, { label: 'Address', prop: 'address' }, ]
const data = [ { key: '1', date: '2016-05-03', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '2', date: '2016-05-02', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '3', date: '2016-05-04', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, { key: '4', date: '2016-05-01', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' }, ]
</script>

<template>
  <div class="demo-stack">
    <YpTable :columns="columns" :data="data" stripe />
    <YpTable :columns="columns" :data="data" border />
  </div>
</template>
<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>
