import { useEffect, type CSSProperties, type FocusEvent, type ReactNode } from 'react'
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
  type FormItemBaseProps,
  type FormRule,
} from 'yp-shared'
import { FormItemContext, useFormContext } from './context'

export interface FormItemProps extends FormItemBaseProps {
  rules?: FormRule[]
  htmlFor?: string
  children?: ReactNode
}

export function FormItem(props: FormItemProps) {
  const {
    label,
    name,
    prop,
    path,
    required,
    help,
    tips,
    extra,
    tooltip,
    validateStatus,
    status: statusProp,
    rules,
    size,
    colon,
    labelWidth,
    labelAlign,
    labelPosition,
    layout: itemLayout,
    showMessage,
    showFeedback,
    showErrorMessage,
    inlineMessage,
    error,
    showLabel,
    showRequireMark,
    requiredMark,
    validateTrigger,
    labelCol,
    wrapperCol,
    htmlFor,
    hasFeedback,
    statusIcon,
    hidden,
    noStyle,
    successBorder,
    initialValue,
    children,
  } = props

  const form = useFormContext()
  const fieldName = resolveFormFieldName({ name, prop, path })
  const layout = itemLayout
    ? itemLayout
    : labelPosition
      ? resolveFormLayout({ labelPosition })
      : (form?.layout ?? 'vertical')
  const itemSize = size ?? form?.size
  const showLabelNode = showLabel ?? form?.showLabel ?? true
  const itemLabelAlign = resolveFormLabelAlign({
    labelAlign: labelAlign ?? form?.labelAlign,
    labelPosition,
  })
  const fieldError =
    error ?? (fieldName && form ? form.fieldErrors[fieldName] ?? null : null)
  const showMsg =
    showMessage != null || showFeedback != null || showErrorMessage != null
      ? resolveFormShowMessage({ showMessage, showFeedback, showErrorMessage })
      : (form?.showMessage ?? true)
  const helpHint = resolveFormItemHelp({ help, tips })
  const helpText = (showMsg && fieldError) || helpHint || null
  const mergedRules = [
    ...(rules ?? []),
    ...(fieldName && form?.rules[fieldName] ? form.rules[fieldName] : []),
  ]
  const formMark = form?.showRequireMark
  let showRequired: boolean | 'optional' = false
  if (formMark === false || showRequireMark === false || requiredMark === false) {
    showRequired = false
  } else if (requiredMark === 'optional' || formMark === 'optional') {
    showRequired = required === false ? 'optional' : required != null ? required : 'optional'
  } else if (required != null) {
    showRequired = required
  } else if (showRequireMark === true || requiredMark === true) {
    showRequired = true
  } else {
    showRequired = mergedRules.some((r) => r.required)
  }
  const status = resolveFormItemStatus(
    { validateStatus, status: statusProp },
    !!fieldError,
  )
  const showColon =
    layout === 'horizontal' ? (colon != null ? colon : form?.colon !== false) : false
  const labelSuffix = form?.labelSuffix ?? ''
  const inlineMsg = inlineMessage ?? form?.inlineMessage ?? false
  const showIcon = resolveFormItemShowStatusIcon(
    { hasFeedback, statusIcon },
    form?.statusIcon,
  )
  const triggers = normalizeTriggers(validateTrigger ?? form?.validateTrigger)
  const lw = normalizeLabelWidth(labelWidth) ?? form?.labelWidth
  const itemStyle: CSSProperties | undefined =
    layout === 'horizontal' && lw ? { ['--yp-form-label-width' as string]: lw } : undefined
  const labelFor = htmlFor ?? fieldName

  useEffect(() => {
    if (fieldName && form) {
      form.registerField(fieldName, rules, initialValue)
      return () => form.unregisterField(fieldName)
    }
    return undefined
  }, [form, fieldName, rules, initialValue])

  useEffect(() => {
    if (fieldName && form && error != null) form.setFieldError(fieldName, error)
  }, [error, fieldName, form])

  function onBlurCapture() {
    if (fieldName && form && triggers.includes('blur')) void form.validateField(fieldName, 'blur')
  }

  function onChangeCapture() {
    if (fieldName && form && triggers.includes('change')) void form.validateField(fieldName, 'change')
  }

  if (noStyle) {
    return <>{children}</>
  }

  return (
    <FormItemContext.Provider value={{ size: itemSize }}>
      <div
        className={formItemClassName({
          layout,
          validateStatus: status,
          status: statusProp,
          hasError: !!fieldError,
          requiredMark: showRequired,
          requireMarkPlacement: form?.requireMarkPlacement,
          labelAlign: itemLabelAlign,
          labelCol,
          wrapperCol,
          hidden,
          noStyle,
          successBorder,
          showStatusIcon: showIcon,
          inlineMessage: inlineMsg,
        })}
        style={itemStyle}
        data-field={fieldName}
        hidden={hidden || undefined}
        onBlurCapture={onBlurCapture as (e: FocusEvent) => void}
        onChangeCapture={onChangeCapture}
      >
        {showLabelNode && (label || tooltip) ? (
          <label
            className={[
              'yp-form-item__label',
              showRequired === true ? 'yp-form-item__label-required' : '',
              showRequired === 'optional' ? 'yp-form-item__label-optional' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            htmlFor={labelFor}
          >
            {label}
            {tooltip ? (
              <span className="yp-form-item__tooltip" title={tooltip}>
                ?
              </span>
            ) : null}
            {labelSuffix ? <span className="yp-form-item__suffix">{labelSuffix}</span> : null}
            {showColon ? <span className="yp-form-item__colon">：</span> : null}
          </label>
        ) : null}
        <div className="yp-form-item__control">
          <div className="yp-form-item__content">
            {children}
            {showIcon && status !== 'default' ? (
              <span className="yp-form-item__status-icon" aria-hidden>
                <svg viewBox="0 0 16 16" focusable="false">
                  <circle cx="8" cy="8" r="7" fill="currentColor" />
                  {status === 'success' ? (
                    <path
                      d="M4.7 8.15 7.05 10.5l4.35-4.4"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : null}
                  {status === 'error' ? (
                    <path
                      d="M5.3 5.3l5.4 5.4M10.7 5.3l-5.4 5.4"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  ) : null}
                  {status === 'warning' ? (
                    <path
                      d="M8 4.6v4.2M8 11.1h.01"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  ) : null}
                </svg>
              </span>
            ) : null}
          </div>
          {extra ? <div className="yp-form-item__extra">{extra}</div> : null}
          {helpText ? <div className="yp-form-item__help">{helpText}</div> : null}
        </div>
      </div>
    </FormItemContext.Provider>
  )
}

FormItem.displayName = 'YpFormItem'
