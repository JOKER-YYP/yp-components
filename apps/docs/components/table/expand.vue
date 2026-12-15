<script setup lang="ts">
const columns = [
  { type: 'expand' as const, width: 48 },
  { title: 'Name', dataIndex: 'name', width: 120 },
  { title: 'Date', dataIndex: 'date', width: 140 },
  { title: 'Address', dataIndex: 'address' },
]
const nestedColumns = [
  { title: '联系人', dataIndex: 'contact', width: 120 },
  { title: '电话', dataIndex: 'phone', width: 140 },
  { title: '备注', dataIndex: 'note' },
]
const data = [
  {
    key: '1',
    name: 'Tom',
    date: '2016-05-03',
    address: 'No. 189, Grove St, Los Angeles',
    // 勿用 children：会被主表识别为树形子行；嵌套表格数据请用其它字段名
    contacts: [
      {
        key: '1-1',
        contact: 'Spike',
        phone: '+1-555-0100',
        note: '快递可放门卫',
      },
      {
        key: '1-2',
        contact: 'Tyke',
        phone: '+1-555-0101',
        note: '靠近地铁站',
      },
    ],
  },
  {
    key: '2',
    name: 'Jerry',
    date: '2016-05-02',
    address: 'No. 189, Grove St, Los Angeles',
    contacts: [
      {
        key: '2-1',
        contact: 'Nibbles',
        phone: '+1-555-0200',
        note: '周末联系',
      },
    ],
  },
]
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    default-expand-all-rows
    size="small"
  >
    <template #expandedRow="{ row }">
      <div class="nested">
        <YpTable
          :columns="nestedColumns"
          :data-source="row.contacts"
          size="small"
          :hover="false"
        />
      </div>
    </template>
  </YpTable>
</template>
<style scoped>
.nested {
  padding: 4px 0 4px 8px;
}
.nested :deep(.yp-table) {
  background: transparent;
}
</style>
