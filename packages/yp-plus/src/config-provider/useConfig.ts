import { computed, inject, type ComputedRef } from 'vue'
import {
  DEFAULT_CONFIG,
  resolveConfigDisabled,
  resolveConfigDirection,
  resolveConfigPrefixCls,
  resolveConfigSize,
  resolveConfigThemeMode,
  resolveConfigThemeToken,
  type ConfigProviderValue,
  type ComponentSize,
  type ConfigDirection,
  type ThemeMode,
  type ConfigThemeToken,
  type YpLocale,
} from 'yp-shared'
import { YC_CONFIG_KEY } from '../constants'

export interface UseConfigResult {
  /** 完整合并后的配置 */
  config: ComputedRef<ConfigProviderValue>
  size: ComputedRef<ComponentSize>
  theme: ComputedRef<ThemeMode>
  direction: ComputedRef<ConfigDirection>
  disabled: ComputedRef<boolean>
  prefixCls: ComputedRef<string>
  locale: ComputedRef<YpLocale | undefined>
  token: ComputedRef<ConfigThemeToken>
  zIndex: ComputedRef<number | undefined>
  getPopupContainer: ComputedRef<
    ConfigProviderValue['getPopupContainer'] | undefined
  >
}

export function useConfig(): ComputedRef<ConfigProviderValue>
export function useConfig(options: { detailed: true }): UseConfigResult
export function useConfig(options?: { detailed?: boolean }) {
  const parent = inject<ComputedRef<ConfigProviderValue> | undefined>(
    YC_CONFIG_KEY,
    undefined,
  )
  const config = computed<ConfigProviderValue>(() => ({
    ...DEFAULT_CONFIG,
    ...(parent?.value ?? {}),
  }))

  if (!options?.detailed) return config

  return {
    config,
    size: computed(() => resolveConfigSize(config.value)),
    theme: computed(() => resolveConfigThemeMode(config.value.theme)),
    direction: computed(() => resolveConfigDirection(config.value)),
    disabled: computed(() => resolveConfigDisabled(config.value)),
    prefixCls: computed(() => resolveConfigPrefixCls(config.value)),
    locale: computed(
      () =>
        (config.value.resolvedLocale as YpLocale | undefined) ??
        undefined,
    ),
    token: computed(() => resolveConfigThemeToken(config.value)),
    zIndex: computed(() => config.value.zIndex),
    getPopupContainer: computed(() => config.value.getPopupContainer),
  } satisfies UseConfigResult
}
