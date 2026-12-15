<template>
  <div :class="classes" :style="groupStyle" role="radiogroup">
    <template v-if="normalizedOptions.length">
      <component
        :is="resolvedOptionType === 'button' ? RadioButton : Radio"
        v-for="opt in normalizedOptions"
        :key="String(opt.value)"
        :value="opt.value"
        :label="opt.label"
        :disabled="opt.disabled"
      />
    </template>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, toRef } from 'vue'
import {
  normalizeRadioOptions,
  radioGroupClassName,
  resolveRadioGroupOptionType,
  type RadioGroupBaseProps,
  type RadioValue,
} from 'yp-shared'
import Radio from './Radio.vue'
import RadioButton from './RadioButton.vue'
import { provideRadioGroup } from './context'

defineOptions({ name: 'YpRadioGroup' })

const props = withDefaults(
  defineProps<
    RadioGroupBaseProps & {
      modelValue?: RadioValue
    }
  >(),
  {
    disabled: false,
    readonly: false,
    optionType: undefined,
    type: undefined,
    buttonStyle: 'outline',
    vertical: false,
    block: false,
    allowUncheck: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: RadioValue | undefined]
  change: [value: RadioValue | undefined]
}>()

const normalizedOptions = computed(() => normalizeRadioOptions(props.options))
const resolvedOptionType = computed(() => resolveRadioGroupOptionType(props))
const classes = computed(() => radioGroupClassName(props))
const modelValue = computed(() => props.modelValue)

const groupStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.fill) style['--yp-radio-button-fill'] = props.fill
  if (props.textColor) style['--yp-radio-button-text'] = props.textColor
  return style
})

function select(value: RadioValue | undefined) {
  if (props.disabled || props.readonly) return
  emit('update:modelValue', value)
  emit('change', value)
}

provideRadioGroup({
  modelValue,
  disabled: toRef(props, 'disabled'),
  readonly: toRef(props, 'readonly'),
  name: toRef(props, 'name'),
  size: toRef(props, 'size'),
  optionType: resolvedOptionType,
  allowUncheck: toRef(props, 'allowUncheck'),
  select,
})
</script>
