<script setup lang="ts">
import { ref } from 'vue'
import type { AutoCompleteOption } from 'yp-shared'

const text = ref('')
const loading = ref(false)
const all = ['Burna Bay', 'Berlin', 'Beijing', 'Barcelona', 'Boston', 'Bangkok']

function fetchSuggestions(
  query: string,
  cb: (data: AutoCompleteOption[]) => void,
) {
  loading.value = true
  window.setTimeout(() => {
    const q = query.trim().toLowerCase()
    const list = all
      .filter((item) => !q || item.toLowerCase().includes(q))
      .map((value) => ({ value }))
    
loading.value = false
    cb(list)
  }, 400)
}
</script>

<template>
  <YpAutoComplete
    v-model="text"
    :fetch-suggestions="fetchSuggestions"
    :loading="loading"
    :debounce="300"
    clearable
    placeholder="远程搜索城市"
    style="max-width: 280px"
  />
</template>
