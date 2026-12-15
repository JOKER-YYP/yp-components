import { cx } from './common'
import { GRID_BREAKPOINTS, type GridBreakpoint } from './grid'

export type LayoutDirection = 'horizontal' | 'vertical'
export type LayoutPosition = 'static' | 'absolute'
export type LayoutSiderTheme = 'light' | 'dark'
export type LayoutSiderPlacement = 'left' | 'right'
export type LayoutCollapseType = 'clickTrigger' | 'responsive'
export type LayoutShowTrigger = boolean | 'bar' | 'arrow-circle'

export interface LayoutBaseProps {
  /** EP / TD / Ant：子元素排列方向；未设时有 Sider 为 horizontal，否则 vertical */
  direction?: LayoutDirection
  /** Ant / Naive：是否包含侧栏（影响横向布局） */
  hasSider?: boolean
  /** Naive position */
  position?: LayoutPosition
  /** Naive sider 在哪一侧（仅语义/类名） */
  siderPlacement?: LayoutSiderPlacement
  /** Naive embedded：更深背景 */
  embedded?: boolean
}

export interface LayoutHeaderBaseProps {
  /** Element / TDesign 高度，默认 56px */
  height?: number | string
  /** Naive bordered */
  bordered?: boolean
  /** Naive inverted */
  inverted?: boolean
  /** Naive position */
  position?: LayoutPosition
}

export interface LayoutFooterBaseProps {
  height?: number | string
  bordered?: boolean
  inverted?: boolean
  position?: LayoutPosition
}

export interface LayoutContentBaseProps {
  position?: LayoutPosition
  embedded?: boolean
}

export interface SiderBaseProps {
  /** 展开宽度；Ant 200 / TD 232 / Naive 272 / EP Aside 300，默认 200 */
  width?: number | string
  collapsed?: boolean
  /** 折叠宽度；Ant 80 / Naive 48，默认 64 */
  collapsedWidth?: number | string
  /** 是否可折叠（显示触发器） */
  collapsible?: boolean
  /** 非受控默认折叠 */
  defaultCollapsed?: boolean
  /** Ant theme */
  theme?: LayoutSiderTheme
  /** Ant breakpoint：低于断点自动折叠 */
  breakpoint?: GridBreakpoint
  /** Ant reverseArrow */
  reverseArrow?: boolean
  /** Naive bordered */
  bordered?: boolean
  /** Naive inverted（近似 dark） */
  inverted?: boolean
  /** Naive / Ant：是否显示触发器；Ant collapsible 时默认 true */
  showTrigger?: LayoutShowTrigger
  /** 触发器设为 null/false 时隐藏（Ant trigger={null}） */
  trigger?: unknown | null
  /** Naive collapse-mode：width 改变宽度；transform 仅位移 */
  collapseMode?: 'width' | 'transform'
}

export function toCssSize(value: number | string | undefined, fallback: string): string {
  if (value == null) return fallback
  return typeof value === 'number' ? `${value}px` : String(value)
}

export function resolveLayoutHasSider(props: LayoutBaseProps = {}, detectedSider = false): boolean {
  if (props.hasSider != null) return props.hasSider
  if (props.direction === 'horizontal') return true
  if (props.direction === 'vertical') return false
  return detectedSider
}

export function layoutClassName(props: LayoutBaseProps = {}, extra?: string): string {
  const hasSider = resolveLayoutHasSider(props, Boolean(props.hasSider))
  return cx(
    'yp-layout',
    hasSider && 'yp-layout--has-sider',
    props.direction === 'vertical' && 'yp-layout--vertical',
    props.direction === 'horizontal' && 'yp-layout--horizontal',
    props.position === 'absolute' && 'yp-layout--absolute',
    props.embedded && 'yp-layout--embedded',
    props.siderPlacement === 'right' && 'yp-layout--sider-right',
    extra,
  )
}

export function layoutHeaderClassName(props: LayoutHeaderBaseProps = {}, extra?: string): string {
  return cx(
    'yp-layout-header',
    props.bordered && 'yp-layout-header--bordered',
    props.inverted && 'yp-layout-header--inverted',
    props.position === 'absolute' && 'yp-layout-header--absolute',
    extra,
  )
}

export function layoutHeaderInlineStyle(props: LayoutHeaderBaseProps = {}): Record<string, string> {
  if (props.height == null) return {}
  const h = toCssSize(props.height, '56px')
  return { height: h, lineHeight: h, flexBasis: h }
}

export function layoutFooterClassName(props: LayoutFooterBaseProps = {}, extra?: string): string {
  return cx(
    'yp-layout-footer',
    props.bordered && 'yp-layout-footer--bordered',
    props.inverted && 'yp-layout-footer--inverted',
    props.position === 'absolute' && 'yp-layout-footer--absolute',
    extra,
  )
}

export function layoutFooterInlineStyle(props: LayoutFooterBaseProps = {}): Record<string, string> {
  if (props.height == null) return {}
  const h = toCssSize(props.height, '48px')
  return { height: h, lineHeight: h, flexBasis: h }
}

export function layoutContentClassName(props: LayoutContentBaseProps = {}, extra?: string): string {
  return cx(
    'yp-layout-content',
    props.position === 'absolute' && 'yp-layout-content--absolute',
    props.embedded && 'yp-layout-content--embedded',
    extra,
  )
}

export function siderClassName(props: SiderBaseProps = {}, collapsed = false, extra?: string): string {
  const theme = props.theme ?? (props.inverted ? 'dark' : 'dark')
  return cx(
    'yp-layout-sider',
    collapsed && 'yp-layout-sider--collapsed',
    `yp-layout-sider--${theme}`,
    props.bordered && 'yp-layout-sider--bordered',
    props.collapseMode === 'transform' && 'yp-layout-sider--collapse-transform',
    Number.parseFloat(String(props.collapsedWidth ?? 64)) === 0 &&
      collapsed &&
      'yp-layout-sider--zero-width',
    extra,
  )
}

export function siderInlineStyle(
  props: SiderBaseProps = {},
  collapsed = false,
): Record<string, string> {
  const w = collapsed ? (props.collapsedWidth ?? 64) : (props.width ?? 200)
  const width = toCssSize(w, '200px')
  const style: Record<string, string> = {
    width,
    flex: `0 0 ${width}`,
    maxWidth: width,
    minWidth: width,
  }
  if (props.collapseMode === 'transform' && collapsed) {
    // transform 模式：保留展开宽度，通过位移收起
    const full = toCssSize(props.width ?? 200, '200px')
    style.width = full
    style.flex = `0 0 ${full}`
    style.maxWidth = full
    style.minWidth = full
    style.marginLeft = `calc(-1 * (${full} - ${width}))`
  }
  return style
}

export function shouldShowSiderTrigger(props: SiderBaseProps = {}): boolean {
  if (props.trigger === null || props.trigger === false) return false
  if (props.showTrigger === false) return false
  if (props.showTrigger != null) return Boolean(props.showTrigger)
  return Boolean(props.collapsible)
}

/** Ant breakpoint → max-width 媒体查询 */
export function siderBreakpointQuery(bp: GridBreakpoint): string {
  const map: Record<GridBreakpoint, number> = {
    xs: 479.98,
    sm: 575.98,
    md: 767.98,
    lg: 991.98,
    xl: 1199.98,
    xxl: 1599.98,
  }
  return `(max-width: ${map[bp]}px)`
}

export { GRID_BREAKPOINTS }
export type { GridBreakpoint }
