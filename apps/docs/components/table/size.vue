<script setup lang="ts">
const columns = [ { title: 'Name', key: 'name', dataIndex: 'name' }, { title: 'Age', key: 'age', dataIndex: 'age', width: 100 }, { title: 'Address', key: 'address', dataIndex: 'address' }, ]
const data = [ { key: 0, name: 'Tom', age: 24, address: 'New York No. 1 Lake Park' }, { key: 1, name: 'Jerry', age: 25, address: 'London No. 1 Lake Park' }, { key: 2, name: 'Spike', age: 26, address: 'Sydney No. 1 Lake Park' }, ]
</script>

<template>
  <div class="size-stack">
    <section>
      <div class="size-label">small</div>
      <YpTable :columns="columns" :data="data" size="small" />
    </section>
    <section>
      <div class="size-label">medium（默认）</div>
      <YpTable :columns="columns" :data="data" size="medium" />
    </section>
    <section>
      <div class="size-label">large</div>
      <YpTable :columns="columns" :data="data" size="large" />
    </section>
  </div>
</template>
<style scoped>
.size-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.size-label {
  margin-bottom: 8px;
  color: rgb(118, 124, 130);
  font-size: 14px;
  line-height: 1.6;
}
</style>
