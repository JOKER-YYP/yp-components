import { cx } from './common'
import type { OverlayPlacement } from './overlay'
import {
  resolvePopoverControlledOpen,
  resolvePopoverDestroyOnHide,
  resolvePopoverOffset,
  resolvePopoverOverlayPlacement,
  resolvePopoverShowArrow,
  resolvePopoverWidth,
  type PopoverPlacement,
  type PopoverTrigger,
} from './popover'

export type PopconfirmPlacement = PopoverPlacement
export type PopconfirmTrigger = PopoverTrigger
/** TD theme；影响确认按钮强调色 */
export type PopconfirmTheme = 'default' | 'warning' | 'danger'

/**
 * Popconfirm 配置并集：
 * Element Plus / Ant Design / TDesign / Naive UI 气泡确认常用能力。
 */
export interface PopconfirmBaseProps {
  /** Ant / EP title；TD content 别名见 resolve */
  title?: string
  /** TD content（别名 title） */
  content?: string
  /** Ant description */
  description?: string
  /** Ant okText；EP confirm-button-text；Naive positive-text */
  okText?: string | null
  confirmButtonText?: string | null
  positiveText?: string | null
  /** Ant cancelText；EP cancel-button-text；Naive negative-text */
  cancelText?: string | null
  cancelButtonText?: string | null
  negativeText?: string | null
  /** Ant showCancel；false 时隐藏取消按钮 */
  showCancel?: boolean
  /** Ant okType；EP confirm-button-type */
  okType?: string
  confirmButtonType?: string
  /** TD theme */
  theme?: PopconfirmTheme
  placement?: PopconfirmPlacement
  /** 默认 click */
  trigger?: PopconfirmTrigger
  open?: boolean | null
  visible?: boolean | null
  show?: boolean | null
  defaultOpen?: boolean
  defaultShow?: boolean
  /** Ant：禁用时点击触发器不弹出 */
  disabled?: boolean
  /** EP hide-icon 取反；Naive show-icon */
  showIcon?: boolean
  hideIcon?: boolean
  showArrow?: boolean
  arrow?: boolean
  offset?: number
  width?: number | string
  popperClass?: string
  overlayClassName?: string
  destroyOnHide?: boolean
  destroyTooltipOnHide?: boolean
}

export function resolvePopconfirmTitle(
  props: Pick<PopconfirmBaseProps, 'title' | 'content'>,
): string {
  if (props.title != null && props.title !== '') return String(props.title)
  if (props.content != null && props.content !== '') return String(props.content)
  return ''
}

export function resolvePopconfirmOkText(
  props: Pick<PopconfirmBaseProps, 'okText' | 'confirmButtonText' | 'positiveText'>,
): string | null {
  if (props.okText !== undefined) return props.okText
  if (props.confirmButtonText !== undefined) return props.confirmButtonText
  if (props.positiveText !== undefined) return props.positiveText
  return '确定'
}

export function resolvePopconfirmCancelText(
  props: Pick<PopconfirmBaseProps, 'cancelText' | 'cancelButtonText' | 'negativeText'>,
): string | null {
  if (props.cancelText !== undefined) return props.cancelText
  if (props.cancelButtonText !== undefined) return props.cancelButtonText
  if (props.negativeText !== undefined) return props.negativeText
  return '取消'
}

export function resolvePopconfirmShowCancel(
  props: Pick<
    PopconfirmBaseProps,
    'showCancel' | 'cancelText' | 'cancelButtonText' | 'negativeText'
  >,
): boolean {
  if (props.showCancel != null) return Boolean(props.showCancel)
  const text = resolvePopconfirmCancelText(props)
  return text != null
}

export function resolvePopconfirmShowIcon(
  props: Pick<PopconfirmBaseProps, 'showIcon' | 'hideIcon'>,
): boolean {
  if (props.showIcon != null) return Boolean(props.showIcon)
  if (props.hideIcon != null) return !props.hideIcon
  return true
}

export function resolvePopconfirmOkType(
  props: Pick<PopconfirmBaseProps, 'okType' | 'confirmButtonType' | 'theme'>,
): string {
  if (props.okType) return props.okType
  if (props.confirmButtonType) return props.confirmButtonType
  if (props.theme === 'danger') return 'danger'
  if (props.theme === 'warning') return 'warning'
  return 'primary'
}

export const resolvePopconfirmControlledOpen = resolvePopoverControlledOpen
export const resolvePopconfirmOverlayPlacement = resolvePopoverOverlayPlacement
export const resolvePopconfirmShowArrow = resolvePopoverShowArrow
export const resolvePopconfirmDestroyOnHide = resolvePopoverDestroyOnHide
export const resolvePopconfirmOffset = resolvePopoverOffset
export const resolvePopconfirmWidth = resolvePopoverWidth

export function popconfirmClassName(
  props: Partial<PopconfirmBaseProps> & { open?: boolean } = {},
  extra?: string,
): string {
  return cx(
    'yp-popconfirm',
    props.theme && `yp-popconfirm--${props.theme}`,
    props.disabled && 'yp-popconfirm--disabled',
    (props.open || resolvePopconfirmControlledOpen(props)) && 'yp-popconfirm--open',
    extra,
  )
}

export function popconfirmContentClassName(
  placement?: PopconfirmPlacement,
  extra?: string,
  theme: PopconfirmTheme = 'default',
): string {
  const overlay: OverlayPlacement = resolvePopconfirmOverlayPlacement(placement)
  return cx(
    'yp-popconfirm__content',
    `yp-popconfirm__content--${overlay}`,
    `yp-popconfirm__content--${theme}`,
    placement && placement !== overlay && `yp-popconfirm__content--align-${placement}`,
    extra,
  )
}
