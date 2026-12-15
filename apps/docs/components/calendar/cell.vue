<script setup lang="ts">
const events: Record<string, string> = {
  "2026-12-10": "发布",
  "2026-12-15": "评审",
  "2026-12-25": "休假",
};
</script>

<template>
  <YpCalendar theme="full" :year="2026" :month="12">
    <template #cellAppend="{ cell }">
      <span v-if="events[cell.formattedDate]" class="tag">
        {{ events[cell.formattedDate] }}
      </span>
    </template>
  </YpCalendar>
</template>
<style scoped>
.tag {
  display: inline-block;
  margin-top: 2px;
  padding: 0 4px;
  border-radius: 2px;
  background: rgba(0, 82, 217, 0.1);
  color: var(--yp-color-primary, #0052d9);
  font-size: 11px;
}
</style>
