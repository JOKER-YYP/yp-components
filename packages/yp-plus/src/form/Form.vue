<template>
  <form
    :id="id"
    :name="name"
    :class="formClass"
    :style="formStyle"
    @submit="onNativeSubmit"
    @reset.prevent="onNativeReset"
  >
    <slot />
  </form>
</template>

<script setup lang="ts">
import { computed, nextTick, provide, reactive, ref, watch } from 'vue'
import {
  formClassName,
  getModelValue,
  mergeFieldRules,
  normalizeLabelWidth,
  resolveFormLabelAlign,
  resolveFormLayout,
  resolveFormRequireMarkPlacement,
  resolveFormScrollIntoViewOptions,
  resolveFormScrollToError,
  resolveFormShowMessage,
  resolveFormShowRequireMark,
  setModelValue,
  validateRulesAsync,
  type FormBaseProps,
  type FormRule,
  type FormRuleTrigger,
  type FormValidateErrorMap,
  type FormValidateResult,
} from 'yp-shared'
import { FORM_INJECTION_KEY, type FormContextValue } from './context'

defineOptions({ name: 'YpForm' })

const props = withDefaults(
  defineProps<
    FormBaseProps & {
      /** Vue / EP：表单数据；TD `data` 同义 */
      model?: Record<string, unknown>
      data?: Record<string, unknown>
      rules?: Record<string, FormRule[]>
    }
  >(),
  {
    layout: undefined,
    colon: true,
    showMessage: undefined,
    showFeedback: undefined,
    showErrorMessage: undefined,
    showRequireMark: undefined,
    requireMarkPlacement: undefined,
    validateTrigger: () => ['change', 'submit'],
    validateOnRuleChange: true,
    preventSubmitDefault: true,
    resetType: 'initial',
    preserve: true,
    model: undefined,
    data: undefined,
    rules: () => ({}),
    initialValues: undefined,
  },
)

const emit = defineEmits<{
  submit: [values: Record<string, unknown>]
  reset: []
  validate: [valid: boolean, errors: FormValidateErrorMap]
  finish: [values: Record<string, unknown>]
  finishFailed: [errors: FormValidateErrorMap]
  valuesChange: [changed: Record<string, unknown>, all: Record<string, unknown>]
}>()

const resolvedModel = computed(() => props.model ?? props.data ?? {})

const fieldRules = reactive<Record<string, FormRule[]>>({})
const fieldInitialValues = reactive<Record<string, unknown>>({})
const fieldErrors = ref<FormValidateErrorMap>({})
const initialModel = ref<Record<string, unknown>>(
  cloneModel(props.initialValues ?? resolvedModel.value),
)

watch(
  () => props.initialValues,
  (val) => {
    if (val && Object.keys(val).length) initialModel.value = cloneModel(val)
  },
  { deep: true },
)

watch(
  () => resolvedModel.value,
  (val) => {
    if (!Object.keys(initialModel.value).length && val && Object.keys(val).length) {
      initialModel.value = cloneModel(val)
    }
  },
  { deep: true },
)

watch(
  () => props.rules,
  () => {
    if (props.validateOnRuleChange === false) return
    void validate(null)
  },
  { deep: true },
)

const layout = computed(() => resolveFormLayout(props))
const labelWidthCss = computed(() => normalizeLabelWidth(props.labelWidth))
const showMessage = computed(() => resolveFormShowMessage(props))
const showRequireMark = computed(() => resolveFormShowRequireMark(props))
const requireMarkPlacement = computed(() => resolveFormRequireMarkPlacement(props))
const validateTrigger = computed(() => props.validateTrigger ?? ['change', 'submit'])
const labelSuffix = computed(() => props.labelSuffix ?? '')
const inlineMessage = computed(() => Boolean(props.inlineMessage))
const statusIcon = computed(() => Boolean(props.statusIcon))

function cloneModel(model?: Record<string, unknown>) {
  try {
    return JSON.parse(JSON.stringify(model ?? {})) as Record<string, unknown>
  } catch {
    return { ...(model ?? {}) }
  }
}

function registerField(name: string, rules?: FormRule[], initialValue?: unknown) {
  if (rules?.length) fieldRules[name] = rules
  else if (!(name in fieldRules)) fieldRules[name] = []
  if (initialValue !== undefined && !(name in fieldInitialValues)) {
    fieldInitialValues[name] = initialValue
  }
}

function unregisterField(name: string) {
  delete fieldRules[name]
  const next = { ...fieldErrors.value }
  delete next[name]
  fieldErrors.value = next
  if (props.clearOnDestroy && props.preserve === false) {
    const model = resolvedModel.value
    if (name in model) delete model[name]
  }
}

function setFieldError(name: string, message: string | null) {
  fieldErrors.value = { ...fieldErrors.value, [name]: message }
}

function clearValidate(names?: string | string[]) {
  if (!names) {
    fieldErrors.value = {}
    return
  }
  const list = Array.isArray(names) ? names : [names]
  const next = { ...fieldErrors.value }
  for (const n of list) delete next[n]
  fieldErrors.value = next
}

function setInitialValues(values: Record<string, unknown>, updateFields = false) {
  initialModel.value = { ...initialModel.value, ...cloneModel(values) }
  if (updateFields) {
    const model = resolvedModel.value
    for (const [k, v] of Object.entries(values)) {
      setModelValue(model, k, v)
    }
  }
}

function resetFields(names?: string | string[]) {
  const model = resolvedModel.value
  const list = names
    ? Array.isArray(names)
      ? names
      : [names]
    : [
        ...new Set([
          ...Object.keys(initialModel.value),
          ...Object.keys(fieldInitialValues),
          ...Object.keys(model),
        ]),
      ]
  const resetType = props.resetType ?? 'initial'
  for (const n of list) {
    if (resetType === 'empty') {
      setModelValue(model, n, undefined)
    } else {
      const fromField = fieldInitialValues[n]
      const fromInit = getModelValue(initialModel.value, n)
      setModelValue(model, n, fromField !== undefined ? fromField : fromInit)
    }
  }
  clearValidate(names)
  emit('reset')
}

function scrollToField(name: string) {
  const el = document.querySelector(`[data-field="${CSS.escape(name)}"]`)
  const opts = resolveFormScrollIntoViewOptions(props.scrollIntoViewOptions)
  if (el && opts !== false) el.scrollIntoView(opts)
}

async function validateField(
  name: string | string[],
  trigger: FormRuleTrigger | null = null,
): Promise<FormValidateResult> {
  const names = Array.isArray(name) ? name : [name]
  const errors: FormValidateErrorMap = { ...fieldErrors.value }
  let valid = true
  for (const n of names) {
    const rules = mergeFieldRules(props.rules, fieldRules, n)
    const msg = await validateRulesAsync(getModelValue(resolvedModel.value, n), rules, {
      trigger,
      formTriggers: validateTrigger.value,
    })
    errors[n] = msg
    if (msg) valid = false
  }
  fieldErrors.value = errors
  return { valid, errors }
}

async function runValidate(
  trigger: FormRuleTrigger | null,
  writeErrors: boolean,
): Promise<FormValidateResult> {
  const names = new Set([...Object.keys(props.rules ?? {}), ...Object.keys(fieldRules)])
  const errors: FormValidateErrorMap = {}
  let valid = true
  let hasWarning = false
  for (const n of names) {
    const rules = mergeFieldRules(props.rules, fieldRules, n)
    const msg = await validateRulesAsync(getModelValue(resolvedModel.value, n), rules, {
      trigger,
      formTriggers: validateTrigger.value,
    })
    errors[n] = msg
    if (msg) valid = false
  }
  // warning 态由 FormItem validateStatus 表达；此处保留钩子
  void hasWarning
  if (writeErrors) {
    fieldErrors.value = errors
    emit('validate', valid, errors)
    if (!valid && resolveFormScrollToError(props)) {
      await nextTick()
      const firstError = Object.keys(errors).find((k) => errors[k])
      if (firstError) scrollToField(firstError)
      else {
        const el = document.querySelector('.yp-form-item--error')
        const opts = resolveFormScrollIntoViewOptions(props.scrollIntoViewOptions)
        if (el && opts !== false) el.scrollIntoView(opts)
      }
    }
  }
  return { valid, errors }
}

async function validate(trigger: FormRuleTrigger | null = 'submit'): Promise<FormValidateResult> {
  return runValidate(trigger, true)
}

/** TD：只校验不写回错误态 */
async function validateOnly(trigger: FormRuleTrigger | null = 'submit'): Promise<FormValidateResult> {
  return runValidate(trigger, false)
}

async function submit() {
  const result = await validate('submit')
  if (result.valid || props.submitWithWarningMessage) {
    if (result.valid) {
      const values = { ...resolvedModel.value }
      emit('submit', values)
      emit('finish', values)
    } else {
      emit('finishFailed', result.errors)
    }
  } else {
    emit('finishFailed', result.errors)
  }
  return result
}

async function onNativeSubmit(e: Event) {
  if (props.preventSubmitDefault !== false) e.preventDefault()
  await submit()
}

function onNativeReset() {
  resetFields()
}

const context: FormContextValue = {
  layout,
  labelWidth: labelWidthCss,
  labelAlign: computed(() => resolveFormLabelAlign(props)),
  labelSuffix,
  disabled: computed(() => !!props.disabled),
  readonly: computed(() => !!props.readonly),
  size: computed(() => props.size),
  variant: computed(() => props.variant),
  colon: computed(() => props.colon !== false),
  showMessage,
  inlineMessage,
  statusIcon,
  showLabel: computed(() => props.showLabel !== false),
  showRequireMark,
  requireMarkPlacement,
  validateTrigger,
  model: resolvedModel,
  rules: computed(() => props.rules ?? {}),
  fieldErrors,
  initialModel,
  registerField,
  unregisterField,
  setFieldError,
  validate,
  validateField,
  validateOnly,
  clearValidate,
  resetFields,
  scrollToField,
  setInitialValues,
}

provide(FORM_INJECTION_KEY, context)

const formClass = computed(() => formClassName(props))
const formStyle = computed(() => {
  const style: Record<string, string> = {}
  if (labelWidthCss.value) style['--yp-form-label-width'] = labelWidthCss.value
  return style
})

defineExpose({
  validate,
  validateField,
  validateOnly,
  clearValidate,
  resetFields,
  scrollToField,
  setInitialValues,
  submit,
  fields: fieldRules,
})
</script>
