<template>
  <div :class="rootClass" :style="groupStyle" role="group">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, provide, ref, watch, type CSSProperties } from 'vue'
import {
  checkCardGroupClassName,
  resolveCheckCardGap,
  toggleCheckCardValue,
  type CheckCardValue,
} from 'yp-shared'

defineOptions({ name: 'YpCheckCardGroup' })

const props = withDefaults(
  defineProps<{
    value?: CheckCardValue | CheckCardValue[] | null
    defaultValue?: CheckCardValue | CheckCardValue[] | null
    multiple?: boolean
    disabled?: boolean
    gap?: number | string
  }>(),
  {
    value: undefined,
    defaultValue: undefined,
    multiple: false,
    disabled: false,
    gap: 12,
  },
)

const emit = defineEmits<{
  'update:value': [value: CheckCardValue | CheckCardValue[] | null]
  change: [value: CheckCardValue | CheckCardValue[] | null]
}>()

const inner = ref<CheckCardValue | CheckCardValue[] | null>(
  props.value !== undefined ? props.value : (props.defaultValue ?? (props.multiple ? [] : null)),
)

watch(
  () => props.value,
  (v) => {
    if (v !== undefined) inner.value = v
  },
)

const current = computed(() =>
  props.value !== undefined ? props.value : inner.value,
)
const multiple = computed(() => props.multiple === true)
const disabled = computed(() => props.disabled === true)

const rootClass = computed(() =>
  checkCardGroupClassName({ multiple: multiple.value }),
)
const groupStyle = computed<CSSProperties>(() => ({
  gap: resolveCheckCardGap(props),
}))

function setValue(next: CheckCardValue | CheckCardValue[] | null) {
  if (props.value === undefined) inner.value = next
  emit('update:value', next)
  emit('change', next)
}

function toggle(v: CheckCardValue) {
  if (disabled.value) return
  setValue(toggleCheckCardValue(current.value, v, multiple.value))
}

provide('ypCheckCardGroup', {
  multiple,
  disabled,
  value: current,
  toggle,
})
</script>
