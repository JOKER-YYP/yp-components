<script setup lang="ts">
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
</style>
