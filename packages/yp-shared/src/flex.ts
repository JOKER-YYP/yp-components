import { cx, type ComponentSize } from './common'

export type FlexOrientation = 'horizontal' | 'vertical'

/** boolean 或标准 flex-wrap 值（Ant） */
export type FlexWrap = boolean | 'wrap' | 'nowrap' | 'wrap-reverse'

/**
 * 主轴对齐：短名 + CSS 原值（Ant justify-content / Naive justify）
 * between → space-between，around → space-around，evenly → space-evenly
 */
export type FlexJustify =
  | 'start'
  | 'end'
  | 'center'
  | 'between'
  | 'around'
  | 'evenly'
  | 'flex-start'
  | 'flex-end'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
  | 'normal'
  | 'left'
  | 'right'
  | 'stretch'
  | (string & {})

/**
 * 交叉轴对齐：短名 + CSS 原值（Ant align-items / Naive align）
 */
export type FlexAlign =
  | 'start'
  | 'end'
  | 'center'
  | 'baseline'
  | 'stretch'
  | 'flex-start'
  | 'flex-end'
  | 'normal'
  | (string & {})

export type FlexGapToken =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'default'
  | number
  | string

/** 数组为 [horizontal, vertical]（Naive size）；CSS gap 写为 row-gap column-gap */
export type FlexGapValue = FlexGapToken | [FlexGapToken, FlexGapToken]

export interface FlexBaseProps {
  /** 垂直方向（Ant / Naive） */
  vertical?: boolean
  /** Ant orientation，等价于 vertical */
  orientation?: FlexOrientation
  /** 是否换行；Ant 默认 nowrap，亦可传 CSS flex-wrap */
  wrap?: FlexWrap
  /** 主轴对齐 */
  justify?: FlexJustify
  /** 交叉轴对齐；未设时：水平 start、垂直 stretch（对齐 Ant 默认行为） */
  align?: FlexAlign
  /** Ant gap：small / middle|medium / large / number / string / [h, v] */
  gap?: FlexGapValue
  /** Naive size，等价 gap */
  size?: FlexGapValue
  /** Naive inline → inline-flex */
  inline?: boolean
  /** Naive reverse → row-reverse / column-reverse */
  reverse?: boolean
  /** Ant flex CSS 简写，作用于容器自身 */
  flex?: string | number
  /** Ant component：自定义根节点标签 */
  component?: string
  /** component 别名 */
  tag?: string
}

export interface ResolvedFlexProps {
  vertical: boolean
  wrap: 'wrap' | 'nowrap' | 'wrap-reverse'
  justify?: string
  align?: string
  gap?: string
  inline: boolean
  reverse: boolean
  flex?: string
  tag: string
}

function tokenToGap(token: FlexGapToken): string {
  if (typeof token === 'number') return `${token}px`
  const raw = String(token).trim()
  if (raw === 'small' || raw === 'sm') return 'var(--yp-space-2)' // 8
  if (raw === 'large' || raw === 'lg') return 'var(--yp-space-6)' // 24
  if (raw === 'medium' || raw === 'middle' || raw === 'md' || raw === 'default') {
    return 'var(--yp-space-4)' // 16
  }
  if (/^\d+(\.\d+)?$/.test(raw)) return `${raw}px`
  return raw
}

export function resolveFlexGap(gap?: FlexGapValue, size?: FlexGapValue): string | undefined {
  const value = gap ?? size
  if (value == null) return undefined
  if (Array.isArray(value)) {
    const horizontal = tokenToGap(value[0])
    const vertical = tokenToGap(value[1])
    // CSS gap: <row-gap> <column-gap>
    return `${vertical} ${horizontal}`
  }
  return tokenToGap(value)
}

export function resolveFlexVertical(props: FlexBaseProps = {}): boolean {
  if (props.orientation === 'vertical') return true
  if (props.orientation === 'horizontal') return false
  return Boolean(props.vertical)
}

export function resolveFlexWrap(wrap?: FlexWrap): 'wrap' | 'nowrap' | 'wrap-reverse' {
  if (wrap === true || wrap === 'wrap') return 'wrap'
  if (wrap === 'wrap-reverse') return 'wrap-reverse'
  return 'nowrap'
}

export function normalizeFlexJustify(justify?: FlexJustify): string | undefined {
  if (justify == null || justify === '') return undefined
  if (justify === 'start' || justify === 'flex-start') return 'flex-start'
  if (justify === 'end' || justify === 'flex-end') return 'flex-end'
  if (justify === 'between' || justify === 'space-between') return 'space-between'
  if (justify === 'around' || justify === 'space-around') return 'space-around'
  if (justify === 'evenly' || justify === 'space-evenly') return 'space-evenly'
  return String(justify)
}

export function normalizeFlexAlign(align?: FlexAlign): string | undefined {
  if (align == null || align === '') return undefined
  if (align === 'start' || align === 'flex-start') return 'flex-start'
  if (align === 'end' || align === 'flex-end') return 'flex-end'
  return String(align)
}

export function resolveFlexProps(props: FlexBaseProps = {}): ResolvedFlexProps {
  const vertical = resolveFlexVertical(props)
  const wrap = resolveFlexWrap(props.wrap)
  const justify = normalizeFlexJustify(props.justify)
  let align = normalizeFlexAlign(props.align)
  // Ant 默认：水平向上对齐，垂直拉伸
  if (align == null) {
    align = vertical ? 'stretch' : 'flex-start'
  }
  const gap = resolveFlexGap(props.gap, props.size)
  const tag = props.component || props.tag || 'div'
  const flex = props.flex != null ? String(props.flex) : undefined

  return {
    vertical,
    wrap,
    justify,
    align,
    gap,
    inline: Boolean(props.inline),
    reverse: Boolean(props.reverse),
    flex,
    tag,
  }
}

export function flexClassName(props: FlexBaseProps = {}, extra?: string): string {
  const r = resolveFlexProps(props)
  return cx(
    'yp-flex',
    r.vertical && 'yp-flex--vertical',
    r.wrap === 'wrap' && 'yp-flex--wrap',
    r.wrap === 'wrap-reverse' && 'yp-flex--wrap-reverse',
    r.inline && 'yp-flex--inline',
    r.reverse && (r.vertical ? 'yp-flex--column-reverse' : 'yp-flex--row-reverse'),
    extra,
  )
}

export function flexInlineStyle(props: FlexBaseProps = {}): Record<string, string> {
  const r = resolveFlexProps(props)
  const style: Record<string, string> = {}
  if (r.gap != null) style.gap = r.gap
  if (r.justify) style.justifyContent = r.justify
  if (r.align) style.alignItems = r.align
  if (r.flex != null) style.flex = r.flex
  if (r.wrap !== 'nowrap') style.flexWrap = r.wrap
  // reverse 时 class 已处理方向；若仅用 style 也补上
  if (r.reverse) {
    style.flexDirection = r.vertical ? 'column-reverse' : 'row-reverse'
  } else if (r.vertical) {
    style.flexDirection = 'column'
  }
  return style
}
