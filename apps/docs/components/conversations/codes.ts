import type { DemoCodes } from '../button/codes'

const railStyle = `.conv-rail {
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
}`

const railStyleMenu = `.conv-rail {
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
}`

const railStyleReact = `const railStyle = {
  maxWidth: 280,
  height: 420,
  padding: '14px 12px',
  borderRadius: 12,
  background: '#f7f7f8',
  border: '1px solid #eee',
  overflow: 'hidden',
} as const`

const railStyleReactMenu = `const railStyle = {
  maxWidth: 280,
  height: 360,
  padding: '14px 12px',
  borderRadius: 12,
  background: '#f7f7f8',
  border: '1px solid #eee',
  overflow: 'hidden',
} as const`

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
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
  const key = \`c\${seq++}\`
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
  window.alert(\`分享：\${item.label || item.key}\`)
}

function onMultiSelect(item: ConversationItemBase) {
  window.alert(\`进入多选（当前：\${item.label || item.key}）\`)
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
${railStyle}
</style>`,

  vue2: `<script>
import { Conversations } from 'yp-ui'

export default {
  components: { Conversations },
  data() {
    return {
      active: 'c2',
      seq: 5,
      items: [
        { key: 'c1', label: '帮我生成一张个人介绍图片，要有个人...', group: '30 天内' },
        { key: 'c2', label: '你好', group: '30 天内' },
        { key: 'c3', label: '帮我写一份个人简历，要突出项目...', group: '2026-03' },
        { key: 'c4', label: '解释一下虚拟列表的实现原理', group: '2026-03' },
      ],
    }
  },
  methods: {
    onCreate() {
      const key = 'c' + this.seq++
      this.items = [{ key, label: '新对话', group: '30 天内' }, ...this.items]
      this.active = key
    },
    onRemove(item) {
      this.items = this.items.filter((it) => it.key !== item.key)
    },
    onRename(item) {
      const next = window.prompt('重命名会话', item.label || '')
      if (next == null) return
      const label = next.trim()
      if (!label) return
      this.items = this.items.map((it) =>
        it.key === item.key ? { ...it, label } : it,
      )
    },
    onPin(item) {
      this.items = this.items.map((it) =>
        it.key === item.key ? { ...it, pinned: !it.pinned } : it,
      )
    },
    onShare(item) {
      window.alert('分享：' + (item.label || item.key))
    },
    onMultiSelect(item) {
      window.alert('进入多选（当前：' + (item.label || item.key) + '）')
    },
  },
}
</script>

<template>
  <div class="conv-rail">
    <yp-conversations
      :active-key="active"
      :items="items"
      @update:activeKey="active = $event"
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
${railStyle}
</style>`,

  react: `import { useState } from 'react'
import { Conversations } from 'yp-react'
import type { ConversationItemBase, ConversationKey } from 'yp-shared'

${railStyleReact}

export function Demo() {
  const [active, setActive] = useState<ConversationKey>('c2')
  const [seq, setSeq] = useState(5)
  const [items, setItems] = useState<ConversationItemBase[]>([
    { key: 'c1', label: '帮我生成一张个人介绍图片，要有个人...', group: '30 天内' },
    { key: 'c2', label: '你好', group: '30 天内' },
    { key: 'c3', label: '帮我写一份个人简历，要突出项目...', group: '2026-03' },
    { key: 'c4', label: '解释一下虚拟列表的实现原理', group: '2026-03' },
  ])

  const onCreate = () => {
    const key = \`c\${seq}\`
    setSeq((n) => n + 1)
    setItems((prev) => [{ key, label: '新对话', group: '30 天内' }, ...prev])
    setActive(key)
  }

  const onRemove = (item: ConversationItemBase) => {
    setItems((prev) => prev.filter((it) => it.key !== item.key))
  }

  const onRename = (item: ConversationItemBase) => {
    const next = window.prompt('重命名会话', item.label || '')
    if (next == null) return
    const label = next.trim()
    if (!label) return
    setItems((prev) =>
      prev.map((it) => (it.key === item.key ? { ...it, label } : it)),
    )
  }

  const onPin = (item: ConversationItemBase) => {
    setItems((prev) =>
      prev.map((it) =>
        it.key === item.key ? { ...it, pinned: !it.pinned } : it,
      ),
    )
  }

  return (
    <div style={railStyle}>
      <Conversations
        activeKey={active}
        items={items}
        onActiveKeyChange={setActive}
        onCreate={onCreate}
        onRemove={onRemove}
        onRename={onRename}
        onPin={onPin}
        onShare={(item) => window.alert(\`分享：\${item.label || item.key}\`)}
        onMultiSelect={(item) =>
          window.alert(\`进入多选（当前：\${item.label || item.key}）\`)
        }
      />
    </div>
  )
}`,
}

export const menuCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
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

const archiveIcon = \`<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M2.5 4.2h11v2.1H2.5V4.2Zm1.1 2.1v6.2h8.8V6.3M6.2 8.6h3.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>\`
const exportIcon = \`<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M8 2.8v7.2M5.2 7.2 8 10l2.8-2.8M3.2 12.6h9.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>\`
const linkIcon = \`<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M6.6 9.4a2.8 2.8 0 0 0 4 0l1.6-1.6a2.8 2.8 0 1 0-4-4L7.4 4.6M9.4 6.6a2.8 2.8 0 0 0-4 0L3.8 8.2a2.8 2.8 0 1 0 4 4l.8-.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>\`

const menuOptions = createConversationMenuOptions([
  'rename',
  { key: 'archive', label: '归档', icon: archiveIcon },
  { key: 'export', label: '导出', icon: exportIcon },
  { key: 'copyLink', label: '复制链接', icon: linkIcon },
  'delete',
])

function onCreate() {
  const key = \`c\${Date.now()}\`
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
  if (action === 'archive') window.alert(\`已归档：\${title}\`)
  else if (action === 'export') window.alert(\`导出：\${title}\`)
  else if (action === 'copyLink') window.alert(\`已复制链接：\${title}\`)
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
${railStyleMenu}
</style>`,

  vue2: `<script>
import { Conversations } from 'yp-ui'
import { createConversationMenuOptions } from 'yp-shared'

const archiveIcon = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M2.5 4.2h11v2.1H2.5V4.2Zm1.1 2.1v6.2h8.8V6.3M6.2 8.6h3.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const exportIcon = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M8 2.8v7.2M5.2 7.2 8 10l2.8-2.8M3.2 12.6h9.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const linkIcon = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M6.6 9.4a2.8 2.8 0 0 0 4 0l1.6-1.6a2.8 2.8 0 1 0-4-4L7.4 4.6M9.4 6.6a2.8 2.8 0 0 0-4 0L3.8 8.2a2.8 2.8 0 1 0 4 4l.8-.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>'

export default {
  components: { Conversations },
  data() {
    return {
      active: 'c1',
      items: [
        { key: 'c1', label: '多个自定义菜单项', group: '30 天内' },
        { key: 'c2', label: '归档 / 导出 / 复制链接', group: '30 天内' },
      ],
      menuOptions: createConversationMenuOptions([
        'rename',
        { key: 'archive', label: '归档', icon: archiveIcon },
        { key: 'export', label: '导出', icon: exportIcon },
        { key: 'copyLink', label: '复制链接', icon: linkIcon },
        'delete',
      ]),
    }
  },
  methods: {
    onCreate() {
      const key = 'c' + Date.now()
      this.items = [{ key, label: '新对话', group: '30 天内' }, ...this.items]
      this.active = key
    },
    onRemove(item) {
      this.items = this.items.filter((it) => it.key !== item.key)
    },
    onRename(item) {
      const next = window.prompt('重命名会话', item.label || '')
      if (next == null) return
      const label = next.trim()
      if (!label) return
      this.items = this.items.map((it) =>
        it.key === item.key ? { ...it, label } : it,
      )
    },
    onMenu(action, item) {
      const title = item.label || item.key
      if (action === 'archive') window.alert('已归档：' + title)
      else if (action === 'export') window.alert('导出：' + title)
      else if (action === 'copyLink') window.alert('已复制链接：' + title)
    },
  },
}
</script>

<template>
  <div class="conv-rail">
    <yp-conversations
      :active-key="active"
      :items="items"
      :menu-options="menuOptions"
      @update:activeKey="active = $event"
      @create="onCreate"
      @remove="onRemove"
      @rename="onRename"
      @menu="onMenu"
    />
  </div>
</template>

<style scoped>
${railStyleMenu}
</style>`,

  react: `import { useState } from 'react'
import { Conversations } from 'yp-react'
import {
  createConversationMenuOptions,
  type ConversationItemBase,
  type ConversationKey,
} from 'yp-shared'

${railStyleReactMenu}

const archiveIcon = \`<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M2.5 4.2h11v2.1H2.5V4.2Zm1.1 2.1v6.2h8.8V6.3M6.2 8.6h3.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>\`
const exportIcon = \`<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M8 2.8v7.2M5.2 7.2 8 10l2.8-2.8M3.2 12.6h9.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>\`
const linkIcon = \`<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M6.6 9.4a2.8 2.8 0 0 0 4 0l1.6-1.6a2.8 2.8 0 1 0-4-4L7.4 4.6M9.4 6.6a2.8 2.8 0 0 0-4 0L3.8 8.2a2.8 2.8 0 1 0 4 4l.8-.8" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>\`

const menuOptions = createConversationMenuOptions([
  'rename',
  { key: 'archive', label: '归档', icon: archiveIcon },
  { key: 'export', label: '导出', icon: exportIcon },
  { key: 'copyLink', label: '复制链接', icon: linkIcon },
  'delete',
])

export function Demo() {
  const [active, setActive] = useState<ConversationKey>('c1')
  const [items, setItems] = useState<ConversationItemBase[]>([
    { key: 'c1', label: '多个自定义菜单项', group: '30 天内' },
    { key: 'c2', label: '归档 / 导出 / 复制链接', group: '30 天内' },
  ])

  const onCreate = () => {
    const key = \`c\${Date.now()}\`
    setItems((prev) => [{ key, label: '新对话', group: '30 天内' }, ...prev])
    setActive(key)
  }

  const onRemove = (item: ConversationItemBase) => {
    setItems((prev) => prev.filter((it) => it.key !== item.key))
  }

  const onRename = (item: ConversationItemBase) => {
    const next = window.prompt('重命名会话', item.label || '')
    if (next == null) return
    const label = next.trim()
    if (!label) return
    setItems((prev) =>
      prev.map((it) => (it.key === item.key ? { ...it, label } : it)),
    )
  }

  const onMenu = (action: string, item: ConversationItemBase) => {
    const title = item.label || String(item.key)
    if (action === 'archive') window.alert(\`已归档：\${title}\`)
    else if (action === 'export') window.alert(\`导出：\${title}\`)
    else if (action === 'copyLink') window.alert(\`已复制链接：\${title}\`)
  }

  return (
    <div style={railStyle}>
      <Conversations
        activeKey={active}
        items={items}
        menuOptions={menuOptions}
        onActiveKeyChange={setActive}
        onCreate={onCreate}
        onRemove={onRemove}
        onRename={onRename}
        onMenu={onMenu}
      />
    </div>
  )
}`,
}
