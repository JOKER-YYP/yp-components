<script setup lang="ts">
import { ref } from "vue";
const val = ref("Mon");
const fieldProps = {
  label: "myLabel",
  value: "myValue",
  disabled: "myDisabled",
};
const options = [
  { myLabel: "Mon", myValue: "Mon" },
  { myLabel: "Tue", myValue: "Tue" },
  { myLabel: "Wed", myValue: "Wed", myDisabled: true },
  { myLabel: "Thu", myValue: "Thu" },
];
</script>

<template>
  <YpSegmented v-model="val" :options="options" :props="fieldProps" />
</template>
