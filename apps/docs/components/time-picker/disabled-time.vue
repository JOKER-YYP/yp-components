<template>
  <YpTimePicker
    v-model="time"
    clearable
    format="HH:mm"
    :disabled-hours="disabledHours"
    :disabled-minutes="disabledMinutes"
  />
</template>
<script setup lang="ts">
import { ref } from 'vue'

const time = ref<string | null>(null)

function disabledHours() {
  return [0, 1, 2, 3, 4, 5, 6, 22, 23]
}

function disabledMinutes(hour: number) {
  if (hour === 12) return [0, 15, 30, 45]
  return []
}
</script>
