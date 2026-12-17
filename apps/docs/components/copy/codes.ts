import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
const text = 'YP Copy — hello from clipboard'
</script>

<template>
  <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
    <code>{{ text }}</code>
    <YpCopy :text="text" />
  </div>
</template>`,

  vue2: `<script>
import { Copy } from 'yp-ui'

export default {
  components: { Copy },
  data() {
    return {
      text: 'YP Copy — hello from clipboard',
    }
  },
}
</script>

<template>
  <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
    <code>{{ text }}</code>
    <yp-copy :text="text" />
  </div>
</template>`,

  react: `import { Copy } from 'yp-react'

const text = 'YP Copy — hello from clipboard'

export function Demo() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <code>{text}</code>
      <Copy text={text} />
    </div>
  )
}`,
}
