import { cx } from './common'

/**
 * Marquee 跑马灯能力并集
 * - 主对齐 Naive UI NMarquee：autoFill / speed(px/s)
 * - Ant 生态常用 react-fast-marquee：play / pauseOnHover / pauseOnClick /
 *   direction / delay / loop / gradient / onFinish / onCycleComplete
 * - TDesign NoticeBar.marquee：speed / loop(-1 无限) / delay；direction horizontal|vertical
 * - Element Plus Marquee PR：direction / pauseOnHover / play·pause 控制
 *
 * @see https://www.naiveui.com/zh-CN/os-theme/components/marquee
 * @see https://www.npmjs.com/package/react-fast-marquee
 * @see https://tdesign.tencent.com/mobile-vue/components/notice-bar
 */

/** 滚动方向（react-fast-marquee）；兼容 TD horizontal/vertical */
export type MarqueeDirection =
  | 'left'
  | 'right'
  | 'up'
  | 'down'
  | 'horizontal'
  | 'vertical'

export type MarqueeAxis = 'x' | 'y'
export type MarqueeSign = 1 | -1

export interface MarqueeBaseProps {
  /**
   * 速度，单位 px/s（Naive / react-fast-marquee）
   * @default 48
   */
  speed?: number
  /**
   * 是否用内容重复铺满容器空白（Naive）
   * @default false
   */
  autoFill?: boolean
  /**
   * 是否播放；false 暂停（react-fast-marquee play）
   * @default true
   */
  play?: boolean
  /**
   * 悬停暂停（react-fast-marquee / EP PR）
   * @default true
   */
  pauseOnHover?: boolean
  /**
   * 按住暂停（react-fast-marquee）
   * @default false
   */
  pauseOnClick?: boolean
  /**
   * 方向：left/right/up/down；别名 horizontal→left、vertical→up（TD）
   * @default 'left'
   */
  direction?: MarqueeDirection
  /**
   * 启动延迟，单位秒（react-fast-marquee / TD delay）
   * @default 0
   */
  delay?: number
  /**
   * 循环次数：0 或 -1 表示无限（RFM 0 / TD -1）；正整数为有限次数
   * @default 0
   */
  loop?: number
  /**
   * 两端渐变遮罩（react-fast-marquee）
   * @default false
   */
  gradient?: boolean
  /** 渐变颜色 */
  gradientColor?: string
  /** 渐变宽度（px 或 CSS 长度） */
  gradientWidth?: number | string
}

export function resolveMarqueeSpeed(
  props: Pick<MarqueeBaseProps, 'speed'>,
): number {
  const n = Number(props.speed)
  if (Number.isFinite(n) && n > 0) return n
  return 48
}

export function resolveMarqueeAutoFill(
  props: Pick<MarqueeBaseProps, 'autoFill'>,
): boolean {
  return props.autoFill === true
}

export function resolveMarqueePlay(
  props: Pick<MarqueeBaseProps, 'play'>,
): boolean {
  return props.play !== false
}

export function resolveMarqueePauseOnHover(
  props: Pick<MarqueeBaseProps, 'pauseOnHover'>,
): boolean {
  // 未传时默认开启（比 RFM 默认 false 更友好）
  return props.pauseOnHover !== false
}

export function resolveMarqueePauseOnClick(
  props: Pick<MarqueeBaseProps, 'pauseOnClick'>,
): boolean {
  return props.pauseOnClick === true
}

export function resolveMarqueeDirection(
  props: Pick<MarqueeBaseProps, 'direction'>,
): 'left' | 'right' | 'up' | 'down' {
  const d = props.direction
  if (d === 'horizontal' || d === 'left' || d == null) return 'left'
  if (d === 'vertical' || d === 'up') return 'up'
  if (d === 'right' || d === 'down') return d
  return 'left'
}

export function resolveMarqueeAxis(
  direction: 'left' | 'right' | 'up' | 'down',
): MarqueeAxis {
  return direction === 'up' || direction === 'down' ? 'y' : 'x'
}

/** CSS animation direction：right/down 用 reverse */
export function resolveMarqueeAnimationDirection(
  direction: 'left' | 'right' | 'up' | 'down',
): 'normal' | 'reverse' {
  return direction === 'right' || direction === 'down' ? 'reverse' : 'normal'
}

export function resolveMarqueeDelay(
  props: Pick<MarqueeBaseProps, 'delay'>,
): number {
  const n = Number(props.delay)
  if (Number.isFinite(n) && n >= 0) return n
  return 0
}

/**
 * 规范化循环次数：返回正整数表示有限次；Infinity 表示无限
 * RFM: 0 → 无限；TD: -1 → 无限；正整数 → 有限
 */
export function resolveMarqueeLoop(
  props: Pick<MarqueeBaseProps, 'loop'>,
): number {
  const n = Number(props.loop)
  if (!Number.isFinite(n) || n === 0 || n === -1) return Number.POSITIVE_INFINITY
  if (n < 0) return Number.POSITIVE_INFINITY
  return Math.floor(n)
}

export function resolveMarqueeGradient(
  props: Pick<MarqueeBaseProps, 'gradient'>,
): boolean {
  return props.gradient === true
}

export function resolveMarqueeGradientColor(
  props: Pick<MarqueeBaseProps, 'gradientColor'>,
): string {
  return props.gradientColor || 'var(--yp-color-bg, #fff)'
}

export function resolveMarqueeGradientWidth(
  props: Pick<MarqueeBaseProps, 'gradientWidth'>,
): string {
  const w = props.gradientWidth
  if (w == null) return '120px'
  if (typeof w === 'number') return `${w}px`
  return String(w)
}

/** autoFill 时一组内需要重复的份数 */
export function computeMarqueeRepeatCount(
  contentSize: number,
  containerSize: number,
  autoFill: boolean,
): number {
  if (!autoFill) return 1
  if (contentSize <= 0 || containerSize <= 0) return 1
  return Math.max(1, Math.ceil(containerSize / contentSize))
}

/** 动画时长（秒）= 单组尺寸 / 速度 */
export function computeMarqueeDuration(
  groupSize: number,
  speedPxPerSec: number,
): number {
  if (groupSize <= 0 || speedPxPerSec <= 0) return 0
  return groupSize / speedPxPerSec
}

export function marqueeClassName(
  options?: {
    direction?: 'left' | 'right' | 'up' | 'down'
    vertical?: boolean
    pauseOnHover?: boolean
    pauseOnClick?: boolean
    playing?: boolean
    gradient?: boolean
  },
  extra?: string,
): string {
  const dir = options?.direction ?? 'left'
  const vertical = options?.vertical ?? resolveMarqueeAxis(dir) === 'y'
  return cx(
    'yp-marquee',
    vertical ? 'yp-marquee--vertical' : 'yp-marquee--horizontal',
    `yp-marquee--${dir}`,
    options?.pauseOnHover && 'yp-marquee--pause-hover',
    options?.pauseOnClick && 'yp-marquee--pause-click',
    options?.playing === false && 'yp-marquee--paused',
    options?.gradient && 'yp-marquee--gradient',
    extra,
  )
}

export function marqueeCssVars(options: {
  duration: number
  delay: number
  iteration: number | 'infinite'
  animationDirection: 'normal' | 'reverse'
  playing: boolean
  gradientColor?: string
  gradientWidth?: string
}): Record<string, string> {
  const iteration =
    options.iteration === 'infinite' || !Number.isFinite(options.iteration)
      ? 'infinite'
      : String(Math.max(1, Math.floor(options.iteration as number)))
  return {
    '--yp-marquee-duration': `${Math.max(0, options.duration)}s`,
    '--yp-marquee-delay': `${Math.max(0, options.delay)}s`,
    '--yp-marquee-iteration': iteration,
    '--yp-marquee-direction': options.animationDirection,
    '--yp-marquee-play-state': options.playing ? 'running' : 'paused',
    '--yp-marquee-gradient-color':
      options.gradientColor || 'var(--yp-color-bg, #fff)',
    '--yp-marquee-gradient-width': options.gradientWidth || '120px',
  }
}

/** @deprecated 使用 marqueeCssVars；保留兼容旧 speed=时长写法的迁移提示 */
export function marqueeInlineStyle(
  props: MarqueeBaseProps = {},
): Record<string, string> {
  // 旧实现把 speed 当秒数；新实现为 px/s，时长由组件测量后写入 --yp-marquee-duration
  void resolveMarqueeSpeed(props)
  return marqueeCssVars({
    duration: 0,
    delay: resolveMarqueeDelay(props),
    iteration: resolveMarqueeLoop(props),
    animationDirection: resolveMarqueeAnimationDirection(
      resolveMarqueeDirection(props),
    ),
    playing: resolveMarqueePlay(props),
    gradientColor: resolveMarqueeGradientColor(props),
    gradientWidth: resolveMarqueeGradientWidth(props),
  })
}
