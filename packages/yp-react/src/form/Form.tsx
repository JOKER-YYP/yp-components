import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type FormHTMLAttributes,
  type ReactNode,
} from 'react'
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
import { FormContext, type FormContextValue } from './context'

export interface FormProps
  extends FormBaseProps,
    Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit' | 'onReset'> {
  model?: Record<string, unknown>
  /** TD `data` 别名 */
  data?: Record<string, unknown>
  rules?: Record<string, FormRule[]>
  onSubmit?: (values: Record<string, unknown>) => void
  onReset?: () => void
  onValidate?: (valid: boolean, errors: FormValidateErrorMap) => void
  onFinish?: (values: Record<string, unknown>) => void
  onFinishFailed?: (errors: FormValidateErrorMap) => void
  onValuesChange?: (changed: Record<string, unknown>, all: Record<string, unknown>) => void
  children?: ReactNode
}

export interface FormRef {
  validate: (trigger?: FormRuleTrigger | null) => Promise<FormValidateResult>
  validateField: (name: string | string[], trigger?: FormRuleTrigger | null) => Promise<FormValidateResult>
  validateOnly: (trigger?: FormRuleTrigger | null) => Promise<FormValidateResult>
  clearValidate: (names?: string | string[]) => void
  resetFields: (names?: string | string[]) => void
  scrollToField: (name: string) => void
  setInitialValues: (values: Record<string, unknown>, updateFields?: boolean) => void
  submit: () => Promise<FormValidateResult>
}

function cloneModel(model?: Record<string, unknown>) {
  try {
    return JSON.parse(JSON.stringify(model ?? {})) as Record<string, unknown>
  } catch {
    return { ...(model ?? {}) }
  }
}

export const Form = forwardRef<FormRef, FormProps>(function Form(props, ref) {
  const {
    layout,
    inline,
    labelPosition,
    labelPlacement,
    labelAlign,
    labelWrap,
    labelSuffix = '',
    labelCol,
    wrapperCol,
    size,
    disabled,
    readonly,
    labelWidth,
    colon = true,
    showMessage,
    showFeedback,
    showErrorMessage,
    inlineMessage,
    statusIcon,
    showLabel,
    showRequireMark,
    hideRequiredAsterisk,
    requiredMark,
    requireMarkPlacement,
    requireAsteriskPosition,
    requiredMarkPosition,
    validateTrigger = ['change', 'submit'],
    validateOnRuleChange = true,
    scrollToError,
    scrollToFirstError,
    scrollIntoViewOptions,
    resetType = 'initial',
    submitWithWarningMessage,
    preventSubmitDefault = true,
    id,
    name,
    initialValues,
    variant,
    clearOnDestroy,
    preserve = true,
    model,
    data,
    rules = {},
    className,
    style,
    children,
    onSubmit,
    onReset,
    onValidate,
    onFinish,
    onFinishFailed,
    onValuesChange,
    ...rest
  } = props

  const resolvedModel = model ?? data ?? {}
  const [fieldRules, setFieldRules] = useState<Record<string, FormRule[]>>({})
  const [fieldErrors, setFieldErrors] = useState<FormValidateErrorMap>({})
  const fieldInitialValues = useRef<Record<string, unknown>>({})
  const initialModel = useRef(cloneModel(initialValues ?? resolvedModel))
  void validateOnRuleChange
  void onValuesChange

  const resolvedLayout = resolveFormLayout({ layout, inline, labelPosition, labelPlacement })
  const resolvedLabelAlign = resolveFormLabelAlign({ labelAlign, labelPosition })
  const labelWidthCss = normalizeLabelWidth(labelWidth)
  const showMsg = resolveFormShowMessage({ showMessage, showFeedback, showErrorMessage })
  const showRequire = resolveFormShowRequireMark({
    showRequireMark,
    hideRequiredAsterisk,
    requiredMark,
  })
  const markPlacement = resolveFormRequireMarkPlacement({
    requireMarkPlacement,
    requireAsteriskPosition,
    requiredMarkPosition,
  })

  const registerField = useCallback((name: string, itemRules?: FormRule[], initialValue?: unknown) => {
    setFieldRules((prev) => {
      if (itemRules?.length) return { ...prev, [name]: itemRules }
      if (name in prev) return prev
      return { ...prev, [name]: [] }
    })
    if (initialValue !== undefined && !(name in fieldInitialValues.current)) {
      fieldInitialValues.current[name] = initialValue
    }
  }, [])

  const unregisterField = useCallback(
    (fieldName: string) => {
      setFieldRules((prev) => {
        const next = { ...prev }
        delete next[fieldName]
        return next
      })
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[fieldName]
        return next
      })
      if (clearOnDestroy && preserve === false) {
        delete resolvedModel[fieldName]
      }
    },
    [clearOnDestroy, preserve, resolvedModel],
  )

  const setFieldError = useCallback((fieldName: string, message: string | null) => {
    setFieldErrors((prev) => ({ ...prev, [fieldName]: message }))
  }, [])

  const clearValidate = useCallback((names?: string | string[]) => {
    if (!names) {
      setFieldErrors({})
      return
    }
    const list = Array.isArray(names) ? names : [names]
    setFieldErrors((prev) => {
      const next = { ...prev }
      for (const n of list) delete next[n]
      return next
    })
  }, [])

  const setInitialValues = useCallback(
    (values: Record<string, unknown>, updateFields = false) => {
      initialModel.current = { ...initialModel.current, ...cloneModel(values) }
      if (updateFields) {
        for (const [k, v] of Object.entries(values)) {
          setModelValue(resolvedModel, k, v)
        }
      }
    },
    [resolvedModel],
  )

  const scrollToField = useCallback(
    (fieldName: string) => {
      const el = document.querySelector(`[data-field="${CSS.escape(fieldName)}"]`)
      const opts = resolveFormScrollIntoViewOptions(scrollIntoViewOptions)
      if (el && opts !== false) el.scrollIntoView(opts)
    },
    [scrollIntoViewOptions],
  )

  const resetFields = useCallback(
    (names?: string | string[]) => {
      const list = names
        ? Array.isArray(names)
          ? names
          : [names]
        : [
            ...new Set([
              ...Object.keys(initialModel.current),
              ...Object.keys(fieldInitialValues.current),
              ...Object.keys(resolvedModel),
            ]),
          ]
      for (const n of list) {
        if (resetType === 'empty') {
          setModelValue(resolvedModel, n, undefined)
        } else {
          const fromField = fieldInitialValues.current[n]
          const fromInit = getModelValue(initialModel.current, n)
          setModelValue(resolvedModel, n, fromField !== undefined ? fromField : fromInit)
        }
      }
      clearValidate(names)
      onReset?.()
    },
    [clearValidate, onReset, resetType, resolvedModel],
  )

  const validateField = useCallback(
    async (name: string | string[], trigger: FormRuleTrigger | null = null): Promise<FormValidateResult> => {
      const names = Array.isArray(name) ? name : [name]
      const errors: FormValidateErrorMap = { ...fieldErrors }
      let valid = true
      for (const n of names) {
        const merged = mergeFieldRules(rules, fieldRules, n)
        const msg = await validateRulesAsync(getModelValue(resolvedModel, n), merged, {
          trigger,
          formTriggers: validateTrigger,
        })
        errors[n] = msg
        if (msg) valid = false
      }
      setFieldErrors(errors)
      return { valid, errors }
    },
    [fieldErrors, fieldRules, resolvedModel, rules, validateTrigger],
  )

  const runValidate = useCallback(
    async (trigger: FormRuleTrigger | null, writeErrors: boolean): Promise<FormValidateResult> => {
      const names = new Set([...Object.keys(rules), ...Object.keys(fieldRules)])
      const errors: FormValidateErrorMap = {}
      let valid = true
      for (const n of names) {
        const merged = mergeFieldRules(rules, fieldRules, n)
        const msg = await validateRulesAsync(getModelValue(resolvedModel, n), merged, {
          trigger,
          formTriggers: validateTrigger,
        })
        errors[n] = msg
        if (msg) valid = false
      }
      if (writeErrors) {
        setFieldErrors(errors)
        onValidate?.(valid, errors)
        if (!valid && resolveFormScrollToError({ scrollToError, scrollToFirstError })) {
          requestAnimationFrame(() => {
            const firstError = Object.keys(errors).find((k) => errors[k])
            if (firstError) scrollToField(firstError)
            else {
              const el = document.querySelector('.yp-form-item--error')
              const opts = resolveFormScrollIntoViewOptions(scrollIntoViewOptions)
              if (el && opts !== false) el.scrollIntoView(opts)
            }
          })
        }
      }
      return { valid, errors }
    },
    [
      fieldRules,
      onValidate,
      resolvedModel,
      rules,
      scrollIntoViewOptions,
      scrollToError,
      scrollToField,
      scrollToFirstError,
      validateTrigger,
    ],
  )

  const validate = useCallback(
    (trigger: FormRuleTrigger | null = 'submit') => runValidate(trigger, true),
    [runValidate],
  )

  const validateOnly = useCallback(
    (trigger: FormRuleTrigger | null = 'submit') => runValidate(trigger, false),
    [runValidate],
  )

  const submit = useCallback(async () => {
    const result = await validate('submit')
    if (result.valid || submitWithWarningMessage) {
      if (result.valid) {
        const values = { ...resolvedModel }
        onSubmit?.(values)
        onFinish?.(values)
      } else {
        onFinishFailed?.(result.errors)
      }
    } else {
      onFinishFailed?.(result.errors)
    }
    return result
  }, [onFinish, onFinishFailed, onSubmit, resolvedModel, submitWithWarningMessage, validate])

  useImperativeHandle(
    ref,
    () => ({
      validate,
      validateField,
      validateOnly,
      clearValidate,
      resetFields,
      scrollToField,
      setInitialValues,
      submit,
    }),
    [
      validate,
      validateField,
      validateOnly,
      clearValidate,
      resetFields,
      scrollToField,
      setInitialValues,
      submit,
    ],
  )

  const context = useMemo<FormContextValue>(
    () => ({
      layout: resolvedLayout,
      labelWidth: labelWidthCss,
      labelAlign: resolvedLabelAlign,
      labelSuffix,
      disabled: !!disabled,
      readonly: !!readonly,
      size,
      variant,
      colon: colon !== false,
      showMessage: showMsg,
      inlineMessage: !!inlineMessage,
      statusIcon: !!statusIcon,
      showLabel: showLabel !== false,
      showRequireMark: showRequire,
      requireMarkPlacement: markPlacement,
      validateTrigger,
      model: resolvedModel,
      rules,
      fieldErrors,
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
    }),
    [
      resolvedLayout,
      labelWidthCss,
      resolvedLabelAlign,
      labelSuffix,
      disabled,
      readonly,
      size,
      variant,
      colon,
      showMsg,
      inlineMessage,
      statusIcon,
      showLabel,
      showRequire,
      markPlacement,
      validateTrigger,
      resolvedModel,
      rules,
      fieldErrors,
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
    ],
  )

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    if (preventSubmitDefault !== false) e.preventDefault()
    await submit()
  }

  function handleReset(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    resetFields()
  }

  const formStyle: CSSProperties = {
    ...style,
    ...(labelWidthCss ? { ['--yp-form-label-width' as string]: labelWidthCss } : null),
  }

  return (
    <FormContext.Provider value={context}>
      <form
        {...rest}
        id={id}
        name={name}
        className={formClassName(
          {
            layout: resolvedLayout,
            inline,
            labelPosition,
            labelPlacement,
            labelAlign: resolvedLabelAlign,
            labelWrap,
            labelCol,
            wrapperCol,
            size,
            disabled,
            readonly,
            showMessage: showMsg,
            showLabel,
            showRequireMark,
            hideRequiredAsterisk,
            requiredMark,
            requireMarkPlacement: markPlacement,
            inlineMessage,
            statusIcon,
            variant,
          },
          className,
        )}
        style={formStyle}
        onSubmit={(e) => void handleSubmit(e)}
        onReset={handleReset}
      >
        {children}
      </form>
    </FormContext.Provider>
  )
})

Form.displayName = 'YpForm'
