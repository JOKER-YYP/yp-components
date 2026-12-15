<template>
  <label :class="classes">
    <input
      class="yp-radio__input"
      type="radio"
      :id="id"
      :name="resolvedName"
      :value="optionValue == null ? undefined : String(optionValue)"
      :checked="isChecked"
      :disabled="isDisabled || isReadonly"
      @change="onChange"
      @click="onClick"
    />
    <span class="yp-radio__dot" aria-hidden="true" />
    <span v-if="displayLabel || $slots.default" class="yp-radio__label">
      <slot>{{ displayLabel }}</slot>
    </span>
  </label>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  radioClassName,
  resolveRadioIsButton,
  resolveRadioOptionValue,
  type RadioBaseProps,
  type RadioValue,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'
import { useRadioGroup } from './context'

defineOptions({ name: 'YpRadio' })

const props = withDefaults(defineProps<RadioBaseProps>(), {
  allowUncheck: undefined,
  button: false,
})

const emit = defineEmits<{
  'update:checked': [checked: boolean]
  change: [value: RadioValue | undefined]
}>()

const group = useRadioGroup()
const form = useFormContext()
const formItem = useFormItemContext()
const optionValue = computed(() => resolveRadioOptionValue(props))
/** 有插槽时不强制渲染 label；label 在 Group 中常作为 value（EP Vue2） */
const displayLabel = computed(() => {
  if (props.value !== undefined && props.label != null) return String(props.label)
  if (props.value !== undefined) return undefined
  return props.label != null ? String(props.label) : undefined
})

const isChecked = computed(() => {
  if (group && optionValue.value !== undefined) {
    return group.modelValue.value === optionValue.value
  }
  return props.checked ?? false
})

const isDisabled = computed(() =>
  Boolean(props.disabled || group?.disabled.value || form?.disabled.value),
)
const isReadonly = computed(() => Boolean(props.readonly || group?.readonly.value))
const resolvedName = computed(() => props.name ?? group?.name.value ?? 'yp-radio')
const resolvedSize = computed(
  () => props.size ?? group?.size.value ?? formItem?.size.value ?? form?.size.value,
)
const isButton = computed(() =>
  resolveRadioIsButton(props, group?.optionType.value),
)
const canUncheck = computed(
  () => props.allowUncheck ?? group?.allowUncheck.value ?? false,
)

const classes = computed(() =>
  radioClassName(
    {
      ...props,
      size: resolvedSize.value,
      checked: isChecked.value,
      disabled: isDisabled.value,
      readonly: isReadonly.value,
    },
    undefined,
    { button: isButton.value },
  ),
)

function onClick(event: MouseEvent) {
  if (isReadonly.value) {
    event.preventDefault()
    return
  }
  if (!canUncheck.value || isDisabled.value || !group) return
  if (isChecked.value && optionValue.value !== undefined) {
    event.preventDefault()
    group.select(undefined as never)
  }
}

function onChange() {
  if (isDisabled.value || isReadonly.value) return
  if (group) {
    if (optionValue.value !== undefined) group.select(optionValue.value)
    emit('change', optionValue.value)
    emit('update:checked', true)
    return
  }
  emit('update:checked', true)
  emit('change', optionValue.value)
}
</script>
