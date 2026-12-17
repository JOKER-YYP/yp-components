<script setup lang="ts">
import { ref } from 'vue'

const items = ref(
  Array.from({ length: 20 }, (_, i) => ({ id: i + 1, title: `动态 #${i + 1}` })),
)
const loading = ref(false)
const hasMore = ref(true)

async function onLoad() {
  if (loading.value || !hasMore.value) return
  loading.value = true
  await new Promise((r) => setTimeout(r, 600))
  const start = items.value.length
  const next = Array.from({ length: 10 }, (_, i) => ({
    id: start + i + 1,
    title: `动态 #${start + i + 1}`,
  }))
  items.value = [...items.value, ...next]
  if (items.value.length >= 60) hasMore.value = false
  loading.value = false
}
</script>

<template>
  <YpInfiniteScroll
    class="feed"
    :loading="loading"
    :has-more="hasMore"
    :threshold="60"
    @load="onLoad"
  >
    <div v-for="item in items" :key="item.id" class="feed-item">
      {{ item.title }}
    </div>
  </YpInfiniteScroll>
</template>

<style scoped>
.feed {
  max-height: 280px;
  border: 1px solid #eee;
  border-radius: 10px;
  background: #fff;
}
.feed-item {
  padding: 12px 14px;
  border-bottom: 1px solid #f3f3f3;
}
.feed-item:last-child {
  border-bottom: 0;
}
</style>
