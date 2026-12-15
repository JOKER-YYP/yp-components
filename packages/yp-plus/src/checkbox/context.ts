import type { ComputedRef, InjectionKey, Ref } from 'vue'
import { inject, provide } from 'vue'
import type { CheckboxValue } from 'yp-shared'

export interface CheckboxGroupContext {
  modelValue: ComputedRef<CheckboxValue[]>
  disabled: Ref<boolean>
  readonly: Ref<boolean>
  name: Ref<string | undefined>
  size: Ref<string | undefined>
  min: Ref<number | undefined>
  max: Ref<number | undefined>
  toggle: (value: CheckboxValue, checked: boolean) => void
}

export const checkboxGroupKey: InjectionKey<CheckboxGroupContext> = Symbol('ycCheckboxGroup')

export function provideCheckboxGroup(ctx: CheckboxGroupContext) {
  provide(checkboxGroupKey, ctx)
}

export function useCheckboxGroup() {
  return inject(checkboxGroupKey, null)
}
