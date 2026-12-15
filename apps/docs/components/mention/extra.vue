<script setup lang="ts">
import { ref } from "vue";
const text = ref("已禁用内容");
const readonlyText = ref("只读内容 @Alice ");
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px">
    <YpMention v-model="text" disabled :options="[]" placeholder="禁用" />
    <YpMention
      v-model="readonlyText"
      readonly
      :options="[{ value: 'Alice', label: 'Alice' }]"
      placeholder="只读"
    />
  </div>
</template>
