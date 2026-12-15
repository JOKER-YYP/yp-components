<script setup lang="ts">
import { ref } from "vue";
const a = ref<[string, string]>(["10", "20"]);
const b = ref<[string, string]>(["", ""]);
const c = ref<[string, string]>(["", ""]);
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px">
    <YpRangeInput v-model="a" disabled label="禁用" />
    <YpRangeInput v-model="a" readonly label="只读" />
    <YpRangeInput
      v-model="b"
      clearable
      round
      status="error"
      tips="结束值需大于开始值"
      :placeholder="['开始', '结束']"
    />
    <YpRangeInput
      v-model="c"
      block
      borderless
      clearable
      label="无边框 / 通栏"
      :start-input-props="{ maxlength: 6 }"
      :end-input-props="{ maxlength: 6 }"
    />
  </div>
</template>
