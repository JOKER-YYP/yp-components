<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
const loading = ref(false)
const options = ref<Array<{ value: string; label: string }>>([])
const all = [
  { value: 'Fuphoenixes', label: 'Fuphoenixes' },
  { value: 'kooriookami', label: 'kooriookami' },
  { value: 'Jeremy', label: 'Jeremy' },
  { value: 'btea', label: 'btea' },
]
let timer: ReturnType<typeof setTimeout> | undefined
function onSearch(pattern: string) {
  loading.value = true
  options.value = []
  clearTimeout(timer)
  timer = setTimeout(() => {
    const q = pattern.toLowerCase()
    options.value = all.filter(
      (o) =>
        o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q),
    )
    
loading.value = false
  }, 400)
}
</script>

<template>
  <YpMention
    v-model="text"
    :options="options"
    :loading="loading"
    :filter-option="false"
    placeholder="异步搜索用户"
    @search="onSearch"
  />
</template>
