import { cx, normalizeSize, type ComponentSize } from './common'
import { getScrollTarget, getScrollTop, type AffixScrollTarget } from './affix'

/**
 * BackTop 回到顶部能力并集
 * - Ant Design FloatButton.BackTop：visibilityHeight / duration / target / onClick / shape
 * - Element Plus：visibility-height / target(选择器) / right / bottom / click
 * - TDesign：container / target / visibleHeight / duration / offset / shape / size / theme
 * - Naive UI：visibility-height / right / bottom / listen-to / show / to(挂载)
 * @see https://ant.design/components/float-button/#floatbutton-demo-back-top
 * @see https://element-plus.org/zh-CN/component/backtop
 * @see https://tdesign.tencent.com/vue-next/components/back-top
 * @see https://www.naiveui.com/zh-CN/os-theme/components/back-top
 */

export type BackTopShape = 'circle' | 'square'
export type BackTopTheme = 'light' | 'primary' | 'dark' | 'default'
export type BackTopSizeInput = ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default'
export type BackTopScrollTarget = AffixScrollTarget

export interface BackTopBaseProps {
  /**
   * 滚动高度达到此值才显示（Ant / EP / Naive）
   * @default 200
   */
  visibilityHeight?: number
  /** TDesign 别名，支持 '200px' 字符串 */
  visibleHeight?: number | string
  /** 回到顶部动画时长 ms（Ant 450 / TD 200）；0 表示瞬间 */
  duration?: number
  /**
   * 监听滚动的容器（Ant target / TD container / Naive listenTo / EP target 选择器）
   */
  target?: BackTopScrollTarget
  container?: BackTopScrollTarget
  listenTo?: BackTopScrollTarget
  /**
   * TDesign：点击后滚动到该节点（默认同监听容器）
   */
  scrollTarget?: BackTopScrollTarget
  /** EP / Naive：距右边距 */
  right?: number | string
  /** EP / Naive：距底边距 */
  bottom?: number | string
  /**
   * TDesign：相对右下角偏移 [right, bottom]
   * @default ['24px', '80px'] 语义上可用 right/bottom 覆盖
   */
  offset?: [number | string, number | string]
  /**
   * 形状（Ant / TD）
   * @default 'circle'
   */
  shape?: BackTopShape
  /**
   * 尺寸（TD medium/small；映射 sm/md）
   * @default 'md'
   */
  size?: BackTopSizeInput
  /**
   * 主题（TD light/primary/dark）
   * @default 'light'
   */
  theme?: BackTopTheme
  /**
   * Naive：受控显示；undefined 时由滚动高度决定
   */
  show?: boolean
  /**
   * Naive / Teleport 挂载点；默认 body；传 false 禁用
   */
  to?: string | HTMLElement | false | null
}

export function resolveBackTopVisibilityHeight(
  props: Pick<BackTopBaseProps, 'visibilityHeight' | 'visibleHeight'>,
): number {
  const raw = props.visibleHeight ?? props.visibilityHeight
  if (raw == null) return 200
  if (typeof raw === 'number' && Number.isFinite(raw)) return Math.max(0, raw)
  const n = Number(String(raw).replace(/px$/i, '').trim())
  return Number.isFinite(n) ? Math.max(0, n) : 200
}

export function resolveBackTopDuration(duration?: number): number {
  if (duration == null) return 300
  if (!Number.isFinite(duration) || duration < 0) return 300
  return duration
}

export function resolveBackTopOffset(
  props: Pick<BackTopBaseProps, 'right' | 'bottom' | 'offset'>,
): { right: string; bottom: string } {
  const fromOffsetRight = props.offset?.[0]
  const fromOffsetBottom = props.offset?.[1]
  const right = props.right ?? fromOffsetRight ?? 40
  const bottom = props.bottom ?? fromOffsetBottom ?? 40
  return {
    right: typeof right === 'number' ? `${right}px` : String(right),
    bottom: typeof bottom === 'number' ? `${bottom}px` : String(bottom),
  }
}

export function resolveBackTopShape(shape?: BackTopShape): BackTopShape {
  return shape === 'square' ? 'square' : 'circle'
}

export function resolveBackTopSize(size?: BackTopSizeInput): ComponentSize {
  if (size === 'small' || size === 'sm') return 'sm'
  if (size === 'large' || size === 'lg') return 'lg'
  return normalizeSize(size)
}

export function resolveBackTopTheme(theme?: BackTopTheme): BackTopTheme {
  if (theme === 'primary' || theme === 'dark' || theme === 'default') return theme
  return 'light'
}

/**
 * 查找最近可滚动祖先（对齐 Naive 默认行为）
 */
export function getBackTopScrollParent(
  el?: HTMLElement | null,
): Window | HTMLElement | Document {
  if (!el || typeof window === 'undefined') return window
  let node: HTMLElement | null = el.parentElement
  while (node && node !== document.documentElement && node !== document.body) {
    const style = window.getComputedStyle(node)
    const oy = style.overflowY
    const o = style.overflow
    const scrollable =
      /(auto|scroll|overlay)/.test(oy) || /(auto|scroll|overlay)/.test(o)
    if (scrollable && node.scrollHeight > node.clientHeight + 1) {
      return node
    }
    node = node.parentElement
  }
  return window
}

export function resolveBackTopListenTarget(
  props: Pick<BackTopBaseProps, 'target' | 'container' | 'listenTo'>,
  fallbackEl?: HTMLElement | null,
): Window | HTMLElement | Document {
  const raw = props.listenTo ?? props.container ?? props.target
  if (raw != null && raw !== '') {
    return getScrollTarget(raw)
  }
  return getBackTopScrollParent(fallbackEl)
}

export function resolveBackTopScrollElement(
  props: Pick<BackTopBaseProps, 'scrollTarget' | 'target' | 'container' | 'listenTo'>,
  fallbackEl?: HTMLElement | null,
): Window | HTMLElement | Document {
  if (props.scrollTarget != null && props.scrollTarget !== '') {
    return getScrollTarget(props.scrollTarget)
  }
  return resolveBackTopListenTarget(props, fallbackEl)
}

export function backTopClassName(
  options?: {
    visible?: boolean
    shape?: BackTopShape
    size?: ComponentSize
    theme?: BackTopTheme
  },
  extra?: string,
): string {
  const shape = resolveBackTopShape(options?.shape)
  const size = options?.size ?? 'md'
  const theme = resolveBackTopTheme(options?.theme)
  return cx(
    'yp-back-top',
    options?.visible && 'yp-back-top--visible',
    shape === 'square' && 'yp-back-top--square',
    size !== 'md' && `yp-back-top--${size}`,
    theme !== 'light' && `yp-back-top--${theme}`,
    extra,
  )
}

export function backTopPositionStyle(
  props: Pick<BackTopBaseProps, 'right' | 'bottom' | 'offset'>,
): Record<string, string> {
  const { right, bottom } = resolveBackTopOffset(props)
  return { right, bottom }
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function getScrollableEl(
  target: Window | HTMLElement | Document,
): HTMLElement | Window {
  if (target === window || target === document) {
    return document.documentElement
  }
  return target as HTMLElement
}

/**
 * 滚动到顶部（支持 duration 动画；prefers-reduced-motion 时瞬间）
 */
export function scrollBackToTop(
  target: Window | HTMLElement | Document,
  duration = 300,
): void {
  const el = getScrollableEl(target)
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  const ms = reduce ? 0 : duration

  if (ms <= 0) {
    if (el === document.documentElement) {
      window.scrollTo(0, 0)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    } else {
      ;(el as HTMLElement).scrollTop = 0
    }
    return
  }

  // 优先原生 smooth；自定义 duration 时用 rAF
  if (ms === 300 || ms === 450) {
    if (el === document.documentElement) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      ;(el as HTMLElement).scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }

  const begin =
    el === document.documentElement
      ? window.pageYOffset || document.documentElement.scrollTop || 0
      : (el as HTMLElement).scrollTop
  if (begin <= 0) return
  const start = performance.now()
  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / ms)
    const next = begin * (1 - easeInOutCubic(t))
    if (el === document.documentElement) {
      window.scrollTo(0, next)
    } else {
      ;(el as HTMLElement).scrollTop = next
    }
    if (t < 1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

/**
 * @param controlledShow 仅在父级显式传入 show / v-model:show 时生效。
 *   注意：Vue 将 Boolean prop 未传时也常落成 false，调用方需自行判断是否受控。
 */
export function shouldShowBackTop(
  scrollTop: number,
  visibilityHeight: number,
  controlledShow?: boolean,
): boolean {
  if (controlledShow !== undefined) return controlledShow
  if (visibilityHeight === 0) return true
  return scrollTop >= visibilityHeight
}

/** 判断 vnode 是否显式传入了 show / onUpdate:show（避免 Boolean 默认 false） */
export function isBackTopShowControlled(
  vnodeProps: Record<string, unknown> | null | undefined,
): boolean {
  if (!vnodeProps) return false
  return (
    'show' in vnodeProps ||
    'onUpdate:show' in vnodeProps ||
    'onUpdate:Show' in vnodeProps
  )
}

export { getScrollTop }
