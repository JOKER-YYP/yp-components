import { cx } from './common'
import { formatStatisticNumber } from './statistic'

/**
 * NumberAnimation 数字动画能力并集
 * - 主对齐 Naive UI NNumberAnimation：from / to / duration(ms) / precision /
 *   showSeparator / locale / active / onFinish / play()
 * - TDesign Statistic.animation：valueFrom / duration / animationStart / start() /
 *   decimalPlaces / separator
 * - Ant 生态 react-countup：start / end / decimals / separator / decimal /
 *   prefix / suffix / useEasing / onEnd
 * - Element Plus：文档推荐 useTransition，无独立组件；时长语义对齐 ms
 *
 * @see https://www.naiveui.com/zh-CN/os-theme/components/number-animation
 * @see https://tdesign.tencent.com/vue-next/components/statistic
 * @see https://www.npmjs.com/package/react-countup
 */

export type NumberAnimationEasing = 'easeOutCubic' | 'linear'

export interface NumberAnimationConfig {
  /** TD：起始值 */
  valueFrom?: number
  /** 时长，毫秒 */
  duration?: number
}

export interface NumberAnimationBaseProps {
  /**
   * 起始值（Naive）；别名 start（CountUp）/ valueFrom（TD）
   * @default 0
   */
  from?: number
  start?: number
  valueFrom?: number
  /**
   * 目标值（Naive）；别名 end（CountUp）/ value（TD）
   * @default 0
   */
  to?: number
  end?: number
  value?: number
  /**
   * 动画时长，毫秒（Naive 默认 2000；TD animation.duration）
   * @default 2000
   */
  duration?: number
  /**
   * 小数精度（Naive precision）；别名 decimalPlaces（TD）/ decimals（CountUp）
   * @default 0
   */
  precision?: number
  decimalPlaces?: number
  decimals?: number
  /**
   * 是否显示千分位（Naive）
   * @default false
   */
  showSeparator?: boolean
  /** 千分位字符；传入即视为开启分隔（CountUp / TD / Ant groupSeparator） */
  separator?: string
  groupSeparator?: string
  /** 小数点字符 */
  decimal?: string
  decimalSeparator?: string
  /** 本地化（Naive）；影响 Intl 分隔符回退 */
  locale?: string
  /**
   * 是否自动播放（Naive）；别名 animationStart（TD）
   * @default true
   */
  active?: boolean
  animationStart?: boolean
  /** TD 动画对象写法 */
  animation?: NumberAnimationConfig
  /** 前缀（CountUp） */
  prefix?: string
  /** 后缀（CountUp） */
  suffix?: string
  /**
   * 是否使用缓动；false 为线性（CountUp useEasing）
   * @default true
   */
  useEasing?: boolean
}

export function resolveNumberAnimationFrom(
  props: Pick<
    NumberAnimationBaseProps,
    'from' | 'start' | 'valueFrom' | 'animation'
  >,
): number {
  if (props.from != null && Number.isFinite(props.from)) return props.from
  if (props.start != null && Number.isFinite(props.start)) return props.start
  if (props.valueFrom != null && Number.isFinite(props.valueFrom)) {
    return props.valueFrom
  }
  if (
    props.animation?.valueFrom != null &&
    Number.isFinite(props.animation.valueFrom)
  ) {
    return props.animation.valueFrom
  }
  return 0
}

export function resolveNumberAnimationTo(
  props: Pick<NumberAnimationBaseProps, 'to' | 'end' | 'value'>,
): number {
  if (props.to != null && Number.isFinite(props.to)) return props.to
  if (props.end != null && Number.isFinite(props.end)) return props.end
  if (props.value != null && Number.isFinite(props.value)) return props.value
  return 0
}

export function resolveNumberAnimationDuration(
  props: Pick<NumberAnimationBaseProps, 'duration' | 'animation'>,
): number {
  if (props.duration != null && Number.isFinite(props.duration) && props.duration >= 0) {
    return props.duration
  }
  if (
    props.animation?.duration != null &&
    Number.isFinite(props.animation.duration) &&
    props.animation.duration >= 0
  ) {
    return props.animation.duration
  }
  return 2000
}

export function resolveNumberAnimationPrecision(
  props: Pick<
    NumberAnimationBaseProps,
    'precision' | 'decimalPlaces' | 'decimals'
  >,
): number {
  if (props.precision != null && Number.isFinite(props.precision)) {
    return Math.max(0, Math.floor(props.precision))
  }
  if (props.decimalPlaces != null && Number.isFinite(props.decimalPlaces)) {
    return Math.max(0, Math.floor(props.decimalPlaces))
  }
  if (props.decimals != null && Number.isFinite(props.decimals)) {
    return Math.max(0, Math.floor(props.decimals))
  }
  return 0
}

export function resolveNumberAnimationActive(
  props: Pick<NumberAnimationBaseProps, 'active' | 'animationStart'>,
): boolean {
  // animationStart 仅在显式传入时生效，避免 Boolean prop 未传变 false
  if (props.animationStart === true) return true
  if (props.animationStart === false) return false
  return props.active !== false
}

export function resolveNumberAnimationShowSeparator(
  props: Pick<
    NumberAnimationBaseProps,
    'showSeparator' | 'separator' | 'groupSeparator'
  >,
): boolean {
  if (props.showSeparator === true) return true
  if (props.showSeparator === false) return false
  if (props.separator != null || props.groupSeparator != null) return true
  return false
}

export function resolveNumberAnimationSeparator(
  props: Pick<NumberAnimationBaseProps, 'separator' | 'groupSeparator'>,
): string {
  if (props.groupSeparator != null) return props.groupSeparator
  if (props.separator != null) return props.separator
  return ','
}

export function resolveNumberAnimationDecimal(
  props: Pick<NumberAnimationBaseProps, 'decimal' | 'decimalSeparator' | 'locale'>,
): string {
  if (props.decimal != null) return props.decimal
  if (props.decimalSeparator != null) return props.decimalSeparator
  if (props.locale && typeof Intl !== 'undefined') {
    try {
      const part = new Intl.NumberFormat(props.locale)
        .formatToParts(1.1)
        .find((p) => p.type === 'decimal')
      if (part?.value) return part.value
    } catch {
      /* ignore */
    }
  }
  return '.'
}

export function resolveNumberAnimationUseEasing(
  props: Pick<NumberAnimationBaseProps, 'useEasing'>,
): boolean {
  return props.useEasing !== false
}

export function numberAnimationClassName(
  _props: NumberAnimationBaseProps = {},
  extra?: string,
): string {
  return cx('yp-number-animation', extra)
}

export function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3
}

export function easeLinear(t: number): number {
  return t
}

export function resolveNumberAnimationProgress(
  t: number,
  useEasing: boolean,
): number {
  const clamped = Math.min(1, Math.max(0, t))
  return useEasing ? easeOutCubic(clamped) : easeLinear(clamped)
}

/** 插值得到数值（未格式化） */
export function interpolateNumberValue(
  from: number,
  to: number,
  progress: number,
): number {
  return from + (to - from) * progress
}

/**
 * 格式化展示字符串
 * @deprecated 旧签名仍可用；推荐 formatNumberAnimationValue
 */
export function interpolateNumber(
  from: number,
  to: number,
  progress: number,
  precision?: number,
): string {
  const value = interpolateNumberValue(from, to, progress)
  if (precision != null) return value.toFixed(precision)
  return String(Math.round(value))
}

export function formatNumberAnimationValue(
  value: number,
  options: {
    precision?: number
    showSeparator?: boolean
    separator?: string
    decimal?: string
    locale?: string
    prefix?: string
    suffix?: string
  } = {},
): string {
  const precision = options.precision ?? 0
  let body: string

  if (options.showSeparator) {
    if (options.locale && typeof Intl !== 'undefined') {
      try {
        body = new Intl.NumberFormat(options.locale, {
          minimumFractionDigits: precision,
          maximumFractionDigits: precision,
          useGrouping: true,
        }).format(value)
      } catch {
        body = formatStatisticNumber(value, {
          precision,
          groupSeparator: options.separator ?? ',',
          decimalSeparator: options.decimal ?? '.',
        })
      }
    } else {
      body = formatStatisticNumber(value, {
        precision,
        groupSeparator: options.separator ?? ',',
        decimalSeparator: options.decimal ?? '.',
      })
    }
  } else {
    body = formatStatisticNumber(value, {
      precision,
      groupSeparator: '',
      decimalSeparator: options.decimal ?? '.',
    })
  }

  return `${options.prefix ?? ''}${body}${options.suffix ?? ''}`
}
