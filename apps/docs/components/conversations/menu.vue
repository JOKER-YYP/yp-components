<script setup lang="ts">
import { ref } from 'vue'
import {
  createConversationMenuOptions,
  type ConversationItemBase,
  type ConversationKey,
} from 'yp-shared'

const active = ref<ConversationKey>('c1')
const items = ref<ConversationItemBase[]>([
  { key: 'c1', label: '多个自定义菜单项', group: '30 天内' },
  { key: 'c2', label: '归档 / 导出 / 复制链接', group: '30 天内' },
])

const archiveIcon = `<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M2.5 4.2h11v2.1H2.5V4.2Zm1.1 2.1v6.2h8.8V6.3M6.2 8.6h3.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const exportIcon = `<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M8 2.8v7.2M5.2 7.2 8 10l2.8-2.8M3.2 12.6h9.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const linkIcon = `<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M6.6 9.4a2.8 2.8 0 0 0 4 0l1.6-1.6a2.8 2.8 0 1 0-4-4L7.4 4.6M9.4 6.6a2.8 2.8 0 0 0-4 0L3.8 8.2a2.8 2.8 0 1 0 4 4l.8-.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`

/** 内置项 + 多个自定义项，按数组顺序显示 */
const menuOptions = createConversationMenuOptions([
  'rename',
  { key: 'archive', label: '归档', icon: archiveIcon },
  { key: 'export', label: '导出', icon: exportIcon },
  { key: 'copyLink', label: '复制链接', icon: linkIcon },
  'delete',
])

function onCreate() {
  const key = `c${Date.now()}`
  items.value = [{ key, label: '新对话', group: '30 天内' }, ...items.value]
  active.value = key
}

function onRemove(item: ConversationItemBase) {
  items.value = items.value.filter((it) => it.key !== item.key)
}

function onRename(item: ConversationItemBase) {
  const next = window.prompt('重命名会话', item.label || '')
  if (next == null) return
  const label = next.trim()
  if (!label) return
  items.value = items.value.map((it) =>
    it.key === item.key ? { ...it, label } : it,
  )
}

function onMenu(action: string, item: ConversationItemBase) {
  const title = item.label || String(item.key)
  if (action === 'archive') window.alert(`已归档：${title}`)
  else if (action === 'export') window.alert(`导出：${title}`)
  else if (action === 'copyLink') window.alert(`已复制链接：${title}`)
}
</script>

<template>
  <div class="conv-rail">
    <YpConversations
      v-model:active-key="active"
      :items="items"
      :menu-options="menuOptions"
      @create="onCreate"
      @remove="onRemove"
      @rename="onRename"
      @menu="onMenu"
    />
  </div>
</template>

<style scoped>
.conv-rail {
  max-width: 280px;
  height: 360px;
  padding: 14px 12px;
  border-radius: 12px;
  background: #f7f7f8;
  border: 1px solid #eee;
  overflow: hidden;
}
.conv-rail :deep(.yp-conversations) {
  height: 100%;
  background: transparent;
}
</style>
