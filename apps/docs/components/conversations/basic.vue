<script setup lang="ts">
import { ref } from 'vue'
import type { ConversationItemBase, ConversationKey } from 'yp-shared'

const active = ref<ConversationKey>('c2')
const items = ref<ConversationItemBase[]>([
  { key: 'c1', label: '帮我生成一张个人介绍图片，要有个人...', group: '30 天内' },
  { key: 'c2', label: '你好', group: '30 天内' },
  {
    key: 'c3',
    label: '帮我写一份个人简历，要突出项目...',
    group: '2026-03',
  },
  { key: 'c4', label: '解释一下虚拟列表的实现原理', group: '2026-03' },
])

let seq = 5
function onCreate() {
  const key = `c${seq++}`
  items.value = [
    { key, label: '新对话', group: '30 天内' },
    ...items.value,
  ]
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

function onPin(item: ConversationItemBase) {
  items.value = items.value.map((it) =>
    it.key === item.key ? { ...it, pinned: !it.pinned } : it,
  )
}

function onShare(item: ConversationItemBase) {
  window.alert(`分享：${item.label || item.key}`)
}

function onMultiSelect(item: ConversationItemBase) {
  window.alert(`进入多选（当前：${item.label || item.key}）`)
}
</script>

<template>
  <div class="conv-rail">
    <YpConversations
      v-model:active-key="active"
      :items="items"
      @create="onCreate"
      @remove="onRemove"
      @rename="onRename"
      @pin="onPin"
      @share="onShare"
      @multi-select="onMultiSelect"
    />
  </div>
</template>

<style scoped>
.conv-rail {
  max-width: 280px;
  height: 420px;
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
