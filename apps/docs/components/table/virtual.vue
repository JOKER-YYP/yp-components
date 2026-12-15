<script setup lang="ts">
import { computed, ref } from 'vue'

const rowCount = ref(1000)
const columns = [
  { title: 'ID', dataIndex: 'id', width: 72 },
  { title: 'Name', dataIndex: 'name', width: 140 },
  { title: 'Department', dataIndex: 'dept', width: 120 },
  { title: 'Address', dataIndex: 'address' },
]

const data = computed(() =>
  Array.from({ length: rowCount.value }, (_, i) => ({
    key: String(i + 1),
    id: i + 1,
    name: `User ${i + 1}`,
    dept: ['研发', '产品', '设计', '运营'][i % 4],
    address: `No. ${(i % 50) + 1}, Grove St, Los Angeles`,
  })),
)
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <YpButton size="sm" @click="rowCount = 200">200 行</YpButton>
      <YpButton size="sm" @click="rowCount = 1000">1000 行</YpButton>
      <YpButton size="sm" @click="rowCount = 5000">5000 行</YpButton>
      <span class="hint-inline">当前 {{ rowCount }} 行</span>
    </div>
    <YpTable
      :columns="columns"
      :data-source="data"
      virtual-table
      :row-height="48"
      :scroll="{ y: 320 }"
      stripe
      bordered
    />
    <p class="hint">
      使用 <code>virtual</code> / <code>virtualTable</code> 开启虚拟表格；建议配合
      <code>scroll.y</code>（或 <code>max-height</code>）与
      <code>rowHeight</code>。数据量 ≥ <code>threshold</code>（默认 100）时生效；仅渲染可视区域行。
    </p>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.hint-inline {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #888);
}
.hint {
  margin-top: 12px;
  color: var(--yp-color-text-secondary);
  font-size: 14px;
}
</style>