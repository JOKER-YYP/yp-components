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
    <div
      class="yp-form-item__control"
      @blur.capture="onBlurCapture"
      @change.capture="onChangeCapture"
    >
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

<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch } from 'vue'
import {
  formItemClassName,
  getModelValue,
  normalizeLabelWidth,
  normalizeTriggers,
  resolveFormFieldName,
  resolveFormItemHelp,
  resolveFormItemShowStatusIcon,
  resolveFormItemStatus,
  resolveFormLabelAlign,
  resolveFormLayout,
  resolveFormShowMessage,
  type FormItemBaseProps,
  type FormRule,
} from 'yp-shared'
import { provideFormItemContext, useFormContext } from './context'

defineOptions({ name: 'YpFormItem' })

const props = withDefaults(
  defineProps<
    FormItemBaseProps & {
      rules?: FormRule[]
      /** EP：原生 for */
      for?: string
    }
  >(),
  {
    showRequireMark: undefined,
    showMessage: undefined,
    showLabel: undefined,
    hidden: false,
    noStyle: false,
    successBorder: false,
  },
)

const form = useFormContext()
const fieldName = computed(() => resolveFormFieldName(props))

const formLayout = computed(() => {
  if (props.layout) return props.layout
  if (props.labelPosition) {
    return resolveFormLayout({ labelPosition: props.labelPosition })
  }
  return form?.layout.value ?? 'vertical'
})

const itemSize = computed(() => props.size ?? form?.size.value)
provideFormItemContext({ size: itemSize })

const fieldError = computed(() => {
  if (props.error) return props.error
  const name = fieldName.value
  if (name && form) return form.fieldErrors.value[name] ?? null
  return null
})

const showMessage = computed(() => {
  if (
    props.showMessage != null ||
    props.showFeedback != null ||
    props.showErrorMessage != null
  ) {
    return resolveFormShowMessage(props)
  }
  return form?.showMessage.value ?? true
})

const showLabelNode = computed(() => {
  if (props.showLabel != null) return props.showLabel
  return form?.showLabel.value ?? true
})

const helpText = computed(() => resolveFormItemHelp(props))

const displayHelp = computed(() => {
  if (showMessage.value && fieldError.value) return fieldError.value
  if (helpText.value) return helpText.value
  return null
})

const showColon = computed(() => {
  if (formLayout.value !== 'horizontal') return false
  if (props.colon != null) return props.colon
  return form?.colon.value ?? true
})

const labelSuffixText = computed(() => form?.labelSuffix.value ?? '')

const showRequiredMark = computed((): boolean | 'optional' => {
  const formMark = form?.showRequireMark.value
  if (formMark === false) return false
  if (props.showRequireMark === false) return false
  if (props.requiredMark === false) return false
  if (props.requiredMark === 'optional' || formMark === 'optional') {
    if (props.required === false) return 'optional'
  }
  if (props.required != null) return props.required
  if (props.showRequireMark === true || props.requiredMark === true) return true
  const name = fieldName.value
  const rules = [
    ...(props.rules ?? []),
    ...(name && form?.rules.value[name] ? form.rules.value[name] : []),
  ]
  return rules.some((r) => r.required)
})

const status = computed(() =>
  resolveFormItemStatus(props, !!fieldError.value),
)

const inlineMessage = computed(
  () => props.inlineMessage ?? form?.inlineMessage.value ?? false,
)

const showStatusIcon = computed(() =>
  resolveFormItemShowStatusIcon(props, form?.statusIcon.value),
)

const labelFor = computed(() => props.htmlFor ?? props.for ?? fieldName.value)

const itemLabelAlign = computed(() =>
  resolveFormLabelAlign({
    labelAlign: props.labelAlign ?? form?.labelAlign.value,
    labelPosition: props.labelPosition,
  }),
)

const itemClass = computed(() =>
  formItemClassName({
    ...props,
    layout: formLayout.value,
    validateStatus: status.value,
    hasError: !!fieldError.value,
    requiredMark: showRequiredMark.value,
    requireMarkPlacement: form?.requireMarkPlacement.value,
    labelAlign: itemLabelAlign.value,
    showStatusIcon: showStatusIcon.value,
    inlineMessage: inlineMessage.value,
  }),
)

const itemStyle = computed(() => {
  const style: Record<string, string> = {}
  const lw = normalizeLabelWidth(props.labelWidth) ?? form?.labelWidth.value
  if (formLayout.value === 'horizontal' && lw) style['--yp-form-label-width'] = lw
  return Object.keys(style).length ? style : undefined
})

function itemTriggers() {
  return normalizeTriggers(props.validateTrigger ?? form?.validateTrigger.value)
}

async function validate(trigger: string | null = null) {
  const name = fieldName.value
  if (!name || !form) return { valid: true, errors: {} }
  return form.validateField(name, trigger)
}

function clearValidate() {
  const name = fieldName.value
  if (name && form) form.clearValidate(name)
}

function resetField() {
  const name = fieldName.value
  if (name && form) form.resetFields(name)
}

function onBlurCapture() {
  if (itemTriggers().includes('blur')) void validate('blur')
}

function onChangeCapture() {
  if (itemTriggers().includes('change')) void validate('change')
}

watch(
  () => {
    const name = fieldName.value
    if (!name || !form) return undefined
    return getModelValue(form.model.value, name)
  },
  () => {
    if (!fieldName.value) return
    if (!itemTriggers().includes('change')) return
    if (fieldError.value != null) void validate('change')
  },
)

watch(
  () => props.error,
  (val) => {
    const name = fieldName.value
    if (name && form && val != null) form.setFieldError(name, val)
  },
)

onMounted(() => {
  const name = fieldName.value
  if (name && form) form.registerField(name, props.rules, props.initialValue)
})

onUnmounted(() => {
  const name = fieldName.value
  if (name && form) form.unregisterField(name)
})

defineExpose({ validate, clearValidate, resetField })
</script>
