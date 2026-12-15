<template>
  <div :class="classes" :style="inlineStyle">
    <slot />
    <div class="yp-badge-ribbon__wrapper">
      <span class="yp-badge-ribbon__text"><slot name="text">{{ text }}</slot></span>
      <span class="yp-badge-ribbon__corner" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { badgeRibbonClassName, badgeRibbonStyle, type BadgeRibbonBaseProps } from 'yp-shared'

defineOptions({ name: 'YpBadgeRibbon' })

const props = withDefaults(defineProps<BadgeRibbonBaseProps>(), {
  placement: 'end',
})

const classes = computed(() => badgeRibbonClassName(props))
const inlineStyle = computed(() => badgeRibbonStyle(props.color))
</script>
