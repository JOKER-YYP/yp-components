<script setup lang="ts">
const firstDayOfWeek = 1;
</script>

<template>
  <YpCalendar
    theme="card"
    :first-day-of-week="firstDayOfWeek"
    :controller-config="{ weekend: true, mode: true, current: true }"
  />
</template>
