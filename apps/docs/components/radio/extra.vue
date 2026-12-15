<script setup lang="ts">
import { ref } from "vue";
const button = ref("1");
const solid = ref("a");
const vertical = ref("x");
const uncheck = ref<string | undefined>("on");
</script>

<template>
  <div class="demo-col">
    <YpRadioGroup v-model="button" option-type="button" size="md">
      <YpRadioButton value="1">按钮 1</YpRadioButton>
      <YpRadioButton value="2">按钮 2</YpRadioButton>
      <YpRadioButton value="3">按钮 3</YpRadioButton>
    </YpRadioGroup>
    <YpRadioGroup
      v-model="solid"
      option-type="button"
      button-style="solid"
      fill="#0d9488"
      block
    >
      <YpRadio value="a">实心 A</YpRadio> <YpRadio value="b">实心 B</YpRadio>
      <YpRadio value="c">实心 C</YpRadio>
    </YpRadioGroup>
    <YpRadioGroup v-model="vertical" vertical>
      <YpRadio value="x">竖排 X</YpRadio> <YpRadio value="y">竖排 Y</YpRadio>
      <YpRadio value="z">竖排 Z</YpRadio>
    </YpRadioGroup>
    <YpRadioGroup v-model="uncheck" allow-uncheck>
      <YpRadio value="on">可再次点击取消（TD）</YpRadio>
      <YpRadio value="off">另一项</YpRadio>
    </YpRadioGroup>
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-start;
  width: 100%;
}
</style>
