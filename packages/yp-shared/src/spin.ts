import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Spin / Loading 配置并集：
 * Element Plus Loading / Ant Design Spin / TDesign Loading / Naive UI Spin
 */
export type SpinSizeInput = ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default' | number | string

export interface SpinBaseProps {
  /** Ant spinning；TD loading；Naive show */
  spinning?: boolean
  loading?: boolean
  show?: boolean
  /** 延迟显示（ms），防闪烁；Ant / TD / Naive */
  delay?: number
  /** 尺寸；Naive 亦支持 number(px) */
  size?: SpinSizeInput
  /** 文案：Ant tip/description；EP·TD text；Naive description */
  tip?: string
  text?: string
  description?: string
  /** 全屏遮罩；Ant / EP / TD */
  fullscreen?: boolean
  /** 锁定滚动；EP lock；TD preventScrollThrough */
  lock?: boolean
  preventScrollThrough?: boolean
  /** 是否显示遮罩层；TD showOverlay，默认 true（有子内容时） */
  showOverlay?: boolean
  /** 遮罩背景；EP background */
  background?: string
  /** 继承父级文字颜色；TD inheritColor */
  inheritColor?: boolean
  /**
   * 指示符：
   * - true / 省略：默认转圈
   * - false：不显示指示符（仅文案/遮罩）
   * - 其他：由框架侧作为自定义节点
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  indicator?: boolean | any
  /** 包裹层 class；Ant wrapperClassName；Naive contentClass */
  wrapperClassName?: string
  contentClass?: string
  className?: string
  customClass?: string
  zIndex?: number
  /**
   * 进度百分比；Ant percent。
   * number：确定进度；'auto'：不确定进度环
   */
  percent?: number | 'auto'
}

/** 命令式 Loading.service 配置（对齐 EP Loading / TD LoadingPlugin） */
export interface SpinServiceOptions extends SpinBaseProps {
  /** 挂载目标；EP target；字符串走 querySelector，默认 body */
  target?: string | HTMLElement
  /** 同挂到 body；EP body */
  body?: boolean
  /** 关闭前；返回 false 阻止关闭 */
  beforeClose?: () => boolean | void
  /** 关闭后 */
  closed?: () => void
  onClose?: () => void
}

export interface SpinGlobalConfig {
  delay?: number
  size?: SpinSizeInput
  tip?: string
  text?: string
  background?: string
  showOverlay?: boolean
  lock?: boolean
  zIndex?: number
}

export interface ResolvedSpinSize {
  token: ComponentSize
  /** 自定义 px；有值时优先 */
  px?: number
}

let globalSpinConfig: SpinGlobalConfig = {
  delay: 0,
  size: 'md',
  showOverlay: true,
  lock: false,
  zIndex: 2000,
}

export function getSpinGlobalConfig(): SpinGlobalConfig {
  return { ...globalSpinConfig }
}

export function setSpinGlobalConfig(config: SpinGlobalConfig): void {
  globalSpinConfig = { ...globalSpinConfig, ...config }
}

export function resolveSpinSpinning(
  props: Pick<SpinBaseProps, 'spinning' | 'loading' | 'show'>,
  defaultValue = true,
): boolean {
  if (props.spinning != null) return Boolean(props.spinning)
  if (props.loading != null) return Boolean(props.loading)
  if (props.show != null) return Boolean(props.show)
  return defaultValue
}

export function resolveSpinTip(
  props: Pick<SpinBaseProps, 'tip' | 'text' | 'description'>,
): string {
  return props.tip ?? props.text ?? props.description ?? getSpinGlobalConfig().tip ?? getSpinGlobalConfig().text ?? ''
}

export function resolveSpinSize(size?: SpinSizeInput): ResolvedSpinSize {
  const raw = size ?? getSpinGlobalConfig().size ?? 'md'
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return { token: 'md', px: raw }
  }
  if (typeof raw === 'string' && /^\d+(\.\d+)?(px)?$/.test(raw.trim())) {
    return { token: 'md', px: Number.parseFloat(raw) }
  }
  return { token: normalizeSize(raw as ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default') }
}

export function resolveSpinDelay(delay?: number): number {
  if (delay != null) return Math.max(0, Number(delay) || 0)
  return Math.max(0, Number(getSpinGlobalConfig().delay) || 0)
}

export function resolveSpinLock(
  props: Pick<SpinBaseProps, 'lock' | 'preventScrollThrough'>,
): boolean {
  if (props.lock != null) return Boolean(props.lock)
  if (props.preventScrollThrough != null) return Boolean(props.preventScrollThrough)
  return Boolean(getSpinGlobalConfig().lock)
}

export function resolveSpinShowOverlay(showOverlay?: boolean): boolean {
  if (showOverlay != null) return Boolean(showOverlay)
  return getSpinGlobalConfig().showOverlay !== false
}

export function resolveSpinBackground(background?: string): string | undefined {
  return background ?? getSpinGlobalConfig().background
}

export function resolveSpinZIndex(zIndex?: number): number | undefined {
  if (zIndex != null) return Number(zIndex)
  return getSpinGlobalConfig().zIndex
}

export function resolveSpinShowIndicator(indicator?: SpinBaseProps['indicator']): boolean {
  if (indicator === false) return false
  return true
}

export function resolveSpinClassName(
  props: Pick<SpinBaseProps, 'className' | 'customClass' | 'wrapperClassName'>,
): string {
  return props.className ?? props.customClass ?? props.wrapperClassName ?? ''
}

export function resolveSpinContentClass(
  props: Pick<SpinBaseProps, 'contentClass' | 'wrapperClassName'>,
): string {
  return props.contentClass ?? ''
}

export function resolveSpinPercent(percent?: number | 'auto'): number | 'auto' | undefined {
  if (percent === 'auto') return 'auto'
  if (typeof percent === 'number' && Number.isFinite(percent)) {
    return Math.max(0, Math.min(100, percent))
  }
  return undefined
}

export function spinClassName(
  props: {
    spinning?: boolean
    fullscreen?: boolean
    size?: ComponentSize
    inheritColor?: boolean
    hasChildren?: boolean
    nested?: boolean
  } = {},
  extra?: string,
): string {
  return cx(
    'yp-spin',
    props.spinning && 'yp-spin--spinning',
    props.fullscreen && 'yp-spin--fullscreen',
    props.size && `yp-spin--${props.size}`,
    props.inheritColor && 'yp-spin--inherit',
    props.hasChildren && 'yp-spin--nested',
    props.nested && 'yp-spin--nested',
    extra,
  )
}

export function spinMaskClassName(extra?: string): string {
  return cx('yp-spin__mask', extra)
}

export function spinIndicatorClassName(extra?: string): string {
  return cx('yp-spin__indicator', extra)
}

/** 进度环 SVG 圆周长（r=10，viewBox 0 0 24 24） */
export const SPIN_PROGRESS_CIRCUMFERENCE = 2 * Math.PI * 10

export function spinProgressDashoffset(percent: number): number {
  const p = Math.max(0, Math.min(100, percent)) / 100
  return SPIN_PROGRESS_CIRCUMFERENCE * (1 - p)
}

export function resolveSpinServiceTarget(
  options: Pick<SpinServiceOptions, 'target' | 'body' | 'fullscreen'>,
): HTMLElement {
  if (typeof document === 'undefined') {
    return null as unknown as HTMLElement
  }
  // EP：默认挂 body；显式 target 且非 body 时挂到目标节点
  if (options.body || options.target == null) return document.body
  if (typeof options.target === 'string') {
    return (document.querySelector(options.target) as HTMLElement) || document.body
  }
  return options.target
}
