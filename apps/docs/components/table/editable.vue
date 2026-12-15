<script setup lang="ts">
import { ref } from 'vue'
import type { TableEditContext } from 'yp-shared'
const columns = [ { title: 'ID', dataIndex: 'id', width: 72 }, { title: 'Name', dataIndex: 'name', width: 160, editable: true }, { title: 'Status', dataIndex: 'status', width: 100 }, { title: 'Email', dataIndex: 'email' }, ]
const data = [ { key: '1', id: 1, name: 'Tom', status: 'Active', email: 'tom@example.com' }, { key: '2', id: 2, name: 'Jerry', status: 'Pending', email: 'jerry@example.com' }, { key: '3', id: 3, name: 'Spike', status: 'Active', email: 'spike@example.com' }, ]
const lastEdit = ref('')
function onEditChange(ctx: TableEditContext) { lastEdit.value = `${ctx.column.title ?? '列'}：${ctx.value} → ${ctx.newValue}` }
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    bordered
    @edit-change="onEditChange"
  />
  <p class="hint">
    Name 列已开启 <code>editable</code>，双击单元格进入编辑，Enter 确认、Esc
    取消。
  </p>
  <p v-if="lastEdit" class="hint">最近编辑：{{ lastEdit }}</p>
</template>
<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
