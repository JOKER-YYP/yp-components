import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  formatStatisticValue,
  interpolateStatisticValue,
  isStatisticColorPreset,
  resolveStatisticDecimalSeparator,
  resolveStatisticFormatter,
  resolveStatisticGroupSeparator,
  resolveStatisticPrecision,
  resolveStatisticTitle,
  resolveStatisticTrendPlacement,
  statisticClassName,
  type StatisticBaseProps,
} from 'yp-shared'

export interface StatisticProps
  extends Omit<StatisticBaseProps, 'prefix' | 'suffix' | 'title' | 'label' | 'unit' | 'extra'>,
    HTMLAttributes<HTMLDivElement> {
  title?: ReactNode
  label?: ReactNode
  prefix?: ReactNode
  suffix?: ReactNode
  unit?: ReactNode
  extra?: ReactNode
  valueStyle?: CSSProperties
}

export const Statistic = forwardRef<HTMLDivElement, StatisticProps>(function Statistic(
  {
    title,
    label,
    value,
    precision,
    decimalPlaces,
    prefix,
    suffix,
    unit,
    loading,
    groupSeparator,
    separator,
    decimalSeparator,
    formatter,
    format,
    color,
    trend,
    trendPlacement,
    valueStyle,
    tabularNums,
    animation,
    animationStart,
    extra,
    className,
    style,
    ...rest
  },
  ref,
) {
  const [animatedValue, setAnimatedValue] = useState<number | null>(null)

  useEffect(() => {
    const raw = value
    const numeric =
      typeof raw === 'number'
        ? raw
        : typeof raw === 'string' && /^-?\d+(\.\d+)?$/.test(raw.trim())
          ? Number(raw)
          : NaN

    if (!(animationStart && animation != null && Number.isFinite(numeric))) {
      setAnimatedValue(null)
      return
    }

    const duration = animation.duration ?? 2000
    const from = animation.valueFrom ?? 0
    const start = performance.now()
    let raf = 0
    setAnimatedValue(from)

    const tick = (now: number) => {
      const progress = duration <= 0 ? 1 : (now - start) / duration
      setAnimatedValue(interpolateStatisticValue(from, numeric, progress))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setAnimatedValue(numeric)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, animationStart, animation?.duration, animation?.valueFrom])

  const display = useMemo(() => {
    const source = animatedValue != null ? animatedValue : value
    return formatStatisticValue(source, {
      precision: resolveStatisticPrecision({ precision, decimalPlaces }),
      groupSeparator: resolveStatisticGroupSeparator({ groupSeparator, separator }),
      decimalSeparator: resolveStatisticDecimalSeparator({ decimalSeparator }),
      formatter: resolveStatisticFormatter({ formatter, format }),
    })
  }, [
    animatedValue,
    value,
    precision,
    decimalPlaces,
    groupSeparator,
    separator,
    decimalSeparator,
    formatter,
    format,
  ])

  const resolvedTitle = title ?? label
  const place = resolveStatisticTrendPlacement({ trendPlacement })
  const showTrendLeft = Boolean(trend) && prefix == null && place === 'left'
  const showTrendRight = Boolean(trend) && suffix == null && place === 'right'
  const rootStyle: CSSProperties = {
    ...style,
    ...(color && !isStatisticColorPreset(color) ? { color } : null),
  }

  return (
    <div
      {...rest}
      ref={ref}
      className={statisticClassName(
        { loading, tabularNums, trend, color },
        className,
      )}
      style={rootStyle}
    >
      {resolvedTitle != null && resolvedTitle !== false ? (
        <div className="yp-statistic__title">{resolvedTitle}</div>
      ) : null}
      <div className="yp-statistic__content" style={valueStyle}>
        {showTrendLeft ? (
          <span
            className={`yp-statistic__trend yp-statistic__trend--${trend}`}
            aria-hidden
          >
            {trend === 'increase' ? '↑' : '↓'}
          </span>
        ) : null}
        {prefix != null ? <span className="yp-statistic__prefix">{prefix}</span> : null}
        <span className="yp-statistic__value">{display}</span>
        {unit != null ? <span className="yp-statistic__unit">{unit}</span> : null}
        {suffix != null ? <span className="yp-statistic__suffix">{suffix}</span> : null}
        {showTrendRight ? (
          <span
            className={`yp-statistic__trend yp-statistic__trend--${trend}`}
            aria-hidden
          >
            {trend === 'increase' ? '↑' : '↓'}
          </span>
        ) : null}
      </div>
      {extra != null ? <div className="yp-statistic__extra">{extra}</div> : null}
    </div>
  )
})

Statistic.displayName = 'YpStatistic'
export default Statistic
