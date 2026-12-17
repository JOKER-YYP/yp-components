import { cx } from './common'
import {
  dropdownMenuItemClassName,
  resolveDropdownOptionKey,
  resolveDropdownOptionLabel,
  type DropdownMenuOption,
} from './dropdown'

export type ContextMenuItem = DropdownMenuOption

export interface ContextMenuBaseProps {
  /** 菜单项；也可用 options 别名 */
  items?: ContextMenuItem[]
  options?: ContextMenuItem[]
  /** 受控显示 */
  open?: boolean | null
  visible?: boolean | null
  /** 默认是否打开 */
  defaultOpen?: boolean
  /** 禁用右键触发 */
  disabled?: boolean
  /** 点击菜单项后关闭 @default true */
  hideOnClick?: boolean
  /** 关闭时销毁菜单 DOM @default true */
  destroyOnClose?: boolean
  className?: string
  customClass?: string
}

export function resolveContextMenuItems(
  props: Pick<ContextMenuBaseProps, 'items' | 'options'>,
): ContextMenuItem[] {
  return props.items ?? props.options ?? []
}

export function resolveContextMenuHideOnClick(
  props: Pick<ContextMenuBaseProps, 'hideOnClick'>,
): boolean {
  return props.hideOnClick !== false
}

export function resolveContextMenuDestroyOnClose(
  props: Pick<ContextMenuBaseProps, 'destroyOnClose'>,
): boolean {
  return props.destroyOnClose !== false
}

export function resolveContextMenuControlledOpen(
  props: Pick<ContextMenuBaseProps, 'open' | 'visible'>,
): boolean | undefined {
  if (props.open != null) return Boolean(props.open)
  if (props.visible != null) return Boolean(props.visible)
  return undefined
}

/** 将菜单限制在视口内，避免贴边溢出 */
export function clampContextMenuPosition(
  x: number,
  y: number,
  menuWidth: number,
  menuHeight: number,
  padding = 8,
): { left: number; top: number } {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1024
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768
  const left = Math.min(Math.max(padding, x), Math.max(padding, vw - menuWidth - padding))
  const top = Math.min(Math.max(padding, y), Math.max(padding, vh - menuHeight - padding))
  return { left, top }
}

export function contextMenuClassName(
  options?: { open?: boolean; className?: string },
  extra?: string,
): string {
  return cx(
    'yp-context-menu',
    options?.open && 'yp-context-menu--open',
    options?.className,
    extra,
  )
}

export function contextMenuPanelClassName(extra?: string): string {
  return cx('yp-context-menu__panel', 'yp-overlay-popup', extra)
}

export const contextMenuItemClassName = dropdownMenuItemClassName
export const resolveContextMenuItemKey = resolveDropdownOptionKey
export const resolveContextMenuItemLabel = resolveDropdownOptionLabel
