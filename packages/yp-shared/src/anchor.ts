import { cx, normalizeSize, type ComponentSize } from './common'
import { getScrollTarget, getScrollTop, type AffixScrollTarget } from './affix'

/**
 * Anchor 锚点能力并集
 * - Ant Design：items(+children) / affix / bounds / offsetTop / targetOffset / getContainer /
 *   getCurrentAnchor / showInkInFixed / direction / replace / onChange / onClick
 * - Element Plus：container / offset / bound / duration / marker / type(default|underline) /
 *   direction / change / click / scrollTo
 * - TDesign：affixProps / bounds / container / cursor / size / targetOffset / nested item /
 *   customScroll / change / click
 * - Naive UI：type(rail|block) / showRail / showBackground / bound / ignoreGap /
 *   listenTo / affix / offsetTop / scrollTo
 * @see https://ant.design/components/anchor
 * @see https://element-plus.org/zh-CN/component/anchor
 * @see https://tdesign.tencent.com/vue-next/components/anchor
 * @see https://www.naiveui.com/zh-CN/os-theme/components/anchor
 */

export type AnchorDirection = 'vertical' | 'horizontal'
/** default/rail：左侧轨道墨条；underline：下划线；block：块状高亮（Naive） */
export type AnchorType = 'default' | 'rail' | 'underline' | 'block'
export type AnchorSizeInput = ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default'
export type AnchorScrollTarget = AffixScrollTarget

export interface AnchorItemBase {
  /** 唯一键；缺省回退 href */
  key?: string | number
  href: string
  title: string
  target?: string
  children?: AnchorItemBase[]
  /** Ant：该项 history.replaceState */
  replace?: boolean
  /** Ant：该项滚动偏移，优先于组件级 targetOffset */
  targetOffset?: number
  /** TD：点击后不走 JS 平滑滚动 */
  customScroll?: boolean
}

export interface AnchorBaseProps {
  items?: AnchorItemBase[]
  /**
   * 是否吸顶（Ant 默认 true；Naive/本库默认 false，用 sticky）
   * @default false
   */
  affix?: boolean
  /** 吸顶 / 激活计算距顶偏移（Ant / Naive） */
  offsetTop?: number
  offsetBottom?: number
  /**
   * 点击滚动目标偏移（Ant targetOffset / TD targetOffset / EP offset）
   * 缺省回退 offsetTop
   */
  targetOffset?: number
  /** EP：offset 别名 → targetOffset */
  offset?: number
  /**
   * 激活判定边界（Ant/TD bounds 默认 5；EP bound 15；Naive bound 12）
   * @default 5
   */
  bounds?: number
  /** EP / Naive：bound 别名 → bounds */
  bound?: number
  /** 滚动容器（Ant getContainer / EP·TD container / Naive listenTo） */
  getContainer?: AnchorScrollTarget
  container?: AnchorScrollTarget
  listenTo?: AnchorScrollTarget
  direction?: AnchorDirection
  /**
   * 视觉类型
   * @default 'default'
   */
  type?: AnchorType
  size?: AnchorSizeInput
  /**
   * 是否显示激活指示（EP marker / Ant ink / Naive showRail）
   * @default true
   */
  marker?: boolean
  showInkInFixed?: boolean
  showRail?: boolean
  /** Naive：块状背景 */
  showBackground?: boolean
  /**
   * 是否写入地址栏 hash（默认 false，避免文档站整页跟着跳）
   * Ant 场景可开；与 replace 配合
   */
  updateHash?: boolean
  /** Ant：history.replaceState 代替 push（需 updateHash 或自身为 true 时生效） */
  replace?: boolean
  /** Naive：忽略章节间隙，精确贴 href */
  ignoreGap?: boolean
  /** EP：滚动动画时长 ms */
  duration?: number
  /** 受控当前 href */
  activeHref?: string
  /** Ant：自定义当前高亮 */
  getCurrentAnchor?: (activeLink: string) => string
}

export function resolveAnchorDirection(
  direction?: AnchorDirection,
): AnchorDirection {
  return direction === 'horizontal' ? 'horizontal' : 'vertical'
}

export function resolveAnchorType(type?: AnchorType): AnchorType {
  if (type === 'underline' || type === 'block' || type === 'rail') return type
  return 'default'
}

export function resolveAnchorSize(size?: AnchorSizeInput): ComponentSize {
  return normalizeSize(size)
}

export function resolveAnchorBounds(
  props: Pick<AnchorBaseProps, 'bounds' | 'bound'>,
): number {
  const raw = props.bounds ?? props.bound
  if (raw == null || !Number.isFinite(raw)) return 5
  return Math.max(0, raw)
}

export function resolveAnchorTargetOffset(
  props: Pick<AnchorBaseProps, 'targetOffset' | 'offset' | 'offsetTop'>,
): number {
  const raw = props.targetOffset ?? props.offset ?? props.offsetTop
  if (raw == null || !Number.isFinite(raw)) return 0
  return raw
}

export function resolveAnchorDuration(duration?: number): number {
  if (duration == null || !Number.isFinite(duration) || duration < 0) return 300
  return duration
}

export function resolveAnchorShowMarker(
  props: Pick<AnchorBaseProps, 'marker' | 'showRail' | 'showInkInFixed' | 'affix' | 'type'>,
): boolean {
  if (props.marker === false || props.showRail === false) return false
  if (props.type === 'underline' || props.type === 'block') return false
  if (props.affix === false && props.showInkInFixed === false && props.marker == null && props.showRail == null) {
    // Ant：affix=false 时默认可不显示 ink；本库仍默认显示，除非显式关闭
  }
  return true
}

export function resolveAnchorScrollContainer(
  props: Pick<AnchorBaseProps, 'getContainer' | 'container' | 'listenTo'>,
): Window | HTMLElement | Document {
  return getScrollTarget(
    props.listenTo ?? props.container ?? props.getContainer,
  )
}

export function anchorItemKey(item: AnchorItemBase, index = 0): string {
  if (item.key != null && item.key !== '') return String(item.key)
  if (item.href) return item.href
  return `anchor-${index}`
}

/** 展平嵌套 items（保留 depth） */
export function flattenAnchorItems(
  items: AnchorItemBase[] | undefined,
  depth = 0,
): Array<AnchorItemBase & { depth: number; flatKey: string }> {
  const out: Array<AnchorItemBase & { depth: number; flatKey: string }> = []
  ;(items ?? []).forEach((item, i) => {
    const flatKey = anchorItemKey(item, i)
    out.push({ ...item, depth, flatKey })
    if (item.children?.length) {
      out.push(...flattenAnchorItems(item.children, depth + 1))
    }
  })
  return out
}

export function parseAnchorHash(href: string): string | null {
  if (!href) return null
  const i = href.indexOf('#')
  if (i < 0) return null
  const hash = href.slice(i + 1)
  if (!hash) return null
  try {
    return decodeURIComponent(hash)
  } catch {
    return hash
  }
}

function cssEscape(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return CSS.escape(value)
  }
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
}

export function getAnchorTargetElement(href: string): HTMLElement | null {
  const id = parseAnchorHash(href)
  if (!id || typeof document === 'undefined') return null
  return (
    document.getElementById(id) ||
    (document.querySelector(
      `[name="${cssEscape(id)}"]`,
    ) as HTMLElement | null)
  )
}

function getOffsetTopInContainer(
  element: HTMLElement,
  container: Window | HTMLElement | Document,
): number {
  if (!element.getClientRects().length) return 0
  const rect = element.getBoundingClientRect()
  if (container === window || container === document) {
    return rect.top
  }
  const cRect = (container as HTMLElement).getBoundingClientRect()
  return rect.top - cRect.top
}

/**
 * 根据滚动位置计算当前激活 href（取不超过 offset+bounds 的最近 section）
 */
export function getActiveAnchorHref(
  hrefs: string[],
  container: Window | HTMLElement | Document,
  offsetTop = 0,
  bounds = 5,
  linkOffsets?: Record<string, number>,
): string {
  let active = ''
  let activeTop = -Infinity
  hrefs.forEach((href) => {
    const el = getAnchorTargetElement(href)
    if (!el) return
    const linkOffset = linkOffsets?.[href] ?? offsetTop
    const top = getOffsetTopInContainer(el, container)
    if (top <= linkOffset + bounds && top >= activeTop) {
      activeTop = top
      active = href
    }
  })
  if (!active && hrefs.length) {
    // 滚过全部后仍高亮最后一项
    const scrollTop = getScrollTop(container)
    if (scrollTop > 0) active = hrefs[hrefs.length - 1] ?? ''
  }
  return active
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * 滚动容器使目标进入视口，保留 targetOffset
 */
export function scrollToAnchorHref(
  href: string,
  options: {
    container?: Window | HTMLElement | Document
    targetOffset?: number
    duration?: number
    customScroll?: boolean
  } = {},
): void {
  const el = getAnchorTargetElement(href)
  if (!el || typeof window === 'undefined') return
  if (options.customScroll) {
    // 仅在目标容器内滚动，避免 scrollIntoView 带动整页
    const container = options.container ?? window
    const offset = options.targetOffset ?? 0
    const topInView = getOffsetTopInContainer(el, container)
    const current = getScrollTop(container)
    const target = current + topInView - offset
    if (container === window || container === document) {
      window.scrollTo(0, target)
    } else {
      ;(container as HTMLElement).scrollTop = target
    }
    return
  }

  const container = options.container ?? window
  const offset = options.targetOffset ?? 0
  const duration = options.duration ?? 300
  const topInView = getOffsetTopInContainer(el, container)
  const current = getScrollTop(container)
  const target = current + topInView - offset

  const reduce =
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  const ms = reduce ? 0 : duration

  if (ms <= 0) {
    if (container === window || container === document) {
      window.scrollTo(0, target)
    } else {
      ;(container as HTMLElement).scrollTop = target
    }
    return
  }

  const start = performance.now()
  const from = current
  const delta = target - from
  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / ms)
    const next = from + delta * easeInOutCubic(t)
    if (container === window || container === document) {
      window.scrollTo(0, next)
    } else {
      ;(container as HTMLElement).scrollTop = next
    }
    if (t < 1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

/**
 * 更新地址栏 hash。默认不调用；仅 updateHash/replace 显式开启时写入，
 * 避免 VitePress 等站点监听 hash 后整页滚动错位。
 */
export function updateAnchorHistory(
  href: string,
  options?: boolean | { replace?: boolean; updateHash?: boolean },
): void {
  if (typeof window === 'undefined' || !href) return
  const opts =
    typeof options === 'boolean'
      ? { replace: options, updateHash: options }
      : options ?? {}
  // 兼容旧签名：传 true 表示 replace；未开启 updateHash 且 replace 不为 true 则跳过
  const shouldWrite = opts.updateHash === true || opts.replace === true
  if (!shouldWrite) return

  const url = href.startsWith('#')
    ? `${window.location.pathname}${window.location.search}${href}`
    : href
  try {
    if (opts.replace) window.history.replaceState(null, '', url)
    else window.history.pushState(null, '', url)
  } catch {
    // ignore
  }
}

export function anchorClassName(
  options?: {
    affix?: boolean
    direction?: AnchorDirection
    type?: AnchorType
    size?: ComponentSize
    showBackground?: boolean
  },
  extra?: string,
): string {
  const direction = resolveAnchorDirection(options?.direction)
  const type = resolveAnchorType(options?.type)
  const size = options?.size ?? 'md'
  return cx(
    'yp-anchor',
    options?.affix && 'yp-anchor--affix',
    direction === 'horizontal' && 'yp-anchor--horizontal',
    type !== 'default' && `yp-anchor--${type}`,
    size !== 'md' && `yp-anchor--${size}`,
    options?.showBackground && 'yp-anchor--bg',
    extra,
  )
}

export function anchorLinkClassName(
  options?: { active?: boolean; depth?: number },
  extra?: string,
): string {
  return cx(
    'yp-anchor__link',
    options?.active && 'yp-anchor__link--active',
    options?.depth ? `yp-anchor__link--depth-${Math.min(options.depth, 3)}` : '',
    extra,
  )
}

export { getScrollTop }
