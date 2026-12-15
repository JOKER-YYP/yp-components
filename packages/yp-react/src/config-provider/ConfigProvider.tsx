import {
  useContext,
  useEffect,
  useMemo,
  type CSSProperties,
  type ReactNode,
} from 'react'
import {
  applyConfigProviderFeedback,
  configProviderClassName,
  configThemeCssVars,
  DEFAULT_CONFIG,
  mergeConfigProviderValue,
  resolveConfigDirection,
  resolveConfigThemeMode,
  type ConfigProviderValue,
} from 'yp-shared'
import { YpConfigContext } from '../constants'

export interface ConfigProviderProps extends ConfigProviderValue {
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function ConfigProvider({
  children,
  className,
  style,
  ...props
}: ConfigProviderProps) {
  const parent = useContext(YpConfigContext)

  const value = useMemo(
    () =>
      mergeConfigProviderValue(
        {
          ...DEFAULT_CONFIG,
          ...(parent ?? {}),
        },
        props,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- merge from flattened props object
    [
      parent,
      props.size,
      props.componentSize,
      props.theme,
      props.themeOverrides,
      props.locale,
      props.direction,
      props.zIndex,
      props.prefixCls,
      props.namespace,
      props.classPrefix,
      props.getPopupContainer,
      props.getTargetContainer,
      props.componentDisabled,
      props.disabled,
      props.variant,
      props.message,
      props.notification,
      props.button,
      props.renderEmpty,
      props.globalConfig,
    ],
  )

  const themeMode = resolveConfigThemeMode(value.theme)
  const direction = resolveConfigDirection(value)
  const rootClass = configProviderClassName(
    { direction, theme: themeMode },
    className,
  )
  const cssVars = configThemeCssVars(value)
  const rootStyle = { ...cssVars, ...style } as CSSProperties

  useEffect(() => {
    if (parent != null) return
    if (typeof document === 'undefined') return
    const prev = document.documentElement.getAttribute('data-theme')
    if (themeMode === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else if (prev === 'dark') {
      document.documentElement.removeAttribute('data-theme')
    }
    return () => {
      if (themeMode === 'dark') {
        if (prev) document.documentElement.setAttribute('data-theme', prev)
        else document.documentElement.removeAttribute('data-theme')
      }
    }
  }, [parent, themeMode])

  useEffect(() => {
    if (value.message || value.notification) {
      applyConfigProviderFeedback({
        message: value.message,
        notification: value.notification,
      })
    }
  }, [value.message, value.notification])

  return (
    <YpConfigContext.Provider value={value}>
      <div className={rootClass} style={rootStyle} dir={direction}>
        {children}
      </div>
    </YpConfigContext.Provider>
  )
}

ConfigProvider.displayName = 'YpConfigProvider'
export default ConfigProvider
