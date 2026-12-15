import {
  forwardRef,
  useEffect,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  formatCountdown,
  resolveStatisticTargetMs,
  statisticCountdownClassName,
  type StatisticCountdownBaseProps,
} from 'yp-shared'

export interface StatisticCountdownProps
  extends Omit<StatisticCountdownBaseProps, 'title' | 'label' | 'prefix' | 'suffix' | 'valueStyle'>,
    HTMLAttributes<HTMLDivElement> {
  title?: ReactNode
  label?: ReactNode
  prefix?: ReactNode
  suffix?: ReactNode
  valueStyle?: CSSProperties
  onChange?: (remainMs: number) => void
  onFinish?: () => void
}

export const StatisticCountdown = forwardRef<HTMLDivElement, StatisticCountdownProps>(
  function StatisticCountdown(
    {
      title,
      label,
      value,
      format = 'HH:mm:ss',
      prefix,
      suffix,
      valueStyle,
      onChange,
      onFinish,
      className,
      ...rest
    },
    ref,
  ) {
    const [remainMs, setRemainMs] = useState(0)

    useEffect(() => {
      let finished = false
      const tick = () => {
        const target = resolveStatisticTargetMs(value)
        if (target == null) {
          setRemainMs(0)
          return
        }
        const next = Math.max(0, target - Date.now())
        setRemainMs(next)
        onChange?.(next)
        if (next <= 0 && !finished) {
          finished = true
          onFinish?.()
        }
      }
      tick()
      const timer = window.setInterval(tick, 1000)
      return () => window.clearInterval(timer)
    }, [value, onChange, onFinish])

    const resolvedTitle = title ?? label
    const display = formatCountdown(remainMs, format)

    return (
      <div
        {...rest}
        ref={ref}
        className={statisticCountdownClassName(className)}
      >
        {resolvedTitle != null && resolvedTitle !== false ? (
          <div className="yp-statistic__title">{resolvedTitle}</div>
        ) : null}
        <div className="yp-statistic__content" style={valueStyle}>
          {prefix != null ? <span className="yp-statistic__prefix">{prefix}</span> : null}
          <span className="yp-statistic__value">{display}</span>
          {suffix != null ? <span className="yp-statistic__suffix">{suffix}</span> : null}
        </div>
      </div>
    )
  },
)

StatisticCountdown.displayName = 'YpStatisticCountdown'
export default StatisticCountdown
