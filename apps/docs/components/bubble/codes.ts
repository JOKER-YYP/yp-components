import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { ref } from 'vue'
import type { BubbleItemBase } from 'yp-shared'

const items = ref<BubbleItemBase[]>([
  { key: 1, role: 'user', content: '帮我写一段南京游玩建议' },
  {
    key: 2,
    role: 'ai',
    content:
      '可以按「白天文化线 + 傍晚夜景线」安排，注意错峰。博物院早上人少，梧桐大道适合日落。',
  },
  { key: 3, role: 'ai', loading: true },
])
</script>

<template>
  <YpBubbleList class="bubble-stage" :items="items" />
</template>

<style scoped>
.bubble-stage {
  max-height: 380px;
  padding: 20px 18px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid #eee;
}
</style>`,

  vue2: `<script>
import { BubbleList } from 'yp-ui'

export default {
  components: { BubbleList },
  data() {
    return {
      items: [
        { key: 1, role: 'user', content: '帮我写一段南京游玩建议' },
        {
          key: 2,
          role: 'ai',
          content:
            '可以按「白天文化线 + 傍晚夜景线」安排，注意错峰。博物院早上人少，梧桐大道适合日落。',
        },
        { key: 3, role: 'ai', loading: true },
      ],
    }
  },
}
</script>

<template>
  <yp-bubble-list class="bubble-stage" :items="items" />
</template>

<style scoped>
.bubble-stage {
  max-height: 380px;
  padding: 20px 18px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid #eee;
}
</style>`,

  react: `import { useState } from 'react'
import { BubbleList } from 'yp-react'
import type { BubbleItemBase } from 'yp-shared'

export function Demo() {
  const [items] = useState<BubbleItemBase[]>([
    { key: 1, role: 'user', content: '帮我写一段南京游玩建议' },
    {
      key: 2,
      role: 'ai',
      content:
        '可以按「白天文化线 + 傍晚夜景线」安排，注意错峰。博物院早上人少，梧桐大道适合日落。',
    },
    { key: 3, role: 'ai', loading: true },
  ])

  return (
    <BubbleList
      className="bubble-stage"
      items={items}
      style={{
        maxHeight: 380,
        padding: '20px 18px',
        borderRadius: 12,
        background: '#fff',
        border: '1px solid #eee',
      }}
    />
  )
}`,
}

export const markdownCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
const answer = \`### 建议行程

1. **D1**：博物院 → 梧桐大道日落  
2. **D2**：中山陵（早）  

\`\`\`bash
echo "enjoy nanjing"
\`\`\`
\`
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
</style>`,

  vue2: `<script>
import { Bubble, Markdown, Copy } from 'yp-ui'

export default {
  components: { Bubble, Markdown, Copy },
  data() {
    return {
      answer: \`### 建议行程

1. **D1**：博物院 → 梧桐大道日落  
2. **D2**：中山陵（早）  

\`\`\`bash
echo "enjoy nanjing"
\`\`\`
\`,
    }
  },
}
</script>

<template>
  <div class="bubble-md">
    <yp-bubble role="user" content="用 Markdown 输出行程" />
    <yp-bubble role="ai">
      <yp-markdown :content="answer" />
      <template #footer>
        <yp-copy :text="answer" label="复制" />
      </template>
    </yp-bubble>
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
</style>`,

  react: `import { Bubble, Markdown, Copy } from 'yp-react'

const answer = \`### 建议行程

1. **D1**：博物院 → 梧桐大道日落  
2. **D2**：中山陵（早）  

\`\`\`bash
echo "enjoy nanjing"
\`\`\`
\`

export function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        maxWidth: 640,
        padding: '20px 18px',
        borderRadius: 12,
        background: '#fff',
        border: '1px solid #eee',
      }}
    >
      <Bubble role="user" content="用 Markdown 输出行程" />
      <Bubble
        role="ai"
        footer={<Copy text={answer} label="复制" />}
      >
        <Markdown content={answer} />
      </Bubble>
    </div>
  )
}`,
}
