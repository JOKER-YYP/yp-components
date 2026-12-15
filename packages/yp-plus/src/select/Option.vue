<template>
  <span v-show="false" :data-value="value" :data-label="label" :data-disabled="disabled ? '1' : '0'" />
</template>

<script setup lang="ts">
defineOptions({ name: 'YpOption' })

defineProps<{
  value: string | number
  label?: string
  disabled?: boolean
}>()
</script>