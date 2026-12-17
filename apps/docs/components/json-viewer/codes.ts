import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
const data = {
  ok: true,
  code: 0,
  data: {
    user: { id: 12, name: 'Ada', roles: ['admin', 'editor'] },
    meta: { page: 1, total: 26 },
  },
}
</script>

<template>
  <YpJsonViewer :value="data" :default-expand-depth="2" />
</template>`,
  vue2: `<script>
import { JsonViewer } from 'yp-ui'
export default {
  components: { JsonViewer },
  data() {
    return {
      data: {
        ok: true,
        code: 0,
        data: { user: { id: 12, name: 'Ada' } },
      },
    }
  },
}
</script>

<template>
  <yp-json-viewer :value="data" :default-expand-depth="2" />
</template>`,
  react: `import { JsonViewer } from 'yp-react'

const data = {
  ok: true,
  code: 0,
  data: { user: { id: 12, name: 'Ada', roles: ['admin'] } },
}

export function Demo() {
  return <JsonViewer value={data} defaultExpandDepth={2} />
}`,
}
