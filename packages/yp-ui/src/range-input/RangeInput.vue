<template>
  <div :class="rootClass">
    <span v-if="label || $slots.label" class="yp-range-input__label">
      <slot name="label">{{ label }}</slot>
    </span>
    <div class="yp-range-input__body">
      <Input
        ref="startRef"
        :value="start"
        :size="size"
        :placeholder="placeholders[0]"
        :disabled="disabled"
        :readonly="mergedReadonly"
        :clearable="clearableResolved"
        :allow-clear="allowClear"
        :status="status"
        :variant="variant"
        :bordered="bordered"
        :borderless="borderless"
        :round="round"
        :autofocus="autofocus"
        v-bind="startExtraProps"
        @input="onStartChange"
        @focus="onStartFocus"
        @blur="onStartBlur"
        @clear="onStartClear"
        @enter="onStartEnter"
      />
      <span class="yp-range-input__sep">
        <slot name="separator">{{ separatorText }}</slot>
      </span>
      <Input
        ref="endRef"
        :value="end"
        :size="size"
        :placeholder="placeholders[1]"
        :disabled="disabled"
        :readonly="mergedReadonly"
        :clearable="clearableResolved"
        :allow-clear="allowClear"
        :status="status"
        :variant="variant"
        :bordered="bordered"
        :borderless="borderless"
        :round="round"
        v-bind="endExtraProps"
        @input="onEndChange"
        @focus="onEndFocus"
        @blur="onEndBlur"
        @clear="onEndClear"
        @enter="onEndEnter"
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

<script lang="ts">
import Vue, { type PropType } from 'vue'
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
  type RangeInputPosition,
  type RangeInputValue,
} from 'yp-shared'
import Input from '../input/Input.vue'

export default Vue.extend({
  name: 'YpRangeInput',
  components: { Input },
  props: {
    value: { type: Array as PropType<RangeInputValue>, default: undefined },
    modelValue: { type: Array as PropType<RangeInputValue>, default: undefined },
    size: String,
    separator: String,
    rangeSeparator: String,
    startPlaceholder: String,
    endPlaceholder: String,
    placeholder: [String, Array] as PropType<string | [string, string]>,
    disabled: Boolean,
    readonly: Boolean,
    readOnly: Boolean,
    clearable: { type: Boolean, default: undefined },
    allowClear: { type: Boolean, default: undefined },
    showClearIconOnEmpty: Boolean,
    status: String,
    variant: String,
    bordered: { type: Boolean, default: true },
    borderless: Boolean,
    round: Boolean,
    block: Boolean,
    tips: String,
    label: String,
    suffix: String,
    autofocus: Boolean,
    activeIndex: Number,
    inputProps: [Object, Array] as PropType<RangeInputBaseProps['inputProps']>,
    startInputProps: Object as PropType<Record<string, unknown>>,
    endInputProps: Object as PropType<Record<string, unknown>>,
  },
  data() {
    const initial = normalizeRangeValue(this.modelValue ?? this.value)
    return {
      start: initial[0],
      end: initial[1],
      focused: false,
      activeSide: undefined as 0 | 1 | undefined,
    }
  },
  computed: {
    externalValue(): RangeInputValue | undefined {
      return this.modelValue ?? this.value
    },
    separatorText(): string {
      return resolveRangeSeparator(this.$props)
    },
    placeholders(): [string, string] {
      return resolveRangePlaceholder(this.$props)
    },
    clearableResolved(): boolean {
      return resolveRangeClearable(this.$props)
    },
    mergedReadonly(): boolean {
      return resolveRangeReadonly(this.$props)
    },
    currentPair(): RangeInputValue {
      return [this.start, this.end]
    },
    showClearBtn(): boolean {
      if (!this.clearableResolved || this.disabled || this.mergedReadonly) return false
      if (rangeHasValue(this.currentPair)) return true
      return Boolean(this.showClearIconOnEmpty)
    },
    startExtraProps(): Record<string, unknown> {
      return resolveRangeInputProps(this.$props, 0)
    },
    endExtraProps(): Record<string, unknown> {
      return resolveRangeInputProps(this.$props, 1)
    },
    rootClass(): string {
      return rangeInputClassName({
        ...this.$props,
        focused: this.focused,
        activeIndex: this.activeIndex ?? this.activeSide,
      })
    },
  },
  watch: {
    externalValue: {
      deep: true,
      handler(v: RangeInputValue | undefined) {
        const next = normalizeRangeValue(v)
        this.start = next[0]
        this.end = next[1]
      },
    },
  },
  methods: {
    commit(
      next: RangeInputValue,
      context?: { position?: RangeInputPosition; trigger?: 'input' | 'clear' },
    ) {
      this.start = next[0]
      this.end = next[1]
      this.$emit('input', next)
      this.$emit('update:modelValue', next)
      this.$emit('update:value', next)
      this.$emit('change', next, context)
    },
    onStartChange(v: string) {
      this.commit([v, this.end], { position: 'first', trigger: 'input' })
    },
    onEndChange(v: string) {
      this.commit([this.start, v], { position: 'second', trigger: 'input' })
    },
    onStartFocus(e: FocusEvent) {
      this.focused = true
      this.activeSide = 0
      this.$emit('focus', this.currentPair, { e, position: 'first' })
    },
    onEndFocus(e: FocusEvent) {
      this.focused = true
      this.activeSide = 1
      this.$emit('focus', this.currentPair, { e, position: 'second' })
    },
    onStartBlur(e: FocusEvent) {
      this.focused = false
      this.activeSide = undefined
      this.$emit('blur', this.currentPair, { e, position: 'first' })
    },
    onEndBlur(e: FocusEvent) {
      this.focused = false
      this.activeSide = undefined
      this.$emit('blur', this.currentPair, { e, position: 'second' })
    },
    onStartClear() {
      this.$emit('clear', { position: 'first' })
    },
    onEndClear() {
      this.$emit('clear', { position: 'second' })
    },
    onClearAll(e: MouseEvent) {
      this.commit(['', ''], { position: 'all', trigger: 'clear' })
      this.$emit('clear', { e, position: 'all' })
    },
    onStartEnter(e: KeyboardEvent) {
      this.$emit('enter', this.currentPair, { e, position: 'first' })
    },
    onEndEnter(e: KeyboardEvent) {
      this.$emit('enter', this.currentPair, { e, position: 'second' })
    },
    focus(options?: { position?: RangeInputPosition }) {
      const pos = options?.position ?? 'first'
      const refName = pos === 'second' ? 'endRef' : 'startRef'
      const el = this.$refs[refName] as { focus?: () => void } | undefined
      el && el.focus && el.focus()
    },
    blur(options?: { position?: RangeInputPosition }) {
      const pos = options?.position ?? 'all'
      const startEl = this.$refs.startRef as { blur?: () => void } | undefined
      const endEl = this.$refs.endRef as { blur?: () => void } | undefined
      if (pos === 'first') startEl && startEl.blur && startEl.blur()
      else if (pos === 'second') endEl && endEl.blur && endEl.blur()
      else {
        startEl && startEl.blur && startEl.blur()
        endEl && endEl.blur && endEl.blur()
      }
    },
  },
})
</script>
