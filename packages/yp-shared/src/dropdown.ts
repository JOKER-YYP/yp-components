import { cx } from './common'
import type { OverlayPlacement } from './overlay'
import {
  resolveTooltipControlledOpen,
  resolveTooltipEnterable,
  resolveTooltipOffset,
  resolveTooltipOverlayPlacement,
  resolveTooltipShowArrow,
  resolveTooltipTrigger,
  type TooltipPlacement,
  type TooltipTrigger,
} from './tooltip'

export type DropdownPlacement = TooltipPlacement
export type DropdownTrigger = TooltipTrigger
/** TD item theme；Ant/EP danger */
export type DropdownItemTheme = 'default' | 'success' | 'warning' | 'error' | 'danger'

export interface DropdownMenuOption {
  /** 展示文案；TD content 别名见 resolve */
  label?: string
  content?: string
  text?: string
  key?: string | number
  value?: string | number
  disabled?: boolean
  /** EP divided；TD divider */
  divided?: boolean
  divider?: boolean
  /** Ant/EP danger；TD theme */
  danger?: boolean
  theme?: DropdownItemTheme
  type?: 'default' | 'primary' | 'success' | 'warning' | 'info' | 'danger' | 'error'
}

/**
 * Dropdown 配置并集：
 * Element Plus / Ant Design / TDesign / Naive UI 下拉菜单常用能力。
 */
export interface DropdownBaseProps {
  /** 菜单项；Ant items 别名 */
  options?: DropdownMenuOption[]
  items?: DropdownMenuOption[]
  trigger?: DropdownTrigger
  placement?: DropdownPlacement
  open?: boolean | null
  visible?: boolean | null
  show?: boolean | null
  defaultOpen?: boolean
  defaultShow?: boolean
  disabled?: boolean
  /** EP hide-on-click；TD hideAfterItemClick */
  hideOnClick?: boolean
  hideAfterItemClick?: boolean
  /** EP show-timeout；Ant mouseEnterDelay；Naive delay */
  showTimeout?: number
  mouseEnterDelay?: number
  delay?: number
  /** EP hide-timeout；Ant mouseLeaveDelay；Naive duration */
  hideTimeout?: number
  mouseLeaveDelay?: number
  duration?: number
  /** EP enterable；hover 时可移入菜单 */
  enterable?: boolean
  keepAliveOnHover?: boolean
  offset?: number
  /** EP / TD max-height */
  maxHeight?: number | string
  showArrow?: boolean
  arrow?: boolean
  popperClass?: string
  overlayClassName?: string
  destroyOnHide?: boolean
  destroyPopupOnHide?: boolean
  destroyOnHidden?: boolean
}

export function resolveDropdownOptionLabel(option: DropdownMenuOption): string {
  if (option.label != null && option.label !== '') return String(option.label)
  if (option.content != null && option.content !== '') return String(option.content)
  if (option.text != null && option.text !== '') return String(option.text)
  return ''
}

export function resolveDropdownOptionKey(
  option: DropdownMenuOption,
  index = 0,
): string | number {
  if (option.key != null) return option.key
  if (option.value != null) return option.value
  return index
}

export function resolveDropdownOptionDivided(option: DropdownMenuOption): boolean {
  return Boolean(option.divided ?? option.divider)
}

export function resolveDropdownOptionTheme(
  option: DropdownMenuOption,
): DropdownItemTheme {
  if (option.danger || option.type === 'danger' || option.type === 'error') return 'danger'
  if (option.theme) return option.theme === 'error' ? 'danger' : option.theme
  if (option.type === 'warning') return 'warning'
  if (option.type === 'success') return 'success'
  return 'default'
}

export function resolveDropdownOptions(
  props: Pick<DropdownBaseProps, 'options' | 'items'>,
): DropdownMenuOption[] {
  return props.options ?? props.items ?? []
}

export function resolveDropdownHideOnClick(
  props: Pick<DropdownBaseProps, 'hideOnClick' | 'hideAfterItemClick'>,
): boolean {
  if (props.hideOnClick != null) return Boolean(props.hideOnClick)
  if (props.hideAfterItemClick != null) return Boolean(props.hideAfterItemClick)
  return true
}

/** hover 显示延迟：EP show-timeout 默认 150 */
export function resolveDropdownEnterDelay(
  props: Pick<DropdownBaseProps, 'showTimeout' | 'mouseEnterDelay' | 'delay'>,
): number {
  const raw = props.showTimeout ?? props.mouseEnterDelay ?? props.delay
  if (raw == null) return 150
  if (raw > 0 && raw < 10) return Math.round(raw * 1000)
  return Math.max(0, raw)
}

export function resolveDropdownLeaveDelay(
  props: Pick<DropdownBaseProps, 'hideTimeout' | 'mouseLeaveDelay' | 'duration'>,
): number {
  const raw = props.hideTimeout ?? props.mouseLeaveDelay ?? props.duration
  if (raw == null) return 150
  if (raw > 0 && raw < 10) return Math.round(raw * 1000)
  return Math.max(0, raw)
}

export function resolveDropdownMaxHeight(
  maxHeight?: number | string,
): string | undefined {
  if (maxHeight == null || maxHeight === '') return undefined
  if (typeof maxHeight === 'number') return `${maxHeight}px`
  if (/^\d+$/.test(maxHeight)) return `${maxHeight}px`
  return maxHeight
}

export function resolveDropdownDestroyOnHide(
  props: Pick<
    DropdownBaseProps,
    'destroyOnHide' | 'destroyPopupOnHide' | 'destroyOnHidden'
  >,
): boolean {
  return Boolean(
    props.destroyOnHide ?? props.destroyPopupOnHide ?? props.destroyOnHidden,
  )
}

export const resolveDropdownTrigger = resolveTooltipTrigger
export const resolveDropdownOverlayPlacement = resolveTooltipOverlayPlacement
export const resolveDropdownControlledOpen = resolveTooltipControlledOpen
export const resolveDropdownShowArrow = resolveTooltipShowArrow
export const resolveDropdownEnterable = resolveTooltipEnterable
export const resolveDropdownOffset = resolveTooltipOffset

export function dropdownClassName(
  props: Partial<DropdownBaseProps> & { open?: boolean } = {},
  extra?: string,
): string {
  return cx(
    'yp-dropdown',
    props.disabled && 'yp-dropdown--disabled',
    (props.open || resolveDropdownControlledOpen(props)) && 'yp-dropdown--open',
    extra,
  )
}

export function dropdownPanelClassName(
  placement?: DropdownPlacement,
  extra?: string,
): string {
  const overlay: OverlayPlacement = resolveDropdownOverlayPlacement(placement ?? 'bottom')
  return cx(
    'yp-dropdown__menu',
    `yp-dropdown__menu--${overlay}`,
    placement && placement !== overlay && `yp-dropdown__menu--align-${placement}`,
    extra,
  )
}

export function dropdownMenuItemClassName(
  option: DropdownMenuOption,
  extra?: string,
): string {
  const theme = resolveDropdownOptionTheme(option)
  return cx(
    'yp-dropdown__item',
    option.disabled && 'yp-dropdown__item--disabled',
    resolveDropdownOptionDivided(option) && 'yp-dropdown__item--divided',
    theme !== 'default' && `yp-dropdown__item--${theme}`,
    extra,
  )
}
