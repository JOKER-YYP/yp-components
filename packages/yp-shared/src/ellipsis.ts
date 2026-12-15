import { cx } from './common'

/**
 * Ellipsis 文本省略能力并集
 * - 独立组件主对齐 Naive UI NEllipsis
 * - 展开/收起并集 Ant Typography.ellipsis / TDesign
 * - truncated / lineClamp 兼容 Element Plus Text
 * @see https://www.naiveui.com/zh-CN/os-theme/components/ellipsis
 * @see https://ant.design/components/typography
 * @see https://tdesign.tencent.com/vue-next/components/typography
 * @see https://element-plus.org/zh-CN/component/text.html
 */

export type EllipsisExpandTrigger = 'click'

export interface EllipsisBaseProps {
  /** 最大行数；1=单行。别名 lineClamp（Naive/EP） */
  lines?: number
  lineClamp?: number | string
  /** EP Text：是否开启单行截断（与 lines=1 等价开启） */
  truncated?: boolean
  /** 是否显示展开按钮；Ant 亦可 `'collapsible'` */
  expandable?: boolean | 'collapsible'
  /** TD：展开后是否可收起，默认 true */
  collapsible?: boolean
  /** Naive：点击文本本身展开/收起 */
  expandTrigger?: EllipsisExpandTrigger
  /** 受控展开 */
  expanded?: boolean
  defaultExpanded?: boolean
  /** Ant：展开/收起文案；亦可分别用 expandText / collapseText */
  symbol?: string
  expandText?: string
  collapseText?: string
  /** Ant：省略内容后的后缀字符串（非展开按钮） */
  suffix?: string
  /**
   * 溢出时展示 Tooltip；Naive `tooltip` 默认 true。
   * 别名 tooltipOnOverflow（历史 prop）
   */
  tooltip?: boolean
  tooltipOnOverflow?: boolean
  /** Tooltip 自定义文案；默认取纯文本内容 */
  tooltipContent?: string
  /** 限制宽度，便于单行省略 */
  maxWidth?: number | string
  /** 内容（无 slot 时回退；亦作 tooltip 源） */
  content?: string
}

export function resolveEllipsisLines(
  props: Pick<EllipsisBaseProps, 'lines' | 'lineClamp' | 'truncated'>,
): number {
  if (props.lineClamp != null && props.lineClamp !== '') {
    const n = Number(props.lineClamp)
    if (Number.isFinite(n) && n > 0) return Math.floor(n)
  }
  if (props.lines != null) {
    const n = Number(props.lines)
    if (Number.isFinite(n) && n > 0) return Math.floor(n)
  }
  if (props.truncated) return 1
  return 1
}

export function resolveEllipsisTooltipEnabled(
  props: Pick<EllipsisBaseProps, 'tooltip' | 'tooltipOnOverflow'>,
): boolean {
  if (props.tooltip === false || props.tooltipOnOverflow === false) return false
  if (props.tooltip === true || props.tooltipOnOverflow === true) return true
  // 默认开启（对齐 Naive）
  return true
}

export function resolveEllipsisExpandable(
  props: Pick<EllipsisBaseProps, 'expandable' | 'expandTrigger'>,
): boolean {
  if (props.expandTrigger === 'click') return true
  if (props.expandable === 'collapsible') return true
  return Boolean(props.expandable)
}

export function resolveEllipsisCollapsible(
  props: Pick<EllipsisBaseProps, 'collapsible' | 'expandable'>,
): boolean {
  if (props.collapsible === false) return false
  if (props.expandable === 'collapsible') return true
  return true
}

export function resolveEllipsisSymbol(
  props: Pick<
    EllipsisBaseProps,
    'symbol' | 'expandText' | 'collapseText'
  >,
  expanded: boolean,
): string {
  if (expanded) {
    return props.collapseText ?? (props.symbol ? `收起` : '收起')
  }
  return props.expandText ?? props.symbol ?? '展开'
}

export function resolveEllipsisMaxWidth(
  maxWidth?: number | string,
): string | undefined {
  if (maxWidth == null || maxWidth === '') return undefined
  if (typeof maxWidth === 'number') return `${maxWidth}px`
  return String(maxWidth)
}

/** 测量是否发生截断（展开态应视为未截断） */
export function measureEllipsisTruncated(
  el: HTMLElement | null | undefined,
  lines: number,
  expanded: boolean,
): boolean {
  if (!el || expanded) return false
  if (lines > 1) {
    return el.scrollHeight > el.clientHeight + 1
  }
  return el.scrollWidth > el.clientWidth + 1
}

export function ellipsisClassName(
  options?: {
    expanded?: boolean
    multiline?: boolean
    clickable?: boolean
    truncated?: boolean
  },
  extra?: string,
): string {
  return cx(
    'yp-ellipsis',
    options?.expanded && 'yp-ellipsis--expanded',
    options?.multiline && 'yp-ellipsis--multiline',
    options?.clickable && 'yp-ellipsis--cursor-pointer',
    options?.truncated && 'yp-ellipsis--truncated',
    extra,
  )
}
