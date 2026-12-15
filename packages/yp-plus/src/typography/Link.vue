<template>
  <a :class="classes" :href="disabled ? undefined : href" :target="target" @click="onClick">
    <slot>{{ content }}</slot>
  </a>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { linkClassName, type LinkBaseProps } from 'yp-shared'

defineOptions({ name: 'YpLink' })

const props = withDefaults(defineProps<LinkBaseProps>(), {
  underline: undefined,
  hoverable: undefined,
})

const emit = defineEmits<{ click: [event: MouseEvent] }>()

const classes = computed(() => linkClassName(props))

function onClick(event: MouseEvent) {
  if (props.disabled) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>
