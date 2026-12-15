<template>
  <div :class="wrapClass">
    <div :class="hasAddon ? 'yp-input-wrap__row' : 'yp-input-wrap__solo'">
      <span v-if="hasBefore" class="yp-input-group__addon yp-input-group__addon--before">
        <slot name="addonBefore" /><slot name="prepend" />
      </span>
      <div :class="wrapperClass">
        <span v-if="$slots.prefix" class="yp-input__prefix"><slot name="prefix" /></span>
        <textarea
          v-if="isTextarea"
          ref="textarea"
          class="yp-input__inner yp-input__textarea"
          :id="id"
          :name="name"
          :value="value"
          :placeholder="placeholder"
          :disabled="disabled"
          :readonly="readonly"
          :maxlength="maxLen"
          :minlength="minLen"
          :rows="textareaRows"
          :style="textareaStyle"
          :autofocus="autofocus || undefined"
          @input="onInput"
          @change="onChange"
          @focus="$emit('focus', $event)"
          @blur="$emit('blur', $event)"
          @keydown="onKeydown"
        />
        <input
          v-else
          ref="input"
          class="yp-input__inner"
          :id="id"
          :name="name"
          :type="inputType"
          :value="value"
          :placeholder="placeholder"
          :disabled="disabled"
          :readonly="readonly"
          :maxlength="maxLen"
          :minlength="minLen"
          :autocomplete="autocomplete"
          :autofocus="autofocus || undefined"
          @input="onInput"
          @change="onChange"
          @focus="$emit('focus', $event)"
          @blur="$emit('blur', $event)"
          @keydown="onKeydown"
        />
        <span v-if="showSuffixArea" class="yp-input__suffix">
          <span v-if="loading" class="yp-input__loading" aria-hidden="true" />
          <button
            v-if="showClear"
            type="button"
            class="yp-input__clear"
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
          <button
            v-if="passwordMode"
            type="button"
            class="yp-input__eye"
            aria-label="Toggle password"
            tabindex="-1"
            @mousedown="onEyeMouseDown"
            @click="onEyeClick"
          >
            <svg v-if="!passwordVisible" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
              <circle cx="8" cy="8" r="2.2" />
            </svg>
            <svg v-else viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
              <path d="M3 13L13 3" />
            </svg>
          </button>
          <span v-if="countVisible && !isTextarea" class="yp-input__count">{{ countText }}</span>
          <slot name="suffix" />
        </span>
      </div>
      <span v-if="hasAfter" class="yp-input-group__addon yp-input-group__addon--after">
        <slot name="addonAfter" /><slot name="append" />
      </span>
    </div>
    <div v-if="countVisible && isTextarea" class="yp-input__count yp-input__count--outside">
      {{ countText }}
    </div>
    <div v-if="tips || $slots.tips" :class="tipsClass">
      <slot name="tips">{{ tips }}</slot>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  inputCountText,
  inputWrapperClassName,
  resolveAutosizeRows,
  resolveInputClearable,
  resolveInputMaxLength,
  resolveInputMinLength,
  resolveInputShowCount,
  resolveInputStatus,
  resolveShowPassword,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpInput',
  props: {
    value: { type: String, default: '' },
    type: { type: String, default: 'text' },
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    clearable: Boolean,
    allowClear: Boolean,
    showClearIconOnEmpty: Boolean,
    showPassword: { type: [Boolean, String], default: false },
    showPasswordOn: String,
    maxlength: [Number, String],
    maxLength: [Number, String],
    minlength: [Number, String],
    minLength: [Number, String],
    showCount: Boolean,
    showWordLimit: Boolean,
    showLimitNumber: Boolean,
    status: String,
    variant: String,
    bordered: { type: Boolean, default: true },
    borderless: { type: Boolean, default: false },
    round: Boolean,
    loading: Boolean,
    block: Boolean,
    autoWidth: Boolean,
    align: String,
    tips: String,
    rows: { type: Number, default: 3 },
    autosize: { type: [Boolean, Object], default: undefined },
    resize: String,
    placeholder: String,
    name: String,
    autocomplete: String,
    autofocus: Boolean,
    id: String,
  },
  data() {
    return { passwordVisible: false }
  },
  computed: {
    isTextarea(): boolean {
      return this.type === 'textarea'
    },
    maxLen(): number | undefined {
      return resolveInputMaxLength(this.$props as never)
    },
    minLen(): number | undefined {
      return resolveInputMinLength(this.$props as never)
    },
    clearableResolved(): boolean {
      return resolveInputClearable(this.$props as never)
    },
    countEnabled(): boolean {
      return resolveInputShowCount(this.$props as never)
    },
    passwordMode(): false | 'click' | 'mousedown' {
      return resolveShowPassword(this.$props as never)
    },
    statusResolved(): string | undefined {
      return resolveInputStatus(this.$props as never)
    },
    hasBefore(): boolean {
      return !!(this.$slots.addonBefore || this.$slots.prepend)
    },
    hasAfter(): boolean {
      return !!(this.$slots.addonAfter || this.$slots.append)
    },
    hasAddon(): boolean {
      return this.hasBefore || this.hasAfter
    },
    inputType(): string {
      if (this.type === 'password' && this.passwordMode) {
        return this.passwordVisible ? 'text' : 'password'
      }
      return this.type === 'textarea' ? 'text' : this.type
    },
    wrapClass(): string {
      return [
        'yp-input-wrap',
        this.block && !this.autoWidth && 'yp-input-wrap--block',
        this.autoWidth && 'yp-input-wrap--auto-width',
      ]
        .filter(Boolean)
        .join(' ')
    },
    wrapperClass(): string {
      return inputWrapperClassName(this.$props as never)
    },
    showClear(): boolean {
      if (!this.clearableResolved || this.disabled || this.readonly) return false
      if (this.showClearIconOnEmpty) return true
      return (this.value || '').length > 0
    },
    countVisible(): boolean {
      return this.countEnabled
    },
    countText(): string {
      return inputCountText(this.value || '', this.maxLen)
    },
    showSuffixArea(): boolean {
      return (
        this.showClear ||
        !!this.passwordMode ||
        (this.countVisible && !this.isTextarea) ||
        this.loading ||
        !!this.$slots.suffix
      )
    },
    tipsClass(): string {
      return ['yp-input__tips', this.statusResolved && `yp-input__tips--${this.statusResolved}`]
        .filter(Boolean)
        .join(' ')
    },
    autosizeOpt(): false | { minRows: number; maxRows?: number } {
      return resolveAutosizeRows(this.autosize as never, this.rows)
    },
    textareaRows(): number {
      return this.autosizeOpt ? this.autosizeOpt.minRows : this.rows
    },
    textareaStyle(): Record<string, string> {
      const style: Record<string, string> = {}
      if (this.resize) style.resize = this.resize
      if (this.autosizeOpt) {
        style.minHeight = `${this.autosizeOpt.minRows * 1.6}em`
        if (this.autosizeOpt.maxRows != null) {
          style.maxHeight = `${this.autosizeOpt.maxRows * 1.6}em`
          style.overflowY = 'auto'
        } else {
          style.overflowY = 'hidden'
        }
      }
      return style
    },
  },
  watch: {
    value() {
      this.$nextTick(() => this.syncAutosize())
    },
    autosize() {
      this.$nextTick(() => this.syncAutosize())
    },
  },
  mounted() {
    this.syncAutosize()
  },
  methods: {
    syncAutosize() {
      const el = this.$refs.textarea as HTMLTextAreaElement | undefined
      const opt = this.autosizeOpt
      if (!el || !opt) return
      el.style.height = 'auto'
      const line = parseFloat(getComputedStyle(el).lineHeight) || 22
      const minH = opt.minRows * line
      const maxH = opt.maxRows != null ? opt.maxRows * line : Infinity
      el.style.height = `${Math.min(Math.max(el.scrollHeight, minH), maxH)}px`
    },
    onInput(e: Event) {
      const v = (e.target as HTMLInputElement).value
      this.$emit('input', v)
      this.$nextTick(() => this.syncAutosize())
    },
    onChange(e: Event) {
      this.$emit('change', (e.target as HTMLInputElement).value)
    },
    onClear() {
      this.$emit('input', '')
      this.$emit('clear')
      this.$nextTick(() => {
        const el = (this.$refs.input || this.$refs.textarea) as HTMLInputElement | HTMLTextAreaElement | undefined
        el?.focus()
      })
    },
    onKeydown(e: KeyboardEvent) {
      this.$emit('keydown', e)
      if (e.key === 'Enter' && !(e as KeyboardEvent & { isComposing?: boolean }).isComposing) {
        this.$emit('enter', e)
      }
    },
    onEyeClick(e: MouseEvent) {
      if (this.passwordMode === 'mousedown') {
        e.preventDefault()
        return
      }
      this.passwordVisible = !this.passwordVisible
    },
    onEyeMouseDown(e: MouseEvent) {
      if (this.passwordMode !== 'mousedown') return
      e.preventDefault()
      this.passwordVisible = true
      const up = () => {
        this.passwordVisible = false
        window.removeEventListener('mouseup', up)
      }
      window.addEventListener('mouseup', up)
    },
    focus() {
      const el = (this.$refs.input || this.$refs.textarea) as HTMLInputElement | HTMLTextAreaElement | undefined
      el?.focus()
    },
    blur() {
      const el = (this.$refs.input || this.$refs.textarea) as HTMLInputElement | HTMLTextAreaElement | undefined
      el?.blur()
    },
    select() {
      const el = (this.$refs.input || this.$refs.textarea) as HTMLInputElement | HTMLTextAreaElement | undefined
      el?.select()
    },
  },
})
</script>
