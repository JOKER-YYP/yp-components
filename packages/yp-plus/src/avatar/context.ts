import type { ComputedRef, InjectionKey } from 'vue'
import { inject, provide } from 'vue'
import type { AvatarGroupContextValue } from 'yp-shared'

export type AvatarGroupContext = ComputedRef<AvatarGroupContextValue>

export const avatarGroupKey: InjectionKey<AvatarGroupContext> = Symbol('ypAvatarGroup')

export function provideAvatarGroup(ctx: AvatarGroupContext) {
  provide(avatarGroupKey, ctx)
}

export function useAvatarGroup() {
  return inject(avatarGroupKey, null)
}
