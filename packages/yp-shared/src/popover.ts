import { cx } from './common'
import type { OverlayPlacement } from './overlay'
import {
  resolveTooltipControlledOpen,
  resolveTooltipDestroyOnHide,
  resolveTooltipEnterDelay,
  resolveTooltipEnterable,
  resolveTooltipLeaveDelay,
  resolveTooltipOffset,
  resolveTooltipOverlayPlacement,
  resolveTooltipShowArrow,
  resolveTooltipTrigger,
  type TooltipPlacement,
  type TooltipTrigger,
} from './tooltip'

/** 与 Tooltip 共用 placement / trigger 别名 */
export type PopoverPlacement = TooltipPlacement
export type PopoverTrigger = TooltipTrigger

/**
 * Popover 配置并集：
 * Element Plus / Ant Design / TDesign / Naive UI 气泡卡片常用能力。
 * 与 Tooltip 差异：title 与 content 分离（标题 + 正文），默认更偏卡片交互。
 */
export interface PopoverBaseProps {
  title?: string
  content?: string
  placement?: PopoverPlacement
  /** 默认 click（卡片常承载操作）；四库亦支持 hover / focus / contextmenu */
  trigger?: PopoverTrigger
  /** 受控：Ant open；EP visible；Naive show */
  open?: boolean | null
  visible?: boolean | null
  show?: boolean | null
  defaultOpen?: boolean
  defaultShow?: boolean
  disabled?: boolean
  mouseEnterDelay?: number
  showAfter?: number
  delay?: number
  mouseLeaveDelay?: number
  hideAfter?: number
  duration?: number
  /** EP / Ant / Naive 箭头 */
  showArrow?: boolean
  arrow?: boolean
  /** EP enterable；Naive keep-alive-on-hover */
  enterable?: boolean
  keepAliveOnHover?: boolean
  /** 与触发器间距，默认 8 */
  offset?: number
  /** EP / Naive 宽度；number 为 px，'trigger' 跟随触发器 */
  width?: number | string
  /** EP popper-class；Ant overlayClassName */
  popperClass?: string
  overlayClassName?: string
  destroyOnHide?: boolean
  destroyTooltipOnHide?: boolean
}

export const resolvePopoverTrigger = resolveTooltipTrigger
export const resolvePopoverOverlayPlacement = resolveTooltipOverlayPlacement
export const resolvePopoverShowArrow = resolveTooltipShowArrow
export const resolvePopoverEnterable = resolveTooltipEnterable
export const resolvePopoverDestroyOnHide = resolveTooltipDestroyOnHide
export const resolvePopoverEnterDelay = resolveTooltipEnterDelay
export const resolvePopoverLeaveDelay = resolveTooltipLeaveDelay
export const resolvePopoverControlledOpen = resolveTooltipControlledOpen
export const resolvePopoverOffset = resolveTooltipOffset

export function resolvePopoverWidth(
  width?: number | string,
): string | undefined {
  if (width == null || width === '') return undefined
  if (typeof width === 'number') return `${width}px`
  if (width === 'trigger') return undefined
  if (/^\d+$/.test(width)) return `${width}px`
  return width
}

export function popoverClassName(
  props: Partial<PopoverBaseProps> & { open?: boolean } = {},
  extra?: string,
): string {
  return cx(
    'yp-popover',
    props.disabled && 'yp-popover--disabled',
    (props.open || resolvePopoverControlledOpen(props)) && 'yp-popover--open',
    extra,
  )
}

export function popoverContentClassName(
  placement?: PopoverPlacement,
  extra?: string,
): string {
  const overlay: OverlayPlacement = resolvePopoverOverlayPlacement(placement)
  return cx(
    'yp-popover__content',
    `yp-popover__content--${overlay}`,
    placement && placement !== overlay && `yp-popover__content--align-${placement}`,
    extra,
  )
}
