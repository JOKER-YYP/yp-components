<script setup lang="ts">
import { ref } from 'vue'
const columns = [ { type: 'index' as const, title: '#', width: 56 }, { title: 'Name', dataIndex: 'name', sortable: true }, { title: 'Score', dataIndex: 'score', sorter: 'default' as const, align: 'right' as const, width: 120 }, { title: 'Address', dataIndex: 'address', ellipsis: true }, ]
const data = [ { key: '1', name: 'Tom', score: 90, address: 'No. 189, Grove St, Los Angeles' }, { key: '2', name: 'Jerry', score: 75, address: 'No. 189, Grove St, Los Angeles' }, { key: '3', name: 'Spike', score: 88, address: 'No. 189, Grove St, Los Angeles' }, ]
const selected = ref<Array<string | number>>([])
function onSelectChange(keys: Array<string | number>) { selected.value = keys }
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    :row-selection="{ selectedRowKeys: selected, onChange: onSelectChange }"
  />
  <p class="hint">已选：{{ selected.join(", ") || "无" }}</p>
</template>
<style scoped>
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>
