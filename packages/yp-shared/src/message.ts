import { cx } from './common'

/** 内部渲染类型 */
export type MessageType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'loading'
/** 输入别名：error→danger；TD question→info */
export type MessageTypeInput = MessageType | 'error' | 'question' | 'default'
export type MessagePlacement =
  | 'top'
  | 'topLeft'
  | 'topRight'
  | 'bottom'
  | 'bottomLeft'
  | 'bottomRight'
  | 'center'

/**
 * Message 配置并集：
 * Element Plus Message / Ant Design message / TDesign Message / Naive UI message
 */
export interface MessageConfig {
  /** 内容；EP 亦用 message */
  content?: string
  message?: string
  type?: MessageTypeInput
  /** TD theme */
  theme?: MessageTypeInput
  /** 部分库 status */
  status?: MessageTypeInput
  /** 自动关闭 ms；0 不关闭。默认 3000（EP/TD/Naive）；Ant 文档为秒，本库统一毫秒 */
  duration?: number
  key?: string | number
  /** 是否显示关闭按钮：EP showClose / Naive closable / TD closeBtn */
  closable?: boolean
  showClose?: boolean
  closeBtn?: boolean
  placement?: MessagePlacement
  /** 距视口边缘偏移（px） */
  offset?: number
  /** Ant top：等价 offset（顶部场景） */
  top?: number
  className?: string
  customClass?: string
  /** Ant pauseOnHover / Naive keepAliveOnHover */
  pauseOnHover?: boolean
  keepAliveOnHover?: boolean
  /**
   * 图标：
   * - true / 省略：按 type 使用内置 SVG
   * - false：不显示
   * - string：自定义文字/emoji
   * - 其他：框架节点（Vue VNode / ReactNode / 组件）
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: boolean | string | any
  showIcon?: boolean
  /**
   * 外观：filled 浅色底（默认，对齐 Ant/EP/TD/Naive）；
   * plain 白底描边（EP plain）
   */
  variant?: MessageVariant
  /** EP plain：等价 variant="plain" */
  plain?: boolean
  onClose?: () => void
  style?: Record<string, string | number>
  zIndex?: number
}

/** filled=浅色填充（默认）；plain=白底描边 */
export type MessageVariant = 'filled' | 'plain'

export interface MessageGlobalConfig {
  duration?: number
  maxCount?: number
  placement?: MessagePlacement
  offset?: number
  top?: number
  pauseOnHover?: boolean
  /** 全局默认外观 */
  variant?: MessageVariant
  plain?: boolean
}

export const MESSAGE_DEFAULT_DURATION = 3000

let globalMessageConfig: MessageGlobalConfig = {
  duration: MESSAGE_DEFAULT_DURATION,
  placement: 'top',
  offset: 16,
  pauseOnHover: true,
}

export function getMessageGlobalConfig(): MessageGlobalConfig {
  return { ...globalMessageConfig }
}

export function setMessageGlobalConfig(config: MessageGlobalConfig): void {
  globalMessageConfig = { ...globalMessageConfig, ...config }
}

export function resolveMessageType(
  props: Pick<MessageConfig, 'type' | 'theme' | 'status'>,
): MessageType {
  const raw = props.type ?? props.theme ?? props.status ?? 'info'
  if (raw === 'error') return 'danger'
  if (raw === 'question' || raw === 'default') return 'info'
  if (
    raw === 'primary' ||
    raw === 'success' ||
    raw === 'warning' ||
    raw === 'danger' ||
    raw === 'info' ||
    raw === 'loading'
  ) {
    return raw
  }
  return 'info'
}

export function resolveMessageContent(props: Pick<MessageConfig, 'content' | 'message'>): string {
  return props.content ?? props.message ?? ''
}

export function resolveMessageClosable(
  props: Pick<MessageConfig, 'closable' | 'showClose' | 'closeBtn'>,
): boolean {
  if (props.closable != null) return Boolean(props.closable)
  if (props.showClose != null) return Boolean(props.showClose)
  if (props.closeBtn != null) return Boolean(props.closeBtn)
  return false
}

export function resolveMessagePlacement(
  placement?: MessagePlacement,
  fallback?: MessagePlacement,
): MessagePlacement {
  return placement ?? fallback ?? getMessageGlobalConfig().placement ?? 'top'
}

export function resolveMessageDuration(duration?: number): number {
  if (duration != null) return duration
  return getMessageGlobalConfig().duration ?? MESSAGE_DEFAULT_DURATION
}

export function resolveMessageOffset(
  props: Pick<MessageConfig, 'offset' | 'top'>,
): number {
  if (props.offset != null) return Number(props.offset)
  if (props.top != null) return Number(props.top)
  const g = getMessageGlobalConfig()
  return g.offset ?? g.top ?? 16
}

export function resolveMessagePauseOnHover(
  props: Pick<MessageConfig, 'pauseOnHover' | 'keepAliveOnHover'>,
): boolean {
  if (props.pauseOnHover != null) return Boolean(props.pauseOnHover)
  if (props.keepAliveOnHover != null) return Boolean(props.keepAliveOnHover)
  return getMessageGlobalConfig().pauseOnHover !== false
}

export type ResolvedMessageIcon =
  | { mode: 'none' }
  | { mode: 'default' }
  | { mode: 'custom'; value: unknown }

export function resolveMessageIcon(
  props: Pick<MessageConfig, 'icon' | 'showIcon'>,
): ResolvedMessageIcon {
  if (props.showIcon === false || props.icon === false) return { mode: 'none' }
  if (props.icon === true || props.icon == null) return { mode: 'default' }
  return { mode: 'custom', value: props.icon }
}

/** @deprecated 使用 resolveMessageIcon */
export function resolveMessageShowIcon(
  props: Pick<MessageConfig, 'icon' | 'showIcon'>,
): boolean {
  return resolveMessageIcon(props).mode !== 'none'
}

export function resolveMessageVariant(
  props: Pick<MessageConfig, 'variant' | 'plain'> = {},
): MessageVariant {
  if (props.variant === 'filled' || props.variant === 'plain') return props.variant
  if (props.plain != null) return props.plain ? 'plain' : 'filled'
  const g = getMessageGlobalConfig()
  if (g.variant === 'filled' || g.variant === 'plain') return g.variant
  if (g.plain != null) return g.plain ? 'plain' : 'filled'
  return 'filled'
}

export function resolveMessageClassName(
  props: Pick<MessageConfig, 'className' | 'customClass'>,
): string | undefined {
  return props.className ?? props.customClass
}

/** 快捷方法参数归一：支持 string 或完整 config 对象（Ant 风格） */
export function normalizeMessageArgs(
  contentOrConfig: string | MessageConfig,
  config?: Omit<MessageConfig, 'content' | 'message'>,
): MessageConfig {
  if (contentOrConfig != null && typeof contentOrConfig === 'object') {
    return { ...contentOrConfig, ...config }
  }
  return { ...config, content: String(contentOrConfig ?? '') }
}

export function messageClassName(
  type?: MessageType,
  extra?: string,
  variant?: MessageVariant,
): string {
  const v = variant ?? 'filled'
  return cx(
    'yp-message',
    `yp-message--${v}`,
    type && `yp-message--${type}`,
    extra,
  )
}

export function messageContainerClassName(placement?: MessagePlacement, extra?: string): string {
  const p = placement ?? 'top'
  return cx('yp-message-container', `yp-message-container--${p}`, extra)
}

export function messageIconText(type?: MessageType): string {
  if (type === 'success') return '✓'
  if (type === 'warning') return '!'
  if (type === 'danger') return '×'
  if (type === 'loading') return ''
  if (type === 'primary') return '●'
  return 'i'
}

/** 内置图标 path（viewBox 0 0 16 16，实心圆 + 符号，对齐 Ant/EP） */
export const MESSAGE_ICON_PATHS: Record<Exclude<MessageType, 'loading'>, string> = {
  info:
    'M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm0 6.5a.75.75 0 0 0-.75.75v4.5a.75.75 0 0 0 1.5 0v-4.5A.75.75 0 0 0 8 6.5zM8 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
  success:
    'M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm3.78 5.97a.75.75 0 0 0-1.06-1.06L7.25 8.38 5.78 6.91a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l4-4z',
  warning:
    'M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm0 3.5a.75.75 0 0 0-.75.75v4.5a.75.75 0 0 0 1.5 0v-4.5A.75.75 0 0 0 8 3.5zM8 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
  danger:
    'M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm2.78 4.97a.75.75 0 0 0-1.06 0L8 6.69 6.28 4.97a.75.75 0 1 0-1.06 1.06L6.94 7.75 5.22 9.47a.75.75 0 1 0 1.06 1.06L8 8.81l1.72 1.72a.75.75 0 1 0 1.06-1.06L9.06 7.75l1.72-1.72a.75.75 0 0 0 0-1.06z',
  primary:
    'M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm0 6.5a.75.75 0 0 0-.75.75v4.5a.75.75 0 0 0 1.5 0v-4.5A.75.75 0 0 0 8 6.5zM8 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
}

export function messageIconSvg(type?: MessageType): string {
  if (!type || type === 'loading') return ''
  const d = MESSAGE_ICON_PATHS[type] ?? MESSAGE_ICON_PATHS.info
  return `<svg class="yp-message__svg" viewBox="0 0 16 16" width="1em" height="1em" focusable="false" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`
}
