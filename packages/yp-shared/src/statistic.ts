import { cx } from './common'

/**
 * Statistic 能力并集（视觉主对齐 TDesign）
 * - TD：title / value / unit / prefix·suffix / trend·trendPlacement / color / loading /
 *       decimalPlaces / separator / format / animation·animationStart / extra
 * - Ant：title / value / precision / prefix·suffix / formatter / groupSeparator /
 *        decimalSeparator / loading / valueStyle；Countdown/Timer
 * - EP：同 Ant 核心；独立 Countdown（format / change / finish）
 * - Naive：label（≈title）/ value / prefix·suffix / tabularNums
 */

export type StatisticTrend = 'increase' | 'decrease'
export type StatisticTrendPlacement = 'left' | 'right'
export type StatisticColorPreset = 'black' | 'blue' | 'red' | 'orange' | 'green'
export type StatisticColor = StatisticColorPreset | (string & {})

export type StatisticStyleValue =
  | string
  | Record<string, string | number | undefined>
  | undefined

export interface StatisticAnimation {
  /** 动画时长 ms，默认 2000 */
  duration?: number
  /** 起始值，默认 0 */
  valueFrom?: number
}

export type StatisticFormatter = (value: string | number) => string | number

export interface StatisticBaseProps {
  /** Ant/EP/TD title；Naive label */
  title?: string
  label?: string
  value?: string | number
  /** Ant/EP precision；TD decimalPlaces */
  precision?: number
  decimalPlaces?: number
  prefix?: string
  suffix?: string
  /** TD unit（数值后单位，与 suffix 可并存） */
  unit?: string
  loading?: boolean
  /** Ant/EP groupSeparator；TD separator */
  groupSeparator?: string
  separator?: string
  /** Ant/EP */
  decimalSeparator?: string
  /** Ant/EP formatter；TD format */
  formatter?: StatisticFormatter
  format?: StatisticFormatter
  /** TD */
  color?: StatisticColor
  trend?: StatisticTrend
  trendPlacement?: StatisticTrendPlacement
  /** Ant/EP */
  valueStyle?: StatisticStyleValue
  /** Naive */
  tabularNums?: boolean
  /** TD */
  animation?: StatisticAnimation
  animationStart?: boolean
  /** TD extra 文案（插槽优先） */
  extra?: string
}

export interface StatisticCountdownBaseProps {
  title?: string
  label?: string
  /** 目标时间戳 ms；或 Date */
  value?: number | Date | string
  /** dayjs 风格：DD HH:mm:ss 等，默认 HH:mm:ss */
  format?: string
  prefix?: string
  suffix?: string
  valueStyle?: StatisticStyleValue
}

const COLOR_PRESETS: StatisticColorPreset[] = [
  'black',
  'blue',
  'red',
  'orange',
  'green',
]

export function isStatisticColorPreset(
  color?: string,
): color is StatisticColorPreset {
  return color != null && (COLOR_PRESETS as string[]).includes(color)
}

export function resolveStatisticTitle(
  props: Pick<StatisticBaseProps, 'title' | 'label'>,
): string | undefined {
  return props.title ?? props.label
}

export function resolveStatisticPrecision(
  props: Pick<StatisticBaseProps, 'precision' | 'decimalPlaces'>,
): number | undefined {
  if (props.precision != null) return props.precision
  if (props.decimalPlaces != null) return props.decimalPlaces
  return undefined
}

/** TD separator 默认 `,`；空串表示不分组；Ant groupSeparator 默认 `,` */
export function resolveStatisticGroupSeparator(
  props: Pick<StatisticBaseProps, 'groupSeparator' | 'separator'>,
): string {
  if (props.groupSeparator != null) return props.groupSeparator
  if (props.separator != null) return props.separator
  return ','
}

export function resolveStatisticDecimalSeparator(
  props: Pick<StatisticBaseProps, 'decimalSeparator'>,
): string {
  return props.decimalSeparator ?? '.'
}

export function resolveStatisticFormatter(
  props: Pick<StatisticBaseProps, 'formatter' | 'format'>,
): StatisticFormatter | undefined {
  return props.formatter ?? props.format
}

export function resolveStatisticTrendPlacement(
  props: Pick<StatisticBaseProps, 'trendPlacement'>,
): StatisticTrendPlacement {
  return props.trendPlacement === 'right' ? 'right' : 'left'
}

export function formatStatisticNumber(
  value: number,
  options: {
    precision?: number
    groupSeparator?: string
    decimalSeparator?: string
  } = {},
): string {
  const {
    precision,
    groupSeparator = ',',
    decimalSeparator = '.',
  } = options
  const fixed =
    precision != null && Number.isFinite(precision)
      ? value.toFixed(precision)
      : String(value)
  const neg = fixed.startsWith('-')
  const raw = neg ? fixed.slice(1) : fixed
  const [intPart, fracPart] = raw.split('.')
  const grouped =
    groupSeparator === ''
      ? intPart
      : intPart.replace(/\B(?=(\d{3})+(?!\d))/g, groupSeparator)
  const body =
    fracPart != null ? `${grouped}${decimalSeparator}${fracPart}` : grouped
  return neg ? `-${body}` : body
}

export function formatStatisticValue(
  value?: string | number,
  options?:
    | number
    | {
        precision?: number
        groupSeparator?: string
        decimalSeparator?: string
        formatter?: StatisticFormatter
      },
): string {
  if (value == null) return '—'

  // 兼容旧签名 formatStatisticValue(value, precision)
  const opts =
    typeof options === 'number' ? { precision: options } : (options ?? {})

  if (opts.formatter) {
    const formatted = opts.formatter(value)
    return formatted == null ? '—' : String(formatted)
  }

  if (typeof value === 'string') {
    // 纯数字字符串仍可做精度/千分位
    const n = Number(value)
    if (value.trim() !== '' && Number.isFinite(n) && /^-?\d+(\.\d+)?$/.test(value.trim())) {
      return formatStatisticNumber(n, opts)
    }
    return value
  }

  if (!Number.isFinite(value)) return String(value)
  return formatStatisticNumber(value, opts)
}

/** 兼容旧调用：仅 precision */
export function formatStatisticValueLegacy(
  value?: string | number,
  precision?: number,
): string {
  return formatStatisticValue(value, { precision })
}

export function resolveStatisticTargetMs(
  value?: number | Date | string,
): number | undefined {
  if (value == null) return undefined
  if (typeof value === 'number') return value
  if (value instanceof Date) return value.getTime()
  const n = Number(value)
  if (Number.isFinite(n)) return n
  const parsed = Date.parse(String(value))
  return Number.isFinite(parsed) ? parsed : undefined
}

/**
 * 简易倒计时格式化（对齐 EP/Ant 常用 token）
 * 支持：DD / HH / mm / ss / SSS；方括号转义 `[days]`
 */
export function formatCountdown(
  remainMs: number,
  format = 'HH:mm:ss',
): string {
  const ms = Math.max(0, Math.floor(remainMs))
  const totalSeconds = Math.floor(ms / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const hoursTotal = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const millis = ms % 1000

  const hasDD = /DD/.test(format.replace(/\[[^\]]*]/g, ''))

  const tokens: Record<string, string> = {
    DD: String(days).padStart(2, '0'),
    HH: String(hasDD ? hours : hoursTotal).padStart(2, '0'),
    mm: String(minutes).padStart(2, '0'),
    ss: String(seconds).padStart(2, '0'),
    SSS: String(millis).padStart(3, '0'),
  }

  // 先抽出 [literal]
  const literals: string[] = []
  const withPlaceholders = format.replace(/\[([^\]]*)\]/g, (_, lit: string) => {
    literals.push(lit)
    return `\u0000${literals.length - 1}\u0000`
  })

  let out = withPlaceholders
  for (const key of ['SSS', 'DD', 'HH', 'mm', 'ss'] as const) {
    out = out.split(key).join(tokens[key])
  }

  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => literals[Number(i)] ?? '')
}

function easeOutCubicLocal(t: number): number {
  return 1 - (1 - t) ** 3
}

/** 根据动画进度插值当前展示值 */
export function interpolateStatisticValue(
  from: number,
  to: number,
  progress: number,
): number {
  const p = Math.min(1, Math.max(0, progress))
  return from + (to - from) * easeOutCubicLocal(p)
}

export function statisticClassName(
  props?: Partial<StatisticBaseProps>,
  extra?: string,
): string {
  const color = props?.color
  const colorMod =
    color && isStatisticColorPreset(color) ? `yp-statistic--${color}` : undefined
  return cx(
    'yp-statistic',
    props?.loading && 'yp-statistic--loading',
    props?.tabularNums && 'yp-statistic--tabular',
    props?.trend && `yp-statistic--trend-${props.trend}`,
    colorMod,
    extra,
  )
}

export function statisticCountdownClassName(extra?: string): string {
  return cx('yp-statistic', 'yp-statistic--countdown', extra)
}
