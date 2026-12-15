import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'

/** Ant variant；borderless ≡ bordered=false */
export type InputNumberVariant = 'outlined' | 'borderless' | 'filled' | 'underlined'

/** TD theme；EP controls-position；Naive buttonPlacement */
export type InputNumberTheme = 'column' | 'row' | 'normal'
export type InputNumberControlsPosition = 'right' | 'left' | ''
export type InputNumberButtonPlacement = 'right' | 'both'
export type InputNumberAlign = 'left' | 'center' | 'right'

export type InputNumberValueOnClear = number | null | 'min' | 'max'

export interface InputNumberBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  disabled?: boolean
  readonly?: boolean
  min?: number
  max?: number
  step?: number
  /** EP：只能是 step 的倍数 */
  stepStrictly?: boolean
  /** EP / Ant / Naive；TD decimalPlaces 别名 */
  precision?: number
  decimalPlaces?: number
  /** EP / Ant；Naive showButton 别名 */
  controls?: boolean
  showButton?: boolean
  /** EP：控制钮位置；空或未设时配合 theme */
  controlsPosition?: InputNumberControlsPosition
  /** TD：按钮布局 row=左右 / column=右侧上下 / normal=无按钮样式等同 controls=false */
  theme?: InputNumberTheme
  /** Naive */
  buttonPlacement?: InputNumberButtonPlacement
  /** Ant / TD / Naive；error ≡ danger */
  status?: ComponentStatus | 'error' | 'danger'
  /** Ant variant */
  variant?: InputNumberVariant
  bordered?: boolean
  borderless?: boolean
  /** Naive */
  round?: boolean
  block?: boolean
  /** TD */
  autoWidth?: boolean
  /** EP / TD：文本对齐；默认 center */
  align?: InputNumberAlign
  /** TD */
  tips?: string
  placeholder?: string
  name?: string
  id?: string
  autofocus?: boolean
  /** Ant / Naive */
  clearable?: boolean
  allowClear?: boolean
  /** EP：清空后的值 */
  valueOnClear?: InputNumberValueOnClear
  /** Ant / Naive：方向键步进，默认 true */
  keyboard?: boolean
  /** Ant：滚轮步进 */
  changeOnWheel?: boolean
  /** TD：输入时可超限，失焦再矫正；默认 false（输入即夹紧） */
  allowInputOverLimit?: boolean
  /** 展示格式化；Naive format / Ant formatter */
  formatter?: (value: number | null) => string
  format?: (value: number | null) => string
  /** 解析；Naive parse / Ant parser */
  parser?: (input: string) => number | null
  parse?: (input: string) => number | null
}

export function resolveInputNumberControls(
  props: Pick<InputNumberBaseProps, 'controls' | 'showButton' | 'theme'>,
): boolean {
  if (props.theme === 'normal') return false
  return props.controls ?? props.showButton ?? true
}

export function resolveInputNumberTheme(
  props: Pick<InputNumberBaseProps, 'theme' | 'controlsPosition' | 'buttonPlacement' | 'controls' | 'showButton'>,
): InputNumberTheme {
  if (!resolveInputNumberControls(props)) return 'normal'
  if (props.theme) return props.theme
  if (props.buttonPlacement === 'both') return 'row'
  if (props.controlsPosition === 'right' || props.controlsPosition === '') return 'column'
  if (props.controlsPosition === 'left') return 'column'
  return 'column'
}

export function resolveInputNumberPrecision(
  props: Pick<InputNumberBaseProps, 'precision' | 'decimalPlaces'>,
): number | undefined {
  const raw = props.precision ?? props.decimalPlaces
  return raw == null ? undefined : raw
}

export function resolveInputNumberClearable(
  props: Pick<InputNumberBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveInputNumberStatus(
  props: Pick<InputNumberBaseProps, 'status'>,
): Exclude<ComponentStatus, 'default'> | undefined {
  const raw = props.status
  if (!raw || raw === 'default') return undefined
  if (raw === 'danger') return 'error'
  return raw as Exclude<ComponentStatus, 'default'>
}

export function resolveInputNumberVariant(
  props: Pick<InputNumberBaseProps, 'variant' | 'bordered' | 'borderless'>,
): InputNumberVariant {
  if (props.variant) return props.variant
  if (props.borderless) return 'borderless'
  if (props.bordered === false) return 'borderless'
  return 'outlined'
}

export function resolveInputNumberAlign(
  props: Pick<InputNumberBaseProps, 'align'>,
): InputNumberAlign {
  return props.align ?? 'center'
}

export function clampNumber(value: number, min?: number, max?: number): number {
  let v = value
  if (min != null && v < min) v = min
  if (max != null && v > max) v = max
  return v
}

function decimalLength(n: number): number {
  const s = String(n)
  const i = s.indexOf('.')
  return i < 0 ? 0 : s.length - i - 1
}

export function preciseAdd(base: number, delta: number, precision?: number): number {
  const p = precision ?? Math.max(decimalLength(base), decimalLength(delta))
  const m = 10 ** Math.min(p, 12)
  return Math.round((base + delta) * m) / m
}

export function applyStepStrictly(value: number, step: number, min?: number): number {
  if (!step || step <= 0) return value
  const base = min ?? 0
  const n = Math.round((value - base) / step)
  return preciseAdd(base, n * step, Math.max(decimalLength(step), decimalLength(base)))
}

export function resolveValueOnClear(
  valueOnClear: InputNumberValueOnClear | undefined,
  min?: number,
  max?: number,
): number | null {
  if (valueOnClear === 'min') return min ?? null
  if (valueOnClear === 'max') return max ?? null
  if (valueOnClear === undefined) return null
  return valueOnClear
}

export function formatInputNumberDisplay(
  value: number | null,
  props: Pick<InputNumberBaseProps, 'precision' | 'decimalPlaces' | 'formatter' | 'format'>,
): string {
  if (value == null || Number.isNaN(value)) return ''
  const fmt = props.formatter ?? props.format
  if (fmt) return fmt(value)
  const precision = resolveInputNumberPrecision(props)
  if (precision != null) return value.toFixed(precision)
  return String(value)
}

export function parseInputNumberText(
  text: string,
  props: Pick<InputNumberBaseProps, 'parser' | 'parse'>,
  fallback: number | null = null,
): number | null {
  const trimmed = text.trim()
  if (!trimmed) return null
  const parseFn = props.parser ?? props.parse
  if (parseFn) {
    const v = parseFn(trimmed)
    return v == null || Number.isNaN(v) ? fallback : v
  }
  const n = Number(trimmed.replace(/,/g, ''))
  return Number.isNaN(n) ? fallback : n
}

export function normalizeInputNumberValue(
  raw: number | null,
  props: Pick<
    InputNumberBaseProps,
    'min' | 'max' | 'step' | 'stepStrictly' | 'precision' | 'decimalPlaces' | 'allowInputOverLimit'
  >,
  opts: { clamp: boolean } = { clamp: true },
): number | null {
  if (raw == null || Number.isNaN(raw)) return null
  let v = raw
  const precision = resolveInputNumberPrecision(props)
  const step = props.step ?? 1
  if (props.stepStrictly) v = applyStepStrictly(v, step, props.min)
  if (precision != null) v = Number(v.toFixed(precision))
  if (opts.clamp) v = clampNumber(v, props.min, props.max)
  return v
}

export function inputNumberClassName(
  props: InputNumberBaseProps = {},
  extra?: string,
  flags?: { clear?: boolean; affix?: boolean },
): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  const status = resolveInputNumberStatus(props)
  const variant = resolveInputNumberVariant(props)
  const theme = resolveInputNumberTheme(props)
  const align = resolveInputNumberAlign(props)
  const controls = resolveInputNumberControls(props)
  return cx(
    'yp-input-number',
    size !== 'md' && `yp-input-number--${size}`,
    props.disabled && 'yp-input-number--disabled',
    !controls && 'yp-input-number--no-controls',
    `yp-input-number--theme-${theme}`,
    status && `yp-input-number--${status}`,
    props.block && !props.autoWidth && 'yp-input-number--block',
    props.autoWidth && 'yp-input-number--auto-width',
    props.round && 'yp-input-number--round',
    variant !== 'outlined' && `yp-input-number--${variant}`,
    align !== 'center' && `yp-input-number--align-${align}`,
    flags?.clear && 'yp-input-number--has-clear',
    flags?.affix && 'yp-input-number--has-affix',
    extra,
  )
}
