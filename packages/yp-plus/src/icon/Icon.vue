<template>
  <span
    :class="classes"
    :style="inlineStyle"
    role="img"
    :aria-hidden="ariaHidden"
    @click="onClick"
  >
    <component :is="component" v-if="component" class="yp-icon__inner" />
    <slot v-else />
  </span>
</template>

<script setup lang="ts">
import { computed, useSlots, type Component } from 'vue'
import { iconClassName, iconInlineStyle, type IconBaseProps } from 'yp-shared'

defineOptions({ name: 'YpIcon' })

const props = withDefaults(
  defineProps<
    IconBaseProps & {
      /** Naive / Ant：以组件形式传入图标 */
      component?: Component
    }
  >(),
  {
    spin: false,
  },
)

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const slots = useSlots()
const classes = computed(() => iconClassName(props))
const inlineStyle = computed(() => iconInlineStyle(props))
const ariaHidden = computed(() => (slots.default || props.component ? true : undefined))

function onClick(event: MouseEvent) {
  emit('click', event)
}
</script>
