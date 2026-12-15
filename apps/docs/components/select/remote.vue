<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | number | null>(null)
const multi = ref<Array<string | number>>([])
const loading = ref(false)
const options = ref<{ value: string; label: string }[]>([])
const ALL = [
  { value: 'vue', label: 'Vue' },
  { value: 'react', label: 'React' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
  { value: 'qwik', label: 'Qwik' },
  { value: 'naive', label: 'Naive UI' },
  { value: 'antd', label: 'Ant Design' },
]
let timer: ReturnType<typeof setTimeout> | undefined
function remoteMethod(query: string) {
  loading.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    const q = query.trim().toLowerCase()
    options.value = q
      ? ALL.filter((o) => o.label.toLowerCase().includes(q))
      : [...ALL]
    loading.value = false
  }, 400)
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-item">
      <span class="demo-label">远程单选</span>
      <YpSelect
        v-model="value"
        :options="options"
        filterable
        remote
        :remote-method="remoteMethod"
        :loading="loading"
        clearable
        placeholder="输入框架名搜索"
        no-match-text="未找到匹配框架"
        style="width: 320px"
        @visible-change="(v) => v && remoteMethod('')"
      />
    </div>
    <div class="demo-item">
      <span class="demo-label">远程多选</span>
      <YpSelect
        v-model="multi"
        :options="options"
        multiple
        filterable
        remote
        :remote-method="remoteMethod"
        :loading="loading"
        clearable
        placeholder="远程多选"
        style="width: 100%; max-width: 420px"
        @visible-change="(v) => v && remoteMethod('')"
      />
    </div>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
}
.demo-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.demo-label {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
