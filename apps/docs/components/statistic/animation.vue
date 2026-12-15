<script setup lang="ts">
import { onMounted, ref } from 'vue'
const start = ref(false)
onMounted(() => { start.value = true
})
</script>

<template>
  <div class="stat-row">
    <YpStatistic
      title="总收入"
      :value="172000"
      :animation="{ duration: 1500, valueFrom: 0 }"
      :animation-start="start"
      group-separator=","
    />
    <YpStatistic
      title="转化率"
      :value="82.76"
      :decimal-places="2"
      unit="%"
      :animation="{ duration: 1200, valueFrom: 0 }"
      :animation-start="start"
      color="green"
      trend="increase"
    />
  </div>
</template>
<style scoped>
.stat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
}
</style>
