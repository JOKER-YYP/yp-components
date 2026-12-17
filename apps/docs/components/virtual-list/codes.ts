import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
const items = Array.from({ length: 2000 }, (_, i) => ({
  id: i + 1,
  title: \`列表项 #\${i + 1}\`,
}))

function titleOf(item: unknown) {
  return (item as { title?: string } | null)?.title ?? ''
}
</script>

<template>
  <YpVirtualList :items="items" :item-height="44" :height="280" item-key="id">
    <template #default="{ item, index }">
      <div
        style="
          height: 100%;
          display: flex;
          align-items: center;
          padding: 0 12px;
          border-bottom: 1px solid #f0f0f0;
          box-sizing: border-box;
        "
      >
        <span style="width: 64px; color: #8b95a5">#{{ index + 1 }}</span>
        <span>{{ titleOf(item) }}</span>
      </div>
    </template>
  </YpVirtualList>
</template>`,

  vue2: `<script>
import { VirtualList } from 'yp-ui'

export default {
  components: { VirtualList },
  data() {
    return {
      items: Array.from({ length: 2000 }, (_, i) => ({
        id: i + 1,
        title: '列表项 #' + (i + 1),
      })),
    }
  },
  methods: {
    titleOf(item) {
      return (item && item.title) || ''
    },
  },
}
</script>

<template>
  <yp-virtual-list :items="items" :item-height="44" :height="280" item-key="id">
    <template #default="{ item, index }">
      <div
        style="
          height: 100%;
          display: flex;
          align-items: center;
          padding: 0 12px;
          border-bottom: 1px solid #f0f0f0;
          box-sizing: border-box;
        "
      >
        <span style="width: 64px; color: #8b95a5">#{{ index + 1 }}</span>
        <span>{{ titleOf(item) }}</span>
      </div>
    </template>
  </yp-virtual-list>
</template>`,

  react: `import { useMemo } from 'react'
import { VirtualList } from 'yp-react'

export function Demo() {
  const items = useMemo(
    () =>
      Array.from({ length: 2000 }, (_, i) => ({
        id: i + 1,
        title: \`列表项 #\${i + 1}\`,
      })),
    [],
  )

  return (
    <VirtualList items={items} itemHeight={44} height={280} itemKey="id">
      {({ item, index }) => (
        <div
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            padding: '0 12px',
            borderBottom: '1px solid #f0f0f0',
            boxSizing: 'border-box',
          }}
        >
          <span style={{ width: 64, color: '#8b95a5' }}>#{index + 1}</span>
          <span>{item.title}</span>
        </div>
      )}
    </VirtualList>
  )
}`,
}
