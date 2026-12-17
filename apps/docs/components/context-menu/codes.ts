import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { ref } from 'vue'
import type { ContextMenuItem } from 'yp-shared'

const last = ref('在灰色区域右键试试')
const items: ContextMenuItem[] = [
  { key: 'open', label: '打开' },
  { key: 'rename', label: '重命名' },
  { key: 'delete', label: '删除', danger: true },
]
</script>

<template>
  <YpContextMenu :items="items" @select="(key) => (last = String(key))">
    <div class="ctx-area">{{ last }}</div>
  </YpContextMenu>
</template>`,
  vue2: `<script>
import { ContextMenu } from 'yp-ui'
export default {
  components: { ContextMenu },
  data() {
    return {
      last: '在灰色区域右键试试',
      items: [
        { key: 'open', label: '打开' },
        { key: 'rename', label: '重命名' },
        { key: 'delete', label: '删除', danger: true },
      ],
    }
  },
}
</script>

<template>
  <yp-context-menu :items="items" @select="last = String($event)">
    <div class="ctx-area">{{ last }}</div>
  </yp-context-menu>
</template>`,
  react: `import { useState } from 'react'
import { ContextMenu } from 'yp-react'

export function Demo() {
  const [last, setLast] = useState('在灰色区域右键试试')
  const items = [
    { key: 'open', label: '打开' },
    { key: 'rename', label: '重命名' },
    { key: 'delete', label: '删除', danger: true },
  ]
  return (
    <ContextMenu items={items} onSelect={(key) => setLast(String(key))}>
      <div className="ctx-area">{last}</div>
    </ContextMenu>
  )
}`,
}
