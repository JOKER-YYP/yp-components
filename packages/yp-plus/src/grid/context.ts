import type { InjectionKey, Ref } from 'vue'
import { inject, provide } from 'vue'

export interface RowGutterContext {
  gutterX: Ref<number>
}

export const rowGutterKey: InjectionKey<RowGutterContext> = Symbol('ycRowGutter')

export function provideRowGutter(ctx: RowGutterContext) {
  provide(rowGutterKey, ctx)
}

export function useRowGutter() {
  return inject(rowGutterKey, null)
}