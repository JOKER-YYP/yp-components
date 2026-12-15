<template>
  <label :class="classes">
    <input
      ref="input"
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
    <span v-if="labelText || $slots.default" class="yp-checkbox__label">
      <slot>{{ labelText }}</slot>
    </span>
  </label>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  checkboxClassName,
  resolveCheckboxFalseValue,
  resolveCheckboxOptionValue,
  resolveCheckboxTrueValue,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpCheckbox',
  props: {
    value: { type: [String, Number, Boolean], default: undefined },
    label: { type: [String, Number, Boolean], default: undefined },
    modelValue: { type: [Boolean, String, Number], default: undefined },
    checked: { type: Boolean, default: undefined },
    disabled: Boolean,
    readonly: Boolean,
    indeterminate: Boolean,
    size: String,
    border: Boolean,
    bordered: Boolean,
    trueValue: { type: [String, Number, Boolean], default: undefined },
    checkedValue: { type: [String, Number, Boolean], default: undefined },
    trueLabel: { type: [String, Number, Boolean], default: undefined },
    falseValue: { type: [String, Number, Boolean], default: undefined },
    uncheckedValue: { type: [String, Number, Boolean], default: undefined },
    falseLabel: { type: [String, Number, Boolean], default: undefined },
    name: String,
    id: String,
    checkAll: Boolean,
    focusable: { type: Boolean, default: true },
  },
  inject: {
    ycCheckboxGroup: { default: null },
  },
  computed: {
    group(): Vue | null {
      return this.ycCheckboxGroup as Vue | null
    },
    /** Group 内选项值：非布尔 value 优先，否则 label（EP Vue2 习惯） */
    optionValue(): string | number | boolean | undefined {
      if (!this.group) return undefined
      if (this.value !== undefined && typeof this.value !== 'boolean') {
        return this.value as string | number | boolean
      }
      if (this.label !== undefined && this.label !== '') {
        return this.label as string | number | boolean
      }
      if (this.value !== undefined) return this.value as string | number | boolean
      return undefined
    },
    trueVal(): string | number | boolean {
      return resolveCheckboxTrueValue(this.$props as never)
    },
    falseVal(): string | number | boolean {
      return resolveCheckboxFalseValue(this.$props as never)
    },
    labelText(): string {
      // 有默认插槽时不强制渲染 label；label 在 group 中常作为 value
      if (this.$slots.default) return ''
      if (typeof this.label === 'string' && !this.group) return this.label
      return ''
    },
    isChecked(): boolean {
      if (this.group && this.optionValue !== undefined) {
        const list = ((this.group as Vue).$props.value as unknown[]) || []
        return list.includes(this.optionValue)
      }
      if (typeof this.modelValue === 'boolean') return this.modelValue
      if (this.modelValue !== undefined && this.modelValue !== null) {
        return this.modelValue === this.trueVal
      }
      // Vue2 独立 Checkbox：v-model 走 value
      if (typeof this.value === 'boolean') return this.value
      if (typeof this.checked === 'boolean') return this.checked
      return false
    },
    isDisabled(): boolean {
      return this.disabled || !!(this.group && (this.group as Vue).$props.disabled)
    },
    isReadonly(): boolean {
      return this.readonly || !!(this.group && (this.group as Vue).$props.readonly)
    },
    resolvedName(): string | undefined {
      return this.name || (this.group && (this.group as Vue).$props.name) || undefined
    },
    resolvedSize(): string | undefined {
      return this.size || (this.group && (this.group as Vue).$props.size) || undefined
    },
    classes(): string {
      return checkboxClassName({
        ...(this.$props as never),
        size: this.resolvedSize,
        checked: this.isChecked,
        disabled: this.isDisabled,
        readonly: this.isReadonly,
        label: this.labelText || undefined,
      })
    },
  },
  watch: {
    indeterminate: {
      immediate: true,
      handler(v: boolean) {
        this.$nextTick(() => {
          const el = this.$refs.input as HTMLInputElement | undefined
          if (el) el.indeterminate = !!v
        })
      },
    },
    isChecked() {
      this.$nextTick(() => {
        const el = this.$refs.input as HTMLInputElement | undefined
        if (el) el.indeterminate = !!this.indeterminate
      })
    },
  },
  methods: {
    onClick(e: MouseEvent) {
      if (this.isReadonly) e.preventDefault()
    },
    onChange(e: Event) {
      const el = e.target as HTMLInputElement
      if (this.$refs.input) (this.$refs.input as HTMLInputElement).indeterminate = !!this.indeterminate
      if (this.isDisabled || this.isReadonly) {
        el.checked = this.isChecked
        return
      }
      const checked = el.checked
      if (this.group && this.optionValue !== undefined) {
        const g = this.group as Vue & {
          toggle: (v: unknown, c: boolean) => void
          $props: { min?: number; max?: number; value: unknown[] }
        }
        const current = (g.$props.value as unknown[]) || []
        if (checked && g.$props.max != null && current.length >= g.$props.max) {
          el.checked = false
          return
        }
        if (!checked && g.$props.min != null && current.length <= g.$props.min) {
          el.checked = true
          return
        }
        g.toggle(this.optionValue, checked)
        this.$emit('change', checked, e)
        return
      }
      const next = checked ? this.trueVal : this.falseVal
      this.$emit('input', next)
      this.$emit('change', checked, e)
    },
  },
})
</script>
