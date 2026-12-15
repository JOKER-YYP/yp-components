import { cx } from './common'

/**
 * Container 布局容器能力并集
 * - Element Plus Container：direction(自动) / Header.height / Aside.width / Footer.height / Main
 * - Ant Design Layout：hasSider / Header·Footer·Content·Sider(width|collapsed|collapsible|theme)
 * - TDesign Layout：direction / Header·Footer.height / Aside.width / Content
 * - Naive UI Layout：hasSider / position / embedded / siderPlacement /
 *   Header·Footer(bordered|inverted|position) / Sider(collapsed|showTrigger…)
 * @see https://element-plus.org/zh-CN/component/container
 * @see https://ant.design/components/layout
 * @see https://tdesign.tencent.com/vue-next/components/layout
 * @see https://www.naiveui.com/zh-CN/os-theme/components/layout
 */

export type ContainerDirection = 'vertical' | 'horizontal'
export type ContainerPosition = 'static' | 'absolute'
export type ContainerSiderTheme = 'light' | 'dark'
export type ContainerSiderPlacement = 'left' | 'right'
export type ContainerCollapseType = 'clickTrigger' | 'responsive'

export interface ContainerBaseProps {
  /**
   * 子元素排列方向（EP / TD）
   * 未设置时：含 Header/Footer → vertical，否则 horizontal
   */
  direction?: ContainerDirection
  /** Ant / Naive：是否包含侧栏（SSR 可显式指定） */
  hasSider?: boolean
  /** Naive position */
  position?: ContainerPosition
  /** Naive：侧栏在哪一侧（类名语义） */
  siderPlacement?: ContainerSiderPlacement
  /** Naive embedded：更深背景 */
  embedded?: boolean
  /** 是否显示外边框 */
  bordered?: boolean
  /** 内容最大宽度（居中） */
  maxWidth?: number | string
  /** 根节点标签 */
  tag?: string
}

export interface ContainerHeaderBaseProps {
  /**
   * 顶栏高度（EP 默认 60px / Ant 64 / TD 64）
   * @default '60px'
   */
  height?: number | string
  bordered?: boolean
  inverted?: boolean
  position?: ContainerPosition
  tag?: string
}

export interface ContainerFooterBaseProps {
  /**
   * 底栏高度（EP 默认 60px）
   * @default '60px'
   */
  height?: number | string
  bordered?: boolean
  inverted?: boolean
  position?: ContainerPosition
  tag?: string
}

export interface ContainerMainBaseProps {
  /** Ant Content / Naive position */
  position?: ContainerPosition
  embedded?: boolean
  tag?: string
}

export interface ContainerAsideBaseProps {
  /**
   * 侧栏宽度（EP 300 / Ant 200 / TD 232 / Naive 272）
   * @default '300px'
   */
  width?: number | string
  collapsed?: boolean
  /**
   * 折叠宽度（Ant 80 / Naive 48）
   * @default 64
   */
  collapsedWidth?: number | string
  collapsible?: boolean
  defaultCollapsed?: boolean
  theme?: ContainerSiderTheme
  bordered?: boolean
  inverted?: boolean
  /** 是否显示折叠触发器；collapsible 时默认 true */
  showTrigger?: boolean
  tag?: string
}

export function toContainerCssSize(
  value: number | string | undefined,
  fallback: string,
): string {
  if (value == null || value === '') return fallback
  return typeof value === 'number' ? `${value}px` : String(value)
}

export function resolveContainerDirection(
  props: Pick<ContainerBaseProps, 'direction' | 'hasSider'>,
  detected?: { headerOrFooter?: boolean; sider?: boolean },
): ContainerDirection {
  if (props.direction === 'vertical' || props.direction === 'horizontal') {
    return props.direction
  }
  if (props.hasSider === true && !detected?.headerOrFooter) return 'horizontal'
  if (detected?.headerOrFooter) return 'vertical'
  if (detected?.sider) return 'horizontal'
  return 'vertical'
}

export function resolveContainerHasSider(
  props: Pick<ContainerBaseProps, 'hasSider' | 'direction'>,
  detectedSider = false,
): boolean {
  if (props.hasSider != null) return props.hasSider
  if (props.direction === 'horizontal') return true
  if (props.direction === 'vertical') return false
  return detectedSider
}

export function containerClassName(
  props: ContainerBaseProps = {},
  options?: {
    direction?: ContainerDirection
    hasSider?: boolean
  },
  extra?: string,
): string {
  const direction =
    options?.direction ??
    resolveContainerDirection(props, { sider: options?.hasSider })
  const hasSider =
    options?.hasSider ?? resolveContainerHasSider(props, Boolean(props.hasSider))
  return cx(
    'yp-container',
    `yp-container--${direction}`,
    hasSider && 'yp-container--has-sider',
    props.position === 'absolute' && 'yp-container--absolute',
    props.embedded && 'yp-container--embedded',
    props.siderPlacement === 'right' && 'yp-container--sider-right',
    props.bordered && 'yp-container--bordered',
    extra,
  )
}

export function containerInlineStyle(
  props: ContainerBaseProps = {},
): Record<string, string> {
  const style: Record<string, string> = {}
  if (props.maxWidth != null) {
    style.maxWidth = toContainerCssSize(props.maxWidth, '100%')
    style.marginLeft = 'auto'
    style.marginRight = 'auto'
    style.width = '100%'
  }
  return style
}

export function containerHeaderClassName(
  props: ContainerHeaderBaseProps = {},
  extra?: string,
): string {
  return cx(
    'yp-container__header',
    props.bordered && 'yp-container__header--bordered',
    props.inverted && 'yp-container__header--inverted',
    props.position === 'absolute' && 'yp-container__header--absolute',
    extra,
  )
}

export function containerHeaderInlineStyle(
  props: ContainerHeaderBaseProps = {},
): Record<string, string> {
  const h = toContainerCssSize(props.height, '60px')
  return { height: h, lineHeight: h, flexBasis: h }
}

export function containerFooterClassName(
  props: ContainerFooterBaseProps = {},
  extra?: string,
): string {
  return cx(
    'yp-container__footer',
    props.bordered && 'yp-container__footer--bordered',
    props.inverted && 'yp-container__footer--inverted',
    props.position === 'absolute' && 'yp-container__footer--absolute',
    extra,
  )
}

export function containerFooterInlineStyle(
  props: ContainerFooterBaseProps = {},
): Record<string, string> {
  const h = toContainerCssSize(props.height, '60px')
  return { height: h, lineHeight: h, flexBasis: h }
}

export function containerMainClassName(
  props: ContainerMainBaseProps = {},
  extra?: string,
): string {
  return cx(
    'yp-container__main',
    props.position === 'absolute' && 'yp-container__main--absolute',
    props.embedded && 'yp-container__main--embedded',
    extra,
  )
}

export function containerAsideClassName(
  props: ContainerAsideBaseProps = {},
  collapsed = false,
  extra?: string,
): string {
  const theme = props.theme ?? (props.inverted ? 'dark' : 'light')
  return cx(
    'yp-container__aside',
    collapsed && 'yp-container__aside--collapsed',
    `yp-container__aside--${theme}`,
    props.bordered && 'yp-container__aside--bordered',
    props.collapsible && 'yp-container__aside--collapsible',
    extra,
  )
}

export function containerAsideInlineStyle(
  props: ContainerAsideBaseProps = {},
  collapsed = false,
): Record<string, string> {
  const w = collapsed
    ? (props.collapsedWidth ?? 64)
    : (props.width ?? '300px')
  const width = toContainerCssSize(w, collapsed ? '64px' : '300px')
  return {
    width,
    flex: `0 0 ${width}`,
    maxWidth: width,
    minWidth: width,
  }
}

export function shouldShowContainerAsideTrigger(
  props: ContainerAsideBaseProps = {},
): boolean {
  if (props.showTrigger === false) return false
  if (props.showTrigger === true) return true
  return Boolean(props.collapsible)
}

/** @deprecated 使用分角色 className；保留兼容 */
export function containerSectionClassName(
  role: 'header' | 'aside' | 'main' | 'footer',
  extra?: string,
): string {
  return cx(`yp-container__${role}`, extra)
}
