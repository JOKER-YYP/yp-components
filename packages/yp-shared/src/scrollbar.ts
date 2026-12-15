import { cx } from './common'

/**
 * Scrollbar 滚动条能力并集
 * - Element Plus：height / maxHeight / native / wrap* / view* / noresize / tag /
 *   always / minSize / mask / distance / scroll / end-reached / scrollTo…
 * - Naive UI：trigger(hover|none) / xScrollable / contentClass|Style / size /
 *   xPlacement / yPlacement / scrollTo / scrollBy
 * - TDesign：visibility(always|hover|hide) / container 尺寸 / disabled /
 *   thumbMinSize / autoresize / scrollToEdge / getValues
 * - Ant Design Vue：与 EP 接近（height / always / minSize / wrap|view…）
 * @see https://element-plus.org/zh-CN/component/scrollbar
 * @see https://www.naiveui.com/zh-CN/os-theme/components/scrollbar
 * @see https://tdesign.tencent.com/vue-next/components/scrollbar
 */

export type ScrollbarTrigger = 'hover' | 'always' | 'none' | 'hide'
export type ScrollbarVisibility = 'hover' | 'always' | 'hide'
export type ScrollbarAxisPlacementX = 'top' | 'bottom'
export type ScrollbarAxisPlacementY = 'left' | 'right'
export type ScrollbarDirection = 'top' | 'bottom' | 'left' | 'right'
export type ScrollbarMask =
  | boolean
  | ScrollbarDirection
  | ScrollbarDirection[]
export type ScrollbarSizeToken = number | 'small' | 'default' | 'large'

export interface ScrollbarBaseProps {
  /** 固定高度（EP / Ant / TD container.height） */
  height?: number | string
  /** 最大高度（EP / Ant / 本库旧 API） */
  maxHeight?: number | string
  /** 固定宽度（TD） */
  width?: number | string
  /** 最大宽度（TD） */
  maxWidth?: number | string
  /**
   * 使用原生滚动条样式
   * @default false
   */
  native?: boolean
  /**
   * 始终显示滚动条（EP / Ant）；等价 trigger="always"
   * @default false
   */
  always?: boolean
  /**
   * 显示时机（Naive trigger / TD visibility）
   * - hover：悬停显示（默认）
   * - always / none：始终显示
   * - hide：隐藏自定义条（仍可滚动）
   */
  trigger?: ScrollbarTrigger
  /** TD visibility 别名 */
  visibility?: ScrollbarVisibility
  /**
   * 是否允许横向滚动（Naive）；默认 true（EP 行为）
   * @default true
   */
  xScrollable?: boolean
  /**
   * 禁用滚动（TD）
   * @default false
   */
  disabled?: boolean
  /**
   * 不响应尺寸变化（EP noresize / TD autoresize 取反）
   * @default false
   */
  noresize?: boolean
  /** TD autoresize 别名（true=监听尺寸） */
  autoresize?: boolean
  /** 滑块最小尺寸 px（EP minSize / TD thumbMinSize） */
  minSize?: number
  thumbMinSize?: number
  /** 轨道厚度；number 为 px，或 small/default/large */
  size?: ScrollbarSizeToken
  wrapClass?: string
  wrapClassName?: string
  wrapStyle?: string | Record<string, string | number>
  viewClass?: string
  viewClassName?: string
  contentClass?: string
  viewStyle?: string | Record<string, string | number>
  contentStyle?: string | Record<string, string | number>
  /** 内容区标签（EP tag） */
  tag?: string
  viewTag?: string
  yPlacement?: ScrollbarAxisPlacementY
  xPlacement?: ScrollbarAxisPlacementX
  /** 触发 end-reached 的距离（EP） */
  distance?: number
  /** 渐变遮罩（EP mask） */
  mask?: ScrollbarMask
  tabindex?: number | string
}

export interface ScrollbarScrollPayload {
  scrollTop: number
  scrollLeft: number
}

export interface ScrollbarPositionValues extends ScrollbarScrollPayload {
  scrollWidth: number
  scrollHeight: number
  clientWidth: number
  clientHeight: number
}

export function toScrollbarCssSize(value?: number | string): string | undefined {
  if (value == null || value === '') return undefined
  return typeof value === 'number' ? `${value}px` : String(value)
}

export function resolveScrollbarTrigger(
  props: Pick<ScrollbarBaseProps, 'trigger' | 'visibility' | 'always'>,
): 'hover' | 'always' | 'hide' {
  if (props.always === true) return 'always'
  const raw = props.trigger ?? props.visibility
  if (raw === 'hide') return 'hide'
  if (raw === 'always' || raw === 'none') return 'always'
  if (raw === 'hover') return 'hover'
  return 'hover'
}

export function resolveScrollbarMinThumb(
  props: Pick<ScrollbarBaseProps, 'minSize' | 'thumbMinSize'>,
): number {
  const raw = props.minSize ?? props.thumbMinSize
  if (raw == null || !Number.isFinite(raw)) return 20
  return Math.max(0, raw)
}

export function resolveScrollbarRailSize(
  size?: ScrollbarSizeToken,
): number {
  if (typeof size === 'number' && Number.isFinite(size)) {
    return Math.max(2, size)
  }
  if (size === 'small') return 4
  if (size === 'large') return 10
  return 6
}

export function resolveScrollbarTag(
  props: Pick<ScrollbarBaseProps, 'tag' | 'viewTag'>,
): string {
  return props.tag || props.viewTag || 'div'
}

export function resolveScrollbarXScrollable(
  xScrollable?: boolean,
): boolean {
  return xScrollable !== false
}

export function resolveScrollbarNoResize(
  props: Pick<ScrollbarBaseProps, 'noresize' | 'autoresize'>,
): boolean {
  if (props.noresize === true) return true
  if (props.autoresize === false) return true
  return false
}

export function resolveScrollbarWrapClass(
  props: Pick<ScrollbarBaseProps, 'wrapClass' | 'wrapClassName'>,
): string | undefined {
  return props.wrapClass || props.wrapClassName || undefined
}

export function resolveScrollbarViewClass(
  props: Pick<
    ScrollbarBaseProps,
    'viewClass' | 'viewClassName' | 'contentClass'
  >,
): string | undefined {
  return props.viewClass || props.viewClassName || props.contentClass || undefined
}

export function resolveScrollbarViewStyle(
  props: Pick<ScrollbarBaseProps, 'viewStyle' | 'contentStyle'>,
): string | Record<string, string | number> | undefined {
  return props.viewStyle ?? props.contentStyle
}

export function resolveScrollbarMasks(
  mask?: ScrollbarMask,
): Set<ScrollbarDirection> {
  const set = new Set<ScrollbarDirection>()
  if (mask === true) {
    set.add('top')
    set.add('bottom')
    set.add('left')
    set.add('right')
    return set
  }
  if (typeof mask === 'string') {
    set.add(mask)
    return set
  }
  if (Array.isArray(mask)) {
    for (const d of mask) set.add(d)
  }
  return set
}

export function scrollbarRootStyle(
  props: Pick<
    ScrollbarBaseProps,
    'height' | 'maxHeight' | 'width' | 'maxWidth' | 'size'
  >,
): Record<string, string> {
  const style: Record<string, string> = {}
  const h = toScrollbarCssSize(props.height)
  const mh = toScrollbarCssSize(props.maxHeight)
  const w = toScrollbarCssSize(props.width)
  const mw = toScrollbarCssSize(props.maxWidth)
  if (h) style.height = h
  if (mh) style.maxHeight = mh
  if (w) style.width = w
  if (mw) style.maxWidth = mw
  style['--yp-scrollbar-size'] = `${resolveScrollbarRailSize(props.size)}px`
  return style
}

export interface ScrollbarThumbState {
  size: number
  offset: number
  visible: boolean
  ratio: number
}

/** 根据容器与内容计算滑块尺寸/偏移 */
export function computeScrollbarThumb(
  client: number,
  scroll: number,
  scrollOffset: number,
  minThumb: number,
): ScrollbarThumbState {
  if (client <= 0 || scroll <= client + 1) {
    return { size: 0, offset: 0, visible: false, ratio: 1 }
  }
  const ratio = client / scroll
  const size = Math.max(minThumb, Math.round(client * ratio))
  const maxOffset = Math.max(0, client - size)
  const maxScroll = scroll - client
  const offset =
    maxScroll <= 0 ? 0 : Math.round((scrollOffset / maxScroll) * maxOffset)
  return {
    size,
    offset: Math.min(maxOffset, Math.max(0, offset)),
    visible: true,
    ratio: maxOffset / maxScroll,
  }
}

export function collectEndReached(
  el: {
    scrollTop: number
    scrollLeft: number
    scrollWidth: number
    scrollHeight: number
    clientWidth: number
    clientHeight: number
  },
  distance = 0,
): ScrollbarDirection[] {
  const d = Math.max(0, distance)
  const out: ScrollbarDirection[] = []
  if (el.scrollTop <= d) out.push('top')
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - d) out.push('bottom')
  if (el.scrollLeft <= d) out.push('left')
  if (el.scrollLeft + el.clientWidth >= el.scrollWidth - d) out.push('right')
  return out
}

export function readScrollbarValues(
  el: HTMLElement | null | undefined,
): ScrollbarPositionValues {
  if (!el) {
    return {
      scrollTop: 0,
      scrollLeft: 0,
      scrollWidth: 0,
      scrollHeight: 0,
      clientWidth: 0,
      clientHeight: 0,
    }
  }
  return {
    scrollTop: el.scrollTop,
    scrollLeft: el.scrollLeft,
    scrollWidth: el.scrollWidth,
    scrollHeight: el.scrollHeight,
    clientWidth: el.clientWidth,
    clientHeight: el.clientHeight,
  }
}

export type ScrollbarScrollBehavior = ScrollBehavior | 'auto' | 'smooth'

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    !!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  )
}

export function resolveScrollbarBehavior(
  behavior?: ScrollbarScrollBehavior,
  fallback: ScrollBehavior = 'smooth',
): ScrollBehavior {
  if (prefersReducedMotion()) return 'auto'
  if (behavior === 'instant') return 'auto'
  if (behavior === 'smooth' || behavior === 'auto') return behavior
  return fallback
}

/** 编程式滚动：默认 smooth，尊重 reduced-motion */
export function scrollbarScrollTo(
  el: HTMLElement | null | undefined,
  options: ScrollToOptions | number,
  yCoord?: number,
  defaultBehavior: ScrollBehavior = 'smooth',
): void {
  if (!el) return
  if (typeof options === 'number') {
    el.scrollTo({
      left: options,
      top: yCoord ?? 0,
      behavior: resolveScrollbarBehavior(undefined, defaultBehavior),
    })
    return
  }
  el.scrollTo({
    ...options,
    behavior: resolveScrollbarBehavior(options.behavior, defaultBehavior),
  })
}

export function scrollbarScrollBy(
  el: HTMLElement | null | undefined,
  options: ScrollToOptions | number,
  yCoord?: number,
  defaultBehavior: ScrollBehavior = 'smooth',
): void {
  if (!el) return
  if (typeof options === 'number') {
    el.scrollBy({
      left: options,
      top: yCoord ?? 0,
      behavior: resolveScrollbarBehavior(undefined, defaultBehavior),
    })
    return
  }
  el.scrollBy({
    ...options,
    behavior: resolveScrollbarBehavior(options.behavior, defaultBehavior),
  })
}

export function scrollbarSetScrollTop(
  el: HTMLElement | null | undefined,
  top: number,
  behavior: ScrollbarScrollBehavior = 'smooth',
): void {
  if (!el) return
  el.scrollTo({
    top,
    behavior: resolveScrollbarBehavior(behavior),
  })
}

export function scrollbarSetScrollLeft(
  el: HTMLElement | null | undefined,
  left: number,
  behavior: ScrollbarScrollBehavior = 'smooth',
): void {
  if (!el) return
  el.scrollTo({
    left,
    behavior: resolveScrollbarBehavior(behavior),
  })
}

export function scrollbarScrollToEdge(
  el: HTMLElement | null | undefined,
  position: ScrollbarDirection,
  behavior: ScrollbarScrollBehavior = 'smooth',
): void {
  if (!el) return
  const resolved = resolveScrollbarBehavior(behavior)
  if (position === 'top') el.scrollTo({ top: 0, behavior: resolved })
  else if (position === 'bottom') {
    el.scrollTo({ top: el.scrollHeight, behavior: resolved })
  } else if (position === 'left') {
    el.scrollTo({ left: 0, behavior: resolved })
  } else {
    el.scrollTo({ left: el.scrollWidth, behavior: resolved })
  }
}

export function scrollbarClassName(
  options?: {
    native?: boolean
    disabled?: boolean
    trigger?: 'hover' | 'always' | 'hide'
    yPlacement?: ScrollbarAxisPlacementY
    xPlacement?: ScrollbarAxisPlacementX
    vertical?: boolean
    horizontal?: boolean
    dragging?: boolean
  },
  extra?: string,
): string {
  const trigger = options?.trigger ?? 'hover'
  return cx(
    'yp-scrollbar',
    options?.native && 'yp-scrollbar--native',
    options?.disabled && 'yp-scrollbar--disabled',
    `yp-scrollbar--${trigger}`,
    options?.yPlacement === 'left' && 'yp-scrollbar--y-left',
    options?.xPlacement === 'top' && 'yp-scrollbar--x-top',
    options?.vertical && 'yp-scrollbar--has-y',
    options?.horizontal && 'yp-scrollbar--has-x',
    options?.dragging && 'yp-scrollbar--dragging',
    extra,
  )
}

export function scrollbarWrapClassName(extra?: string): string {
  return cx('yp-scrollbar__wrap', extra)
}

export function scrollbarViewClassName(extra?: string): string {
  return cx('yp-scrollbar__view', extra)
}
