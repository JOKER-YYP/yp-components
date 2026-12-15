import { cx } from './common'
import { MESSAGE_ICON_PATHS, messageIconSvg, type MessageType } from './message'

/** 内部渲染类型 */
export type NotificationType = 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type NotificationTypeInput = NotificationType | 'error' | 'question' | 'default'
export type NotificationPlacement =
  | 'topLeft'
  | 'topRight'
  | 'bottomLeft'
  | 'bottomRight'
  | 'top'
  | 'bottom'
export type NotificationVariant = 'filled' | 'plain'

/**
 * Notification 配置并集：
 * Element Plus Notification / Ant Design notification / TDesign Notification / Naive UI notification
 */
export interface NotificationConfig {
  /** 标题；Ant 亦常用 message 作标题 */
  title?: string
  message?: string
  /** 详情；TD content；部分库 description */
  description?: string
  content?: string
  type?: NotificationTypeInput
  theme?: NotificationTypeInput
  status?: NotificationTypeInput
  /** 自动关闭 ms；0 不关闭。默认 4500 */
  duration?: number
  key?: string | number
  closable?: boolean
  showClose?: boolean
  closeBtn?: boolean
  placement?: NotificationPlacement
  /** EP position 别名 */
  position?: NotificationPlacement
  offset?: number
  className?: string
  customClass?: string
  pauseOnHover?: boolean
  keepAliveOnHover?: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: boolean | string | any
  showIcon?: boolean
  variant?: NotificationVariant
  plain?: boolean
  onClose?: () => void
  onClick?: () => void
  style?: Record<string, string | number>
  zIndex?: number
}

export interface NotificationGlobalConfig {
  duration?: number
  maxCount?: number
  placement?: NotificationPlacement
  offset?: number
  pauseOnHover?: boolean
  variant?: NotificationVariant
  plain?: boolean
}

export const NOTIFICATION_DEFAULT_DURATION = 4500

let globalNotificationConfig: NotificationGlobalConfig = {
  duration: NOTIFICATION_DEFAULT_DURATION,
  placement: 'topRight',
  offset: 16,
  pauseOnHover: true,
}

export function getNotificationGlobalConfig(): NotificationGlobalConfig {
  return { ...globalNotificationConfig }
}

export function setNotificationGlobalConfig(config: NotificationGlobalConfig): void {
  globalNotificationConfig = { ...globalNotificationConfig, ...config }
}

export function resolveNotificationType(
  props: Pick<NotificationConfig, 'type' | 'theme' | 'status'>,
): NotificationType | undefined {
  const raw = props.type ?? props.theme ?? props.status
  if (raw == null) return undefined
  if (raw === 'error') return 'danger'
  if (raw === 'question' || raw === 'default') return 'info'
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

export function resolveNotificationTitle(
  props: Pick<NotificationConfig, 'title' | 'message'>,
): string {
  return props.title ?? props.message ?? ''
}

export function resolveNotificationDescription(
  props: Pick<NotificationConfig, 'description' | 'content'>,
): string {
  return props.description ?? props.content ?? ''
}

export function resolveNotificationClosable(
  props: Pick<NotificationConfig, 'closable' | 'showClose' | 'closeBtn'>,
): boolean {
  if (props.closable != null) return Boolean(props.closable)
  if (props.showClose != null) return Boolean(props.showClose)
  if (props.closeBtn != null) return Boolean(props.closeBtn)
  return true
}

export function resolveNotificationPlacement(
  props: Pick<NotificationConfig, 'placement' | 'position'> = {},
): NotificationPlacement {
  const raw = props.placement ?? props.position ?? getNotificationGlobalConfig().placement ?? 'topRight'
  if (raw === 'top') return 'topRight'
  if (raw === 'bottom') return 'bottomRight'
  return raw
}

export function resolveNotificationDuration(duration?: number): number {
  if (duration != null) return duration
  return getNotificationGlobalConfig().duration ?? NOTIFICATION_DEFAULT_DURATION
}

export function resolveNotificationOffset(offset?: number): number {
  if (offset != null) return Number(offset)
  return getNotificationGlobalConfig().offset ?? 16
}

export function resolveNotificationPauseOnHover(
  props: Pick<NotificationConfig, 'pauseOnHover' | 'keepAliveOnHover'>,
): boolean {
  if (props.pauseOnHover != null) return Boolean(props.pauseOnHover)
  if (props.keepAliveOnHover != null) return Boolean(props.keepAliveOnHover)
  return getNotificationGlobalConfig().pauseOnHover !== false
}

export type ResolvedNotificationIcon =
  | { mode: 'none' }
  | { mode: 'default' }
  | { mode: 'custom'; value: unknown }

export function resolveNotificationIcon(
  props: Pick<NotificationConfig, 'icon' | 'showIcon' | 'type' | 'theme' | 'status'>,
): ResolvedNotificationIcon {
  if (props.showIcon === false || props.icon === false) return { mode: 'none' }
  if (props.icon === true) return { mode: 'default' }
  if (props.icon != null) return { mode: 'custom', value: props.icon }
  // 有类型时默认显示图标；无类型时不显示（对齐 Ant 基础通知）
  const type = resolveNotificationType(props)
  return type ? { mode: 'default' } : { mode: 'none' }
}

export function resolveNotificationVariant(
  props: Pick<NotificationConfig, 'variant' | 'plain'> = {},
): NotificationVariant {
  if (props.variant === 'filled' || props.variant === 'plain') return props.variant
  if (props.plain != null) return props.plain ? 'plain' : 'filled'
  const g = getNotificationGlobalConfig()
  if (g.variant === 'filled' || g.variant === 'plain') return g.variant
  if (g.plain != null) return g.plain ? 'plain' : 'filled'
  return 'filled'
}

export function resolveNotificationClassName(
  props: Pick<NotificationConfig, 'className' | 'customClass'>,
): string | undefined {
  return props.className ?? props.customClass
}

export function notificationClassName(
  type?: NotificationType,
  extra?: string,
  variant?: NotificationVariant,
): string {
  const v = variant ?? 'filled'
  return cx('yp-notification', `yp-notification--${v}`, type && `yp-notification--${type}`, extra)
}

export function notificationContainerClassName(
  placement?: NotificationPlacement,
  extra?: string,
): string {
  let p = placement ?? 'topRight'
  if (p === 'top') p = 'topRight'
  if (p === 'bottom') p = 'bottomRight'
  return cx('yp-notification-container', `yp-notification-container--${p}`, extra)
}

export const NOTIFICATION_ICON_PATHS = MESSAGE_ICON_PATHS

export function notificationIconSvg(type?: NotificationType | MessageType): string {
  if (!type) return ''
  return messageIconSvg(type === 'primary' ? 'primary' : type)
}
