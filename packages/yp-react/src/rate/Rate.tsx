import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'
import {
  calcRateValueFromPointer,
  getRateItemFill,
  getRateText,
  isDefaultRateCharacter,
  normalizeRateValue,
  RATE_STAR_PATH,
  rateClassName,
  resolveRateActiveColor,
  resolveRateCharacter,
  resolveRateClearable,
  resolveRateCount,
  resolveRateReadonly,
  resolveRateVoidColor,
  type RateBaseProps,
} from 'yp-shared'

export interface RateProps extends RateBaseProps {
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  onHoverChange?: (value: number) => void
  onClear?: () => void
  className?: string
  style?: CSSProperties
  characterRender?: (index: number) => ReactNode
}

function StarSvg() {
  return (
    <svg className="yp-rate__star-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d={RATE_STAR_PATH} />
    </svg>
  )
}

export const Rate = forwardRef<HTMLDivElement, RateProps>(function Rate(props, ref) {
  const {
    size,
    disabled,
    readonly,
    count = 5,
    max,
    allowHalf,
    clearable,
    allowClear,
    colors,
    color,
    voidColor,
    disabledVoidColor,
    lowThreshold = 2,
    highThreshold = 4,
    showText,
    texts,
    textColor,
    showScore,
    scoreTemplate = '{value}',
    character,
    icon,
    tooltips,
    gap,
    keyboard = true,
    value,
    defaultValue = 0,
    onChange,
    onHoverChange,
    onClear,
    className,
    style,
    characterRender,
  } = props

  const base: RateBaseProps = {
    size,
    disabled,
    readonly,
    count,
    max,
    allowHalf,
    clearable,
    allowClear,
    colors,
    color,
    voidColor,
    disabledVoidColor,
    lowThreshold,
    highThreshold,
    showText,
    texts,
    textColor,
    showScore,
    scoreTemplate,
    character,
    icon,
    tooltips,
    gap,
    keyboard,
  }

  const starCount = resolveRateCount(base)
  const mergedReadonly = resolveRateReadonly(base)
  const canClear = resolveRateClearable(base)
  const char = resolveRateCharacter(base)
  const useDefaultStar = !characterRender && isDefaultRateCharacter(base)

  const [inner, setInner] = useState(defaultValue)
  const [hoverValue, setHoverValue] = useState(0)

  useEffect(() => {
    if (value !== undefined) setInner(value)
  }, [value])

  const current = normalizeRateValue(value ?? inner, starCount, Boolean(allowHalf))
  const displayValue = hoverValue || current
  const activeColor = resolveRateActiveColor(displayValue, base)
  const voidClr = resolveRateVoidColor(base)
  const suffixText = getRateText(displayValue, base)

  const rootStyle = useMemo((): CSSProperties => {
    const next: CSSProperties = { ...style }
    if (gap != null) {
      ;(next as Record<string, string>)['--yp-rate-gap'] =
        typeof gap === 'number' ? `${gap}px` : gap
    }
    return next
  }, [gap, style])

  const renderChar = (n: number) => {
    if (characterRender) return characterRender(n)
    if (useDefaultStar) return <StarSvg />
    return <span className="yp-rate__char">{char}</span>
  }

  const commit = (next: number) => {
    if (value === undefined) setInner(next)
    onChange?.(next)
  }

  const pointerRatio = (e: ReactMouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width) return 1
    return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
  }

  const onItemMove = (index: number, e: ReactMouseEvent<HTMLElement>) => {
    if (mergedReadonly) return
    const next = calcRateValueFromPointer(index, pointerRatio(e), Boolean(allowHalf))
    setHoverValue(next)
    onHoverChange?.(next)
  }

  const onLeave = () => {
    setHoverValue(0)
    onHoverChange?.(0)
  }

  const onItemClick = (index: number, e: ReactMouseEvent<HTMLElement>) => {
    if (mergedReadonly) return
    let next = calcRateValueFromPointer(index, pointerRatio(e), Boolean(allowHalf))
    if (canClear && next === current) {
      next = 0
      onClear?.()
    }
    commit(next)
  }

  const onKeydown = (e: ReactKeyboardEvent) => {
    if (mergedReadonly || keyboard === false) return
    const step = allowHalf ? 0.5 : 1
    let next = current
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = current + step
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = current - step
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = starCount
    else return
    e.preventDefault()
    commit(normalizeRateValue(next, starCount, Boolean(allowHalf)))
  }

  return (
    <div
      ref={ref}
      className={[
        rateClassName({ ...base, hovering: hoverValue > 0 }),
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role="slider"
      tabIndex={mergedReadonly ? -1 : 0}
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={starCount}
      aria-disabled={mergedReadonly || undefined}
      style={rootStyle}
      onMouseLeave={onLeave}
      onKeyDown={onKeydown}
    >
      {Array.from({ length: starCount }, (_, i) => i + 1).map((n) => {
        const fill = getRateItemFill(n, displayValue)
        return (
          <span
            key={n}
            className={[
              'yp-rate__item',
              fill > 0 && fill < 1 ? 'yp-rate__item--half' : '',
              fill === 1 ? 'yp-rate__item--full' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            title={tooltips?.[n - 1]}
            onMouseMove={(e) => onItemMove(n, e)}
            onClick={(e) => onItemClick(n, e)}
          >
            <span className="yp-rate__icon" style={{ color: voidClr }}>
              {renderChar(n)}
            </span>
            <span
              className="yp-rate__decimal"
              style={{ width: `${fill * 100}%`, color: activeColor }}
            >
              <span className="yp-rate__icon">{renderChar(n)}</span>
            </span>
          </span>
        )
      })}

      {suffixText ? (
        <span className="yp-rate__text" style={textColor ? { color: textColor } : undefined}>
          {suffixText}
        </span>
      ) : null}
    </div>
  )
})

Rate.displayName = 'YpRate'
