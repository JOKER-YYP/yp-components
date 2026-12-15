import {
  normalizeSize,
  type ComponentSize,
  cx,
} from './common'
import {
  type LocaleInput,
  mergeLocale,
  resolveLocale,
  type YpLocale,
} from './locale'
import {
  type AppMessageConfig,
  type AppNotificationConfig,
  applyAppFeedbackConfig,
  resolveAppMessageConfig,
  resolveAppNotificationConfig,
} from './app'

/**
 * ConfigProvider 全局配置能力并集
 * - Ant：locale / componentSize / direction / theme(token·cssVar) /
 *   getPopupContainer / getTargetContainer / prefixCls / componentDisabled /
 *   renderEmpty / variant / message·notification（亦可在 App）
 * - Element Plus：locale / size / zIndex / namespace / button / message /
 *   emptyValues / valueOnClear
 * - TDesign：globalConfig（locale 文案 + classPrefix + 各组件配置）
 * - Naive：locale / theme / themeOverrides / namespace / hljs / inlineThemeDisabled
 *
 * @see https://ant.design/components/config-provider-cn
 * @see https://element-plus.org/zh-CN/component/config-provider
 * @see https://tdesign.tencent.com/vue-next/components/config-provider
 * @see https://www.naiveui.com/zh-CN/os-theme/docs/customize-theme
 */

export type ThemeMode = 'light' | 'dark'
export type ConfigDirection = 'ltr' | 'rtl'
export type ConfigVariant = 'outlined' | 'filled' | 'borderless' | 'base'

export interface ConfigThemeToken {
  colorPrimary?: string
  colorSuccess?: string
  colorWarning?: string
  colorDanger?: string
  /** Ant alias → colorDanger */
  colorError?: string
  colorInfo?: string
  borderRadius?: number | string
  fontSize?: number | string
  fontFamily?: string
  colorText?: string
  colorBg?: string
  colorBorder?: string
}

export interface ConfigThemeCssVar {
  /** CSS 变量前缀，默认 yp */
  prefix?: string
  key?: string
}

export interface ConfigThemeConfig {
  /** 明暗模式 */
  mode?: ThemeMode
  /** Design Token（Ant theme.token / Naive themeOverrides） */
  token?: ConfigThemeToken
  /** 是否输出 CSS 变量；Ant theme.cssVar */
  cssVar?: boolean | ConfigThemeCssVar
  /** 是否继承外层 theme（Ant inherit，默认 true） */
  inherit?: boolean
}

export interface ConfigButtonConfig {
  /** EP / Ant：中文按钮自动插入空格 */
  autoInsertSpace?: boolean
  autoInsertSpaceInButton?: boolean
}

export interface ConfigProviderValue {
  /**
   * 全局尺寸（EP size）；别名 componentSize（Ant）
   * @default 'md'
   */
  size?: ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default'
  componentSize?: ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default'
  /**
   * 主题：`'light' | 'dark'` 或 Ant/Naive 风格对象
   * @default 'light'
   */
  theme?: ThemeMode | ConfigThemeConfig
  /** Naive themeOverrides → 并入 theme.token */
  themeOverrides?: ConfigThemeToken
  /**
   * 语言包（Ant / EP / Naive）；字符串或 YpLocale
   * @default 'zh-CN'
   */
  locale?: LocaleInput
  /** 布局方向（Ant） */
  direction?: ConfigDirection
  /** 全局初始 zIndex（EP） */
  zIndex?: number
  /** 类名前缀（Ant prefixCls）；EP namespace；TD classPrefix */
  prefixCls?: string
  namespace?: string
  classPrefix?: string
  /** 浮层挂载容器（Ant） */
  getPopupContainer?: (triggerNode?: HTMLElement | null) => HTMLElement
  /** Affix/Anchor 滚动容器（Ant） */
  getTargetContainer?: () => HTMLElement | Window
  /** 全局禁用（Ant componentDisabled） */
  componentDisabled?: boolean
  disabled?: boolean
  /** 数据录入默认形态（Ant variant） */
  variant?: ConfigVariant
  /** Message 全局配置（EP ConfigProvider.message / Ant） */
  message?: AppMessageConfig
  /** Notification 全局配置 */
  notification?: AppNotificationConfig
  /** 按钮相关（EP button） */
  button?: ConfigButtonConfig
  /** 空状态渲染（Ant renderEmpty） */
  renderEmpty?: (componentName?: string) => unknown
  /** TD：统一塞进 globalConfig */
  globalConfig?: Partial<ConfigProviderValue> & Record<string, unknown>
  /** 解析后的 locale 对象（内部） */
  resolvedLocale?: YpLocale
}

export const DEFAULT_CONFIG: ConfigProviderValue = {
  size: 'md',
  theme: 'light',
  locale: 'zh-CN',
  direction: 'ltr',
  prefixCls: 'yp',
}

export function configLocale(input?: LocaleInput): YpLocale {
  return resolveLocale(input ?? DEFAULT_CONFIG.locale)
}

export function resolveConfigSize(
  props: Pick<ConfigProviderValue, 'size' | 'componentSize'>,
): ComponentSize {
  return normalizeSize(props.componentSize ?? props.size ?? DEFAULT_CONFIG.size)
}

export function resolveConfigDirection(
  props: Pick<ConfigProviderValue, 'direction'>,
): ConfigDirection {
  return props.direction === 'rtl' ? 'rtl' : 'ltr'
}

export function resolveConfigDisabled(
  props: Pick<ConfigProviderValue, 'componentDisabled' | 'disabled'>,
): boolean {
  if (props.componentDisabled === true || props.disabled === true) return true
  return false
}

export function resolveConfigPrefixCls(
  props: Pick<ConfigProviderValue, 'prefixCls' | 'namespace' | 'classPrefix'>,
): string {
  return (
    props.prefixCls ||
    props.namespace ||
    props.classPrefix ||
    DEFAULT_CONFIG.prefixCls ||
    'yp'
  )
}

export function resolveConfigThemeMode(
  theme?: ThemeMode | ConfigThemeConfig,
): ThemeMode {
  if (theme == null) return 'light'
  if (typeof theme === 'string') return theme === 'dark' ? 'dark' : 'light'
  if (theme.mode === 'dark') return 'dark'
  return 'light'
}

export function resolveConfigThemeToken(
  props: Pick<ConfigProviderValue, 'theme' | 'themeOverrides'>,
): ConfigThemeToken {
  const fromOverrides = props.themeOverrides ?? {}
  if (props.theme && typeof props.theme === 'object') {
    return { ...fromOverrides, ...(props.theme.token ?? {}) }
  }
  return { ...fromOverrides }
}

function toCssLength(value: number | string | undefined): string | undefined {
  if (value == null) return undefined
  if (typeof value === 'number') return `${value}px`
  return String(value)
}

/** 将 token 转为挂在 ConfigProvider 根上的 CSS 变量 */
export function configThemeCssVars(
  props: Pick<ConfigProviderValue, 'theme' | 'themeOverrides'>,
): Record<string, string> {
  const token = resolveConfigThemeToken(props)
  const themeObj =
    props.theme && typeof props.theme === 'object' ? props.theme : undefined
  const cssVarOpt = themeObj?.cssVar
  const enabled = cssVarOpt !== false
  if (!enabled) return {}

  const prefix =
    typeof cssVarOpt === 'object' && cssVarOpt.prefix
      ? cssVarOpt.prefix
      : 'yp'

  const vars: Record<string, string> = {}
  const set = (name: string, value?: string) => {
    if (value) vars[`--${prefix}-${name}`] = value
  }

  const primary = token.colorPrimary
  const danger = token.colorDanger ?? token.colorError
  set('color-primary', primary)
  set('color-success', token.colorSuccess)
  set('color-warning', token.colorWarning)
  set('color-danger', danger)
  set('color-error', danger)
  set('color-info', token.colorInfo)
  set('color-text', token.colorText)
  set('color-bg', token.colorBg)
  set('color-border', token.colorBorder)
  set('radius-md', toCssLength(token.borderRadius))
  set('font-size', toCssLength(token.fontSize))
  if (token.fontFamily) set('font-sans', token.fontFamily)

  return vars
}

export function flattenConfigProps(
  props: Partial<ConfigProviderValue> = {},
): Partial<ConfigProviderValue> {
  const fromGlobal = props.globalConfig
    ? ({ ...props.globalConfig } as Partial<ConfigProviderValue>)
    : {}
  return { ...fromGlobal, ...props, globalConfig: undefined }
}

export function mergeConfigProviderValue(
  parent: ConfigProviderValue,
  current: Partial<ConfigProviderValue> = {},
): ConfigProviderValue {
  const flat = flattenConfigProps(current)
  const parentTheme =
    typeof parent.theme === 'object' ? parent.theme : { mode: parent.theme }
  const currentTheme =
    flat.theme == null
      ? undefined
      : typeof flat.theme === 'object'
        ? flat.theme
        : { mode: flat.theme }

  let mergedTheme: ThemeMode | ConfigThemeConfig
  if (currentTheme) {
    const inherit = currentTheme.inherit !== false
    if (inherit && parentTheme) {
      mergedTheme = {
        mode: currentTheme.mode ?? parentTheme.mode ?? 'light',
        token: { ...(parentTheme.token ?? {}), ...(currentTheme.token ?? {}) },
        cssVar: currentTheme.cssVar ?? parentTheme.cssVar,
        inherit: currentTheme.inherit,
      }
    } else {
      mergedTheme = currentTheme
    }
  } else if (flat.themeOverrides) {
    mergedTheme = {
      mode: resolveConfigThemeMode(parent.theme),
      token: {
        ...(typeof parent.theme === 'object' ? parent.theme.token : {}),
        ...flat.themeOverrides,
      },
      cssVar:
        typeof parent.theme === 'object' ? parent.theme.cssVar : undefined,
    }
  } else {
    mergedTheme = parent.theme ?? DEFAULT_CONFIG.theme ?? 'light'
  }

  const parentLocale = resolveLocale(
    (parent.resolvedLocale as LocaleInput) ?? parent.locale,
  )
  const mergedLocale = mergeLocale(
    parentLocale,
    flat.locale != null
      ? resolveLocale(flat.locale)
      : undefined,
  )

  return {
    ...parent,
    ...flat,
    size: resolveConfigSize({
      size: flat.size ?? parent.size,
      componentSize: flat.componentSize ?? parent.componentSize,
    }),
    theme: mergedTheme,
    themeOverrides: undefined,
    locale: mergedLocale,
    resolvedLocale: mergedLocale,
    direction: flat.direction ?? parent.direction ?? 'ltr',
    zIndex: flat.zIndex ?? parent.zIndex,
    prefixCls: resolveConfigPrefixCls({
      prefixCls: flat.prefixCls ?? parent.prefixCls,
      namespace: flat.namespace ?? parent.namespace,
      classPrefix: flat.classPrefix ?? parent.classPrefix,
    }),
    componentDisabled: resolveConfigDisabled({
      componentDisabled:
        flat.componentDisabled ?? parent.componentDisabled,
      disabled: flat.disabled ?? parent.disabled,
    }),
    message: flat.message
      ? { ...parent.message, ...flat.message }
      : parent.message,
    notification: flat.notification
      ? { ...parent.notification, ...flat.notification }
      : parent.notification,
    button: flat.button
      ? { ...parent.button, ...flat.button }
      : parent.button,
    getPopupContainer: flat.getPopupContainer ?? parent.getPopupContainer,
    getTargetContainer: flat.getTargetContainer ?? parent.getTargetContainer,
    renderEmpty: flat.renderEmpty ?? parent.renderEmpty,
    variant: flat.variant ?? parent.variant,
  }
}

/** 应用 message/notification 全局配置 */
export function applyConfigProviderFeedback(
  config: Pick<ConfigProviderValue, 'message' | 'notification'>,
): void {
  applyAppFeedbackConfig({
    message: config.message,
    notification: config.notification,
  })
}

export function configProviderClassName(
  config: Pick<ConfigProviderValue, 'direction' | 'theme'> = {},
  extra?: string,
): string {
  const mode = resolveConfigThemeMode(config.theme)
  const dir = resolveConfigDirection(config)
  return cx(
    'yp-config-provider',
    mode === 'dark' && 'yp-config-provider--dark',
    dir === 'rtl' && 'yp-config-provider--rtl',
    extra,
  )
}

export {
  resolveAppMessageConfig,
  resolveAppNotificationConfig,
}
