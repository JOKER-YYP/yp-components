<template>
  <form
    :id="id"
    :name="nameAttr"
    :class="formClass"
    :style="formStyle"
    @submit="onNativeSubmit"
    @reset.prevent="onNativeReset"
  >
    <slot />
  </form>
</template>
<script lang="ts">
import Vue from 'vue'
import {
  formClassName,
  getModelValue,
  mergeFieldRules,
  normalizeLabelWidth,
  resolveFormRequireMarkPlacement,
  resolveFormScrollIntoViewOptions,
  resolveFormScrollToError,
  resolveFormShowMessage,
  resolveFormShowRequireMark,
  setModelValue,
  validateRulesAsync,
  type FormRule,
  type FormRuleTrigger,
  type FormValidateErrorMap,
  type FormValidateResult,
} from 'yp-shared'
import { FORM_INJECTION_KEY } from './context'

function cloneModel(model?: Record<string, unknown>) {
  try {
    return JSON.parse(JSON.stringify(model ?? {})) as Record<string, unknown>
  } catch {
    return { ...(model ?? {}) }
  }
}

export default Vue.extend({
  name: 'YpForm',
  provide(this: Vue) {
    return { [FORM_INJECTION_KEY]: this }
  },
  props: {
    model: { type: Object, default: undefined },
    data: { type: Object, default: undefined },
    rules: { type: Object, default: () => ({}) },
    layout: String,
    inline: Boolean,
    labelPosition: String,
    labelPlacement: String,
    labelAlign: String,
    labelWrap: Boolean,
    labelSuffix: { type: String, default: '' },
    labelCol: Object,
    wrapperCol: Object,
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    labelWidth: [String, Number],
    colon: { type: Boolean, default: true },
    showMessage: { type: Boolean, default: undefined },
    showFeedback: { type: Boolean, default: undefined },
    showErrorMessage: { type: Boolean, default: undefined },
    inlineMessage: Boolean,
    statusIcon: Boolean,
    showLabel: { type: Boolean, default: undefined },
    showRequireMark: { type: Boolean, default: undefined },
    hideRequiredAsterisk: Boolean,
    requiredMark: { type: [Boolean, String], default: undefined },
    requireMarkPlacement: String,
    requireAsteriskPosition: String,
    requiredMarkPosition: String,
    validateTrigger: { type: [String, Array], default: () => ['change', 'submit'] },
    validateOnRuleChange: { type: Boolean, default: true },
    scrollToError: Boolean,
    scrollToFirstError: Boolean,
    scrollIntoViewOptions: { type: [Boolean, Object], default: undefined },
    resetType: { type: String, default: 'initial' },
    submitWithWarningMessage: Boolean,
    preventSubmitDefault: { type: Boolean, default: true },
    id: String,
    name: String,
    initialValues: Object,
    variant: String,
    clearOnDestroy: Boolean,
    preserve: { type: Boolean, default: true },
    validateMessages: Object,
    errorMessage: Object,
  },
  data() {
    return {
      fieldRules: {} as Record<string, FormRule[]>,
      fieldInitialValues: {} as Record<string, unknown>,
      fieldErrors: {} as FormValidateErrorMap,
      initialModel: cloneModel(
        (this.initialValues as Record<string, unknown>) ||
          (this.model as Record<string, unknown>) ||
          (this.data as Record<string, unknown>),
      ),
    }
  },
  computed: {
    resolvedModel(): Record<string, unknown> {
      return (
        (this.model as Record<string, unknown>) ||
        (this.data as Record<string, unknown>) ||
        {}
      )
    },
    nameAttr(): string | undefined {
      return this.name as string | undefined
    },
    formClass(): string {
      return formClassName(this.$props as never)
    },
    labelWidthCss(): string | undefined {
      return normalizeLabelWidth(this.labelWidth as never)
    },
    formStyle(): Record<string, string> | undefined {
      if (!this.labelWidthCss) return undefined
      return { '--yp-form-label-width': this.labelWidthCss }
    },
    showMessageResolved(): boolean {
      return resolveFormShowMessage(this.$props as never)
    },
    showRequireMarkResolved(): boolean | 'optional' {
      return resolveFormShowRequireMark(this.$props as never)
    },
    requireMarkPlacementResolved(): 'left' | 'right' {
      return resolveFormRequireMarkPlacement(this.$props as never)
    },
  },
  watch: {
    rules: {
      deep: true,
      handler() {
        if (this.validateOnRuleChange === false) return
        void this.validate(null)
      },
    },
    initialValues: {
      deep: true,
      handler(val: Record<string, unknown>) {
        if (val && Object.keys(val).length) this.initialModel = cloneModel(val)
      },
    },
  },
  methods: {
    registerField(name: string, rules?: FormRule[], initialValue?: unknown) {
      if (rules?.length) this.$set(this.fieldRules, name, rules)
      else if (!(name in this.fieldRules)) this.$set(this.fieldRules, name, [])
      if (initialValue !== undefined && !(name in this.fieldInitialValues)) {
        this.$set(this.fieldInitialValues, name, initialValue)
      }
    },
    unregisterField(name: string) {
      this.$delete(this.fieldRules, name)
      this.$delete(this.fieldErrors, name)
      if (this.clearOnDestroy && this.preserve === false) {
        this.$delete(this.resolvedModel, name)
      }
    },
    setFieldError(name: string, message: string | null) {
      this.$set(this.fieldErrors, name, message)
    },
    clearValidate(names?: string | string[]) {
      if (!names) {
        this.fieldErrors = {}
        return
      }
      const list = Array.isArray(names) ? names : [names]
      for (const n of list) this.$delete(this.fieldErrors, n)
    },
    setInitialValues(values: Record<string, unknown>, updateFields = false) {
      this.initialModel = { ...this.initialModel, ...cloneModel(values) }
      if (updateFields) {
        for (const [k, v] of Object.entries(values)) {
          setModelValue(this.resolvedModel, k, v)
        }
      }
    },
    resetFields(names?: string | string[]) {
      const model = this.resolvedModel
      const list = names
        ? Array.isArray(names)
          ? names
          : [names]
        : [
            ...new Set([
              ...Object.keys(this.initialModel),
              ...Object.keys(this.fieldInitialValues),
              ...Object.keys(model),
            ]),
          ]
      const resetType = (this.resetType as string) || 'initial'
      for (const n of list) {
        if (resetType === 'empty') {
          setModelValue(model, n, undefined)
        } else {
          const fromField = this.fieldInitialValues[n]
          const fromInit = getModelValue(this.initialModel, n)
          setModelValue(model, n, fromField !== undefined ? fromField : fromInit)
        }
      }
      this.clearValidate(names)
      this.$emit('reset')
    },
    scrollToField(name: string) {
      const el = document.querySelector(`[data-field="${CSS.escape(name)}"]`)
      const opts = resolveFormScrollIntoViewOptions(this.scrollIntoViewOptions as never)
      if (el && opts !== false) el.scrollIntoView(opts)
    },
    async validateField(
      name: string | string[],
      trigger: FormRuleTrigger | null = null,
    ): Promise<FormValidateResult> {
      const names = Array.isArray(name) ? name : [name]
      const errors: FormValidateErrorMap = { ...this.fieldErrors }
      let valid = true
      for (const n of names) {
        const rules = mergeFieldRules(this.rules as never, this.fieldRules, n)
        const msg = await validateRulesAsync(getModelValue(this.resolvedModel, n), rules, {
          trigger,
          formTriggers: this.validateTrigger as never,
        })
        errors[n] = msg
        if (msg) valid = false
      }
      this.fieldErrors = errors
      return { valid, errors }
    },
    async runValidate(
      trigger: FormRuleTrigger | null,
      writeErrors: boolean,
    ): Promise<FormValidateResult> {
      const names = new Set([
        ...Object.keys((this.rules as Record<string, FormRule[]>) || {}),
        ...Object.keys(this.fieldRules),
      ])
      const errors: FormValidateErrorMap = {}
      let valid = true
      for (const n of names) {
        const rules = mergeFieldRules(this.rules as never, this.fieldRules, n)
        const msg = await validateRulesAsync(getModelValue(this.resolvedModel, n), rules, {
          trigger,
          formTriggers: this.validateTrigger as never,
        })
        errors[n] = msg
        if (msg) valid = false
      }
      if (writeErrors) {
        this.fieldErrors = errors
        this.$emit('validate', valid, errors)
        if (!valid && resolveFormScrollToError(this.$props as never)) {
          this.$nextTick(() => {
            const firstError = Object.keys(errors).find((k) => errors[k])
            if (firstError) this.scrollToField(firstError)
            else {
              const el = document.querySelector('.yp-form-item--error')
              const opts = resolveFormScrollIntoViewOptions(this.scrollIntoViewOptions as never)
              if (el && opts !== false) el.scrollIntoView(opts)
            }
          })
        }
      }
      return { valid, errors }
    },
    async validate(trigger: FormRuleTrigger | null = 'submit'): Promise<FormValidateResult> {
      return this.runValidate(trigger, true)
    },
    async validateOnly(trigger: FormRuleTrigger | null = 'submit'): Promise<FormValidateResult> {
      return this.runValidate(trigger, false)
    },
    async submit() {
      const result = await this.validate('submit')
      if (result.valid || this.submitWithWarningMessage) {
        if (result.valid) {
          const values = { ...this.resolvedModel }
          this.$emit('submit', values)
          this.$emit('finish', values)
        } else {
          this.$emit('finishFailed', result.errors)
        }
      } else {
        this.$emit('finishFailed', result.errors)
      }
      return result
    },
    async onNativeSubmit(e: Event) {
      if (this.preventSubmitDefault !== false) e.preventDefault()
      await this.submit()
    },
    onNativeReset() {
      this.resetFields()
    },
  },
})
</script>
