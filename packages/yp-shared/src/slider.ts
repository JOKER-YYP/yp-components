import { cx, normalizeSize, type ComponentSize } from './common'

export type SliderValue = number | [number, number]

export type SliderMarks =
  | number[]
  | Record<number, string | { label?: string; style?: Record<string, string> }>

export interface SliderMarkItem {
  value: number
  label: string
  style?: Record<string, string>
}

/**
 * Slider 配置并集：Element Plus / Ant Design / TDesign / Naive UI
 */
export interface SliderBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  disabled?: boolean
  min?: number
  max?: number
  step?: number | 'mark' | null
  block?: boolean
  /** 双滑块区间；值类型为 [number, number] */
  range?: boolean
  /** EP / Naive vertical；TD layout；Ant orientation */
  vertical?: boolean
  layout?: 'horizontal' | 'vertical'
  orientation?: 'horizontal' | 'vertical'
  /** 垂直高度；EP height */
  height?: number | string
  /** 反向；Ant / Naive reverse */
  reverse?: boolean
  /** EP show-stops；TD showStep；Ant dots */
  showStops?: boolean
  showStep?: boolean
  dots?: boolean
  /** 刻度 */
  marks?: SliderMarks
  /** Ant：marks 是否包含区间填充，默认 true */
  included?: boolean
  /** EP show-tooltip；Naive tooltip；TD label */
  showTooltip?: boolean
  tooltip?: boolean
  /** Naive：始终显示 tooltip */
  alwaysShowTooltip?: boolean
  /** EP format-tooltip；Ant tooltip.formatter；TD label 函数/字符串 */
  formatTooltip?: (value: number) => string | number | null
  tipFormatter?: (value: number) => string | number | null
  label?: boolean | string | ((value: number) => string)
  /** EP show-input；TD inputNumberProps !== false */
  showInput?: boolean
  inputNumberProps?: boolean | Record<string, unknown>
  /** 键盘调节，默认 true */
  keyboard?: boolean
}

export function resolveSliderMin(props: Pick<SliderBaseProps, 'min'>): number {
  return props.min != null && Number.isFinite(props.min) ? props.min : 0
}

export function resolveSliderMax(props: Pick<SliderBaseProps, 'max'>): number {
  return props.max != null && Number.isFinite(props.max) ? props.max : 100
}

export function resolveSliderStep(
  props: Pick<SliderBaseProps, 'step'>,
): number | 'mark' | null {
  if (props.step === null || props.step === 'mark') return props.step
  if (props.step == null) return 1
  const n = Number(props.step)
  return Number.isFinite(n) && n > 0 ? n : 1
}

export function resolveSliderVertical(
  props: Pick<SliderBaseProps, 'vertical' | 'layout' | 'orientation'>,
): boolean {
  if (props.vertical != null) return Boolean(props.vertical)
  if (props.layout === 'vertical' || props.orientation === 'vertical') return true
  return false
}

export function resolveSliderShowStops(
  props: Pick<SliderBaseProps, 'showStops' | 'showStep' | 'dots'>,
): boolean {
  return Boolean(props.showStops ?? props.showStep ?? props.dots)
}

export function resolveSliderShowTooltip(
  props: Pick<SliderBaseProps, 'showTooltip' | 'tooltip' | 'label'>,
): boolean {
  if (props.showTooltip != null) return Boolean(props.showTooltip)
  if (props.tooltip != null) return Boolean(props.tooltip)
  if (props.label === false) return false
  return true
}

export function resolveSliderShowInput(
  props: Pick<SliderBaseProps, 'showInput' | 'inputNumberProps' | 'range'>,
): boolean {
  if (props.range) return false
  if (props.showInput != null) return Boolean(props.showInput)
  if (props.inputNumberProps === false) return false
  if (props.inputNumberProps != null) return true
  return false
}

export function formatSliderTooltip(
  value: number,
  props: Pick<SliderBaseProps, 'formatTooltip' | 'tipFormatter' | 'label'>,
): string | null {
  if (props.formatTooltip) {
    const r = props.formatTooltip(value)
    return r == null ? null : String(r)
  }
  if (props.tipFormatter) {
    const r = props.tipFormatter(value)
    return r == null ? null : String(r)
  }
  if (typeof props.label === 'function') return String(props.label(value))
  if (typeof props.label === 'string') return props.label.replace(/\$\{value\}/g, String(value))
  return String(value)
}

export function clampSliderValue(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function roundSliderToStep(
  value: number,
  min: number,
  max: number,
  step: number | 'mark' | null,
  markValues?: number[],
): number {
  const clamped = clampSliderValue(value, min, max)
  if (step === 'mark' || step === null) {
    const points = markValues?.length ? [...markValues] : [min, max]
    if (!points.includes(min)) points.push(min)
    if (!points.includes(max)) points.push(max)
    points.sort((a, b) => a - b)
    let best = points[0]
    let bestDist = Math.abs(clamped - best)
    for (const p of points) {
      const d = Math.abs(clamped - p)
      if (d < bestDist) {
        best = p
        bestDist = d
      }
    }
    return best
  }
  const s = step > 0 ? step : 1
  const precision = String(s).includes('.') ? String(s).split('.')[1].length : 0
  const raw = Math.round((clamped - min) / s) * s + min
  const rounded = Number(raw.toFixed(precision))
  return clampSliderValue(rounded, min, max)
}

export function sliderValueToPercent(
  value: number,
  min: number,
  max: number,
  reverse = false,
): number {
  if (max === min) return 0
  const pct = ((value - min) / (max - min)) * 100
  return reverse ? 100 - pct : pct
}

export function sliderPercentToValue(
  percent: number,
  min: number,
  max: number,
  reverse = false,
): number {
  const p = reverse ? 100 - percent : percent
  return min + ((max - min) * p) / 100
}

export function normalizeSliderSingle(
  value: unknown,
  min: number,
  max: number,
  step: number | 'mark' | null,
  markValues?: number[],
): number {
  const n = typeof value === 'number' ? value : Number(value)
  const base = Number.isFinite(n) ? n : min
  return roundSliderToStep(base, min, max, step, markValues)
}

export function normalizeSliderRange(
  value: unknown,
  min: number,
  max: number,
  step: number | 'mark' | null,
  markValues?: number[],
): [number, number] {
  let a = min
  let b = max
  if (Array.isArray(value) && value.length >= 2) {
    a = Number(value[0])
    b = Number(value[1])
  } else if (typeof value === 'number') {
    a = min
    b = value
  }
  if (!Number.isFinite(a)) a = min
  if (!Number.isFinite(b)) b = max
  a = roundSliderToStep(a, min, max, step, markValues)
  b = roundSliderToStep(b, min, max, step, markValues)
  return a <= b ? [a, b] : [b, a]
}

export function normalizeSliderMarks(marks: SliderMarks | undefined): SliderMarkItem[] {
  if (!marks) return []
  if (Array.isArray(marks)) {
    return marks
      .map((v) => Number(v))
      .filter((v) => Number.isFinite(v))
      .map((value) => ({ value, label: String(value) }))
  }
  return Object.keys(marks)
    .map((k) => Number(k))
    .filter((v) => Number.isFinite(v))
    .sort((a, b) => a - b)
    .map((value) => {
      const raw = marks[value]
      if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
        return {
          value,
          label: raw.label != null ? String(raw.label) : String(value),
          style: raw.style,
        }
      }
      return { value, label: raw != null ? String(raw) : String(value) }
    })
}

export function getSliderStopValues(
  min: number,
  max: number,
  step: number | 'mark' | null,
  markValues: number[],
): number[] {
  if (step === 'mark' || step === null) {
    const set = new Set<number>([min, max, ...markValues])
    return [...set].sort((a, b) => a - b)
  }
  const s = step > 0 ? step : 1
  const out: number[] = []
  // 避免浮点死循环
  const count = Math.floor((max - min) / s)
  for (let i = 0; i <= count; i += 1) {
    const v = Number((min + i * s).toFixed(10))
    if (v > max) break
    out.push(clampSliderValue(v, min, max))
  }
  if (out[out.length - 1] !== max) out.push(max)
  return out
}

/**
 * 可见间断点百分比（对齐 EP）：
 * - 不含端点
 * - 仅画在未填充轨道上（单值：thumb 右侧；区间：选中范围外）
 * - step 过密（>50）时不渲染，避免铺满成「虚线」
 */
export function getSliderVisibleStopPercents(options: {
  min: number
  max: number
  step: number | 'mark' | null
  markValues: number[]
  showStops: boolean
  range: boolean
  values: number[]
  reverse?: boolean
}): number[] {
  if (!options.showStops || options.min >= options.max) return []
  const all = getSliderStopValues(
    options.min,
    options.max,
    options.step,
    options.markValues,
  ).filter((v) => v > options.min && v < options.max)

  if (all.length === 0 || all.length > 50) return []

  let visible = all
  if (options.range && options.values.length >= 2) {
    const low = Math.min(options.values[0], options.values[1])
    const high = Math.max(options.values[0], options.values[1])
    visible = all.filter((v) => v < low || v > high)
  } else if (options.values.length >= 1) {
    const current = options.values[0]
    visible = all.filter((v) => v > current)
  }

  return visible.map((v) =>
    sliderValueToPercent(v, options.min, options.max, Boolean(options.reverse)),
  )
}

export function sliderClassName(
  props: SliderBaseProps & { dragging?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  const vertical = resolveSliderVertical(props)
  return cx(
    'yp-slider',
    size !== 'md' && `yp-slider--${size}`,
    props.disabled && 'yp-slider--disabled',
    props.block && 'yp-slider--block',
    vertical && 'yp-slider--vertical',
    props.range && 'yp-slider--range',
    props.reverse && 'yp-slider--reverse',
    props.dragging && 'yp-slider--dragging',
    extra,
  )
}
