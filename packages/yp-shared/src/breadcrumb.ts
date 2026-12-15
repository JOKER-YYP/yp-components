import { cx } from './common'
import { isMenuSvgIcon } from './menu-icons'

/**
 * Breadcrumb 能力并集（视觉主对齐 TDesign）
 * - TD：options / separator / maxItemWidth / maxItems / itemsBefore·AfterCollapse / ellipsis
 * - Ant：items / separator / title·href·onClick
 * - EP：separator / separator-icon / to·replace
 * - Naive：separator
 */

export interface BreadcrumbItemBase {
  key?: string
  /** Ant title；TD content；别名 label */
  title?: string
  content?: string
  label?: string
  href?: string
  /** EP/TD 路由目标；无 router 时字符串当作 href */
  to?: string | Record<string, unknown>
  replace?: boolean
  target?: '_blank' | '_self' | '_parent' | '_top' | string
  disabled?: boolean
  /** 前置图标：文本或内联 SVG（同 Menu） */
  icon?: string
  /** 单项最大宽度，优先于 Breadcrumb.maxItemWidth */
  maxWidth?: string | number
  onClick?: (e: MouseEvent) => void
}

export interface BreadcrumbBaseProps {
  items?: BreadcrumbItemBase[]
  /** TD options，与 items 等价 */
  options?: BreadcrumbItemBase[]
  separator?: string
  /** EP separator-icon；有值时覆盖 separator 文本 */
  separatorIcon?: string
  /** TD 单项默认最大宽度 */
  maxItemWidth?: string | number
  /** TD：超过后中间省略 */
  maxItems?: number
  itemsBeforeCollapse?: number
  itemsAfterCollapse?: number
}

export type BreadcrumbDisplayKind = 'item' | 'ellipsis'

export interface BreadcrumbDisplayNode {
  kind: BreadcrumbDisplayKind
  item?: BreadcrumbItemBase
  /** 原始 items 下标；ellipsis 为 -1 */
  index: number
  /** 被折叠的原始项（仅 ellipsis） */
  hiddenItems?: BreadcrumbItemBase[]
  isLast: boolean
}

export function resolveBreadcrumbItems(
  props: Pick<BreadcrumbBaseProps, 'items' | 'options'>,
): BreadcrumbItemBase[] {
  if (props.items != null) return props.items
  if (props.options != null) return props.options
  return []
}

export function resolveBreadcrumbItemTitle(item: BreadcrumbItemBase): string {
  return String(item.title ?? item.content ?? item.label ?? '')
}

export function resolveBreadcrumbItemHref(
  item: BreadcrumbItemBase,
): string | undefined {
  if (item.href) return item.href
  if (typeof item.to === 'string') return item.to
  if (item.to && typeof item.to === 'object') {
    const path = (item.to as { path?: string }).path
    if (path) return path
  }
  return undefined
}

export function toBreadcrumbCssSize(
  value: string | number | undefined,
): string | undefined {
  if (value == null || value === '') return undefined
  if (typeof value === 'number') return `${value}px`
  return String(value)
}

export function resolveBreadcrumbItemMaxWidth(
  item: BreadcrumbItemBase,
  maxItemWidth?: string | number,
): string | undefined {
  return (
    toBreadcrumbCssSize(item.maxWidth) ?? toBreadcrumbCssSize(maxItemWidth)
  )
}

/**
 * TD 省略：超 maxItems 时保留头尾，中间折叠为 ellipsis
 * 默认 before=1 / after=1
 */
export function buildBreadcrumbDisplayNodes(
  items: BreadcrumbItemBase[],
  maxItems?: number,
  itemsBeforeCollapse = 1,
  itemsAfterCollapse = 1,
  expanded = false,
): BreadcrumbDisplayNode[] {
  const total = items.length
  if (!total) return []

  const needCollapse =
    !expanded &&
    maxItems != null &&
    maxItems > 0 &&
    total > maxItems &&
    itemsBeforeCollapse + itemsAfterCollapse < total

  if (!needCollapse) {
    return items.map((item, index) => ({
      kind: 'item' as const,
      item,
      index,
      isLast: index === total - 1,
    }))
  }

  const before = Math.max(0, itemsBeforeCollapse)
  const after = Math.max(0, itemsAfterCollapse)
  const head = items.slice(0, before)
  const tail = items.slice(total - after)
  const hidden = items.slice(before, total - after)

  const nodes: BreadcrumbDisplayNode[] = []
  head.forEach((item, i) => {
    nodes.push({ kind: 'item', item, index: i, isLast: false })
  })
  nodes.push({
    kind: 'ellipsis',
    index: -1,
    hiddenItems: hidden,
    isLast: false,
  })
  tail.forEach((item, i) => {
    const index = total - after + i
    nodes.push({
      kind: 'item',
      item,
      index,
      isLast: index === total - 1,
    })
  })
  return nodes
}

export function isBreadcrumbSvgIcon(icon?: string): boolean {
  return isMenuSvgIcon(icon)
}

export function breadcrumbClassName(extra?: string): string {
  return cx('yp-breadcrumb', extra)
}

export function breadcrumbItemClassName(
  last?: boolean,
  disabled?: boolean,
  link?: boolean,
): string {
  return cx(
    'yp-breadcrumb__item',
    last && 'yp-breadcrumb__item--last',
    disabled && 'yp-breadcrumb__item--disabled',
    link && 'yp-breadcrumb__item--link',
  )
}

export function breadcrumbSepClassName(extra?: string): string {
  return cx('yp-breadcrumb__sep', extra)
}

export function breadcrumbEllipsisClassName(extra?: string): string {
  return cx('yp-breadcrumb__ellipsis', extra)
}
