<template>
  <label :class="classes">
    <input
      ref="inputRef"
      class="yp-checkbox__input"
      type="checkbox"
      :id="id"
      :name="resolvedName"
      :checked="isChecked"
      :disabled="isDisabled || isReadonly"
      :tabindex="focusable === false ? -1 : undefined"
      :aria-checked="indeterminate ? 'mixed' : isChecked"
      @change="onChange"
      @click="onClick"
    />
    <span class="yp-checkbox__box" aria-hidden="true" />
    <span v-if="label || $slots.default" class="yp-checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  checkboxClassName,
  resolveCheckboxFalseValue,
  resolveCheckboxOptionValue,
  resolveCheckboxTrueValue,
  type CheckboxBaseProps,
  type CheckboxValue,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'
import { useCheckboxGroup } from './context'

defineOptions({ name: 'YpCheckbox' })

const props = withDefaults(
  defineProps<
    CheckboxBaseProps & {
      modelValue?: boolean | CheckboxValue
    }
  >(),
  {
    focusable: true,
    // Boolean 类 prop 未传时 Vue 会默认 false；trueValue 若为 false，
    // modelValue===trueValue 会把「未选中」误判成选中
    checked: undefined,
    modelValue: undefined,
    value: undefined,
    trueValue: undefined,
    checkedValue: undefined,
    trueLabel: undefined,
    falseValue: undefined,
    uncheckedValue: undefined,
    falseLabel: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean | CheckboxValue]
  'update:checked': [checked: boolean]
  change: [checked: boolean, event: Event]
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const group = useCheckboxGroup()
const form = useFormContext()
const formItem = useFormItemContext()
const optionValue = computed(() => resolveCheckboxOptionValue(props))
const trueValue = computed(() => resolveCheckboxTrueValue(props))
const falseValue = computed(() => resolveCheckboxFalseValue(props))

const isChecked = computed(() => {
  if (group && optionValue.value !== undefined) {
    return group.modelValue.value.includes(optionValue.value)
  }
  // 布尔 modelValue / checked 直接用，避免 trueValue 默认 false 导致 false===false
  if (typeof props.modelValue === 'boolean') {
    return props.modelValue
  }
  if (props.modelValue !== undefined && props.modelValue !== null) {
    return props.modelValue === trueValue.value
  }
  if (typeof props.checked === 'boolean') {
    return props.checked
  }
  return false
})

const isDisabled = computed(() =>
  Boolean(props.disabled || group?.disabled.value || form?.disabled.value),
)
const isReadonly = computed(() => Boolean(props.readonly || group?.readonly.value))
const resolvedName = computed(() => props.name ?? group?.name.value)
const resolvedSize = computed(
  () => props.size ?? group?.size.value ?? formItem?.size.value ?? form?.size.value,
)

const classes = computed(() =>
  checkboxClassName({
    ...props,
    size: resolvedSize.value,
    checked: isChecked.value,
    disabled: isDisabled.value,
    readonly: isReadonly.value,
  }),
)

watch(
  () => [props.indeterminate, isChecked.value] as const,
  () => {
    if (inputRef.value) inputRef.value.indeterminate = !!props.indeterminate
  },
  { immediate: true },
)

function onClick(event: MouseEvent) {
  if (isReadonly.value) event.preventDefault()
}

function onChange(event: Event) {
  const el = event.target as HTMLInputElement
  if (inputRef.value) inputRef.value.indeterminate = !!props.indeterminate
  if (isDisabled.value || isReadonly.value) {
    el.checked = isChecked.value
    return
  }
  const checked = el.checked
  if (group && optionValue.value !== undefined) {
    const current = group.modelValue.value
    if (checked && group.max.value != null && current.length >= group.max.value) {
      el.checked = false
      return
    }
    if (!checked && group.min.value != null && current.length <= group.min.value) {
      el.checked = true
      return
    }
    group.toggle(optionValue.value, checked)
    emit('change', checked, event)
    return
  }
  const next = checked ? trueValue.value : falseValue.value
  emit('update:modelValue', next)
  emit('update:checked', checked)
  emit('change', checked, event)
}
</script>
