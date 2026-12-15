<template>
  <div
    :id="id"
    :class="rootClass"
    :style="rootStyle"
    role="group"
    :aria-label="ariaLabel || '验证码输入'"
  >
    <template v-for="(d, i) in digits" :key="i">
      <input
        :ref="(el) => setInputRef(el, i)"
        :class="cellClass(i)"
        type="text"
        :value="displayDigits[i]"
        :disabled="mergedDisabled"
        :readonly="mergedReadonly"
        :placeholder="placeholder"
        :inputmode="inputModeAttr"
        :autocomplete="i === 0 ? autocompleteAttr : 'off'"
        maxlength="1"
        :aria-label="`验证码第 ${i + 1} 位`"
        @input="onInput(i, $event)"
        @keydown="onKeydown(i, $event)"
        @focus="onFocus(i, $event)"
        @blur="onBlur(i, $event)"
        @paste="onPaste(i, $event)"
      />
      <span
        v-if="i < digits.length - 1 && separatorText(i)"
        class="yp-input-otp__separator"
        aria-hidden="true"
      >
        <slot name="separator" :index="i">{{ separatorText(i) }}</slot>
      </span>
      <span
        v-else-if="i < digits.length - 1 && $slots.separator"
        class="yp-input-otp__separator"
        aria-hidden="true"
      >
        <slot name="separator" :index="i" />
      </span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import {
  applyOtpBackspace,
  applyOtpChar,
  applyOtpPaste,
  formatOtpDisplayDigits,
  inputOtpCellClassName,
  inputOtpClassName,
  isOtpComplete,
  joinOtpDigits,
  parseOtpDigits,
  resolveInputOtpAllowInput,
  resolveInputOtpAutocomplete,
  resolveInputOtpInputMode,
  resolveInputOtpLength,
  resolveInputOtpMaskChar,
  resolveInputOtpReadonly,
  resolveInputOtpSeparatorText,
  resolveInputOtpVariant,
  type InputOTPBaseProps,
} from 'yp-shared'
import { useFormContext } from '../form/context'

defineOptions({ name: 'YpInputOTP' })

const props = withDefaults(
  defineProps<
    InputOTPBaseProps & {
      modelValue?: string | number
      value?: string | number
    }
  >(),
  {
    length: 6,
    size: 'md',
    disabled: undefined,
    readonly: undefined,
    readOnly: undefined,
    mask: false,
    block: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:value': [value: string]
  change: [value: string]
  input: [digits: string[]]
  finish: [value: string]
  focus: [e: FocusEvent, index: number]
  blur: [e: FocusEvent, index: number]
}>()

const form = useFormContext()
const inputRefs = ref<(HTMLInputElement | null)[]>([])
const activeIndex = ref(-1)
const focused = ref(false)

const length = computed(() => resolveInputOtpLength(props))
const mergedDisabled = computed(() => Boolean(props.disabled ?? form?.disabled.value))
const mergedReadonly = computed(() => resolveInputOtpReadonly(props))
const maskChar = computed(() => resolveInputOtpMaskChar(props))
const allowInput = computed(() => resolveInputOtpAllowInput(props))
const inputModeAttr = computed(() => resolveInputOtpInputMode(props))
const autocompleteAttr = computed(() => resolveInputOtpAutocomplete(props))
const variant = computed(() => resolveInputOtpVariant(props))

const currentValue = computed(() => {
  const raw = props.modelValue ?? props.value
  return raw == null ? '' : String(raw)
})

const digits = computed(() => parseOtpDigits(currentValue.value, length.value))

const displayDigits = computed(() =>
  formatOtpDisplayDigits(digits.value, maskChar.value, props.formatter),
)

const rootClass = computed(() =>
  inputOtpClassName({
    ...props,
    disabled: mergedDisabled.value,
    type: variant.value,
    focused: focused.value,
  }),
)

const rootStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.gap != null && props.gap !== '') {
    style.gap = typeof props.gap === 'number' ? `${props.gap}px` : String(props.gap)
  }
  return style
})

watch(length, (n) => {
  inputRefs.value = Array.from({ length: n }, (_, i) => inputRefs.value[i] ?? null)
})

function setInputRef(el: unknown, index: number) {
  const node = el as HTMLInputElement | null
  inputRefs.value[index] = node
}

function separatorText(index: number) {
  return resolveInputOtpSeparatorText(props.separator, index)
}

function cellClass(index: number) {
  return inputOtpCellClassName({
    active: activeIndex.value === index,
    filled: Boolean(digits.value[index]),
    disabled: mergedDisabled.value,
  })
}

function focusAt(index: number) {
  nextTick(() => {
    const el = inputRefs.value[index]
    if (!el) return
    el.focus()
    el.select()
  })
}

function commit(nextDigits: string[], focusIndex?: number) {
  const value = joinOtpDigits(nextDigits)
  emit('update:modelValue', value)
  emit('update:value', value)
  emit('change', value)
  emit('input', [...nextDigits])
  if (isOtpComplete(value, length.value)) emit('finish', value)
  if (focusIndex != null) focusAt(focusIndex)
}

function onInput(index: number, e: Event) {
  if (mergedDisabled.value || mergedReadonly.value) return
  const el = e.target as HTMLInputElement
  const raw = el.value
  // 受控展示时，先还原显示值再处理真实输入
  const typed = raw.slice(-1)
  const result = applyOtpChar({
    digits: digits.value,
    index,
    char: typed || '',
    allowInput: allowInput.value,
  })
  if (!result) {
    el.value = displayDigits.value[index] ?? ''
    return
  }
  commit(result.digits, result.focusIndex)
}

function onKeydown(index: number, e: KeyboardEvent) {
  if (mergedDisabled.value || mergedReadonly.value) {
    if (e.key === 'Backspace' || e.key.length === 1) e.preventDefault()
    return
  }

  if (e.key === 'Backspace') {
    e.preventDefault()
    const result = applyOtpBackspace({ digits: digits.value, index })
    commit(result.digits, result.focusIndex)
    return
  }
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    focusAt(Math.max(index - 1, 0))
    return
  }
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    focusAt(Math.min(index + 1, length.value - 1))
    return
  }
  if (e.key === 'Delete') {
    e.preventDefault()
    const next = [...digits.value]
    next[index] = ''
    commit(next, index)
  }
}

function onPaste(index: number, e: ClipboardEvent) {
  if (mergedDisabled.value || mergedReadonly.value) return
  const text = e.clipboardData?.getData('text') ?? ''
  if (!text) return
  e.preventDefault()
  const result = applyOtpPaste({
    digits: digits.value,
    index,
    text,
    allowInput: allowInput.value,
  })
  if (result) commit(result.digits, result.focusIndex)
}

function onFocus(index: number, e: FocusEvent) {
  activeIndex.value = index
  focused.value = true
  emit('focus', e, index)
  const el = e.target as HTMLInputElement
  nextTick(() => el.select())
}

function onBlur(index: number, e: FocusEvent) {
  activeIndex.value = -1
  focused.value = false
  emit('blur', e, index)
}

defineExpose({
  focus: (index = 0) => focusAt(index),
  blur: () => {
    const el = inputRefs.value[activeIndex.value] ?? inputRefs.value.find(Boolean)
    el?.blur()
  },
  inputRefs,
})
</script>
