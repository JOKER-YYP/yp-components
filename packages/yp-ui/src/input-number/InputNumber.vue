<template>
  <div :class="wrapClass">
    <div :class="classes">
      <button
        v-if="showControls && theme === 'row'"
        type="button"
        class="yp-input-number__btn--side yp-input-number__btn--decrease"
        :disabled="disabled || readonly || atMin"
        aria-label="Decrease"
        tabindex="-1"
        @mousedown.prevent
        @click="stepBy(-(step || 1))"
      >
        −
      </button>
      <span v-if="$slots.prefix || $slots.label" class="yp-input-number__prefix">
        <slot name="prefix" /><slot name="label" />
      </span>
      <div class="yp-input-number__handler">
        <input
          ref="input"
          class="yp-input-number__input"
          type="text"
          inputmode="decimal"
          :id="id"
          :name="name"
          :value="displayValue"
          :placeholder="placeholder"
          :disabled="disabled"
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
        :disabled="disabled || readonly || atMax"
        aria-label="Increase"
        tabindex="-1"
        @mousedown.prevent
        @click="stepBy(step || 1)"
      >
        +
      </button>
      <div v-if="showControls && theme === 'column'" class="yp-input-number__controls">
        <button
          type="button"
          class="yp-input-number__btn"
          :disabled="disabled || readonly || atMax"
          aria-label="Increase"
          tabindex="-1"
          @mousedown.prevent
          @click="stepBy(step || 1)"
        >
          +
        </button>
        <button
          type="button"
          class="yp-input-number__btn"
          :disabled="disabled || readonly || atMin"
          aria-label="Decrease"
          tabindex="-1"
          @mousedown.prevent
          @click="stepBy(-(step || 1))"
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

<script lang="ts">
import Vue from 'vue'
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
} from 'yp-shared'

export default Vue.extend({
  name: 'YpInputNumber',
  props: {
    value: Number,
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    min: Number,
    max: Number,
    step: { type: Number, default: 1 },
    stepStrictly: Boolean,
    precision: Number,
    decimalPlaces: Number,
    controls: { type: Boolean, default: true },
    showButton: { type: Boolean, default: undefined },
    controlsPosition: String,
    theme: String,
    buttonPlacement: String,
    status: String,
    variant: String,
    bordered: { type: Boolean, default: true },
    borderless: { type: Boolean, default: false },
    round: Boolean,
    block: Boolean,
    autoWidth: Boolean,
    align: String,
    tips: String,
    placeholder: String,
    name: String,
    id: String,
    autofocus: Boolean,
    clearable: Boolean,
    allowClear: Boolean,
    valueOnClear: { default: undefined },
    keyboard: { type: Boolean, default: true },
    changeOnWheel: Boolean,
    allowInputOverLimit: Boolean,
    formatter: Function,
    format: Function,
    parser: Function,
    parse: Function,
  },
  data() {
    return { drafting: null as string | null }
  },
  computed: {
    showControls(): boolean {
      return resolveInputNumberControls(this.$props as never)
    },
    theme(): string {
      return resolveInputNumberTheme(this.$props as never)
    },
    clearableResolved(): boolean {
      return resolveInputNumberClearable(this.$props as never)
    },
    statusResolved(): string | undefined {
      return resolveInputNumberStatus(this.$props as never)
    },
    classes(): string {
      return inputNumberClassName(this.$props as never, undefined, {
        clear: this.showClear,
        affix: !!(this.$slots.prefix || this.$slots.label || this.$slots.suffix),
      })
    },
    wrapClass(): string {
      return [
        'yp-input-number-wrap',
        this.block && !this.autoWidth && 'yp-input-number-wrap--block',
        this.autoWidth && 'yp-input-number-wrap--auto-width',
      ]
        .filter(Boolean)
        .join(' ')
    },
    tipsClass(): string {
      return [
        'yp-input-number__tips',
        this.statusResolved && `yp-input-number__tips--${this.statusResolved}`,
      ]
        .filter(Boolean)
        .join(' ')
    },
    numeric(): number | null {
      const v = this.value
      if (v == null || Number.isNaN(v)) return null
      return v
    },
    displayValue(): string {
      if (this.drafting != null) return this.drafting
      return formatInputNumberDisplay(this.numeric, this.$props as never)
    },
    showClear(): boolean {
      return this.clearableResolved && !this.disabled && !this.readonly && this.numeric != null
    },
    atMin(): boolean {
      return this.numeric != null && this.min != null && this.numeric <= this.min
    },
    atMax(): boolean {
      return this.numeric != null && this.max != null && this.numeric >= this.max
    },
  },
  methods: {
    commit(raw: number | null, opts: { clamp?: boolean } = {}) {
      const next = normalizeInputNumberValue(raw, this.$props as never, {
        clamp: opts.clamp ?? true,
      })
      this.drafting = null
      this.$emit('input', next)
      this.$emit('change', next)
      return next
    },
    onInput(e: Event) {
      const text = (e.target as HTMLInputElement).value
      this.drafting = text
      this.commit(parseInputNumberText(text, this.$props as never, this.numeric), {
        clamp: !this.allowInputOverLimit,
      })
    },
    onNativeChange(e: Event) {
      this.commit(parseInputNumberText((e.target as HTMLInputElement).value, this.$props as never, this.numeric))
    },
    onFocus(e: FocusEvent) {
      this.$emit('focus', e)
    },
    onBlur(e: FocusEvent) {
      this.commit(parseInputNumberText((e.target as HTMLInputElement).value, this.$props as never, this.numeric))
      this.$emit('blur', e)
    },
    onClear() {
      this.commit(resolveValueOnClear(this.valueOnClear as never, this.min, this.max))
      this.$emit('clear')
      ;(this.$refs.input as HTMLInputElement | undefined)?.focus()
    },
    stepBy(delta: number) {
      if (this.disabled || this.readonly) return
      const base = this.numeric ?? 0
      const next = clampNumber(
        preciseAdd(base, delta, this.precision ?? this.decimalPlaces),
        this.min,
        this.max,
      )
      const committed = this.commit(next)
      this.$emit('step', committed, { offset: delta, type: delta >= 0 ? 'up' : 'down' })
    },
    onKeydown(e: KeyboardEvent) {
      if (e.key === 'Enter' && !(e as KeyboardEvent & { isComposing?: boolean }).isComposing) {
        this.$emit('enter', e)
        this.commit(
          parseInputNumberText((e.target as HTMLInputElement).value, this.$props as never, this.numeric),
        )
        return
      }
      if (this.keyboard === false || this.disabled || this.readonly) return
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        this.stepBy(this.step || 1)
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        this.stepBy(-(this.step || 1))
      }
    },
    onWheel(e: WheelEvent) {
      if (!this.changeOnWheel || this.disabled || this.readonly) return
      if (document.activeElement !== this.$refs.input) return
      e.preventDefault()
      this.stepBy(e.deltaY < 0 ? this.step || 1 : -(this.step || 1))
    },
    focus() {
      ;(this.$refs.input as HTMLInputElement | undefined)?.focus()
    },
    blur() {
      ;(this.$refs.input as HTMLInputElement | undefined)?.blur()
    },
  },
})
</script>
