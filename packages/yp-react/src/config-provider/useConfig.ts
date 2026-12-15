import { useContext, useMemo } from 'react'
import {
  DEFAULT_CONFIG,
  resolveConfigDisabled,
  resolveConfigDirection,
  resolveConfigPrefixCls,
  resolveConfigSize,
  resolveConfigThemeMode,
  resolveConfigThemeToken,
  type ComponentSize,
  type ConfigDirection,
  type ConfigProviderValue,
  type ConfigThemeToken,
  type ThemeMode,
  type YpLocale,
} from 'yp-shared'
import { YpConfigContext } from '../constants'

export interface UseConfigResult {
  config: ConfigProviderValue
  size: ComponentSize
  theme: ThemeMode
  direction: ConfigDirection
  disabled: boolean
  prefixCls: string
  locale: YpLocale | undefined
  token: ConfigThemeToken
  zIndex: number | undefined
  getPopupContainer: ConfigProviderValue['getPopupContainer'] | undefined
}

export function useConfig(): ConfigProviderValue
export function useConfig(options: { detailed: true }): UseConfigResult
export function useConfig(options?: { detailed?: boolean }) {
  const parent = useContext(YpConfigContext)
  const config = useMemo<ConfigProviderValue>(
    () => ({
      ...DEFAULT_CONFIG,
      ...(parent ?? {}),
    }),
    [parent],
  )

  const detailed = useMemo<UseConfigResult>(
    () => ({
      config,
      size: resolveConfigSize(config),
      theme: resolveConfigThemeMode(config.theme),
      direction: resolveConfigDirection(config),
      disabled: resolveConfigDisabled(config),
      prefixCls: resolveConfigPrefixCls(config),
      locale: (config.resolvedLocale as YpLocale | undefined) ?? undefined,
      token: resolveConfigThemeToken(config),
      zIndex: config.zIndex,
      getPopupContainer: config.getPopupContainer,
    }),
    [config],
  )

  if (!options?.detailed) return config
  return detailed
}
