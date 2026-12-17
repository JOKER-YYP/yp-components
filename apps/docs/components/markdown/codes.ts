import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
const md = \`# 南京两日游

**白天**建议：
- 中山陵
- 博物院

\`\`\`ts
const tip = '避开高峰'
\`\`\`

详情见 [地图](https://example.com)。
\`
</script>

<template>
  <YpMarkdown :content="md" />
</template>`,

  vue2: `<script>
import { Markdown } from 'yp-ui'

export default {
  components: { Markdown },
  data() {
    return {
      md: \`# 南京两日游

**白天**建议：
- 中山陵
- 博物院

\`\`\`ts
const tip = '避开高峰'
\`\`\`

详情见 [地图](https://example.com)。
\`,
    }
  },
}
</script>

<template>
  <yp-markdown :content="md" />
</template>`,

  react: `import { Markdown } from 'yp-react'

const md = \`# 南京两日游

**白天**建议：
- 中山陵
- 博物院

\`\`\`ts
const tip = '避开高峰'
\`\`\`

详情见 [地图](https://example.com)。
\`

export function Demo() {
  return <Markdown content={md} />
}`,
}
