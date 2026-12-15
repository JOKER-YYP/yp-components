<template>
  <div
    :id="id"
    :class="rootClass"
    :style="rootStyle"
    role="group"
    :aria-label="ariaLabel || '验证码输入'"
  >
    <template v-for="(d, i) in digits">
      <input
        :key="'cell-' + i"
        :ref="'input-' + i"
        :class="cellClass(i)"
        type="text"
        :value="displayDigits[i]"
        :disabled="mergedDisabled"
        :readonly="mergedReadonly"
        :placeholder="placeholder"
        :inputmode="inputModeAttr"
        :autocomplete="i === 0 ? autocompleteAttr : 'off'"
        maxlength="1"
        :aria-label="'验证码第 ' + (i + 1) + ' 位'"
        @input="onInput(i, $event)"
        @keydown="onKeydown(i, $event)"
        @focus="onFocus(i, $event)"
        @blur="onBlur(i, $event)"
        @paste="onPaste(i, $event)"
      />
      <span
        v-if="i < digits.length - 1 && (separatorText(i) || $scopedSlots.separator)"
        :key="'sep-' + i"
        class="yp-input-otp__separator"
        aria-hidden="true"
      >
        <slot name="separator" :index="i">{{ separatorText(i) }}</slot>
      </span>
    </template>
  </div>
</template>

<script lang="ts">
import Vue, { type PropType } from 'vue'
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
  type InputOtpAllowInput,
  type InputOtpSeparator,
  type InputOtpVariant,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpInputOTP',
  props: {
    value: { type: [String, Number], default: '' },
    modelValue: [String, Number],
    length: { type: Number, default: 6 },
    size: { type: String, default: 'md' },
    disabled: Boolean,
    readonly: Boolean,
    readOnly: Boolean,
    mask: { type: [Boolean, String], default: false },
    status: String,
    type: String as PropType<InputOtpVariant>,
    variant: String as PropType<InputOtpVariant>,
    separator: [String, Function] as PropType<InputOtpSeparator>,
    validator: Function as PropType<InputOtpAllowInput>,
    allowInput: Function as PropType<InputOtpAllowInput>,
    inputmode: String,
    inputMode: String,
    placeholder: String,
    gap: [Number, String],
    block: Boolean,
    formatter: Function as PropType<(value: string) => string>,
    autocomplete: String,
    autoComplete: String,
    id: String,
    ariaLabel: String,
  },
  data() {
    return {
      activeIndex: -1,
      focused: false,
    }
  },
  computed: {
    otpLength(): number {
      return resolveInputOtpLength(this.$props)
    },
    currentValue(): string {
      const raw = this.modelValue ?? this.value
      return raw == null ? '' : String(raw)
    },
    digits(): string[] {
      return parseOtpDigits(this.currentValue, this.otpLength)
    },
    mergedDisabled(): boolean {
      return Boolean(this.disabled)
    },
    mergedReadonly(): boolean {
      return resolveInputOtpReadonly(this.$props)
    },
    maskChar(): string | null {
      return resolveInputOtpMaskChar(this.$props)
    },
    allowInputFn(): InputOtpAllowInput {
      return resolveInputOtpAllowInput(this.$props)
    },
    inputModeAttr(): string | undefined {
      return resolveInputOtpInputMode(this.$props)
    },
    autocompleteAttr(): string | undefined {
      return resolveInputOtpAutocomplete(this.$props)
    },
    displayDigits(): string[] {
      return formatOtpDisplayDigits(
        this.digits,
        this.maskChar,
        this.formatter as ((value: string) => string) | undefined,
      )
    },
    rootClass(): string {
      return inputOtpClassName({
        ...this.$props,
        disabled: this.mergedDisabled,
        type: resolveInputOtpVariant(this.$props),
        focused: this.focused,
      })
    },
    rootStyle(): Record<string, string> {
      const style: Record<string, string> = {}
      if (this.gap != null && this.gap !== '') {
        style.gap = typeof this.gap === 'number' ? `${this.gap}px` : String(this.gap)
      }
      return style
    },
  },
  methods: {
    separatorText(index: number) {
      return resolveInputOtpSeparatorText(
        this.separator as InputOtpSeparator | undefined,
        index,
      )
    },
    cellClass(index: number) {
      return inputOtpCellClassName({
        active: this.activeIndex === index,
        filled: Boolean(this.digits[index]),
        disabled: this.mergedDisabled,
      })
    },
    getInput(index: number): HTMLInputElement | undefined {
      const ref = this.$refs[`input-${index}`]
      if (!ref) return undefined
      return (Array.isArray(ref) ? ref[0] : ref) as HTMLInputElement
    },
    focusAt(index: number) {
      this.$nextTick(() => {
        const el = this.getInput(index)
        if (!el) return
        el.focus()
        el.select()
      })
    },
    commit(nextDigits: string[], focusIndex?: number) {
      const value = joinOtpDigits(nextDigits)
      this.$emit('input', value)
      this.$emit('update:value', value)
      this.$emit('update:modelValue', value)
      this.$emit('change', value)
      this.$emit('input-digits', [...nextDigits])
      if (isOtpComplete(value, this.otpLength)) this.$emit('finish', value)
      if (focusIndex != null) this.focusAt(focusIndex)
    },
    onInput(index: number, e: Event) {
      if (this.mergedDisabled || this.mergedReadonly) return
      const el = e.target as HTMLInputElement
      const typed = el.value.slice(-1)
      const result = applyOtpChar({
        digits: this.digits,
        index,
        char: typed || '',
        allowInput: this.allowInputFn,
      })
      if (!result) {
        el.value = this.displayDigits[index] ?? ''
        return
      }
      this.commit(result.digits, result.focusIndex)
    },
    onKeydown(index: number, e: KeyboardEvent) {
      if (this.mergedDisabled || this.mergedReadonly) {
        if (e.key === 'Backspace' || e.key.length === 1) e.preventDefault()
        return
      }
      if (e.key === 'Backspace') {
        e.preventDefault()
        const result = applyOtpBackspace({ digits: this.digits, index })
        this.commit(result.digits, result.focusIndex)
        return
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        this.focusAt(Math.max(index - 1, 0))
        return
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        this.focusAt(Math.min(index + 1, this.otpLength - 1))
        return
      }
      if (e.key === 'Delete') {
        e.preventDefault()
        const next = [...this.digits]
        next[index] = ''
        this.commit(next, index)
      }
    },
    onPaste(index: number, e: ClipboardEvent) {
      if (this.mergedDisabled || this.mergedReadonly) return
      const text = e.clipboardData ? e.clipboardData.getData('text') : ''
      if (!text) return
      e.preventDefault()
      const result = applyOtpPaste({
        digits: this.digits,
        index,
        text,
        allowInput: this.allowInputFn,
      })
      if (result) this.commit(result.digits, result.focusIndex)
    },
    onFocus(index: number, e: FocusEvent) {
      this.activeIndex = index
      this.focused = true
      this.$emit('focus', e, index)
      const el = e.target as HTMLInputElement
      this.$nextTick(() => el.select())
    },
    onBlur(index: number, e: FocusEvent) {
      this.activeIndex = -1
      this.focused = false
      this.$emit('blur', e, index)
    },
    focus(index = 0) {
      this.focusAt(index)
    },
    blur() {
      const el = this.getInput(this.activeIndex) || this.getInput(0)
      el && el.blur()
    },
  },
})
</script>
