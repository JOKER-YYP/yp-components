<script setup lang="ts">
const columns = [ { title: 'ID', dataIndex: 'id', width: 72 }, { title: 'Name', dataIndex: 'name', width: 140 }, { title: 'Department', dataIndex: 'dept', width: 120 }, { title: 'Address', dataIndex: 'address' }, ]
const data = Array.from({ length: 200 }, (_, i) => ({ key: String(i + 1), id: i + 1, name: `User ${i + 1}`, dept: ['研发', '产品', '设计', '运营'][i % 4], address: `No. ${(i % 50) + 1}, Grove St, Los Angeles`, }))
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    virtual
    :row-height="48"
    :scroll="{ y: 320 }"
    stripe
    bordered
  />
  <p class="hint">
    约 200 行数据；<code>virtual</code> + <code>scroll.y</code>（或
    <code>max-height</code>）开启虚拟滚动，可用
    <code>rowHeight</code> 指定行高。
  </p>
</template>
<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
