<script setup lang="ts">
const columns = [
  { title: '类别', dataIndex: 'category', width: 120 },
  { title: '商品', dataIndex: 'name', width: 140 },
  { title: '规格', dataIndex: 'spec' },
  { title: '库存', dataIndex: 'stock', align: 'right' as const, width: 100 },
]
const data = [
  { key: '1', category: '外设', name: '机械键盘', spec: '青轴 87 键', stock: 24 },
  { key: '2', category: '外设', name: '电竞鼠标', spec: '有线 16000 DPI', stock: 56 },
  { key: '3', category: '外设', name: '鼠标垫', spec: '900×400', stock: 120 },
  { key: '4', category: '显示器', name: '27 寸 4K', spec: 'IPS HDR', stock: 8 },
  { key: '5', category: '显示器', name: '24 寸 FHD', spec: 'IPS 144Hz', stock: 15 },
]

function spanMethod(
  row: Record<string, unknown>,
  _column: unknown,
  _ri: number,
  columnIndex: number,
) {
  if (columnIndex !== 0) return
  const category = String(row.category)
  const sameCat = data.filter((r) => r.category === category)
  const firstIdx = data.findIndex((r) => r.category === category)
  const rowIdx = data.findIndex((r) => r.key === row.key)
  if (rowIdx === firstIdx) return { rowspan: sameCat.length, colspan: 1 }
  return { rowspan: 0, colspan: 0 }
}
</script>

<template>
  <YpTable
    :columns="columns"
    :data-source="data"
    :span-method="spanMethod"
    bordered
  />
</template>
