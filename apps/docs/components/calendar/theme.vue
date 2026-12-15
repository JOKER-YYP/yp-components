<script setup lang="ts">
import { ref } from "vue";
const theme = ref<"full" | "card">("full");
</script>

<template>
  <div class="cal-demo">
    <YpRadioGroup v-model="theme" option-type="button" size="sm">
      <YpRadioButton value="full">full</YpRadioButton>
      <YpRadioButton value="card">card</YpRadioButton>
    </YpRadioGroup>
    <YpCalendar :theme="theme" />
  </div>
</template>
<style scoped>
.cal-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
