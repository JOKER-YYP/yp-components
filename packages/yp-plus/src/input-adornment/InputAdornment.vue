<template>
  <div :class="rootClass">
    <span v-if="hasPrepend" class="yp-input-adornment__prepend">
      <slot name="prepend">
        <slot name="addonBefore">{{ prependText }}</slot>
      </slot>
    </span>
    <div class="yp-input-adornment__main">
      <slot />
    </div>
    <span v-if="hasAppend" class="yp-input-adornment__append">
      <slot name="append">
        <slot name="addonAfter">{{ appendText }}</slot>
      </slot>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import {
  inputAdornmentClassName,
  resolveAdornmentAppend,
  resolveAdornmentPrepend,
  type InputAdornmentBaseProps,
} from 'yp-shared'

defineOptions({ name: 'YpInputAdornment' })

const props = withDefaults(
  defineProps<
    InputAdornmentBaseProps & {
      prepend?: string
      append?: string
      addonBefore?: string
      addonAfter?: string
    }
  >(),
  {
    disabled: false,
    borderless: false,
    block: false,
  },
)

const slots = useSlots()

const prependText = computed(() => {
  const v = resolveAdornmentPrepend(props)
  return typeof v === 'string' || typeof v === 'number' ? String(v) : ''
})

const appendText = computed(() => {
  const v = resolveAdornmentAppend(props)
  return typeof v === 'string' || typeof v === 'number' ? String(v) : ''
})

const hasPrepend = computed(
  () =>
    Boolean(slots.prepend || slots.addonBefore) ||
    resolveAdornmentPrepend(props) != null,
)

const hasAppend = computed(
  () =>
    Boolean(slots.append || slots.addonAfter) ||
    resolveAdornmentAppend(props) != null,
)

const rootClass = computed(() =>
  inputAdornmentClassName({
    ...props,
    hasPrepend: hasPrepend.value,
    hasAppend: hasAppend.value,
  }),
)
</script>
