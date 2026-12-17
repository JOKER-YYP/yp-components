import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
const oldValue = \`name: yp-ui\\nversion: 0.1.0\\n\`
const newValue = \`name: yp-ui\\nversion: 0.2.0\\nfeatures:\\n  - context-menu\\n\`
</script>

<template>
  <YpDiff :old-value="oldValue" :new-value="newValue" mode="unified" />
</template>`,
  vue2: `<script>
import { Diff } from 'yp-ui'
export default {
  components: { Diff },
  data() {
    return {
      oldValue: 'name: yp-ui\\nversion: 0.1.0\\n',
      newValue: 'name: yp-ui\\nversion: 0.2.0\\nfeatures:\\n  - context-menu\\n',
    }
  },
}
</script>

<template>
  <yp-diff :old-value="oldValue" :new-value="newValue" mode="unified" />
</template>`,
  react: `import { Diff } from 'yp-react'

export function Demo() {
  const oldValue = 'name: yp-ui\\nversion: 0.1.0\\n'
  const newValue = 'name: yp-ui\\nversion: 0.2.0\\nfeatures:\\n  - context-menu\\n'
  return <Diff oldValue={oldValue} newValue={newValue} mode="unified" />
}`,
}
