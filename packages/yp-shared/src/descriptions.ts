import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Descriptions 能力并集（视觉主对齐 TDesign）
 * - TD：title / items / column(响应式) / layout / itemLayout / bordered / colon / size / tableLayout / labelStyle / contentStyle / content
 * - Ant：title / extra / bordered / column(响应式) / size / layout / colon / items / labelStyle / contentStyle
 * - EP：title / extra / border / column / direction / size / colon / label-align / DescriptionsItem span/rowspan
 * - Naive：title / column / label-placement / separator / label-align / bordered / size
 */

export type DescriptionsLayout = 'horizontal' | 'vertical'
export type DescriptionsLabelPlacement = 'left' | 'top'
export type DescriptionsLabelAlign = 'left' | 'right' | 'center'
export type DescriptionsTableLayout = 'fixed' | 'auto'
export type DescriptionsSize = ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default'

export type DescriptionsStyleValue =
  | Record<string, string | number>
  | string
  | null
  | undefined

export interface DescriptionsColumnResponsive {
  xs?: number
  sm?: number
  md?: number
  lg?: number
  xl?: number
  xxl?: number
}

export type DescriptionsColumn = number | DescriptionsColumnResponsive

export interface DescriptionItemBase {
  /** 标签文案 */
  label?: string
  /** YP / 通用 value；TD/Ant 亦用 content */
  value?: string | number | boolean | null
  /** TD/Ant content，优先于 value */
  content?: string | number | boolean | null
  span?: number
  /** EP rowspan（table 行合并；实现侧可选支持） */
  rowspan?: number
  labelStyle?: DescriptionsStyleValue
  contentStyle?: DescriptionsStyleValue
  labelClassName?: string
  contentClassName?: string
  className?: string
  labelAlign?: DescriptionsLabelAlign
  /** EP align — 内容对齐 */
  align?: DescriptionsLabelAlign
}

export interface DescriptionsBaseProps {
  title?: string
  /** Ant/EP 标题区右侧 */
  extra?: string
  column?: DescriptionsColumn
  items?: DescriptionItemBase[]
  bordered?: boolean
  /** EP border 别名 */
  border?: boolean
  /** 无边框（优先于 bordered） */
  borderless?: boolean
  size?: DescriptionsSize
  /** TD/Ant layout */
  layout?: DescriptionsLayout
  /** EP direction → layout */
  direction?: DescriptionsLayout
  /** Naive label-placement：left≈horizontal，top≈vertical */
  labelPlacement?: DescriptionsLabelPlacement
  /** TD itemLayout：单元格内 label/content 排列 */
  itemLayout?: DescriptionsLayout
  /** TD/Ant/EP，默认 true */
  colon?: boolean
  /** Naive separator；colon===false 时不显示 */
  separator?: string
  tableLayout?: DescriptionsTableLayout
  labelStyle?: DescriptionsStyleValue
  contentStyle?: DescriptionsStyleValue
  labelClassName?: string
  contentClassName?: string
  labelAlign?: DescriptionsLabelAlign
  /** 空内容占位；默认 '—'（兼容既有行为） */
  contentEmptyPlaceholder?: string
  /** 拼写兼容 */
  contentEmptyPlaceHolder?: string
}

export interface DescriptionsResolvedItem extends DescriptionItemBase {
  label: string
  displayValue: string
  span: number
  rowspan: number
}

const BREAKPOINTS: Array<{ key: keyof DescriptionsColumnResponsive; min: number }> = [
  { key: 'xxl', min: 1600 },
  { key: 'xl', min: 1200 },
  { key: 'lg', min: 992 },
  { key: 'md', min: 768 },
  { key: 'sm', min: 576 },
  { key: 'xs', min: 0 },
]

export function resolveDescriptionsBordered(
  props: Pick<DescriptionsBaseProps, 'bordered' | 'border' | 'borderless'>,
): boolean {
  if (props.borderless === true) return false
  if (props.bordered != null) return Boolean(props.bordered)
  if (props.border != null) return Boolean(props.border)
  return false
}

export function resolveDescriptionsLayout(
  props: Pick<
    DescriptionsBaseProps,
    'layout' | 'direction' | 'labelPlacement'
  >,
): DescriptionsLayout {
  if (props.layout === 'vertical' || props.layout === 'horizontal') {
    return props.layout
  }
  if (props.direction === 'vertical' || props.direction === 'horizontal') {
    return props.direction
  }
  if (props.labelPlacement === 'top') return 'vertical'
  if (props.labelPlacement === 'left') return 'horizontal'
  return 'horizontal'
}

export function resolveDescriptionsItemLayout(
  props: Pick<DescriptionsBaseProps, 'itemLayout'>,
  layout: DescriptionsLayout,
): DescriptionsLayout {
  if (props.itemLayout === 'vertical' || props.itemLayout === 'horizontal') {
    return props.itemLayout
  }
  return layout
}

export function resolveDescriptionsColon(
  props: Pick<DescriptionsBaseProps, 'colon' | 'separator'>,
): { show: boolean; text: string } {
  if (props.colon === false) return { show: false, text: '' }
  const text = props.separator != null ? String(props.separator) : ':'
  // colon 默认 true（TD/Ant/EP）；未传 separator 时用 ':'
  return { show: true, text }
}

export function resolveDescriptionsEmptyPlaceholder(
  props: Pick<
    DescriptionsBaseProps,
    'contentEmptyPlaceholder' | 'contentEmptyPlaceHolder'
  >,
): string {
  if (props.contentEmptyPlaceholder != null) {
    return String(props.contentEmptyPlaceholder)
  }
  if (props.contentEmptyPlaceHolder != null) {
    return String(props.contentEmptyPlaceHolder)
  }
  return '—'
}

export function resolveDescriptionItemContent(
  item: Pick<DescriptionItemBase, 'content' | 'value'>,
): string | number | boolean | null | undefined {
  if (item.content !== undefined) return item.content
  return item.value
}

export function formatDescriptionItemDisplay(
  raw: string | number | boolean | null | undefined,
  emptyPlaceholder: string,
): string {
  if (raw == null || raw === '') return emptyPlaceholder
  return String(raw)
}

export function resolveDescriptionsColumn(
  column: DescriptionsColumn | undefined,
  width = typeof window !== 'undefined' ? window.innerWidth : 1200,
): number {
  if (column == null) return 2
  if (typeof column === 'number') return Math.max(1, column || 1)

  let matched: number | undefined
  for (const bp of BREAKPOINTS) {
    if (width >= bp.min && column[bp.key] != null) {
      matched = column[bp.key]
      break
    }
  }
  if (matched == null) {
    // 回退：从大到小找任意已配置断点
    for (const bp of BREAKPOINTS) {
      if (column[bp.key] != null) {
        matched = column[bp.key]
        break
      }
    }
  }
  return Math.max(1, matched ?? 2)
}

export function normalizeDescriptionItem(
  item: DescriptionItemBase,
  emptyPlaceholder: string,
): DescriptionsResolvedItem {
  const raw = resolveDescriptionItemContent(item)
  return {
    ...item,
    label: item.label ?? '',
    displayValue: formatDescriptionItemDisplay(raw, emptyPlaceholder),
    span: Math.max(1, item.span ?? 1),
    rowspan: Math.max(1, item.rowspan ?? 1),
  }
}

/**
 * 按 column 打包为行。
 * 对齐 TDesign：行末若未占满，自动把最后一项 span 补到 column，避免右侧空缺。
 * layout=vertical 时 span 失效（每项按 1 计，仍会补满行）。
 */
export function buildDescriptionsRows(
  items: DescriptionItemBase[] | undefined,
  column: number,
  emptyPlaceholder = '—',
  options?: { ignoreSpan?: boolean },
): DescriptionsResolvedItem[][] {
  const col = Math.max(1, column)
  const ignoreSpan = Boolean(options?.ignoreSpan)
  const list = (items ?? []).map((item) =>
    normalizeDescriptionItem(item, emptyPlaceholder),
  )
  const result: DescriptionsResolvedItem[][] = []
  let row: DescriptionsResolvedItem[] = []
  let used = 0

  const flushRow = () => {
    if (!row.length) return
    if (used < col) {
      const last = row[row.length - 1]
      last.span = last.span + (col - used)
      used = col
    }
    result.push(row)
    row = []
    used = 0
  }

  for (const item of list) {
    const span = Math.min(ignoreSpan ? 1 : item.span, col)
    if (used + span > col) {
      flushRow()
    }
    row.push({ ...item, span })
    used += span
    if (used >= col) {
      flushRow()
    }
  }
  flushRow()
  return result
}

export function descriptionsClassName(
  props?: Partial<DescriptionsBaseProps> & {
    layout?: DescriptionsLayout
    itemLayout?: DescriptionsLayout
    showColon?: boolean
  },
  extra?: string,
): string {
  const size = normalizeSize(props?.size)
  const bordered = resolveDescriptionsBordered(props ?? {})
  const layout =
    props?.layout ??
    resolveDescriptionsLayout({
      layout: props?.layout,
      direction: props?.direction,
      labelPlacement: props?.labelPlacement,
    })
  const itemLayout = props?.itemLayout ?? layout
  const colon =
    props?.showColon != null
      ? props.showColon
      : resolveDescriptionsColon({
          colon: props?.colon,
          separator: props?.separator,
        }).show

  return cx(
    'yp-descriptions',
    bordered && 'yp-descriptions--bordered',
    !bordered && 'yp-descriptions--borderless',
    size === 'sm' && 'yp-descriptions--sm',
    size === 'lg' && 'yp-descriptions--lg',
    layout === 'vertical' && 'yp-descriptions--vertical',
    itemLayout === 'vertical' && 'yp-descriptions--item-vertical',
    !colon && 'yp-descriptions--no-colon',
    props?.tableLayout === 'fixed' && 'yp-descriptions--fixed',
    props?.labelAlign === 'right' && 'yp-descriptions--label-right',
    props?.labelAlign === 'center' && 'yp-descriptions--label-center',
    extra,
  )
}

export function mergeDescriptionsStyles(
  ...parts: DescriptionsStyleValue[]
): Record<string, string | number> | undefined {
  const out: Record<string, string | number> = {}
  let has = false
  for (const part of parts) {
    if (!part || typeof part === 'string') continue
    Object.assign(out, part)
    has = true
  }
  return has ? out : undefined
}
