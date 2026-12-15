import type { ComputedRef, InjectionKey, Ref } from 'vue'
import { inject, provide } from 'vue'
import type { RadioGroupOptionType, RadioValue } from 'yp-shared'

export interface RadioGroupContext {
  modelValue: ComputedRef<RadioValue | undefined>
  disabled: Ref<boolean>
  readonly: Ref<boolean>
  name: Ref<string | undefined>
  size: Ref<string | undefined>
  optionType: Ref<RadioGroupOptionType>
  allowUncheck: Ref<boolean>
  select: (value: RadioValue | undefined) => void
}

export const radioGroupKey: InjectionKey<RadioGroupContext> = Symbol('ycRadioGroup')

export function provideRadioGroup(ctx: RadioGroupContext) {
  provide(radioGroupKey, ctx)
}

export function useRadioGroup() {
  return inject(radioGroupKey, null)
}
