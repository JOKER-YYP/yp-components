<template>
  <div :class="rootClass">
    <span v-if="label || $slots.label" class="yp-range-input__label">
      <slot name="label">{{ label }}</slot>
    </span>
    <div class="yp-range-input__body">
      <Input
        ref="startRef"
        :model-value="start"
        :size="size"
        :placeholder="placeholders[0]"
        :disabled="disabled"
        :readonly="mergedReadonly"
        :clearable="clearable"
        :allow-clear="allowClear"
        :status="status"
        :variant="variant"
        :bordered="bordered"
        :borderless="borderless"
        :round="round"
        :autofocus="autofocus"
        v-bind="startExtraProps"
        @update:model-value="onStartChange"
        @focus="(e) => onFocus(e, 'first')"
        @blur="(e) => onBlur(e, 'first')"
        @clear="onSideClear('first')"
        @enter="(e) => onEnter(e, 'first')"
      />
      <span class="yp-range-input__sep">
        <slot name="separator">{{ separatorText }}</slot>
      </span>
      <Input
        ref="endRef"
        :model-value="end"
        :size="size"
        :placeholder="placeholders[1]"
        :disabled="disabled"
        :readonly="mergedReadonly"
        :clearable="clearable"
        :allow-clear="allowClear"
        :status="status"
        :variant="variant"
        :bordered="bordered"
        :borderless="borderless"
        :round="round"
        v-bind="endExtraProps"
        @update:model-value="onEndChange"
        @focus="(e) => onFocus(e, 'second')"
        @blur="(e) => onBlur(e, 'second')"
        @clear="onSideClear('second')"
        @enter="(e) => onEnter(e, 'second')"
      />
      <button
        v-if="showClearBtn"
        type="button"
        class="yp-range-input__clear"
        aria-label="清空"
        @mousedown.prevent
        @click="onClearAll"
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.25" />
          <path
            d="M5.5 5.5l5 5M10.5 5.5l-5 5"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
          />
        </svg>
      </button>
      <span v-if="suffix || $slots.suffix" class="yp-range-input__suffix">
        <slot name="suffix">{{ suffix }}</slot>
      </span>
    </div>
    <div v-if="tips || $slots.tips" class="yp-range-input__tips">
      <slot name="tips">{{ tips }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  normalizeRangeValue,
  rangeHasValue,
  rangeInputClassName,
  resolveRangeClearable,
  resolveRangeInputProps,
  resolveRangePlaceholder,
  resolveRangeReadonly,
  resolveRangeSeparator,
  type RangeInputBaseProps,
  type RangeInputChangeTrigger,
  type RangeInputPosition,
  type RangeInputValue,
} from 'yp-shared'
import { Input } from '../input'

defineOptions({ name: 'YpRangeInput' })

const props = withDefaults(
  defineProps<
    RangeInputBaseProps & {
      modelValue?: RangeInputValue
      value?: RangeInputValue
      suffix?: string
    }
  >(),
  {
    separator: undefined,
    rangeSeparator: undefined,
    startPlaceholder: undefined,
    endPlaceholder: undefined,
    placeholder: undefined,
    modelValue: undefined,
    value: undefined,
    disabled: false,
    clearable: undefined,
    allowClear: undefined,
    showClearIconOnEmpty: false,
    bordered: true,
    borderless: false,
    round: false,
    block: false,
    autofocus: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: RangeInputValue]
  'update:value': [value: RangeInputValue]
  change: [
    value: RangeInputValue,
    context?: { position?: RangeInputPosition; trigger?: RangeInputChangeTrigger },
  ]
  focus: [value: RangeInputValue, context: { e: FocusEvent; position: RangeInputPosition }]
  blur: [value: RangeInputValue, context: { e: FocusEvent; position: RangeInputPosition }]
  clear: [context: { e?: MouseEvent; position: RangeInputPosition }]
  enter: [value: RangeInputValue, context: { e: KeyboardEvent; position: RangeInputPosition }]
}>()

const startRef = ref<{ focus?: () => void; blur?: () => void } | null>(null)
const endRef = ref<{ focus?: () => void; blur?: () => void } | null>(null)
const focused = ref(false)
const activeSide = ref<0 | 1 | undefined>(undefined)

const externalValue = computed(() => props.modelValue ?? props.value)
const start = ref(normalizeRangeValue(externalValue.value)[0])
const end = ref(normalizeRangeValue(externalValue.value)[1])

watch(
  externalValue,
  (v) => {
    const next = normalizeRangeValue(v)
    start.value = next[0]
    end.value = next[1]
  },
  { deep: true },
)

const separatorText = computed(() => resolveRangeSeparator(props))
const placeholders = computed(() => resolveRangePlaceholder(props))
const clearable = computed(() => resolveRangeClearable(props))
const mergedReadonly = computed(() => resolveRangeReadonly(props))
const currentPair = computed<RangeInputValue>(() => [start.value, end.value])
const showClearBtn = computed(() => {
  if (!clearable.value || props.disabled || mergedReadonly.value) return false
  if (rangeHasValue(currentPair.value)) return true
  return Boolean(props.showClearIconOnEmpty)
})

const startExtraProps = computed(() => resolveRangeInputProps(props, 0))
const endExtraProps = computed(() => resolveRangeInputProps(props, 1))

const rootClass = computed(() =>
  rangeInputClassName({
    ...props,
    focused: focused.value,
    activeIndex: props.activeIndex ?? activeSide.value,
  }),
)

function commit(
  next: RangeInputValue,
  context?: { position?: RangeInputPosition; trigger?: RangeInputChangeTrigger },
) {
  start.value = next[0]
  end.value = next[1]
  emit('update:modelValue', next)
  emit('update:value', next)
  emit('change', next, context)
}

function onStartChange(v: string) {
  commit([v, end.value], { position: 'first', trigger: 'input' })
}

function onEndChange(v: string) {
  commit([start.value, v], { position: 'second', trigger: 'input' })
}

function onFocus(e: FocusEvent, position: RangeInputPosition) {
  focused.value = true
  activeSide.value = position === 'first' ? 0 : 1
  emit('focus', currentPair.value, { e, position })
}

function onBlur(e: FocusEvent, position: RangeInputPosition) {
  focused.value = false
  activeSide.value = undefined
  emit('blur', currentPair.value, { e, position })
}

function onSideClear(position: RangeInputPosition) {
  emit('clear', { position })
}

function onClearAll(e: MouseEvent) {
  commit(['', ''], { position: 'all', trigger: 'clear' })
  emit('clear', { e, position: 'all' })
}

function onEnter(e: KeyboardEvent, position: RangeInputPosition) {
  emit('enter', currentPair.value, { e, position })
}

defineExpose({
  focus: (options?: { position?: RangeInputPosition }) => {
    const pos = options?.position ?? 'first'
    if (pos === 'second') endRef.value?.focus?.()
    else startRef.value?.focus?.()
  },
  blur: (options?: { position?: RangeInputPosition }) => {
    const pos = options?.position ?? 'all'
    if (pos === 'first') startRef.value?.blur?.()
    else if (pos === 'second') endRef.value?.blur?.()
    else {
      startRef.value?.blur?.()
      endRef.value?.blur?.()
    }
  },
})
</script>
