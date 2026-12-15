<template>
  <component
    :is="tagName"
    :class="classes"
    :style="inlineStyle"
    :href="href || undefined"
    :target="target"
    :title="nativeTitle"
    @click="onClick"
  >
    <span v-if="$slots.icon" class="yp-tag__icon"><slot name="icon" /></span>
    <span class="yp-tag__text"><slot>{{ content }}</slot></span>
    <button
      v-if="closable"
      type="button"
      class="yp-tag__close"
      :disabled="disabled"
      aria-label="Close"
      @click.stop="onClose"
    >
      <slot name="closeIcon">×</slot>
    </button>
  </component>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  resolveTagTitle,
  tagClassName,
  tagInlineStyle,
  type TagBaseProps,
} from 'yp-shared'

defineOptions({ name: 'YpTag' })

const props = withDefaults(defineProps<TagBaseProps>(), {
  bordered: undefined,
  checkable: false,
  closable: false,
  disabled: false,
  round: false,
  hit: false,
  strong: false,
  defaultChecked: false,
})

const emit = defineEmits<{
  close: [event: MouseEvent]
  click: [event: MouseEvent]
  change: [checked: boolean]
  'update:checked': [checked: boolean]
}>()

const innerChecked = ref(props.checked ?? props.defaultChecked)

watch(
  () => props.checked,
  (v) => {
    if (typeof v === 'boolean') innerChecked.value = v
  },
)

const mergedProps = computed(() => ({
  ...props,
  checked: props.checkable ? (props.checked ?? innerChecked.value) : props.checked,
}))

const classes = computed(() => tagClassName(mergedProps.value))
const inlineStyle = computed(() => tagInlineStyle(props))
const tagName = computed(() => (props.href ? 'a' : 'span'))
const nativeTitle = computed(() => resolveTagTitle(props, props.content))

function onClose(event: MouseEvent) {
  if (props.disabled) return
  emit('close', event)
}

function onClick(event: MouseEvent) {
  if (props.disabled) return
  emit('click', event)
  if (!props.checkable) return
  const next = !(props.checked ?? innerChecked.value)
  if (props.checked == null) innerChecked.value = next
  emit('update:checked', next)
  emit('change', next)
}
</script>
