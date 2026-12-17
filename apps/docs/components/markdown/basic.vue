<script setup lang="ts">
const md = `# 南京两日游

**白天**建议：
- 中山陵
- 博物院

\`\`\`ts
const tip = '避开高峰'
\`\`\`

详情见 [地图](https://example.com)。
`
</script>

<template>
  <YpMarkdown :content="md" />
</template>
