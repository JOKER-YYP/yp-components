<template>
  <div class="yp-carousel__item" :data-name="name || undefined">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'YpCarouselItem' })

defineProps<{
  /** EP name：可用于 setActiveItem */
  name?: string
  /** 指示器文案 */
  label?: string | number
}>()
</script>
