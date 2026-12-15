import { forwardRef, useMemo, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import {
  PROGRESS_STATUS_ICON,
  formatProgressText,
  progressClassName,
  resolveProgressClassName,
  resolveProgressFillColor,
  resolveProgressGapDegree,
  resolveProgressGapPlacement,
  resolveProgressIndeterminate,
  resolveProgressPercent,
  resolveProgressShowInfo,
  resolveProgressSize,
  resolveProgressStatus,
  resolveProgressSteps,
  resolveProgressStrokeColor,
  resolveProgressStrokeLinecap,
  resolveProgressStrokeWidth,
  resolveProgressSuccessColor,
  resolveProgressSuccessPercent,
  resolveProgressTextInside,
  resolveProgressTrailColor,
  resolveProgressType,
  resolveProgressWidth,
  type ProgressBaseProps,
} from 'yp-shared'

export interface ProgressProps
  extends ProgressBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'children'> {
  children?: ReactNode | ((percent: number) => ReactNode)
}

function StatusIcon({ d }: { d: string }) {
  return (
    <svg className="yp-progress__icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(props, ref) {
  const {
    percent,
    percentage,
    type,
    theme,
    status: statusProp,
    showInfo: showInfoProp,
    showText,
    showIndicator,
    label,
    size,
    strokeWidth,
    strokeColor,
    color,
    trailColor,
    railColor,
    trackColor,
    strokeLinecap,
    width,
    textInside: textInsideProp,
    indicatorPosition,
    indicatorPlacement,
    format,
    unit,
    indeterminate: indeterminateProp,
    processing,
    striped,
    stripedFlow,
    duration = 3,
    gapDegree: gapDegreeProp,
    gapOffsetDegree,
    gapPlacement,
    gapPosition,
    success,
    steps,
    borderRadius,
    fillBorderRadius,
    className,
    customClass,
    style,
    children,
    ...rest
  } = props

  const base = {
    percent,
    percentage,
    type,
    theme,
    status: statusProp,
    showInfo: showInfoProp,
    showText,
    showIndicator,
    label,
    size,
    strokeWidth,
    strokeColor,
    color,
    trailColor,
    railColor,
    trackColor,
    strokeLinecap,
    width,
    textInside: textInsideProp,
    indicatorPosition,
    indicatorPlacement,
    format,
    unit,
    indeterminate: indeterminateProp,
    processing,
    striped,
    stripedFlow,
    duration,
    gapDegree: gapDegreeProp,
    gapOffsetDegree,
    gapPlacement,
    gapPosition,
    success,
    steps,
    borderRadius,
    fillBorderRadius,
    className,
    customClass,
  }

  const pct = resolveProgressPercent(base)
  const typeResolved = resolveProgressType(base)
  const status = resolveProgressStatus(base, pct)
  const sizeToken = resolveProgressSize(size)
  const showInfo = resolveProgressShowInfo(base)
  const textInside = resolveProgressTextInside(base)
  const indeterminate = resolveProgressIndeterminate(base)
  const stroke = resolveProgressStrokeWidth(base)
  const linecap = resolveProgressStrokeLinecap(strokeLinecap)
  const fillCss = resolveProgressFillColor(resolveProgressStrokeColor(base), pct, status)
  const trail =
    resolveProgressTrailColor(base) || 'var(--yp-color-fill-secondary, var(--yp-color-bg-subtle))'
  const successPct = resolveProgressSuccessPercent(base)
  const successColor = resolveProgressSuccessColor(base) || 'var(--yp-color-success)'
  const stepsInfo = resolveProgressSteps(steps)
  const activeSteps = stepsInfo ? Math.round((pct / 100) * stepsInfo.count) : 0
  const infoText = formatProgressText(base, pct, successPct)
  const statusIcon =
    status === 'success' && pct >= 100
      ? PROGRESS_STATUS_ICON.success
      : status === 'exception'
        ? PROGRESS_STATUS_ICON.exception
        : ''
  const isCircle = typeResolved === 'circle' || typeResolved === 'dashboard'
  const ring = resolveProgressWidth(base)
  const cx = ring / 2
  const cy = ring / 2
  const radius = (ring - stroke) / 2
  const circ = 2 * Math.PI * radius
  const gapDegree = resolveProgressGapDegree(base)
  const gapPlace = resolveProgressGapPlacement(base)

  const trailDash = useMemo(() => {
    if (gapDegree <= 0) return `${circ} ${circ}`
    const gapLen = (gapDegree / 360) * circ
    return `${circ - gapLen} ${circ}`
  }, [gapDegree, circ])

  const available = gapDegree > 0 ? circ * (1 - gapDegree / 360) : circ
  const offset = available - (pct / 100) * available
  const successOffset = available - (successPct / 100) * available

  const map: Record<string, number> = {
    top: 0,
    bottom: 180,
    left: -90,
    right: 90,
    start: -90,
    end: 90,
  }
  const svgRotate = `rotate(${-90 + (map[gapPlace] ?? 180) + (Number(gapOffsetDegree) || 0)}deg)`

  const renderInfo = (inside = false) => {
    if (!showInfo) return null
    if (typeof children === 'function') return children(pct)
    if (children != null) return children
    if (statusIcon && !inside) return <StatusIcon d={statusIcon} />
    return infoText
  }

  const rootStyle: CSSProperties = {
    ...(style || {}),
    ['--yp-progress-stroke' as string]: `${stroke}px`,
    ['--yp-progress-fill' as string]: fillCss,
    ['--yp-progress-trail' as string]: trail,
    ['--yp-progress-duration' as string]: `${duration}s`,
    ...(borderRadius != null
      ? { ['--yp-progress-radius' as string]: String(borderRadius) }
      : {}),
    ...(fillBorderRadius != null || borderRadius != null
      ? {
          ['--yp-progress-fill-radius' as string]: String(
            fillBorderRadius != null ? fillBorderRadius : borderRadius,
          ),
        }
      : {}),
  }

  return (
    <div
      {...rest}
      ref={ref}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={progressClassName(
        {
          type: typeResolved,
          status,
          size: sizeToken,
          textInside,
          indeterminate,
          striped,
          stripedFlow,
          steps: Boolean(stepsInfo),
        },
        resolveProgressClassName({ className, customClass }),
      )}
      style={rootStyle}
    >
      {isCircle ? (
        <div className="yp-progress__ring" style={{ width: ring, height: ring }}>
          <svg width={ring} height={ring} viewBox={`0 0 ${ring} ${ring}`} style={{ transform: svgRotate }}>
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={trail}
              strokeWidth={stroke}
              strokeDasharray={trailDash}
              strokeDashoffset={0}
              strokeLinecap={linecap}
            />
            {successPct > 0 ? (
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke={successColor}
                strokeWidth={stroke}
                strokeDasharray={circ}
                strokeDashoffset={successOffset}
                strokeLinecap={linecap}
              />
            ) : null}
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={fillCss}
              strokeWidth={stroke}
              strokeDasharray={circ}
              strokeDashoffset={offset}
              strokeLinecap={linecap}
            />
          </svg>
          {showInfo ? (
            <span className="yp-progress__ring-text">
              {statusIcon ? <StatusIcon d={statusIcon} /> : renderInfo()}
            </span>
          ) : null}
        </div>
      ) : stepsInfo ? (
        <>
          <div
            className="yp-progress__steps"
            style={
              {
                '--yp-progress-stroke': `${stroke}px`,
                '--yp-progress-step-gap': `${stepsInfo.gap}px`,
                '--yp-progress-fill': fillCss,
                '--yp-progress-trail': trail,
              } as CSSProperties
            }
          >
            {Array.from({ length: stepsInfo.count }, (_, i) => (
              <span
                key={i}
                className={`yp-progress__step${i < activeSteps ? ' yp-progress__step--active' : ''}`}
              />
            ))}
          </div>
          {showInfo && !textInside ? <span className="yp-progress__text">{renderInfo()}</span> : null}
        </>
      ) : (
        <>
          <div className="yp-progress__line">
            <div
              className="yp-progress__outer"
              style={{
                height: stroke,
                background: trail,
                borderRadius: borderRadius != null ? String(borderRadius) : undefined,
              }}
            >
              {successPct > 0 ? (
                <div
                  className="yp-progress__success"
                  style={{ width: `${successPct}%`, background: successColor }}
                />
              ) : null}
              <div
                className="yp-progress__inner"
                style={{
                  width: indeterminate ? undefined : `${pct}%`,
                  background: fillCss,
                  borderRadius:
                    fillBorderRadius != null
                      ? String(fillBorderRadius)
                      : borderRadius != null
                        ? String(borderRadius)
                        : undefined,
                }}
              >
                {showInfo && textInside ? (
                  <span
                    className={`yp-progress__text yp-progress__text--inside${
                      typeResolved === 'plump' ? ' yp-progress__text--inside-center' : ''
                    }`}
                  >
                    {renderInfo(true)}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
          {showInfo && !textInside ? <span className="yp-progress__text">{renderInfo()}</span> : null}
        </>
      )}
    </div>
  )
})

Progress.displayName = 'YpProgress'
export default Progress
