<template>
  <YpTimePicker v-model="time" clearable format="HH:mm" placeholder="可清空" />
</template>
<script setup lang="ts">
import { ref } from "vue";
const time = ref("09:30");
</script>
