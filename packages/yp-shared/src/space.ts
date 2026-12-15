import { cx, type ComponentSize } from './common'

export type SpaceDirection = 'horizontal' | 'vertical'
/** 交叉轴对齐；含 Element flex-start / flex-end */
export type SpaceAlign =
  | 'start'
  | 'end'
  | 'center'
  | 'baseline'
  | 'stretch'
  | 'flex-start'
  | 'flex-end'
export type SpaceJustify =
  | 'start'
  | 'end'
  | 'center'
  | 'space-around'
  | 'space-between'
  | 'space-evenly'
  | 'flex-start'
  | 'flex-end'

export type SpaceSizeToken =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'large'
  | 'default'
  | number
  | string

/**
 * size 为数组时采用 [horizontal, vertical]（Ant / Naive）。
 * 写入 CSS gap 时转换为 `row-gap column-gap` → `vertical horizontal`。
 * TDesign 文档为 [rowGap, columnGap]，传入时请按需对调。
 */
export type SpaceSizeValue = SpaceSizeToken | [SpaceSizeToken, SpaceSizeToken]

export interface SpaceBaseProps {
  /** Element / Ant / TD direction */
  direction?: SpaceDirection
  /** Ant orientation */
  orientation?: SpaceDirection
  /** Naive / Ant vertical 语法糖 */
  vertical?: boolean
  size?: SpaceSizeValue
  /** Ant / TD / Naive align */
  align?: SpaceAlign
  /** Element alignment（同 align） */
  alignment?: SpaceAlign
  /** Naive justify */
  justify?: SpaceJustify
  /** Element / Ant wrap；默认 false（对齐 EP/Ant/TD，Naive 默认 true 可用显式打开） */
  wrap?: boolean
  /** TDesign breakLine（同 wrap） */
  breakLine?: boolean
  /** Element fill：子项填充容器 */
  fill?: boolean
  /** Element fill-ratio，默认 100 */
  fillRatio?: number
  /** Naive inline；默认 true（行内间距场景） */
  inline?: boolean
  /** Naive reverse */
  reverse?: boolean
  /** Naive wrapItem；默认 true，为每个子节点包一层 */
  wrapItem?: boolean
  /** TDesign / Ant separator；Ant 亦有 split（旧）/ separator */
  separator?: string
  /** Element spacer（同 separator） */
  spacer?: string
  /** Ant split（旧，同 separator） */
  split?: string
}

export interface ResolvedSpaceProps {
  direction: SpaceDirection
  align?: SpaceAlign
  justify: SpaceJustify
  wrap: boolean
  fill: boolean
  fillRatio: number
  inline: boolean
  reverse: boolean
  wrapItem: boolean
  gap: string
  separator?: string
}

function tokenToGap(token: SpaceSizeToken): string {
  if (typeof token === 'number') return `${token}px`
  const raw = String(token).trim()
  if (raw === 'small' || raw === 'sm') return 'var(--yp-space-2)' // 8
  if (raw === 'large' || raw === 'lg') return 'var(--yp-space-6)' // 24
  if (raw === 'medium' || raw === 'md' || raw === 'default') return 'var(--yp-space-4)' // 16
  if (/^\d+(\.\d+)?$/.test(raw)) return `${raw}px`
  return raw
}

export function resolveSpaceGap(size?: SpaceSizeValue): string {
  const value = size ?? 'md'
  if (Array.isArray(value)) {
    const horizontal = tokenToGap(value[0])
    const vertical = tokenToGap(value[1])
    // CSS gap: <row-gap> <column-gap>
    return `${vertical} ${horizontal}`
  }
  return tokenToGap(value)
}

function resolveDirection(props: SpaceBaseProps): SpaceDirection {
  if (props.direction) return props.direction
  if (props.orientation) return props.orientation
  if (props.vertical) return 'vertical'
  return 'horizontal'
}

function normalizeAlign(align?: SpaceAlign): SpaceAlign | undefined {
  if (!align) return undefined
  if (align === 'flex-start') return 'start'
  if (align === 'flex-end') return 'end'
  return align
}

function normalizeJustify(justify?: SpaceJustify): SpaceJustify {
  const j = justify ?? 'start'
  if (j === 'flex-start') return 'start'
  if (j === 'flex-end') return 'end'
  return j
}

export function resolveSpaceProps(props: SpaceBaseProps = {}): ResolvedSpaceProps {
  const direction = resolveDirection(props)
  const wrap = Boolean(props.wrap ?? props.breakLine)
  return {
    direction,
    align: normalizeAlign(props.align ?? props.alignment),
    justify: normalizeJustify(props.justify),
    wrap: direction === 'vertical' ? false : wrap,
    fill: Boolean(props.fill),
    fillRatio: props.fillRatio ?? 100,
    inline: props.inline !== false,
    reverse: Boolean(props.reverse),
    wrapItem: props.wrapItem !== false,
    gap: resolveSpaceGap(props.size),
    separator: props.separator ?? props.spacer ?? props.split,
  }
}

export function spaceClassName(props: SpaceBaseProps = {}, extra?: string): string {
  const r = resolveSpaceProps(props)
  return cx(
    'yp-space',
    `yp-space--${r.direction}`,
    r.align && `yp-space--align-${r.align}`,
    `yp-space--justify-${r.justify}`,
    r.wrap && 'yp-space--wrap',
    r.fill && 'yp-space--fill',
    r.inline && 'yp-space--inline',
    r.reverse && 'yp-space--reverse',
    !r.wrapItem && 'yp-space--no-wrap-item',
    extra,
  )
}

export function spaceInlineStyle(props: SpaceBaseProps = {}): Record<string, string> {
  const r = resolveSpaceProps(props)
  const style: Record<string, string> = {
    gap: r.gap,
  }
  if (r.fill) {
    style['--yp-space-fill-ratio'] = `${r.fillRatio}%`
  }
  return style
}

/** Space.Compact */
export interface SpaceCompactBaseProps {
  direction?: SpaceDirection
  orientation?: SpaceDirection
  vertical?: boolean
  block?: boolean
  size?: ComponentSize | 'small' | 'medium' | 'large'
}

export function resolveCompactDirection(props: SpaceCompactBaseProps = {}): SpaceDirection {
  if (props.direction) return props.direction
  if (props.orientation) return props.orientation
  if (props.vertical) return 'vertical'
  return 'horizontal'
}

export function spaceCompactClassName(props: SpaceCompactBaseProps = {}, extra?: string): string {
  const direction = resolveCompactDirection(props)
  return cx(
    'yp-space-compact',
    `yp-space-compact--${direction}`,
    props.block && 'yp-space-compact--block',
    extra,
  )
}
