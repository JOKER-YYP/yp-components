<script setup lang="ts">
import { ref } from 'vue'

const showLunar = ref(true)
const showHoliday = ref(true)
const theme = ref<'full' | 'card'>('full')
const value = ref(new Date(2026, 11, 10))
</script>

<template>
  <div class="cal-demo">
    <div class="row">
      <YpSwitch v-model="showLunar" />
      <span>标注农历</span>
      <YpSwitch v-model="showHoliday" />
      <span>标注节假日 / 节气</span>
    </div>
    <YpRadioGroup v-model="theme" option-type="button" size="sm">
      <YpRadioButton value="full">full</YpRadioButton>
      <YpRadioButton value="card">card</YpRadioButton>
    </YpRadioGroup>
    <div class="cal-demo__panel">
      <YpCalendar
        v-model="value"
        :theme="theme"
        :show-lunar="showLunar"
        :show-holiday="showHoliday"
        :year="2026"
        :month="12"
      />
    </div>
    <p class="hint">
      计算由 <code>yp-shared</code> 本地完成：
      <code>solarToLunar</code> / <code>getHoliday</code> /
      <code>getSolarTerm</code> / <code>getCalendarDayExtra</code>
      （开启节假日时含二十四节气）。<code>full</code> 与 <code>card</code>
      均支持农历/节假日标注。
    </p>
  </div>
</template>

<style scoped>
.cal-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  width: 100%;
}
.cal-demo__panel {
  width: 100%;
  max-width: 100%;
}
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  font-size: 14px;
}
.hint {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
  max-width: 52rem;
  line-height: 1.5;
}
</style>