import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { ref } from 'vue'
const items = ref(Array.from({ length: 20 }, (_, i) => ({ id: i + 1, title: \`动态 #\${i + 1}\` })))
const loading = ref(false)
const hasMore = ref(true)

async function onLoad() {
  if (loading.value || !hasMore.value) return
  loading.value = true
  await new Promise((r) => setTimeout(r, 600))
  const start = items.value.length
  items.value.push(
    ...Array.from({ length: 10 }, (_, i) => ({
      id: start + i + 1,
      title: \`动态 #\${start + i + 1}\`,
    })),
  )
  if (items.value.length >= 60) hasMore.value = false
  loading.value = false
}
</script>

<template>
  <YpInfiniteScroll :loading="loading" :has-more="hasMore" @load="onLoad">
    <div v-for="item in items" :key="item.id">{{ item.title }}</div>
  </YpInfiniteScroll>
</template>`,
  vue2: `<script>
import { InfiniteScroll } from 'yp-ui'
export default {
  components: { InfiniteScroll },
  data() {
    return {
      items: Array.from({ length: 20 }, (_, i) => ({ id: i + 1, title: '动态 #' + (i + 1) })),
      loading: false,
      hasMore: true,
    }
  },
  methods: {
    async onLoad() {
      if (this.loading || !this.hasMore) return
      this.loading = true
      await new Promise((r) => setTimeout(r, 600))
      const start = this.items.length
      for (let i = 0; i < 10; i++) {
        this.items.push({ id: start + i + 1, title: '动态 #' + (start + i + 1) })
      }
      if (this.items.length >= 60) this.hasMore = false
      this.loading = false
    },
  },
}
</script>

<template>
  <yp-infinite-scroll :loading="loading" :has-more="hasMore" @load="onLoad">
    <div v-for="item in items" :key="item.id">{{ item.title }}</div>
  </yp-infinite-scroll>
</template>`,
  react: `import { useState } from 'react'
import { InfiniteScroll } from 'yp-react'

export function Demo() {
  const [items, setItems] = useState(
    Array.from({ length: 20 }, (_, i) => ({ id: i + 1, title: \`动态 #\${i + 1}\` })),
  )
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)

  const onLoad = async () => {
    if (loading || !hasMore) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    setItems((prev) => {
      const start = prev.length
      const next = [
        ...prev,
        ...Array.from({ length: 10 }, (_, i) => ({
          id: start + i + 1,
          title: \`动态 #\${start + i + 1}\`,
        })),
      ]
      if (next.length >= 60) setHasMore(false)
      return next
    })
    setLoading(false)
  }

  return (
    <InfiniteScroll loading={loading} hasMore={hasMore} onLoad={onLoad}>
      {items.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))}
    </InfiniteScroll>
  )
}`,
}
