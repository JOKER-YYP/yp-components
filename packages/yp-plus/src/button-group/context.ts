import type { ComputedRef, InjectionKey } from 'vue'
import { inject, provide } from 'vue'
import type { ButtonGroupContextValue } from 'yp-shared'

export type ButtonGroupContext = ComputedRef<ButtonGroupContextValue>

export const buttonGroupKey: InjectionKey<ButtonGroupContext> = Symbol('ycButtonGroup')

export function provideButtonGroup(ctx: ButtonGroupContext) {
  provide(buttonGroupKey, ctx)
}

export function useButtonGroup() {
  return inject(buttonGroupKey, null)
}
