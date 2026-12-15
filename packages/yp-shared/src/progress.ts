import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Progress 配置并集：
 * Element Plus Progress / Ant Design Progress / TDesign Progress / Naive UI Progress
 */
export type ProgressType = 'line' | 'circle' | 'dashboard' | 'plump'
export type ProgressTypeInput = ProgressType | 'line' | 'circle' | 'dashboard' | 'plump'

/** 规范化后的状态 */
export type ProgressStatus = 'normal' | 'success' | 'exception' | 'warning' | 'active'
/**
 * 输入别名：
 * Ant exception；TD·Naive error→exception；Naive default→normal；EP warning
 */
export type ProgressStatusInput =
  | ProgressStatus
  | 'error'
  | 'default'
  | 'info'
  | 'exception'

export type ProgressStrokeLinecap = 'round' | 'butt' | 'square'
export type ProgressIndicatorPlacement = 'inside' | 'outside'
export type ProgressGapPlacement = 'top' | 'bottom' | 'left' | 'right' | 'start' | 'end'

export type ProgressSizeInput =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'default'
  | number
  | string

export type ProgressColorInput =
  | string
  | string[]
  | ((percent: number) => string)
  | { from?: string; to?: string; direction?: string }
  | Record<string, string>

export interface ProgressSuccessConfig {
  percent?: number
  percentage?: number
  strokeColor?: string
  color?: string
}

export interface ProgressBaseProps {
  /** Ant percent；EP·TD·Naive percentage */
  percent?: number
  percentage?: number
  /** Ant·EP·Naive type；TD theme（含 plump） */
  type?: ProgressTypeInput
  theme?: ProgressTypeInput
  /** 状态 */
  status?: ProgressStatusInput
  /**
   * 是否显示文案/图标：
   * Ant showInfo；EP showText；Naive showIndicator；TD label(boolean)
   */
  showInfo?: boolean
  showText?: boolean
  showIndicator?: boolean
  /** TD label：true 默认文案；false 隐藏；string 自定义 */
  label?: boolean | string
  /** 尺寸；TD size；Ant size */
  size?: ProgressSizeInput
  /** 线宽；EP stroke-width；Ant·Naive·TD strokeWidth */
  strokeWidth?: number
  /** 进度条颜色；Ant strokeColor；EP·TD·Naive color */
  strokeColor?: ProgressColorInput
  color?: ProgressColorInput
  /** 轨道颜色；Ant railColor/trailColor；Naive railColor；TD trackColor */
  trailColor?: string
  railColor?: string
  trackColor?: string
  /** 端点样式 */
  strokeLinecap?: ProgressStrokeLinecap
  /** 环形画布宽度；EP width；Ant 旧 width */
  width?: number
  /**
   * 文案在条内：
   * EP textInside；Naive indicatorPosition/indicatorPlacement=inside
   */
  textInside?: boolean
  indicatorPosition?: ProgressIndicatorPlacement
  indicatorPlacement?: ProgressIndicatorPlacement
  /** 自定义文案；Ant·EP format */
  format?: (percent: number, successPercent?: number) => string
  /** Naive unit，默认 % */
  unit?: string
  /** EP indeterminate；Naive processing；也可配合 status=active */
  indeterminate?: boolean
  processing?: boolean
  /** EP striped / striped-flow */
  striped?: boolean
  stripedFlow?: boolean
  /** EP duration：indeterminate / striped-flow 动画秒数 */
  duration?: number
  /** Dashboard 缺口角度；Ant·Naive gapDegree */
  gapDegree?: number
  /** Naive gapOffsetDegree */
  gapOffsetDegree?: number
  /** Ant gapPlacement / gapPosition */
  gapPlacement?: ProgressGapPlacement
  gapPosition?: ProgressGapPlacement
  /** Ant success 分段 */
  success?: ProgressSuccessConfig
  /** Ant steps（线性分段） */
  steps?: number | { count: number; gap?: number }
  /** Naive borderRadius / fillBorderRadius */
  borderRadius?: number | string
  fillBorderRadius?: number | string
  className?: string
  customClass?: string
}

export function resolveProgressPercent(
  props: Pick<ProgressBaseProps, 'percent' | 'percentage'>,
): number {
  const raw = props.percent ?? props.percentage ?? 0
  return clampPercent(Number(raw))
}

export function resolveProgressType(
  props: Pick<ProgressBaseProps, 'type' | 'theme'>,
): ProgressType {
  const raw = props.type ?? props.theme ?? 'line'
  if (raw === 'circle' || raw === 'dashboard' || raw === 'plump' || raw === 'line') return raw
  return 'line'
}

export function resolveProgressStatus(
  props: Pick<ProgressBaseProps, 'status' | 'percent' | 'percentage'>,
  percent = resolveProgressPercent(props),
): ProgressStatus {
  const raw = props.status
  if (raw === 'error' || raw === 'exception') return 'exception'
  if (raw === 'warning') return 'warning'
  if (raw === 'success') return 'success'
  if (raw === 'active') return 'active'
  if (raw === 'info' || raw === 'default' || raw === 'normal') return 'normal'
  // 未指定时：满进度默认 success（对齐 Ant/EP）
  if (raw == null && percent >= 100) return 'success'
  return 'normal'
}

export function resolveProgressShowInfo(
  props: Pick<ProgressBaseProps, 'showInfo' | 'showText' | 'showIndicator' | 'label'>,
): boolean {
  if (props.showInfo != null) return Boolean(props.showInfo)
  if (props.showText != null) return Boolean(props.showText)
  if (props.showIndicator != null) return Boolean(props.showIndicator)
  if (props.label != null) return props.label !== false
  return true
}

export function resolveProgressLabelText(
  props: Pick<ProgressBaseProps, 'label'>,
): string {
  return typeof props.label === 'string' ? props.label : ''
}

export function resolveProgressSize(size?: ProgressSizeInput): ComponentSize {
  if (typeof size === 'number') return 'md'
  return normalizeSize(size as ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default')
}

export function resolveProgressStrokeWidth(
  props: Pick<ProgressBaseProps, 'strokeWidth' | 'size' | 'type' | 'theme' | 'textInside'>,
): number {
  if (props.strokeWidth != null && Number(props.strokeWidth) > 0) {
    return Number(props.strokeWidth)
  }
  const type = resolveProgressType(props)
  if (type === 'plump') return 16
  if (props.textInside) return 16
  const size = resolveProgressSize(props.size)
  if (type === 'circle' || type === 'dashboard') {
    if (size === 'sm') return 4
    if (size === 'lg') return 8
    return 6
  }
  if (size === 'sm') return 4
  if (size === 'lg') return 12
  return 8
}

export function resolveProgressStrokeColor(
  props: Pick<ProgressBaseProps, 'strokeColor' | 'color'>,
): ProgressColorInput | undefined {
  return props.strokeColor ?? props.color
}

export function resolveProgressTrailColor(
  props: Pick<ProgressBaseProps, 'trailColor' | 'railColor' | 'trackColor'>,
): string | undefined {
  return props.trailColor ?? props.railColor ?? props.trackColor
}

export function resolveProgressStrokeLinecap(
  strokeLinecap?: ProgressStrokeLinecap,
): ProgressStrokeLinecap {
  if (strokeLinecap === 'butt' || strokeLinecap === 'square' || strokeLinecap === 'round') {
    return strokeLinecap
  }
  return 'round'
}

export function resolveProgressWidth(
  props: Pick<ProgressBaseProps, 'width' | 'size'>,
): number {
  if (props.width != null && Number(props.width) > 0) return Number(props.width)
  if (typeof props.size === 'number' && props.size > 0) return props.size
  const size = resolveProgressSize(props.size)
  if (size === 'sm') return 64
  if (size === 'lg') return 120
  return 80
}

export function resolveProgressTextInside(
  props: Pick<
    ProgressBaseProps,
    'textInside' | 'indicatorPosition' | 'indicatorPlacement' | 'type' | 'theme'
  >,
): boolean {
  if (props.textInside != null) return Boolean(props.textInside)
  const pos = props.indicatorPosition ?? props.indicatorPlacement
  if (pos === 'inside') return true
  if (pos === 'outside') return false
  return resolveProgressType(props) === 'plump'
}

export function resolveProgressIndeterminate(
  props: Pick<ProgressBaseProps, 'indeterminate' | 'processing' | 'status'>,
): boolean {
  if (props.indeterminate != null) return Boolean(props.indeterminate)
  if (props.processing != null) return Boolean(props.processing)
  return props.status === 'active'
}

export function resolveProgressUnit(unit?: string): string {
  return unit != null ? unit : '%'
}

export function resolveProgressGapDegree(
  props: Pick<ProgressBaseProps, 'gapDegree' | 'type' | 'theme'>,
): number {
  if (props.gapDegree != null) return Math.min(295, Math.max(0, Number(props.gapDegree) || 0))
  return resolveProgressType(props) === 'dashboard' ? 75 : 0
}

export function resolveProgressGapPlacement(
  props: Pick<ProgressBaseProps, 'gapPlacement' | 'gapPosition'>,
): ProgressGapPlacement {
  const raw = props.gapPlacement ?? props.gapPosition ?? 'bottom'
  if (
    raw === 'top' ||
    raw === 'bottom' ||
    raw === 'left' ||
    raw === 'right' ||
    raw === 'start' ||
    raw === 'end'
  ) {
    return raw
  }
  return 'bottom'
}

export function resolveProgressSuccessPercent(
  props: Pick<ProgressBaseProps, 'success'>,
): number {
  const s = props.success
  if (!s) return 0
  return clampPercent(Number(s.percent ?? s.percentage ?? 0))
}

export function resolveProgressSuccessColor(
  props: Pick<ProgressBaseProps, 'success'>,
): string | undefined {
  const s = props.success
  if (!s) return undefined
  return s.strokeColor ?? s.color
}

export function resolveProgressSteps(
  steps?: ProgressBaseProps['steps'],
): { count: number; gap: number } | null {
  if (steps == null) return null
  if (typeof steps === 'number') {
    return steps > 0 ? { count: Math.floor(steps), gap: 2 } : null
  }
  const count = Math.floor(Number(steps.count) || 0)
  if (count <= 0) return null
  return { count, gap: steps.gap != null ? Number(steps.gap) : 2 }
}

export function resolveProgressClassName(
  props: Pick<ProgressBaseProps, 'className' | 'customClass'>,
): string {
  return props.className ?? props.customClass ?? ''
}

export function clampPercent(n?: number): number {
  if (n == null || Number.isNaN(Number(n))) return 0
  return Math.min(100, Math.max(0, Number(n)))
}

/** 解析最终填充色（字符串）；函数/数组取当前百分比对应色 */
export function resolveProgressFillColor(
  color: ProgressColorInput | undefined,
  percent: number,
  status: ProgressStatus,
): string {
  if (color != null) {
    if (typeof color === 'string') return color
    if (typeof color === 'function') return color(percent)
    if (Array.isArray(color)) {
      // EP: [{color, percentage}, ...] 简化为 string[] 时按比例取
      if (!color.length) return statusColor(status)
      const idx = Math.min(
        color.length - 1,
        Math.max(0, Math.ceil((percent / 100) * color.length) - 1),
      )
      const item = color[idx] as string | { color?: string; percentage?: number }
      if (typeof item === 'string') return item
      if (item && typeof item === 'object' && item.color) return item.color
    }
    if (typeof color === 'object') {
      const grad = color as { from?: string; to?: string; direction?: string }
      if (grad.from || grad.to) {
        const from = grad.from || grad.to || statusColor(status)
        const to = grad.to || grad.from || statusColor(status)
        const dir = grad.direction || 'to right'
        return `linear-gradient(${dir}, ${from}, ${to})`
      }
      // Ant circle gradient object { '0%': '#108ee9', '100%': '#87d068' }
      const entries = Object.entries(color as Record<string, string>)
      if (entries.length) {
        const stops = entries
          .map(([k, v]) => `${v} ${k}`)
          .join(', ')
        return `linear-gradient(to right, ${stops})`
      }
    }
  }
  return statusColor(status)
}

function statusColor(status: ProgressStatus): string {
  if (status === 'success') return 'var(--yp-color-success)'
  if (status === 'exception') return 'var(--yp-color-danger)'
  if (status === 'warning') return 'var(--yp-color-warning)'
  return 'var(--yp-color-primary)'
}

export function formatProgressText(
  props: ProgressBaseProps,
  percent = resolveProgressPercent(props),
  successPercent = resolveProgressSuccessPercent(props),
): string {
  const label = resolveProgressLabelText(props)
  if (label) return label
  if (typeof props.format === 'function') {
    return String(props.format(percent, successPercent) ?? '')
  }
  const unit = resolveProgressUnit(props.unit)
  return `${percent}${unit}`
}

/** 状态图标 path（勾 / 叉），用于线型旁与环形中心 */
export const PROGRESS_STATUS_ICON = {
  success:
    'M4.5 8.2L6.8 10.5L11.5 5.5',
  exception:
    'M5 5L11 11M11 5L5 11',
} as const

export function progressClassName(
  props: {
    type?: ProgressType
    status?: ProgressStatus
    size?: ComponentSize
    textInside?: boolean
    indeterminate?: boolean
    striped?: boolean
    stripedFlow?: boolean
    steps?: boolean
  } = {},
  extra?: string,
): string {
  const visualType =
    props.type === 'dashboard' ? 'circle' : props.type === 'plump' ? 'line' : props.type
  return cx(
    'yp-progress',
    visualType === 'circle' && 'yp-progress--circle',
    props.type === 'dashboard' && 'yp-progress--dashboard',
    props.type === 'plump' && 'yp-progress--plump',
    props.status && props.status !== 'normal' && `yp-progress--${props.status}`,
    props.size && props.size !== 'md' && `yp-progress--${props.size}`,
    props.textInside && 'yp-progress--text-inside',
    props.indeterminate && 'yp-progress--indeterminate',
    props.striped && 'yp-progress--striped',
    props.stripedFlow && 'yp-progress--striped-flow',
    props.steps && 'yp-progress--steps',
    extra,
  )
}
