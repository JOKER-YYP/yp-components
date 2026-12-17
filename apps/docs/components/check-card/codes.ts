import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { ref } from 'vue'
const plan = ref('pro')
const perms = ref(['read', 'export'])
</script>

<template>
  <YpCheckCardGroup v-model:value="plan">
    <YpCheckCard value="basic" title="基础版" description="适合个人试用" />
    <YpCheckCard value="pro" title="专业版" description="团队协作与导出" />
  </YpCheckCardGroup>

  <YpCheckCardGroup v-model:value="perms" multiple>
    <YpCheckCard value="read" title="只读" />
    <YpCheckCard value="export" title="导出" />
  </YpCheckCardGroup>
</template>`,
  vue2: `<script>
import { CheckCard, CheckCardGroup } from 'yp-ui'
export default {
  components: { CheckCard, CheckCardGroup },
  data() {
    return { plan: 'pro', perms: ['read', 'export'] }
  },
}
</script>

<template>
  <yp-check-card-group :value="plan" @update:value="plan = $event">
    <yp-check-card value="basic" title="基础版" description="适合个人试用" />
    <yp-check-card value="pro" title="专业版" description="团队协作与导出" />
  </yp-check-card-group>
</template>`,
  react: `import { useState } from 'react'
import { CheckCard, CheckCardGroup } from 'yp-react'

export function Demo() {
  const [plan, setPlan] = useState('pro')
  const [perms, setPerms] = useState(['read', 'export'])
  return (
    <>
      <CheckCardGroup value={plan} onChange={setPlan}>
        <CheckCard value="basic" title="基础版" description="适合个人试用" />
        <CheckCard value="pro" title="专业版" description="团队协作与导出" />
      </CheckCardGroup>
      <CheckCardGroup value={perms} multiple onChange={setPerms}>
        <CheckCard value="read" title="只读" />
        <CheckCard value="export" title="导出" />
      </CheckCardGroup>
    </>
  )
}`,
}
