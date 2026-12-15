<template>
  <div :class="classes" role="group">
    <template v-if="normalizedOptions.length">
      <Checkbox
        v-for="opt in normalizedOptions"
        :key="String(opt.value)"
        :value="opt.value"
        :label="opt.label"
        :disabled="opt.disabled"
        :indeterminate="opt.indeterminate"
      />
    </template>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, toRef } from 'vue'
import {
  checkboxGroupClassName,
  normalizeCheckboxOptions,
  toggleCheckboxGroupValue,
  type CheckboxGroupBaseProps,
  type CheckboxValue,
} from 'yp-shared'
import Checkbox from './Checkbox.vue'
import { provideCheckboxGroup } from './context'

defineOptions({ name: 'YpCheckboxGroup' })

const props = withDefaults(
  defineProps<
    CheckboxGroupBaseProps & {
      modelValue?: CheckboxValue[]
    }
  >(),
  {
    modelValue: () => [],
    disabled: false,
    readonly: false,
    vertical: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: CheckboxValue[]]
  change: [value: CheckboxValue[], meta?: { value: CheckboxValue; checked: boolean }]
}>()

const normalizedOptions = computed(() => normalizeCheckboxOptions(props.options))
const classes = computed(() => checkboxGroupClassName(props))
const modelValue = computed(() => props.modelValue ?? [])

function toggle(value: CheckboxValue, checked: boolean) {
  if (props.disabled || props.readonly) return
  const current = modelValue.value
  if (checked && props.max != null && current.length >= props.max) return
  if (!checked && props.min != null && current.length <= props.min) return
  const next = toggleCheckboxGroupValue(current, value, checked)
  emit('update:modelValue', next)
  emit('change', next, { value, checked })
}

provideCheckboxGroup({
  modelValue,
  disabled: toRef(props, 'disabled'),
  readonly: toRef(props, 'readonly'),
  name: toRef(props, 'name'),
  size: toRef(props, 'size'),
  min: toRef(props, 'min'),
  max: toRef(props, 'max'),
  toggle,
})
</script>
