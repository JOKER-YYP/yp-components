import { inject, provide, type ComputedRef, type InjectionKey, type Ref } from 'vue'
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
  layout: ComputedRef<FormLayout>
  labelWidth: ComputedRef<string | undefined>
  labelAlign: ComputedRef<FormLabelAlign | undefined>
  labelSuffix: ComputedRef<string>
  disabled: ComputedRef<boolean>
  readonly: ComputedRef<boolean>
  size: ComputedRef<string | undefined>
  variant: ComputedRef<FormVariant | undefined>
  colon: ComputedRef<boolean>
  showMessage: ComputedRef<boolean>
  inlineMessage: ComputedRef<boolean>
  statusIcon: ComputedRef<boolean>
  showLabel: ComputedRef<boolean>
  showRequireMark: ComputedRef<FormRequiredMark>
  requireMarkPlacement: ComputedRef<'left' | 'right'>
  validateTrigger: ComputedRef<FormRuleTrigger | FormRuleTrigger[]>
  model: ComputedRef<Record<string, unknown>>
  rules: ComputedRef<Record<string, FormRule[]>>
  fieldErrors: Ref<FormValidateErrorMap>
  initialModel: Ref<Record<string, unknown>>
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
  size: ComputedRef<string | undefined>
}

export const FORM_INJECTION_KEY: InjectionKey<FormContextValue> = Symbol('YpForm')
export const FORM_ITEM_INJECTION_KEY: InjectionKey<FormItemContextValue> = Symbol('YpFormItem')

export function useFormContext(): FormContextValue | null {
  return inject(FORM_INJECTION_KEY, null)
}

export function useFormItemContext(): FormItemContextValue | null {
  return inject(FORM_ITEM_INJECTION_KEY, null)
}

export function provideFormItemContext(ctx: FormItemContextValue) {
  provide(FORM_ITEM_INJECTION_KEY, ctx)
}

/** 控件侧：合并 Form / FormItem 的 size、disabled、readonly */
export function useFormFieldState(own?: {
  size?: string
  disabled?: boolean
  readonly?: boolean
}) {
  const form = useFormContext()
  const item = useFormItemContext()
  return {
    form,
    item,
    size: () => own?.size ?? item?.size.value ?? form?.size.value,
    disabled: () => Boolean(own?.disabled || form?.disabled.value),
    readonly: () => Boolean(own?.readonly || form?.readonly.value),
  }
}
