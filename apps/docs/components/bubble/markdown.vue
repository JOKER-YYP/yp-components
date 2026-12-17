<script setup lang="ts">
const answer = `### 建议行程

1. **D1**：博物院 → 梧桐大道日落  
2. **D2**：中山陵（早）  

\`\`\`bash
echo "enjoy nanjing"
\`\`\`
`
</script>

<template>
  <div class="bubble-md">
    <YpBubble role="user" content="用 Markdown 输出行程" />
    <YpBubble role="ai">
      <YpMarkdown :content="answer" />
      <template #footer>
        <YpCopy :text="answer" label="复制" />
      </template>
    </YpBubble>
  </div>
</template>

<style scoped>
.bubble-md {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 640px;
  padding: 20px 18px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid #eee;
}
</style>
