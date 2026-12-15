import { cx } from './common'

/**
 * Affix 固钉能力并集
 * - Ant Design：offsetTop / offsetBottom / target(滚动) / onChange + 占位防跳动
 * - Element Plus：offset + position(top|bottom) / target(边界容器选择器) / zIndex / scroll / update
 * - TDesign：container / offsetTop·offsetBottom / zIndex / onFixedChange
 * - Naive UI：top·bottom / triggerTop·triggerBottom / listenTo / positionType(fixed|absolute)
 * @see https://ant.design/components/affix/
 * @see https://element-plus.org/zh-CN/component/affix
 * @see https://tdesign.tencent.com/vue-next/components/affix
 * @see https://www.naiveui.com/zh-CN/os-theme/components/affix
 */

export type AffixEdge = 'top' | 'bottom'
export type AffixPositionType = 'fixed' | 'absolute'

/** 滚动 / 边界目标：选择器、元素或函数 */
export type AffixScrollTarget =
  | string
  | HTMLElement
  | Window
  | Document
  | (() => HTMLElement | Window | Document | null | undefined)

export interface AffixBaseProps {
  /** Ant / TD：距顶部偏移 */
  offsetTop?: number
  /** Ant / TD：距底部偏移 */
  offsetBottom?: number
  /** EP：偏移距离，配合 position */
  offset?: number
  /**
   * EP：固定方位
   * @default 'top'
   */
  position?: AffixEdge
  /** Naive：固定后的 CSS top */
  top?: number
  /** Naive：固定后的 CSS bottom */
  bottom?: number
  /** Naive：触发吸顶距离 */
  triggerTop?: number
  /** Naive：触发吸底距离 */
  triggerBottom?: number
  /**
   * Ant：滚动监听目标（函数/元素）；
   * EP：若为选择器字符串，则作为边界容器（页面滚动 + 限制在容器内）
   */
  target?: AffixScrollTarget
  /** TD：滚动容器 */
  container?: AffixScrollTarget
  /** Naive：滚动监听 */
  listenTo?: AffixScrollTarget
  /** 显式边界容器（EP target 语义增强） */
  boundary?: AffixScrollTarget
  /** EP / TD：z-index */
  zIndex?: number | string
  /**
   * Naive：固定后的 position
   * @default 'fixed'
   */
  positionType?: AffixPositionType
}

export interface ResolvedAffixOffsets {
  edge: AffixEdge
  /** 触发固定的阈值距离 */
  trigger: number
  /** 固定后的 CSS top/bottom */
  fixed: number
}

export interface ResolvedAffixTargets {
  scroll: Window | HTMLElement | Document
  /** EP 风格边界容器；无则 null */
  boundary: HTMLElement | null
}

export interface AffixLayoutState {
  affixed: boolean
  edge: AffixEdge
  inset: number
  /** 固定后的 left，跟随占位节点，避免横向错位 */
  left: number
  width: number
  height: number
  transformY: number
  zIndex?: number | string
  positionType: AffixPositionType
}

export function affixClassName(fixed?: boolean, extra?: string): string {
  return cx('yp-affix', fixed && 'yp-affix--fixed', extra)
}

export function resolveAffixOffsets(
  props: Pick<
    AffixBaseProps,
    | 'offsetTop'
    | 'offsetBottom'
    | 'offset'
    | 'position'
    | 'top'
    | 'bottom'
    | 'triggerTop'
    | 'triggerBottom'
  >,
): ResolvedAffixOffsets {
  if (props.position === 'bottom') {
    const trigger =
      props.triggerBottom ?? props.offsetBottom ?? props.offset ?? props.bottom ?? 0
    const fixed =
      props.bottom ?? props.triggerBottom ?? props.offsetBottom ?? props.offset ?? 0
    return { edge: 'bottom', trigger, fixed }
  }

  const hasTopHint =
    props.position === 'top' ||
    props.offsetTop != null ||
    props.triggerTop != null ||
    props.top != null ||
    props.offset != null
  const hasBottomHint =
    props.offsetBottom != null || props.triggerBottom != null || props.bottom != null

  if (hasBottomHint && !hasTopHint) {
    const trigger = props.triggerBottom ?? props.offsetBottom ?? props.bottom ?? 0
    const fixed = props.bottom ?? props.triggerBottom ?? props.offsetBottom ?? 0
    return { edge: 'bottom', trigger, fixed }
  }

  const trigger = props.triggerTop ?? props.offsetTop ?? props.offset ?? props.top ?? 0
  const fixed = props.top ?? props.triggerTop ?? props.offsetTop ?? props.offset ?? 0
  return { edge: 'top', trigger, fixed }
}

export function resolveAffixPositionType(
  type?: AffixPositionType,
): AffixPositionType {
  return type === 'absolute' ? 'absolute' : 'fixed'
}

/** 兼容 Vue Ref：() => box 误传 Ref 时取 .value（最多解两层） */
function unwrapMaybeRef(el: unknown): unknown {
  let cur: unknown = el
  for (let i = 0; i < 2; i += 1) {
    if (cur == null || typeof cur !== 'object') return cur
    if (cur instanceof HTMLElement || cur === window || cur === document) return cur
    if (typeof Node !== 'undefined' && cur instanceof Node && (cur as Node).nodeType === 1) {
      return cur
    }
    if ('value' in (cur as object)) {
      cur = (cur as { value: unknown }).value
      continue
    }
    return cur
  }
  return cur
}

function asScrollTarget(el: unknown): Window | HTMLElement | Document | null {
  if (el == null) return null
  if (el === window || el === document) return el as Window | Document
  if (el instanceof HTMLElement) return el
  if (typeof Node !== 'undefined' && el instanceof Node && el.nodeType === 1) {
    return el as HTMLElement
  }
  return null
}

export function getScrollTarget(
  target?: AffixScrollTarget,
): Window | HTMLElement | Document {
  if (typeof window === 'undefined') {
    return null as unknown as Window
  }
  if (target == null || target === '') return window
  if (typeof target === 'function') {
    return asScrollTarget(unwrapMaybeRef(target())) ?? window
  }
  if (typeof target === 'string') {
    if (target === 'window') return window
    if (target === 'document' || target === 'body' || target === 'html') return document
    const el = document.querySelector(target)
    return (el as HTMLElement) || window
  }
  return asScrollTarget(unwrapMaybeRef(target)) ?? window
}

function resolveElementTarget(
  target?: AffixScrollTarget,
): HTMLElement | null {
  if (target == null || target === '' || typeof window === 'undefined') return null
  if (typeof target === 'function') {
    const el = unwrapMaybeRef(target())
    if (el == null || el === window || el === document) return null
    return el instanceof HTMLElement ? el : null
  }
  if (typeof target === 'string') {
    if (target === 'window' || target === 'document' || target === 'body' || target === 'html') {
      return null
    }
    return document.querySelector(target) as HTMLElement | null
  }
  const el = unwrapMaybeRef(target)
  if (el === window || el === document) return null
  return el instanceof HTMLElement ? el : null
}

/**
 * 解析滚动监听与边界容器
 * - listenTo / container → 滚动目标
 * - target 为函数/元素 → Ant 滚动目标
 * - target 为选择器字符串且无 listenTo/container → EP 边界容器 + window 滚动
 */
export function resolveAffixTargets(
  props?: Pick<AffixBaseProps, 'target' | 'container' | 'listenTo' | 'boundary'>,
): ResolvedAffixTargets {
  const boundaryExplicit = resolveElementTarget(props?.boundary)

  if (props?.listenTo != null || props?.container != null) {
    return {
      scroll: getScrollTarget(props.listenTo ?? props.container),
      boundary: boundaryExplicit,
    }
  }

  const t = props?.target
  if (typeof t === 'string' && t) {
    // EP：选择器作为边界
    return {
      scroll: window,
      boundary: boundaryExplicit ?? resolveElementTarget(t),
    }
  }

  return {
    scroll: getScrollTarget(t),
    boundary: boundaryExplicit,
  }
}

/** @deprecated 使用 resolveAffixTargets；保留兼容旧调用 */
export function resolveAffixScrollTarget(
  props?: Pick<AffixBaseProps, 'target' | 'container' | 'listenTo'>,
): Window | HTMLElement | Document {
  return resolveAffixTargets(props).scroll
}

export function getScrollTop(target: Window | HTMLElement | Document): number {
  if (target === window || target === document) {
    return (
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0
    )
  }
  return (target as HTMLElement).scrollTop || 0
}

function getContainerRect(target: Window | HTMLElement | Document): DOMRect {
  if (target === window || target === document) {
    return {
      top: 0,
      bottom: window.innerHeight,
      left: 0,
      right: window.innerWidth,
      width: window.innerWidth,
      height: window.innerHeight,
      x: 0,
      y: 0,
      toJSON() {
        return this
      },
    } as DOMRect
  }
  return (target as HTMLElement).getBoundingClientRect()
}

/**
 * 布局计算（对齐 Ant）：
 * - window：fixed + top/bottom = offset
 * - 自定义滚动容器：fixed + top = 容器可视顶 + offset（随容器移出页面）
 */
export function computeAffixLayout(options: {
  placeholderRect: DOMRect
  scrollTarget: Window | HTMLElement | Document
  offsets: ResolvedAffixOffsets
  zIndex?: number | string
  positionType?: AffixPositionType
  boundaryRect?: DOMRect | null
}): AffixLayoutState {
  const {
    placeholderRect,
    scrollTarget,
    offsets,
    zIndex,
    positionType = 'fixed',
    boundaryRect = null,
  } = options
  const containerRect = getContainerRect(scrollTarget)
  const width = Math.max(0, placeholderRect.width)
  const height = Math.max(0, placeholderRect.height)
  const isWindowScroll = scrollTarget === window || scrollTarget === document
  // 自定义容器也用 fixed，但 top 绑定容器可视位置；Naive absolute 仅在显式指定时
  const posType: AffixPositionType =
    !isWindowScroll && positionType === 'absolute'
      ? 'absolute'
      : resolveAffixPositionType(isWindowScroll ? positionType : 'fixed')

  if (offsets.edge === 'top') {
    const triggerLine = containerRect.top + offsets.trigger
    let affixed = placeholderRect.top <= triggerLine
    let inset = offsets.fixed
    let left = placeholderRect.left
    let transformY = 0

    if (affixed) {
      if (!isWindowScroll) {
        if (posType === 'absolute') {
          inset = offsets.fixed
          left = placeholderRect.left - containerRect.left
        } else {
          // Ant/TD：钉在容器可视顶部
          inset = containerRect.top + offsets.fixed
          left = placeholderRect.left
        }
        // 不超出容器底边
        const fixedBottom = (posType === 'absolute' ? containerRect.top + inset : inset) + height
        if (fixedBottom > containerRect.bottom) {
          transformY = containerRect.bottom - fixedBottom
        }
      } else {
        inset = offsets.fixed
        left = placeholderRect.left
        if (boundaryRect) {
          const fixedBottom = inset + height
          if (fixedBottom > boundaryRect.bottom) {
            transformY = boundaryRect.bottom - fixedBottom
          }
          if (boundaryRect.bottom <= 0) affixed = false
        }
      }
    }

    return {
      affixed,
      edge: 'top',
      inset: affixed ? inset : 0,
      left: affixed ? left : 0,
      width,
      height,
      transformY: affixed ? transformY : 0,
      zIndex,
      positionType: posType,
    }
  }

  // bottom
  const triggerLine = containerRect.bottom - offsets.trigger
  let affixed = placeholderRect.bottom >= triggerLine
  let inset = offsets.fixed
  let left = placeholderRect.left
  let transformY = 0

  if (affixed) {
    if (!isWindowScroll) {
      if (posType === 'absolute') {
        inset = offsets.fixed
        left = placeholderRect.left - containerRect.left
      } else {
        inset = Math.max(0, window.innerHeight - containerRect.bottom + offsets.fixed)
        left = placeholderRect.left
      }
      const fixedTop =
        posType === 'absolute'
          ? containerRect.bottom - inset - height
          : window.innerHeight - inset - height
      if (fixedTop < containerRect.top) {
        transformY = containerRect.top - fixedTop
      }
    } else {
      inset = offsets.fixed
      left = placeholderRect.left
      if (boundaryRect) {
        const fixedTop = window.innerHeight - inset - height
        if (fixedTop < boundaryRect.top) {
          transformY = boundaryRect.top - fixedTop
        }
        if (boundaryRect.top >= window.innerHeight || boundaryRect.bottom <= 0) {
          affixed = false
        }
      }
    }
  }

  return {
    affixed,
    edge: 'bottom',
    inset: affixed ? inset : 0,
    left: affixed ? left : 0,
    width,
    height,
    transformY: affixed ? transformY : 0,
    zIndex,
    positionType: posType,
  }
}

export function affixFixedStyle(
  state: AffixLayoutState,
): Record<string, string> | undefined {
  if (!state.affixed) return undefined
  const style: Record<string, string> = {
    position: state.positionType,
    width: `${state.width}px`,
    height: `${state.height}px`,
  }
  if (state.edge === 'top') style.top = `${state.inset}px`
  else style.bottom = `${state.inset}px`
  style.left = `${state.left}px`
  if (state.transformY) style.transform = `translateY(${state.transformY}px)`
  if (state.zIndex != null && state.zIndex !== '') style.zIndex = String(state.zIndex)
  return style
}

/** 确保自定义滚动容器成为 absolute 定位包含块 */
export function prepareAffixScrollContainer(
  target: Window | HTMLElement | Document,
): void {
  if (typeof window === 'undefined') return
  if (target === window || target === document) return
  const el = target as HTMLElement
  const pos = window.getComputedStyle(el).position
  if (pos === 'static') {
    el.style.position = 'relative'
  }
}

export function affixPlaceholderStyle(
  state: Pick<AffixLayoutState, 'affixed' | 'width' | 'height'>,
): Record<string, string> | undefined {
  if (!state.affixed) return undefined
  return {
    width: `${state.width}px`,
    height: `${state.height}px`,
  }
}
