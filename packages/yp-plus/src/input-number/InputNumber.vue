<template>
  <div :class="wrapClass">
    <div :class="classes">
      <button
        v-if="showControls && theme === 'row'"
        type="button"
        class="yp-input-number__btn--side yp-input-number__btn--decrease"
        :disabled="mergedDisabled || readonly || atMin"
        aria-label="Decrease"
        tabindex="-1"
        @mousedown.prevent
        @click="stepBy(-(step ?? 1))"
      >
        −
      </button>
      <span v-if="$slots.prefix || $slots.label" class="yp-input-number__prefix">
        <slot name="prefix" /><slot name="label" />
      </span>
      <div class="yp-input-number__handler">
        <input
          ref="inputRef"
          class="yp-input-number__input"
          type="text"
          inputmode="decimal"
          :id="id"
          :name="name"
          :value="displayValue"
          :placeholder="placeholder"
          :disabled="mergedDisabled"
          :readonly="readonly"
          :autofocus="autofocus || undefined"
          @input="onInput"
          @change="onNativeChange"
          @focus="onFocus"
          @blur="onBlur"
          @keydown="onKeydown"
          @wheel="onWheel"
        />
        <button
          v-if="showClear"
          type="button"
          class="yp-input-number__clear"
          aria-label="Clear"
          tabindex="-1"
          @mousedown.prevent
          @click="onClear"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.2" />
            <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" />
          </svg>
        </button>
      </div>
      <span v-if="$slots.suffix" class="yp-input-number__suffix"><slot name="suffix" /></span>
      <button
        v-if="showControls && theme === 'row'"
        type="button"
        class="yp-input-number__btn--side yp-input-number__btn--increase"
        :disabled="mergedDisabled || readonly || atMax"
        aria-label="Increase"
        tabindex="-1"
        @mousedown.prevent
        @click="stepBy(step ?? 1)"
      >
        +
      </button>
      <div v-if="showControls && theme === 'column'" class="yp-input-number__controls">
        <button
          type="button"
          class="yp-input-number__btn"
          :disabled="mergedDisabled || readonly || atMax"
          aria-label="Increase"
          tabindex="-1"
          @mousedown.prevent
          @click="stepBy(step ?? 1)"
        >
          +
        </button>
        <button
          type="button"
          class="yp-input-number__btn"
          :disabled="mergedDisabled || readonly || atMin"
          aria-label="Decrease"
          tabindex="-1"
          @mousedown.prevent
          @click="stepBy(-(step ?? 1))"
        >
          −
        </button>
      </div>
    </div>
    <div v-if="tips || $slots.tips" :class="tipsClass">
      <slot name="tips">{{ tips }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useSlots } from 'vue'
import {
  clampNumber,
  formatInputNumberDisplay,
  inputNumberClassName,
  normalizeInputNumberValue,
  parseInputNumberText,
  preciseAdd,
  resolveInputNumberClearable,
  resolveInputNumberControls,
  resolveInputNumberStatus,
  resolveInputNumberTheme,
  resolveValueOnClear,
  type InputNumberBaseProps,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'

defineOptions({ name: 'YpInputNumber' })

const props = withDefaults(
  defineProps<
    InputNumberBaseProps & {
      modelValue?: number | null
    }
  >(),
  {
    step: 1,
    controls: true,
    showButton: undefined,
    bordered: true,
    borderless: false,
    round: false,
    block: false,
    autoWidth: false,
    keyboard: true,
    changeOnWheel: false,
    allowInputOverLimit: false,
    stepStrictly: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: number | null]
  change: [value: number | null]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  clear: []
  enter: [event: KeyboardEvent]
  step: [value: number | null, info: { offset: number; type: 'up' | 'down' }]
}>()

const slots = useSlots()
const form = useFormContext()
const formItem = useFormItemContext()
const inputRef = ref<HTMLInputElement | null>(null)
const drafting = ref<string | null>(null)

const mergedSize = computed(() => props.size ?? formItem?.size.value ?? form?.size.value)
const mergedDisabled = computed(() => Boolean(props.disabled || form?.disabled.value))
const fieldProps = computed(() => ({
  ...props,
  size: mergedSize.value,
  disabled: mergedDisabled.value,
}))

const showControls = computed(() => resolveInputNumberControls(props))
const theme = computed(() => resolveInputNumberTheme(props))
const clearable = computed(() => resolveInputNumberClearable(props))
const status = computed(() => resolveInputNumberStatus(props))

const numericValue = computed(() => {
  const v = props.modelValue
  if (v == null || Number.isNaN(v)) return null
  return v
})

const showClear = computed(
  () =>
    clearable.value &&
    !mergedDisabled.value &&
    !props.readonly &&
    numericValue.value != null,
)

const hasAffix = computed(() => !!(slots.prefix || slots.label || slots.suffix))

const classes = computed(() =>
  inputNumberClassName(fieldProps.value, undefined, {
    clear: showClear.value,
    affix: hasAffix.value,
  }),
)

const wrapClass = computed(() =>
  [
    'yp-input-number-wrap',
    props.block && !props.autoWidth && 'yp-input-number-wrap--block',
    props.autoWidth && 'yp-input-number-wrap--auto-width',
  ]
    .filter(Boolean)
    .join(' '),
)

const tipsClass = computed(() =>
  ['yp-input-number__tips', status.value && `yp-input-number__tips--${status.value}`]
    .filter(Boolean)
    .join(' '),
)

const displayValue = computed(() => {
  if (drafting.value != null) return drafting.value
  return formatInputNumberDisplay(numericValue.value, props)
})

const atMin = computed(
  () => numericValue.value != null && props.min != null && numericValue.value <= props.min,
)
const atMax = computed(
  () => numericValue.value != null && props.max != null && numericValue.value >= props.max,
)

function commit(raw: number | null, opts: { clamp?: boolean; emitChange?: boolean } = {}) {
  const next = normalizeInputNumberValue(raw, props, { clamp: opts.clamp ?? true })
  drafting.value = null
  emit('update:modelValue', next)
  if (opts.emitChange !== false) emit('change', next)
  return next
}

function onInput(event: Event) {
  const text = (event.target as HTMLInputElement).value
  drafting.value = text
  const parsed = parseInputNumberText(text, props, numericValue.value)
  commit(parsed, { clamp: !props.allowInputOverLimit, emitChange: true })
}

function onNativeChange(event: Event) {
  const text = (event.target as HTMLInputElement).value
  commit(parseInputNumberText(text, props, numericValue.value), { clamp: true })
}

function onFocus(event: FocusEvent) {
  emit('focus', event)
}

function onBlur(event: FocusEvent) {
  const text = (event.target as HTMLInputElement).value
  commit(parseInputNumberText(text, props, numericValue.value), { clamp: true })
  emit('blur', event)
}

function onClear() {
  const next = resolveValueOnClear(props.valueOnClear, props.min, props.max)
  commit(next)
  emit('clear')
  inputRef.value?.focus()
}

function stepBy(delta: number) {
  if (mergedDisabled.value || props.readonly) return
  const base = numericValue.value ?? 0
  const precision = props.precision ?? props.decimalPlaces ?? undefined
  const next = clampNumber(preciseAdd(base, delta, precision), props.min, props.max)
  const committed = commit(next)
  emit('step', committed, { offset: delta, type: delta >= 0 ? 'up' : 'down' })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.isComposing) {
    emit('enter', event)
    const text = (event.target as HTMLInputElement).value
    commit(parseInputNumberText(text, props, numericValue.value), { clamp: true })
    return
  }
  if (props.keyboard === false || mergedDisabled.value || props.readonly) return
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    stepBy(props.step ?? 1)
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    stepBy(-(props.step ?? 1))
  }
}

function onWheel(event: WheelEvent) {
  if (!props.changeOnWheel || mergedDisabled.value || props.readonly) return
  if (document.activeElement !== inputRef.value) return
  event.preventDefault()
  stepBy(event.deltaY < 0 ? props.step ?? 1 : -(props.step ?? 1))
}

defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
})
</script>
