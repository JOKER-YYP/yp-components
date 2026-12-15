<script setup lang="ts">
import { ref } from 'vue'
const value = ref<string | number | null>(null)
const logs = ref<string[]>([])
const options = [ { value: 'song1', label: 'Drive My Car' }, { value: 'song2', label: 'Norwegian Wood' }, { value: 'song4', label: 'Nowhere Man' }, ]
function push(msg: string) { logs.value = [`${new Date().toLocaleTimeString()} ${msg}`, ...logs.value].slice(0, 8) }
</script>

<template>
  <div class="demo-col">
    <YpSelect
      v-model="value"
      :options="options"
      filterable
      clearable
      placeholder="触发事件"
      style="width: 280px"
      @change="(v) => push(`change: ${JSON.stringify(v)}`)"
      @search="(q) => push(`search: ${q}`)"
      @clear="() => push('clear')"
      @visible-change="(v) => push(`visible-change: ${v}`)"
      @focus="() => push('focus')"
      @blur="() => push('blur')"
    />
    <ul class="demo-log">
      <li v-for="(line, i) in logs" :key="i">{{ line }}</li>
      <li v-if="!logs.length" class="is-empty">操作选择器查看事件日志</li>
    </ul>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
}
.demo-log {
  margin: 0;
  padding: 12px;
  width: 100%;
  max-width: 480px;
  list-style: none;
  font-size: 12px;
  line-height: 1.6;
  color: var(--yp-color-text-secondary, #666);
  background: var(--yp-color-fill-secondary, #f5f5f5);
  border-radius: 8px;
  box-sizing: border-box;
}
.demo-log .is-empty {
  color: var(--yp-color-text-placeholder, #999);
}
</style>
