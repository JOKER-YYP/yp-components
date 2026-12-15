<script setup lang="ts">
import { ref } from "vue";
const on = ref(true);
const mode = ref("on");
</script>

<template>
  <div class="demo-col">
    <YpSwitch v-model="on" />
    <YpSwitch
      v-model="mode"
      active-value="on"
      inactive-value="off"
      active-text="开"
      inactive-text="关"
    />
    <YpSwitch
      v-model="on"
      inline-prompt
      active-text="开"
      inactive-text="关"
      active-color="#0d9488"
    />
  </div>
</template>
<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>
