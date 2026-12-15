<template>
  <label :class="classes">
    <input
      class="yp-radio__input"
      type="radio"
      :id="id"
      :name="resolvedName"
      :value="optionValue == null ? undefined : String(optionValue)"
      :checked="isChecked"
      :disabled="isDisabled || isReadonly"
      @change="onChange"
      @click="onClick"
    />
    <span class="yp-radio__dot" aria-hidden="true" />
    <span v-if="labelText || $slots.default" class="yp-radio__label">
      <slot>{{ labelText }}</slot>
    </span>
  </label>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  radioClassName,
  resolveRadioIsButton,
  resolveRadioOptionValue,
  type RadioGroupOptionType,
  type RadioValue,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpRadio',
  props: {
    value: { type: [String, Number, Boolean], default: undefined },
    label: { type: [String, Number, Boolean], default: undefined },
    checked: Boolean,
    disabled: Boolean,
    readonly: Boolean,
    size: String,
    border: Boolean,
    bordered: Boolean,
    type: String,
    button: Boolean,
    name: String,
    id: String,
    allowUncheck: { type: Boolean, default: undefined },
  },
  inject: {
    ycRadioGroup: { default: null },
  },
  computed: {
    group(): Vue | null {
      return this.ycRadioGroup as Vue | null
    },
    optionValue(): RadioValue | undefined {
      return resolveRadioOptionValue(this.$props as never)
    },
    labelText(): string {
      if (this.$slots.default) return ''
      if (typeof this.label === 'string') return this.label
      if (this.label != null && this.value !== undefined) return String(this.label)
      return ''
    },
    isChecked(): boolean {
      if (this.group && this.optionValue !== undefined) {
        return (this.group as Vue).$props.value === this.optionValue
      }
      return this.checked ?? false
    },
    isDisabled(): boolean {
      return this.disabled || !!(this.group && (this.group as Vue).$props.disabled)
    },
    isReadonly(): boolean {
      return this.readonly || !!(this.group && (this.group as Vue).$props.readonly)
    },
    resolvedName(): string {
      const fromGroup = this.group && (this.group as Vue).$props.name
      return (this.name || fromGroup || `yp-radio-${this._uid}`) as string
    },
    resolvedSize(): string | undefined {
      return this.size || (this.group && (this.group as Vue).$props.size) || undefined
    },
    groupOptionType(): RadioGroupOptionType | undefined {
      if (!this.group) return undefined
      const g = (this.group as Vue).$props as {
        optionType?: RadioGroupOptionType
        type?: RadioGroupOptionType | 'radio'
      }
      if (g.optionType) return g.optionType
      if (g.type === 'button') return 'button'
      return 'default'
    },
    isButton(): boolean {
      return resolveRadioIsButton(this.$props as never, this.groupOptionType)
    },
    canUncheck(): boolean {
      if (this.allowUncheck !== undefined) return this.allowUncheck
      return !!(this.group && (this.group as Vue).$props.allowUncheck)
    },
    classes(): string {
      return radioClassName(
        {
          ...(this.$props as never),
          size: this.resolvedSize,
          checked: this.isChecked,
          disabled: this.isDisabled,
          readonly: this.isReadonly,
          label: this.labelText || undefined,
        },
        undefined,
        { button: this.isButton },
      )
    },
  },
  methods: {
    onClick(e: MouseEvent) {
      if (this.isReadonly) {
        e.preventDefault()
        return
      }
      if (!this.canUncheck || this.isDisabled || !this.group) return
      if (this.isChecked && this.optionValue !== undefined) {
        e.preventDefault()
        ;(this.group as Vue & { select: (v: unknown) => void }).select(undefined)
      }
    },
    onChange() {
      if (this.isDisabled || this.isReadonly) return
      if (this.group) {
        if (this.optionValue !== undefined) {
          ;(this.group as Vue & { select: (v: unknown) => void }).select(this.optionValue)
        }
        this.$emit('change', this.optionValue)
        return
      }
      this.$emit('input', true)
      this.$emit('change', this.optionValue)
    },
  },
})
</script>
