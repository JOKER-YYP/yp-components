<script setup lang="ts">
import { ref } from 'vue'
import type { TableDragSortContext, TableRow } from 'yp-shared'
const columns = [ { title: 'Name', dataIndex: 'name', width: 140 }, { title: 'Role', dataIndex: 'role', width: 120 }, { title: 'City', dataIndex: 'city' }, ]
const data = ref<TableRow[]>([ { key: '1', name: 'Alice', role: 'Engineer', city: 'Shanghai' }, { key: '2', name: 'Bob', role: 'Designer', city: 'Beijing' }, { key: '3', name: 'Carol', role: 'PM', city: 'Shenzhen' }, { key: '4', name: 'Dave', role: 'QA', city: 'Hangzhou' }, { key: '5', name: 'Eve', role: 'Ops', city: 'Chengdu' }, ])
const lastEvent = ref('')
function onDragSort(ctx: TableDragSortContext) { if (ctx.sort === 'row') { data.value = ctx.newData as TableRow[]
lastEvent.value = `行 ${ctx.currentIndex + 1} → ${ctx.targetIndex + 1}` } }
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    drag-sort="row-handler"
    bordered
    @drag-sort="onDragSort"
  />
  <p class="hint">
    <code>drag-sort="row-handler"</code> 会在左侧注入拖拽手柄列；亦可为列设置
    <code>drag: true</code> 自定义手柄。拖拽结束后 <code>dragSort</code> /
    <code>onDragSort</code> 返回 <code>newData</code>
  </p>
  <p v-if="lastEvent" class="hint">最近一次：{{ lastEvent }}</p>
</template>
<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
