<script setup lang="ts">
import { ref } from "vue";
const mode = ref<"month" | "year">("month");
const value = ref(new Date());
</script>

<template>
  <div class="cal-demo">
    <YpRadioGroup v-model="mode" option-type="button" size="sm">
      <YpRadioButton value="month">month</YpRadioButton>
      <YpRadioButton value="year">year</YpRadioButton>
    </YpRadioGroup>
    <YpCalendar v-model="value" :mode="mode" theme="card" />
  </div>
</template>
<style scoped>
.cal-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
