import { cx } from './common'
import { MESSAGE_ICON_PATHS, type MessageType } from './message'

/**
 * Alert 配置并集：
 * Element Plus Alert / Ant Design Alert / TDesign Alert / Naive UI Alert
 */
export type AlertType = 'primary' | 'success' | 'warning' | 'danger' | 'info'
/** 输入别名：error→danger；TD theme；Naive default→info */
export type AlertTypeInput = AlertType | 'error' | 'default'
/** EP effect：light 浅色底；dark 实色底 */
export type AlertEffect = 'light' | 'dark'
/** Ant variant：filled 浅填充；outlined 描边为主 */
export type AlertVariant = 'filled' | 'outlined'

export interface AlertBaseProps {
  /** Ant·EP·Naive type；TD theme；部分库 status */
  type?: AlertTypeInput
  theme?: AlertTypeInput
  status?: AlertTypeInput
  /** 标题；Ant message 亦可作标题 */
  title?: string
  message?: string
  /** 描述；TD message/content；默认插槽 */
  description?: string
  content?: string
  /**
   * 可关闭：
   * EP closable 默认 true；Ant closable / TD closeBtn 默认 false
   * 本库默认 false（对齐 Ant/TD/Naive）
   */
  closable?: boolean
  showClose?: boolean
  closeBtn?: boolean | string
  /** EP close-text / Ant closeText：关闭按钮文案 */
  closeText?: string
  /** 是否显示图标；EP/Ant 默认 false，Naive 默认 true；本库默认 true */
  showIcon?: boolean
  /**
   * 自定义图标：
   * - true / 省略：按 type 内置 SVG
   * - false：隐藏（同 showIcon=false）
   * - string / 节点：自定义
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: boolean | string | any
  /** Ant banner 通栏 */
  banner?: boolean
  /** EP center 居中 */
  center?: boolean
  /** EP effect */
  effect?: AlertEffect
  /** Ant variant；与 effect 可并存，dark 优先于 outlined */
  variant?: AlertVariant
  /** Naive bordered；false 时去掉边框 */
  bordered?: boolean
  className?: string
  customClass?: string
}

export function resolveAlertType(
  props: Pick<AlertBaseProps, 'type' | 'theme' | 'status'>,
): AlertType {
  const raw = props.type ?? props.theme ?? props.status ?? 'info'
  if (raw === 'error') return 'danger'
  if (raw === 'default') return 'info'
  if (
    raw === 'primary' ||
    raw === 'success' ||
    raw === 'warning' ||
    raw === 'danger' ||
    raw === 'info'
  ) {
    return raw
  }
  return 'info'
}

export function resolveAlertTitle(
  props: Pick<AlertBaseProps, 'title' | 'message' | 'description' | 'content'>,
): string {
  if (props.title != null && props.title !== '') return props.title
  // Ant：message 作主文案/标题；TD 在同时有 title+message 时 message 归描述
  if (props.message != null && props.message !== '') return props.message
  return ''
}

export function resolveAlertDescription(
  props: Pick<AlertBaseProps, 'description' | 'content' | 'message' | 'title'>,
): string {
  if (props.description != null) return props.description
  if (props.content != null) return props.content
  // TD：显式 title + message → message 作描述，避免与标题重复
  if (props.title != null && props.title !== '' && props.message != null) return props.message
  return ''
}

export function resolveAlertClosable(
  props: Pick<AlertBaseProps, 'closable' | 'showClose' | 'closeBtn'>,
): boolean {
  if (props.closable != null) return Boolean(props.closable)
  if (props.showClose != null) return Boolean(props.showClose)
  if (props.closeBtn != null) return props.closeBtn !== false
  return false
}

export function resolveAlertCloseText(
  props: Pick<AlertBaseProps, 'closeText' | 'closeBtn'>,
): string {
  if (props.closeText) return String(props.closeText)
  if (typeof props.closeBtn === 'string') return props.closeBtn
  return ''
}

export function resolveAlertShowIcon(
  props: Pick<AlertBaseProps, 'showIcon' | 'icon' | 'banner'>,
): boolean {
  if (props.icon === false) return false
  if (props.showIcon != null) return Boolean(props.showIcon)
  // Ant banner 默认显示图标
  if (props.banner) return true
  return true
}

export type ResolvedAlertIcon =
  | { mode: 'none' }
  | { mode: 'default' }
  | { mode: 'custom'; value: unknown }

export function resolveAlertIcon(
  props: Pick<AlertBaseProps, 'icon' | 'showIcon' | 'banner'>,
): ResolvedAlertIcon {
  if (!resolveAlertShowIcon(props)) return { mode: 'none' }
  if (props.icon === true || props.icon == null) return { mode: 'default' }
  if (props.icon === false) return { mode: 'none' }
  return { mode: 'custom', value: props.icon }
}

export function resolveAlertEffect(
  props: Pick<AlertBaseProps, 'effect' | 'variant'>,
): AlertEffect {
  if (props.effect === 'dark' || props.effect === 'light') return props.effect
  return 'light'
}

export function resolveAlertVariant(
  props: Pick<AlertBaseProps, 'effect' | 'variant'>,
): AlertVariant {
  if (props.effect === 'dark') return 'filled'
  if (props.variant === 'outlined' || props.variant === 'filled') return props.variant
  return 'filled'
}

export function resolveAlertBordered(
  props: Pick<AlertBaseProps, 'bordered' | 'banner' | 'effect' | 'variant'>,
): boolean {
  if (props.bordered != null) return Boolean(props.bordered)
  if (props.banner) return false
  return true
}

export function resolveAlertClassName(
  props: Pick<AlertBaseProps, 'className' | 'customClass'>,
): string {
  return props.className ?? props.customClass ?? ''
}

export function alertClassName(
  props: {
    type?: AlertType
    banner?: boolean
    showIcon?: boolean
    center?: boolean
    effect?: AlertEffect
    variant?: AlertVariant
    bordered?: boolean
    closable?: boolean
  } = {},
  extra?: string,
): string {
  const type = props.type ?? 'info'
  const effect = props.effect ?? 'light'
  const variant = props.variant ?? 'filled'
  return cx(
    'yp-alert',
    `yp-alert--${type}`,
    `yp-alert--${effect}`,
    `yp-alert--${variant}`,
    props.banner && 'yp-alert--banner',
    props.showIcon !== false && 'yp-alert--with-icon',
    props.center && 'yp-alert--center',
    props.bordered === false && 'yp-alert--borderless',
    props.closable && 'yp-alert--closable',
    extra,
  )
}

export function alertIconSvg(type?: AlertType): string {
  const key = (type ?? 'info') as MessageType
  const d =
    MESSAGE_ICON_PATHS[key as Exclude<MessageType, 'loading'>] ?? MESSAGE_ICON_PATHS.info
  return `<svg class="yp-alert__svg" viewBox="0 0 16 16" width="1em" height="1em" focusable="false" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`
}
