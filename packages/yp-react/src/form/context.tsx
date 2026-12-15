import { createContext, useContext } from 'react'
import type {
  FormLabelAlign,
  FormLayout,
  FormRequiredMark,
  FormRule,
  FormRuleTrigger,
  FormValidateErrorMap,
  FormValidateResult,
  FormVariant,
} from 'yp-shared'

export interface FormContextValue {
  layout: FormLayout
  labelWidth?: string
  labelAlign?: FormLabelAlign
  labelSuffix: string
  disabled: boolean
  readonly: boolean
  size?: string
  variant?: FormVariant
  colon: boolean
  showMessage: boolean
  inlineMessage: boolean
  statusIcon: boolean
  showLabel: boolean
  showRequireMark: FormRequiredMark
  requireMarkPlacement: 'left' | 'right'
  validateTrigger: FormRuleTrigger | FormRuleTrigger[]
  model: Record<string, unknown>
  rules: Record<string, FormRule[]>
  fieldErrors: FormValidateErrorMap
  registerField: (name: string, rules?: FormRule[], initialValue?: unknown) => void
  unregisterField: (name: string) => void
  setFieldError: (name: string, message: string | null) => void
  validate: (trigger?: FormRuleTrigger | null) => Promise<FormValidateResult>
  validateField: (name: string | string[], trigger?: FormRuleTrigger | null) => Promise<FormValidateResult>
  validateOnly: (trigger?: FormRuleTrigger | null) => Promise<FormValidateResult>
  clearValidate: (names?: string | string[]) => void
  resetFields: (names?: string | string[]) => void
  scrollToField: (name: string) => void
  setInitialValues: (values: Record<string, unknown>, updateFields?: boolean) => void
}

export interface FormItemContextValue {
  size?: string
}

export const FormContext = createContext<FormContextValue | null>(null)
export const FormItemContext = createContext<FormItemContextValue | null>(null)

export function useFormContext(): FormContextValue | null {
  return useContext(FormContext)
}

export function useFormItemContext(): FormItemContextValue | null {
  return useContext(FormItemContext)
}
