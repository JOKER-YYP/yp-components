<script setup lang="ts">
function disabledDate(date: Date) {
  return date.getDay() === 0 || date.getDay() === 6;
}
</script>

<template><YpCalendar theme="card" :disabled-date="disabledDate" /></template>
