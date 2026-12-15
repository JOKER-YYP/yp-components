import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Timeline 能力并集（视觉主对齐 TDesign）
 * - TD：layout / mode(same|alternate) / labelAlign / reverse / theme(default|dot) /
 *       TimelineItem(content,label,dot,dotColor,loading,labelAlign)
 * - Ant：mode(start|alternate|end) / orientation / reverse / pending / pendingDot / items /
 *       Item(color,content,icon,label→title,loading,placement)
 * - EP：mode(start|alternate|alternate-reverse|end) / reverse /
 *       Item(timestamp,hideTimestamp,placement,type,color,size,icon,hollow,center)
 * - Naive：horizontal / item-placement / size /
 *       Item(type,title,content,time,color,line-type,icon slot)
 */

export type TimelineLayout = 'vertical' | 'horizontal'
export type TimelineTheme = 'default' | 'dot'
export type TimelineSize = ComponentSize | 'medium' | 'large' | 'default'

/** 归一化后的内容侧 */
export type TimelineModeResolved = 'left' | 'right' | 'alternate'

/** 对外接受的 mode / 别名 */
export type TimelineMode =
  | TimelineModeResolved
  | 'start'
  | 'end'
  | 'same'
  | 'alternate-reverse'

export type TimelineLabelAlign =
  | 'left'
  | 'right'
  | 'alternate'
  | 'top'
  | 'bottom'
  | 'start'
  | 'end'

export type TimelineItemType =
  | 'default'
  | 'primary'
  | 'success'
  | 'info'
  | 'warning'
  | 'error'
  | 'danger'

export type TimelineItemDotSize = 'normal' | 'large' | 'sm' | 'md' | 'lg'
export type TimelineLineType = 'default' | 'solid' | 'dashed'

export interface TimelineItemBase {
  key?: string | number
  /** 主内容；Ant children 别名 */
  content?: string
  children?: string
  /** TD/Ant label；Ant title；EP timestamp；Naive time/title */
  label?: string
  title?: string
  time?: string
  timestamp?: string
  /** 节点色：CSS 或预设名 */
  color?: string
  /** TD dotColor */
  dotColor?: string
  /** EP/Naive type → 预设色 */
  type?: TimelineItemType
  /** 自定义节点文案（字符串兜底；插槽优先） */
  icon?: string
  dot?: string
  loading?: boolean
  /** Naive */
  lineType?: TimelineLineType
  /** EP */
  hollow?: boolean
  hideTimestamp?: boolean
  center?: boolean
  size?: TimelineItemDotSize
  /** 单项位置覆盖 */
  labelAlign?: TimelineLabelAlign
  placement?: 'start' | 'end' | 'left' | 'right' | 'top' | 'bottom'
  position?: 'start' | 'end' | 'left' | 'right'
  [key: string]: unknown
}

export interface TimelineBaseProps {
  items?: TimelineItemBase[]
  pending?: boolean | string
  pendingDot?: string
  mode?: TimelineMode
  /** TD labelAlign；Naive item-placement */
  labelAlign?: TimelineLabelAlign
  itemPlacement?: 'left' | 'right'
  /** TD layout；Ant orientation；Naive horizontal */
  layout?: TimelineLayout
  orientation?: TimelineLayout
  horizontal?: boolean
  reverse?: boolean
  /** TD theme */
  theme?: TimelineTheme
  /** Naive size */
  size?: TimelineSize
}

const STATUS_COLORS: Record<string, string> = {
  default: 'var(--yp-color-border, #d0d5dd)',
  primary: 'var(--yp-color-primary, #0052d9)',
  success: 'var(--yp-color-success, #2ba471)',
  info: 'var(--yp-color-info, #029cd4)',
  warning: 'var(--yp-color-warning, #e37318)',
  error: 'var(--yp-color-error, #d54941)',
  danger: 'var(--yp-color-error, #d54941)',
  blue: 'var(--yp-color-primary, #0052d9)',
  red: 'var(--yp-color-error, #d54941)',
  green: 'var(--yp-color-success, #2ba471)',
  gray: 'var(--yp-color-text-secondary, #8b95a5)',
  grey: 'var(--yp-color-text-secondary, #8b95a5)',
}

export function resolveTimelineLayout(
  props: Pick<TimelineBaseProps, 'layout' | 'orientation' | 'horizontal'>,
): TimelineLayout {
  if (props.horizontal) return 'horizontal'
  if (props.layout === 'horizontal' || props.layout === 'vertical') {
    return props.layout
  }
  if (props.orientation === 'horizontal' || props.orientation === 'vertical') {
    return props.orientation
  }
  return 'vertical'
}

export function resolveTimelineMode(
  props: Pick<TimelineBaseProps, 'mode' | 'labelAlign' | 'itemPlacement'>,
): TimelineModeResolved {
  const m = props.mode
  if (m === 'alternate' || m === 'alternate-reverse') return 'alternate'
  if (m === 'right' || m === 'end') return 'right'
  if (m === 'left' || m === 'start' || m === 'same') return 'left'
  if (props.itemPlacement === 'right') return 'right'
  if (props.itemPlacement === 'left') return 'left'
  const align = props.labelAlign
  if (align === 'alternate') return 'alternate'
  if (align === 'right' || align === 'end' || align === 'bottom') return 'right'
  if (align === 'left' || align === 'start' || align === 'top') return 'left'
  return 'left'
}

/** alternate-reverse：奇数项与偶数项对调（EP） */
export function resolveTimelineAlternateReverse(
  props: Pick<TimelineBaseProps, 'mode'>,
): boolean {
  return props.mode === 'alternate-reverse'
}

export function resolveTimelineItems(
  items: TimelineItemBase[] | undefined,
  reverse?: boolean,
): TimelineItemBase[] {
  const list = items ?? []
  return reverse ? [...list].reverse() : list
}

export function resolveTimelineItemContent(
  item: Pick<TimelineItemBase, 'content' | 'children'>,
): string | undefined {
  return item.content ?? item.children
}

export function resolveTimelineItemLabel(
  item: Pick<
    TimelineItemBase,
    'label' | 'title' | 'time' | 'timestamp' | 'hideTimestamp'
  >,
): string | undefined {
  if (item.hideTimestamp) return undefined
  return item.label ?? item.title ?? item.timestamp ?? item.time
}

export function resolveTimelineItemColor(
  item: Pick<TimelineItemBase, 'color' | 'dotColor' | 'type'>,
): string | undefined {
  const raw = item.dotColor ?? item.color
  if (raw) {
    const mapped = STATUS_COLORS[raw]
    return mapped ?? raw
  }
  if (item.type) return STATUS_COLORS[item.type] ?? STATUS_COLORS.primary
  return undefined
}

export function resolveTimelineItemSide(
  index: number,
  mode: TimelineModeResolved,
  alternateReverse: boolean,
  item?: Pick<TimelineItemBase, 'labelAlign' | 'placement' | 'position'>,
): 'left' | 'right' {
  const override = item?.labelAlign ?? item?.placement ?? item?.position
  if (
    override === 'left' ||
    override === 'start' ||
    override === 'top'
  ) {
    return 'left'
  }
  if (
    override === 'right' ||
    override === 'end' ||
    override === 'bottom'
  ) {
    return 'right'
  }
  if (mode !== 'alternate') return mode
  const even = index % 2 === 0
  if (alternateReverse) return even ? 'right' : 'left'
  return even ? 'left' : 'right'
}

export function resolveTimelinePendingText(
  pending?: boolean | string,
): string | undefined {
  if (pending === false || pending == null) return undefined
  if (pending === true) return '进行中…'
  return String(pending)
}

export function timelineClassName(
  props?: Partial<TimelineBaseProps> & {
    mode?: TimelineModeResolved
    layout?: TimelineLayout
  },
  extra?: string,
): string {
  const layout = props?.layout ?? resolveTimelineLayout(props ?? {})
  const mode = (props?.mode as TimelineModeResolved | undefined) ??
    resolveTimelineMode(props ?? {})
  const size = normalizeSize(props?.size)
  const theme = props?.theme ?? 'default'
  return cx(
    'yp-timeline',
    layout === 'horizontal' && 'yp-timeline--horizontal',
    mode !== 'left' && `yp-timeline--${mode}`,
    props?.reverse && 'yp-timeline--reverse',
    theme !== 'default' && `yp-timeline--theme-${theme}`,
    size !== 'md' && `yp-timeline--${size}`,
    extra,
  )
}

export function timelineItemClassName(
  options?: {
    side?: 'left' | 'right'
    loading?: boolean
    pending?: boolean
    hollow?: boolean
    center?: boolean
    lineType?: TimelineLineType
    size?: TimelineItemDotSize
    type?: TimelineItemType
  },
  extra?: string,
): string {
  const line =
    options?.lineType === 'dashed' ? 'yp-timeline__item--dashed' : undefined
  const size =
    options?.size && options.size !== 'normal' && options.size !== 'md'
      ? `yp-timeline__item--${options.size}`
      : undefined
  return cx(
    'yp-timeline__item',
    options?.side && `yp-timeline__item--${options.side}`,
    options?.loading && 'yp-timeline__item--loading',
    options?.pending && 'yp-timeline__item--pending',
    options?.hollow && 'yp-timeline__item--hollow',
    options?.center && 'yp-timeline__item--center',
    options?.type &&
      options.type !== 'default' &&
      `yp-timeline__item--${options.type}`,
    line,
    size,
    extra,
  )
}
