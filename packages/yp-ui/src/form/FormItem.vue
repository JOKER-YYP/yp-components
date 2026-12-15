<template>
  <div
    v-if="!noStyle"
    :class="itemClass"
    :style="itemStyle"
    :data-field="fieldName"
    :hidden="hidden || undefined"
  >
    <label
      v-if="showLabelNode && (label || $slots.label || tooltip)"
      class="yp-form-item__label"
      :class="{
        'yp-form-item__label-required': showRequiredMark === true,
        'yp-form-item__label-optional': showRequiredMark === 'optional',
      }"
      :for="labelFor || undefined"
    >
      <slot name="label">{{ label }}</slot>
      <span v-if="tooltip" class="yp-form-item__tooltip" :title="tooltip">?</span>
      <span v-if="labelSuffixText" class="yp-form-item__suffix">{{ labelSuffixText }}</span>
      <span v-if="showColon" class="yp-form-item__colon">：</span>
    </label>
    <div class="yp-form-item__control" @blur.capture="onBlurCapture" @change.capture="onChangeCapture">
      <div class="yp-form-item__content">
        <slot />
        <span
          v-if="showStatusIcon && status !== 'default'"
          class="yp-form-item__status-icon"
          aria-hidden="true"
        >
          <svg viewBox="0 0 16 16" focusable="false">
            <circle cx="8" cy="8" r="7" fill="currentColor" />
            <path
              v-if="status === 'success'"
              d="M4.7 8.15 7.05 10.5l4.35-4.4"
              fill="none"
              stroke="#fff"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              v-else-if="status === 'error'"
              d="M5.3 5.3l5.4 5.4M10.7 5.3l-5.4 5.4"
              fill="none"
              stroke="#fff"
              stroke-width="1.6"
              stroke-linecap="round"
            />
            <path
              v-else-if="status === 'warning'"
              d="M8 4.6v4.2M8 11.1h.01"
              fill="none"
              stroke="#fff"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
        </span>
      </div>
      <div v-if="extra" class="yp-form-item__extra">{{ extra }}</div>
      <div v-if="displayHelp" class="yp-form-item__help">
        <slot name="error" :error="fieldError">{{ displayHelp }}</slot>
      </div>
    </div>
  </div>
  <template v-else>
    <slot />
  </template>
</template>
<script lang="ts">
import Vue from 'vue'
import {
  formItemClassName,
  normalizeLabelWidth,
  normalizeTriggers,
  resolveFormFieldName,
  resolveFormItemHelp,
  resolveFormItemShowStatusIcon,
  resolveFormItemStatus,
  resolveFormLabelAlign,
  resolveFormLayout,
  resolveFormShowMessage,
  type FormRule,
} from 'yp-shared'
import { FORM_INJECTION_KEY } from './context'

type FormVm = Vue & {
  $props: Record<string, unknown>
  labelWidthCss?: string
  labelSuffix?: string
  colon: boolean
  showMessageResolved: boolean
  showRequireMarkResolved?: boolean | 'optional'
  requireMarkPlacementResolved?: 'left' | 'right'
  inlineMessage?: boolean
  statusIcon?: boolean
  validateTrigger?: string | string[]
  model: Record<string, unknown>
  rules: Record<string, FormRule[]>
  fieldErrors: Record<string, string | null>
  registerField: (name: string, rules?: FormRule[], initialValue?: unknown) => void
  unregisterField: (name: string) => void
  setFieldError: (name: string, message: string | null) => void
  validateField: (name: string | string[], trigger?: string | null) => Promise<unknown>
  clearValidate: (names?: string | string[]) => void
  resetFields: (names?: string | string[]) => void
}

export default Vue.extend({
  name: 'YpFormItem',
  inject: { form: { from: FORM_INJECTION_KEY, default: null } },
  props: {
    label: String,
    name: String,
    prop: String,
    path: String,
    required: { type: Boolean, default: undefined },
    help: String,
    tips: String,
    extra: String,
    tooltip: String,
    validateStatus: String,
    status: String,
    rules: Array,
    size: String,
    colon: { type: Boolean, default: undefined },
    labelWidth: [String, Number],
    labelAlign: String,
    labelPosition: String,
    layout: String,
    showMessage: { type: Boolean, default: undefined },
    showFeedback: { type: Boolean, default: undefined },
    showErrorMessage: { type: Boolean, default: undefined },
    inlineMessage: { type: Boolean, default: undefined },
    error: String,
    showLabel: { type: Boolean, default: undefined },
    showRequireMark: { type: Boolean, default: undefined },
    requiredMark: { type: [Boolean, String], default: undefined },
    validateTrigger: [String, Array],
    labelCol: Object,
    wrapperCol: Object,
    htmlFor: String,
    for: String,
    hasFeedback: { type: Boolean, default: undefined },
    statusIcon: { type: Boolean, default: undefined },
    hidden: Boolean,
    noStyle: Boolean,
    successBorder: Boolean,
    initialValue: {},
  },
  computed: {
    formCtx(): FormVm | null {
      return this.form as FormVm | null
    },
    fieldName(): string | undefined {
      return resolveFormFieldName(this.$props as never)
    },
    formLayout(): string {
      if (this.layout) return this.layout as string
      if (this.labelPosition) return resolveFormLayout({ labelPosition: this.labelPosition as never })
      if (!this.formCtx) return 'vertical'
      return resolveFormLayout(this.formCtx.$props as never)
    },
    fieldError(): string | null {
      if (this.error) return this.error as string
      if (!this.fieldName || !this.formCtx) return null
      return this.formCtx.fieldErrors[this.fieldName] ?? null
    },
    showMessageResolved(): boolean {
      if (
        this.showMessage != null ||
        this.showFeedback != null ||
        this.showErrorMessage != null
      ) {
        return resolveFormShowMessage(this.$props as never)
      }
      return this.formCtx?.showMessageResolved ?? true
    },
    helpText(): string | undefined {
      return resolveFormItemHelp(this.$props as never)
    },
    displayHelp(): string | null {
      if (this.showMessageResolved && this.fieldError) return this.fieldError
      return this.helpText || null
    },
    showLabelNode(): boolean {
      if (this.showLabel != null) return this.showLabel
      return true
    },
    showColon(): boolean {
      if (this.formLayout !== 'horizontal') return false
      if (this.colon != null) return this.colon
      return this.formCtx?.colon !== false
    },
    labelSuffixText(): string {
      return (this.formCtx?.labelSuffix as string) || ''
    },
    showRequiredMark(): boolean | 'optional' {
      const formMark = this.formCtx?.showRequireMarkResolved
      if (formMark === false) return false
      if (this.showRequireMark === false) return false
      if (this.requiredMark === false) return false
      if (this.requiredMark === 'optional' || formMark === 'optional') {
        if (this.required === false) return 'optional'
      }
      if (this.required != null) return this.required
      if (this.showRequireMark === true || this.requiredMark === true) return true
      const rules = [
        ...((this.rules as FormRule[]) || []),
        ...(this.fieldName && this.formCtx?.rules[this.fieldName]
          ? this.formCtx.rules[this.fieldName]
          : []),
      ]
      return rules.some((r) => r.required)
    },
    status(): string {
      return resolveFormItemStatus(this.$props as never, !!this.fieldError)
    },
    inlineMessageResolved(): boolean {
      if (this.inlineMessage != null) return this.inlineMessage
      return Boolean(this.formCtx?.inlineMessage)
    },
    showStatusIcon(): boolean {
      return resolveFormItemShowStatusIcon(this.$props as never, this.formCtx?.statusIcon)
    },
    labelFor(): string | undefined {
      return (this.htmlFor as string) || (this.for as string) || this.fieldName
    },
    itemLabelAlign(): string | undefined {
      return resolveFormLabelAlign({
        labelAlign: (this.labelAlign || this.formCtx?.$props?.labelAlign) as never,
        labelPosition: this.labelPosition as never,
      })
    },
    itemClass(): string {
      return formItemClassName({
        ...(this.$props as never),
        layout: this.formLayout as never,
        validateStatus: this.status as never,
        hasError: !!this.fieldError,
        requiredMark: this.showRequiredMark,
        requireMarkPlacement: this.formCtx?.requireMarkPlacementResolved || 'left',
        labelAlign: this.itemLabelAlign as never,
        showStatusIcon: this.showStatusIcon,
        inlineMessage: this.inlineMessageResolved,
      })
    },
    itemStyle(): Record<string, string> | undefined {
      const lw =
        normalizeLabelWidth(this.labelWidth as never) || this.formCtx?.labelWidthCss || undefined
      if (this.formLayout === 'horizontal' && lw) return { '--yp-form-label-width': lw }
      return undefined
    },
    itemTriggers(): string[] {
      return normalizeTriggers(
        (this.validateTrigger as never) ?? (this.formCtx?.validateTrigger as never),
      )
    },
  },
  watch: {
    error(val: string | undefined) {
      if (this.fieldName && this.formCtx && val != null) {
        this.formCtx.setFieldError(this.fieldName, val)
      }
    },
  },
  mounted() {
    if (this.fieldName && this.formCtx) {
      this.formCtx.registerField(this.fieldName, this.rules as FormRule[], this.initialValue)
    }
  },
  beforeDestroy() {
    if (this.fieldName && this.formCtx) {
      this.formCtx.unregisterField(this.fieldName)
    }
  },
  methods: {
    async validate(trigger: string | null = null) {
      if (!this.fieldName || !this.formCtx) return { valid: true, errors: {} }
      return this.formCtx.validateField(this.fieldName, trigger)
    },
    clearValidate() {
      if (this.fieldName && this.formCtx) this.formCtx.clearValidate(this.fieldName)
    },
    resetField() {
      if (this.fieldName && this.formCtx) this.formCtx.resetFields(this.fieldName)
    },
    onBlurCapture() {
      if (this.itemTriggers.includes('blur')) void this.validate('blur')
    },
    onChangeCapture() {
      if (this.itemTriggers.includes('change')) void this.validate('change')
    },
  },
})
</script>
