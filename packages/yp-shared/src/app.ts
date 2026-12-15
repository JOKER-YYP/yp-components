import { cx } from './common'
import {
  type MessageGlobalConfig,
  type MessagePlacement,
  setMessageGlobalConfig,
} from './message'
import {
  type NotificationGlobalConfig,
  type NotificationPlacement,
  setNotificationGlobalConfig,
} from './notification'

/**
 * App 应用根节点能力并集
 * - 主对齐 Ant Design App：component / message / notification / modal /
 *   useApp() 提供上下文静态方法；`.yp-app` 重置样式
 * - Element Plus ConfigProvider.message：max / duration / placement / offset…
 * - TDesign / Naive：反馈能力通常由 ConfigProvider + Provider 组合提供；
 *   App 内聚合 Message / Notification 配置，并可包裹 LoadingBarProvider
 *
 * @see https://ant.design/components/app-cn
 * @see https://element-plus.org/zh-CN/component/config-provider
 */

export type AppComponentTag = string | false

/** Ant MessageConfig + EP message 全局项 */
export interface AppMessageConfig extends MessageGlobalConfig {
  /** EP：可同时显示的最大数量 → maxCount */
  max?: number
  /** EP plain → variant plain */
  plain?: boolean
  showClose?: boolean
}

/** Ant NotificationConfig */
export interface AppNotificationConfig extends NotificationGlobalConfig {
  /** 部分库用 position 别名 */
  position?: NotificationPlacement
}

export interface AppModalConfig {
  /** 预留：确认框默认宽度等 */
  width?: number | string
  centered?: boolean
  okText?: string
  cancelText?: string
  maskClosable?: boolean
}

export interface AppBaseProps {
  /**
   * 渲染根元素；false 不创建 DOM（Ant component）
   * @default 'div'
   */
  component?: AppComponentTag
  /** 附加到根节点的 class（历史 API） */
  rootClass?: string
  /** Ant rootClassName */
  rootClassName?: string
  /** App 内 Message 全局配置（Ant / EP） */
  message?: AppMessageConfig
  /** App 内 Notification 全局配置（Ant） */
  notification?: AppNotificationConfig
  /** App 内 Modal 默认配置（Ant 预留） */
  modal?: AppModalConfig
}

export const APP_INJECTION_KEY = 'yp-app'

export function resolveAppComponent(
  props: Pick<AppBaseProps, 'component'>,
): string | false {
  if (props.component === false) return false
  if (typeof props.component === 'string' && props.component) {
    return props.component
  }
  return 'div'
}

export function resolveAppMessageConfig(
  config?: AppMessageConfig,
): MessageGlobalConfig | undefined {
  if (!config) return undefined
  const { max, maxCount, plain, variant, placement, ...rest } = config
  const next: MessageGlobalConfig = { ...rest }
  if (maxCount != null || max != null) next.maxCount = maxCount ?? max
  if (variant != null) next.variant = variant
  else if (plain === true) next.variant = 'plain'
  if (placement != null) next.placement = placement as MessagePlacement
  return next
}

export function resolveAppNotificationConfig(
  config?: AppNotificationConfig,
): NotificationGlobalConfig | undefined {
  if (!config) return undefined
  const { position, placement, ...rest } = config
  return {
    ...rest,
    placement: placement ?? position,
  }
}

/** 应用 App 级 message / notification 配置到全局 */
export function applyAppFeedbackConfig(
  props: Pick<AppBaseProps, 'message' | 'notification'>,
): void {
  const msg = resolveAppMessageConfig(props.message)
  if (msg) setMessageGlobalConfig(msg)
  const ntf = resolveAppNotificationConfig(props.notification)
  if (ntf) setNotificationGlobalConfig(ntf)
}

export function appClassName(
  props: AppBaseProps = {},
  extra?: string,
): string {
  return cx(
    'yp-app',
    props.rootClass,
    props.rootClassName,
    extra,
  )
}
