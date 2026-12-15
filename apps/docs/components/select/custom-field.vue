<script setup lang="ts">
import { ref } from "vue";
const value = ref<string | number | null>(null);
const options = [
  {
    type: "group",
    whateverLabel: "Rubber Soul",
    key: "Rubber Soul",
    whateverChildren: [
      { whateverLabel: "Drive My Car", whateverValue: "song1" },
      { whateverLabel: "Norwegian Wood", whateverValue: "song2" },
      { whateverLabel: "Nowhere Man", whateverValue: "song4" },
    ],
  },
  {
    type: "group",
    whateverLabel: "Let It Be",
    key: "Let It Be",
    whateverChildren: [
      { whateverLabel: "Let It Be", whateverValue: "Let It Be" },
      { whateverLabel: "Get Back", whateverValue: "Get Back" },
    ],
  },
];
</script>

<template>
  <div class="demo-col">
    <p class="demo-note">
      <code>label-field</code> / <code>value-field</code> /
      <code>children-field</code> （也可用 <code>fieldNames</code> /
      <code>keys</code>）。
    </p>
    <YpSelect
      v-model="value"
      :options="options"
      label-field="whateverLabel"
      value-field="whateverValue"
      children-field="whateverChildren"
      filterable
      clearable
      placeholder="自定义字段"
      style="width: 320px"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-note {
  margin: 0;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #666);
}
</style>
