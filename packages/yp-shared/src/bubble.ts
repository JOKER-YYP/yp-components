import { cx } from './common'

/**
 * Bubble 对话气泡（对齐 Ant Design X Bubble）
 */

export type BubblePlacement = 'start' | 'end'
export type BubbleVariant = 'filled' | 'outlined' | 'shadow' | 'borderless'
export type BubbleShape = 'default' | 'round' | 'corner'

export interface BubbleItemBase {
  key?: string | number
  role?: string
  placement?: BubblePlacement
  content?: string
  loading?: boolean
  typing?: boolean
  variant?: BubbleVariant
  shape?: BubbleShape
  header?: string
  footer?: string
  avatar?: string
}

export interface BubbleBaseProps {
  placement?: BubblePlacement
  /** 角色：user / ai / assistant / system 等，影响默认 placement 与样式 */
  role?: string
  content?: string
  loading?: boolean
  /** 显示打字光标占位 */
  typing?: boolean
  variant?: BubbleVariant
  shape?: BubbleShape
  header?: string
  footer?: string
  /** 头像文案或占位字符 */
  avatar?: string | false
  className?: string
  customClass?: string
}

export interface BubbleListBaseProps {
  items?: BubbleItemBase[]
  /** 自动滚动到底 @default true */
  autoScroll?: boolean
  className?: string
  customClass?: string
}

export function resolveBubblePlacement(
  props: Pick<BubbleBaseProps, 'placement' | 'role'>,
): BubblePlacement {
  if (props.placement === 'start' || props.placement === 'end') return props.placement
  const role = String(props.role || '').toLowerCase()
  if (role === 'user' || role === 'self' || role === 'human') return 'end'
  return 'start'
}

export function resolveBubbleVariant(
  props: Pick<BubbleBaseProps, 'variant'>,
): BubbleVariant {
  const v = props.variant
  if (v === 'outlined' || v === 'shadow' || v === 'borderless' || v === 'filled') {
    return v
  }
  return 'filled'
}

export function resolveBubbleShape(
  props: Pick<BubbleBaseProps, 'shape'>,
): BubbleShape {
  if (props.shape === 'round' || props.shape === 'corner') return props.shape
  return 'default'
}

export function resolveBubbleShowAvatar(
  props: Pick<BubbleBaseProps, 'avatar'>,
): boolean {
  // DeepSeek 默认不显示头像；显式传入字符串（含空串）时才展示
  return props.avatar !== false && props.avatar !== undefined
}

export function bubbleClassName(
  options?: {
    placement?: BubblePlacement
    role?: string
    variant?: BubbleVariant
    shape?: BubbleShape
    loading?: boolean
    typing?: boolean
    className?: string
  },
  extra?: string,
): string {
  const placement = options?.placement === 'end' ? 'end' : 'start'
  const variant = options?.variant || 'filled'
  const shape = options?.shape || 'default'
  const role = options?.role ? String(options.role).toLowerCase() : ''
  return cx(
    'yp-bubble',
    `yp-bubble--${placement}`,
    `yp-bubble--${variant}`,
    `yp-bubble--${shape}`,
    role && `yp-bubble--role-${role}`,
    options?.loading && 'yp-bubble--loading',
    options?.typing && 'yp-bubble--typing',
    options?.className,
    extra,
  )
}

export function bubbleListClassName(
  options?: { className?: string },
  extra?: string,
): string {
  return cx('yp-bubble-list', options?.className, extra)
}
