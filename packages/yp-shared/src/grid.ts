import { cx } from './common'

/** Ant / TDesign 断点（xxl 对齐 Ant ≥1600） */
export const GRID_BREAKPOINTS = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1600,
} as const

export type GridBreakpoint = keyof typeof GRID_BREAKPOINTS

export type RowJustify =
  | 'start'
  | 'end'
  | 'center'
  | 'space-around'
  | 'space-between'
  | 'space-evenly'
  | 'flex-start'
  | 'flex-end'

/**
 * 交叉轴对齐：
 * - EP/Ant：top / middle / bottom / stretch
 * - TDesign 另支持 start / end / center / baseline（映射到 top/middle/bottom）
 */
export type RowAlign =
  | 'top'
  | 'middle'
  | 'bottom'
  | 'stretch'
  | 'start'
  | 'end'
  | 'center'
  | 'baseline'
  | 'flex-start'
  | 'flex-end'

export type GutterToken = number | string
export type GutterObject = Partial<Record<GridBreakpoint, GutterToken>>
export type RowGutter =
  | GutterToken
  | GutterObject
  | [GutterToken | GutterObject, GutterToken | GutterObject]

export interface RowBaseProps {
  /** 栅格间隔：数字 / CSS 长度 / 响应式对象 / [水平, 垂直] */
  gutter?: RowGutter
  justify?: RowJustify
  align?: RowAlign
  /** Ant wrap，默认 true */
  wrap?: boolean
  /** Element / TDesign tag */
  tag?: string
}

export interface ColBreakpoint {
  span?: number
  offset?: number
  push?: number
  pull?: number
  order?: number
  flex?: string | number
}

export type ColSize = number | ColBreakpoint

export interface ColBaseProps {
  /** 占据列数 0–24；0 为隐藏；未设且无 flex 时默认 24（EP） */
  span?: number
  offset?: number
  push?: number
  pull?: number
  order?: number
  /** Ant / TDesign flex；数字 → `n n auto`，auto → `1 1 auto` */
  flex?: string | number
  xs?: ColSize
  sm?: ColSize
  md?: ColSize
  lg?: ColSize
  xl?: ColSize
  /** Ant / TDesign xxl */
  xxl?: ColSize
  /** Element / TDesign tag */
  tag?: string
}

export type GridScreens = Record<GridBreakpoint, boolean>

const BP_ORDER: GridBreakpoint[] = ['xxl', 'xl', 'lg', 'md', 'sm', 'xs']

export function matchGridScreens(width: number): GridScreens {
  return {
    xs: true,
    sm: width >= GRID_BREAKPOINTS.sm,
    md: width >= GRID_BREAKPOINTS.md,
    lg: width >= GRID_BREAKPOINTS.lg,
    xl: width >= GRID_BREAKPOINTS.xl,
    xxl: width >= GRID_BREAKPOINTS.xxl,
  }
}

export function createDefaultGridScreens(): GridScreens {
  if (typeof window === 'undefined') {
    return { xs: true, sm: true, md: true, lg: true, xl: true, xxl: true }
  }
  return matchGridScreens(window.innerWidth)
}

/** 订阅视口断点变化；返回取消订阅 */
export function subscribeGridScreens(onChange: (screens: GridScreens) => void): () => void {
  if (typeof window === 'undefined') {
    onChange(createDefaultGridScreens())
    return () => {}
  }
  const emit = () => onChange(matchGridScreens(window.innerWidth))
  emit()
  window.addEventListener('resize', emit)
  return () => window.removeEventListener('resize', emit)
}

function parseGutterToken(token: GutterToken | undefined): number {
  if (token == null) return 0
  if (typeof token === 'number') return token
  const n = Number.parseFloat(String(token))
  return Number.isFinite(n) ? n : 0
}

function resolveGutterToken(
  value: GutterToken | GutterObject | undefined,
  screens?: Partial<GridScreens>,
): number {
  if (value == null) return 0
  if (typeof value === 'number' || typeof value === 'string') return parseGutterToken(value)
  const active = screens ?? createDefaultGridScreens()
  for (const bp of BP_ORDER) {
    if (active[bp] && value[bp] != null) return parseGutterToken(value[bp])
  }
  return parseGutterToken(value.xs)
}

/** 解析为 [horizontal, vertical] 像素值 */
export function resolveGutterPair(
  gutter?: RowGutter,
  screens?: Partial<GridScreens>,
): [number, number] {
  if (gutter == null) return [0, 0]
  if (Array.isArray(gutter)) {
    return [resolveGutterToken(gutter[0], screens), resolveGutterToken(gutter[1], screens)]
  }
  return [resolveGutterToken(gutter, screens), 0]
}

export function normalizeRowJustify(justify?: RowJustify): string | undefined {
  if (!justify) return undefined
  if (justify === 'flex-start') return 'start'
  if (justify === 'flex-end') return 'end'
  return justify
}

export function normalizeRowAlign(align?: RowAlign): string | undefined {
  if (!align) return undefined
  if (align === 'start' || align === 'flex-start') return 'top'
  if (align === 'center') return 'middle'
  if (align === 'end' || align === 'flex-end') return 'bottom'
  return align
}

export function parseColFlex(flex?: string | number): string | undefined {
  if (flex == null) return undefined
  if (flex === 'auto') return '1 1 auto'
  if (typeof flex === 'number') return `${flex} ${flex} auto`
  const raw = String(flex).trim()
  if (/^\d+(\.\d+)?$/.test(raw)) return `${raw} ${raw} auto`
  if (/^\d+(\.\d+)?(px|em|rem|%)$/.test(raw)) return `0 0 ${raw}`
  return raw
}

export function rowClassName(props: RowBaseProps = {}, extra?: string): string {
  const justify = normalizeRowJustify(props.justify)
  const align = normalizeRowAlign(props.align)
  return cx(
    'yp-row',
    justify && `yp-row--justify-${justify}`,
    align && `yp-row--align-${align}`,
    props.wrap === false && 'yp-row--nowrap',
    extra,
  )
}

export function rowInlineStyle(
  props: RowBaseProps = {},
  screens?: Partial<GridScreens>,
): Record<string, string> {
  const [h, v] = resolveGutterPair(props.gutter, screens)
  const style: Record<string, string> = {
    '--yp-row-gutter-x': `${h}px`,
    '--yp-row-gutter-y': `${v}px`,
  }
  if (h) {
    style.marginLeft = `-${h / 2}px`
    style.marginRight = `-${h / 2}px`
  }
  if (v) style.rowGap = `${v}px`
  return style
}

function pushSizeClasses(
  classes: string[],
  prefix: string,
  size: ColSize | undefined,
) {
  if (size == null) return
  if (typeof size === 'number') {
    classes.push(`yp-col${prefix}-${size}`)
    return
  }
  if (size.span != null) classes.push(`yp-col${prefix}-${size.span}`)
  if (size.offset) classes.push(`yp-col${prefix}-offset-${size.offset}`)
  if (size.push) classes.push(`yp-col${prefix}-push-${size.push}`)
  if (size.pull) classes.push(`yp-col${prefix}-pull-${size.pull}`)
  if (size.order != null) classes.push(`yp-col${prefix}-order-${size.order}`)
}

export function colClassName(props: ColBaseProps = {}, extra?: string): string {
  const classes = ['yp-col']
  const hasFlex = props.flex != null
  const span = hasFlex ? props.span : props.span ?? 24

  if (span != null) classes.push(`yp-col--${span}`)
  if (props.offset) classes.push(`yp-col--offset-${props.offset}`)
  if (props.push) classes.push(`yp-col--push-${props.push}`)
  if (props.pull) classes.push(`yp-col--pull-${props.pull}`)
  if (props.order != null) classes.push(`yp-col--order-${props.order}`)

  for (const bp of ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'] as const) {
    pushSizeClasses(classes, `--${bp}`, props[bp])
  }

  return cx(...classes, extra)
}

export function colInlineStyle(
  props: ColBaseProps = {},
  gutterX = 0,
): Record<string, string | number | undefined> {
  const style: Record<string, string | number | undefined> = {}
  if (gutterX) {
    style.paddingLeft = `${gutterX / 2}px`
    style.paddingRight = `${gutterX / 2}px`
  }
  const flex = parseColFlex(props.flex)
  if (flex) style.flex = flex
  // order 也走 class；若无 class 兜底
  if (props.order != null) style.order = props.order
  return style
}
