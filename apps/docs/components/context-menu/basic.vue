<script setup lang="ts">
import { ref } from 'vue'
import type { ContextMenuItem } from 'yp-shared'

const last = ref('在灰色区域右键试试')
const items: ContextMenuItem[] = [
  { key: 'open', label: '打开' },
  { key: 'rename', label: '重命名' },
  { key: 'share', label: '分享', divided: true },
  { key: 'delete', label: '删除', danger: true },
]

const rows = [
  { id: 1, name: '设计稿.fig' },
  { id: 2, name: '接口文档.md' },
  { id: 3, name: '发布清单.xlsx' },
]

function onSelect(key: string | number) {
  last.value = `选中：${key}`
}
</script>

<template>
  <div class="demo-col">
    <YpContextMenu :items="items" @select="onSelect">
      <div class="ctx-area">{{ last }}</div>
    </YpContextMenu>
    <ul class="ctx-list">
      <YpContextMenu
        v-for="row in rows"
        :key="row.id"
        :items="items"
        @select="(key) => (last = `${row.name} → ${key}`)"
      >
        <li class="ctx-row">{{ row.name }}</li>
      </YpContextMenu>
    </ul>
  </div>
</template>

<style scoped>
.ctx-area {
  height: 120px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #f7f7f8;
  border: 1px dashed #ddd;
  color: #666;
  margin-bottom: 12px;
  user-select: none;
}
.ctx-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid #eee;
  border-radius: 10px;
  overflow: hidden;
}
.ctx-row {
  padding: 10px 14px;
  border-bottom: 1px solid #f0f0f0;
  cursor: default;
}
.ctx-row:last-child {
  border-bottom: 0;
}
.ctx-row:hover {
  background: #fafafa;
}
</style>
