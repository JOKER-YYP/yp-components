<template>
  <Radio v-bind="$attrs" button>
    <slot />
  </Radio>
</template>

<script setup lang="ts">
import Radio from './Radio.vue'

defineOptions({ name: 'YpRadioButton', inheritAttrs: false })
</script>
