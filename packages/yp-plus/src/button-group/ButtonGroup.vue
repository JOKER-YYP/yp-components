<template>
  <div :class="classes" role="group">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  buttonGroupClassName,
  resolveButtonGroupContext,
  type ButtonGroupBaseProps,
  type ButtonGroupDirection,
  type ButtonTheme,
  type ButtonType,
  type ComponentSize,
} from 'yp-shared'
import { provideButtonGroup } from './context'

defineOptions({ name: 'YpButtonGroup' })

const props = withDefaults(
  defineProps<{
    size?: ComponentSize | 'small' | 'medium' | 'large' | 'tiny'
    type?: ButtonType
    theme?: ButtonTheme
    direction?: ButtonGroupDirection
    vertical?: boolean
  }>(),
  {
    vertical: false,
  },
)

const classes = computed(() => buttonGroupClassName(props as ButtonGroupBaseProps))

provideButtonGroup(computed(() => resolveButtonGroupContext(props as ButtonGroupBaseProps)))
</script>
