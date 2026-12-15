import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type TouchEvent as ReactTouchEvent,
} from 'react'
import {
  formatSliderTooltip,
  getSliderVisibleStopPercents,
  normalizeSliderMarks,
  normalizeSliderRange,
  normalizeSliderSingle,
  resolveSliderMax,
  resolveSliderMin,
  resolveSliderShowInput,
  resolveSliderShowStops,
  resolveSliderShowTooltip,
  resolveSliderStep,
  resolveSliderVertical,
  roundSliderToStep,
  sliderClassName,
  sliderPercentToValue,
  sliderValueToPercent,
  type SliderBaseProps,
  type SliderValue,
} from 'yp-shared'

export interface SliderProps extends SliderBaseProps {
  value?: SliderValue
  defaultValue?: SliderValue
  onChange?: (value: SliderValue) => void
  onChangeEnd?: (value: SliderValue) => void
  afterChange?: (value: SliderValue) => void
  className?: string
  style?: CSSProperties
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(function Slider(props, ref) {
  const {
    size,
    disabled,
    min = 0,
    max = 100,
    step = 1,
    block,
    range,
    vertical,
    layout,
    orientation,
    height = 200,
    reverse,
    showStops,
    showStep,
    dots,
    marks,
    showTooltip,
    tooltip,
    alwaysShowTooltip,
    formatTooltip,
    tipFormatter,
    label,
    showInput,
    inputNumberProps,
    keyboard = true,
    value,
    defaultValue = 0,
    onChange,
    onChangeEnd,
    afterChange,
    className,
    style,
  } = props

  const base = {
    size,
    disabled,
    min,
    max,
    step,
    block,
    range,
    vertical,
    layout,
    orientation,
    reverse,
    showStops,
    showStep,
    dots,
    showTooltip,
    tooltip,
    label,
    showInput,
    inputNumberProps,
  }

  const minValue = resolveSliderMin(base)
  const maxValue = resolveSliderMax(base)
  const stepValue = resolveSliderStep(base)
  const isVertical = resolveSliderVertical(base)
  const isRange = Boolean(range)
  const isReverse = Boolean(reverse)
  const showStopDots = resolveSliderShowStops(base)
  const showTip = resolveSliderShowTooltip(base)
  const showNumber = resolveSliderShowInput(base)

  const [inner, setInner] = useState<SliderValue>(value ?? defaultValue)
  const [draggingIndex, setDraggingIndex] = useState(-1)
  const [hoveringIndex, setHoveringIndex] = useState(-1)
  const runwayRef = useRef<HTMLDivElement | null>(null)
  const dragIndexRef = useRef(-1)
  const valueRef = useRef(inner)

  useEffect(() => {
    if (value !== undefined) setInner(value)
  }, [value])

  useEffect(() => {
    valueRef.current = inner
  }, [inner])

  const markItems = useMemo(
    () =>
      normalizeSliderMarks(marks).filter((m) => m.value >= minValue && m.value <= maxValue),
    [marks, minValue, maxValue],
  )
  const markValues = useMemo(() => markItems.map((m) => m.value), [markItems])

  const normalized = useMemo(() => {
    if (isRange) {
      return normalizeSliderRange(inner, minValue, maxValue, stepValue, markValues)
    }
    return normalizeSliderSingle(
      Array.isArray(inner) ? inner[0] : inner,
      minValue,
      maxValue,
      stepValue,
      markValues,
    )
  }, [inner, isRange, minValue, maxValue, stepValue, markValues])

  const thumbs = isRange ? (normalized as [number, number]) : [normalized as number]
  const singleValue = isRange ? thumbs[0] : (normalized as number)

  const percentOf = useCallback(
    (v: number) => sliderValueToPercent(v, minValue, maxValue, isReverse),
    [minValue, maxValue, isReverse],
  )

  const stopPercents = useMemo(
    () =>
      getSliderVisibleStopPercents({
        min: minValue,
        max: maxValue,
        step: stepValue,
        markValues,
        showStops: showStopDots,
        range: isRange,
        values: thumbs,
        reverse: isReverse,
      }),
    [minValue, maxValue, stepValue, markValues, showStopDots, isRange, thumbs, isReverse],
  )

  const barStyle = useMemo((): CSSProperties => {
    if (isRange) {
      const [a, b] = thumbs as [number, number]
      const p1 = percentOf(a)
      const p2 = percentOf(b)
      const start = Math.min(p1, p2)
      const span = Math.abs(p2 - p1)
      return isVertical
        ? { bottom: `${start}%`, height: `${span}%` }
        : { left: `${start}%`, width: `${span}%` }
    }
    const pct = percentOf(singleValue)
    if (isReverse) {
      return isVertical
        ? { bottom: `${pct}%`, height: `${100 - pct}%` }
        : { left: `${pct}%`, width: `${100 - pct}%` }
    }
    return isVertical
      ? { bottom: '0%', height: `${pct}%` }
      : { left: '0%', width: `${pct}%` }
  }, [isRange, thumbs, percentOf, isVertical, isReverse, singleValue])

  const positionStyle = (percent: number): CSSProperties =>
    isVertical ? { bottom: `${percent}%` } : { left: `${percent}%` }

  const commit = useCallback(
    (next: SliderValue, end = false) => {
      setInner(next)
      valueRef.current = next
      onChange?.(next)
      if (end) {
        onChangeEnd?.(next)
        afterChange?.(next)
      }
    },
    [onChange, onChangeEnd, afterChange],
  )

  const valueFromClient = useCallback(
    (clientX: number, clientY: number) => {
      const el = runwayRef.current
      if (!el) return minValue
      const rect = el.getBoundingClientRect()
      let percent: number
      if (isVertical) {
        percent = rect.height ? ((rect.bottom - clientY) / rect.height) * 100 : 0
      } else {
        percent = rect.width ? ((clientX - rect.left) / rect.width) * 100 : 0
      }
      percent = Math.min(100, Math.max(0, percent))
      const raw = sliderPercentToValue(percent, minValue, maxValue, isReverse)
      return roundSliderToStep(raw, minValue, maxValue, stepValue, markValues)
    },
    [isVertical, minValue, maxValue, isReverse, stepValue, markValues],
  )

  const applyThumb = useCallback(
    (index: number, nextValue: number, end = false) => {
      if (!isRange) {
        commit(nextValue, end)
        return
      }
      const current = Array.isArray(valueRef.current)
        ? ([...valueRef.current] as [number, number])
        : ([minValue, maxValue] as [number, number])
      current[index] = nextValue
      if (current[0] > current[1]) {
        current.reverse()
        const swapped = index === 0 ? 1 : 0
        dragIndexRef.current = swapped
        setDraggingIndex(swapped)
      }
      commit(current, end)
    },
    [isRange, commit, minValue, maxValue],
  )

  const startDrag = (index: number, clientX: number, clientY: number) => {
    if (disabled) return
    dragIndexRef.current = index
    setDraggingIndex(index)
    applyThumb(index, valueFromClient(clientX, clientY))

    const move = (e: MouseEvent | TouchEvent) => {
      if (dragIndexRef.current < 0) return
      if ('touches' in e) e.preventDefault()
      const point = 'touches' in e ? e.touches[0] : e
      applyThumb(dragIndexRef.current, valueFromClient(point.clientX, point.clientY))
    }
    const up = () => {
      if (dragIndexRef.current < 0) return
      dragIndexRef.current = -1
      setDraggingIndex(-1)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('touchend', up)
      const next = valueRef.current
      onChangeEnd?.(next)
      afterChange?.(next)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
    window.addEventListener('touchmove', move, { passive: false })
    window.addEventListener('touchend', up)
  }

  const nearestThumbIndex = (v: number) => {
    if (!isRange) return 0
    const [a, b] = thumbs as [number, number]
    return Math.abs(a - v) <= Math.abs(b - v) ? 0 : 1
  }

  const onRunwayPointerDown = (e: ReactMouseEvent | ReactTouchEvent) => {
    if (disabled) return
    const point = 'touches' in e ? e.touches[0] : e
    const next = valueFromClient(point.clientX, point.clientY)
    startDrag(nearestThumbIndex(next), point.clientX, point.clientY)
  }

  const onThumbKeydown = (index: number, e: ReactKeyboardEvent) => {
    if (disabled || keyboard === false) return
    const stepN = typeof stepValue === 'number' && stepValue > 0 ? stepValue : 1
    const current = thumbs[index]
    let next = current
    const decKeys = isVertical
      ? isReverse
        ? ['ArrowUp', 'ArrowRight']
        : ['ArrowDown', 'ArrowLeft']
      : isReverse
        ? ['ArrowRight', 'ArrowDown']
        : ['ArrowLeft', 'ArrowDown']
    const incKeys = isVertical
      ? isReverse
        ? ['ArrowDown', 'ArrowLeft']
        : ['ArrowUp', 'ArrowRight']
      : isReverse
        ? ['ArrowLeft', 'ArrowUp']
        : ['ArrowRight', 'ArrowUp']

    if (decKeys.includes(e.key)) next = current - stepN
    else if (incKeys.includes(e.key)) next = current + stepN
    else if (e.key === 'Home') next = minValue
    else if (e.key === 'End') next = maxValue
    else return

    e.preventDefault()
    applyThumb(
      index,
      roundSliderToStep(next, minValue, maxValue, stepValue, markValues),
      true,
    )
  }

  const runwayStyle: CSSProperties | undefined = isVertical
    ? { height: typeof height === 'number' ? `${height}px` : height }
    : undefined

  return (
    <div
      ref={ref}
      className={[
        sliderClassName({ ...base, vertical: isVertical, dragging: draggingIndex >= 0 }),
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
    >
      <div
        ref={runwayRef}
        className="yp-slider__runway"
        style={runwayStyle}
        onMouseDown={onRunwayPointerDown}
        onTouchStart={onRunwayPointerDown}
      >
        <div className="yp-slider__bar" style={barStyle} />

        {stopPercents.map((stop, idx) => (
          <span key={`stop-${idx}`} className="yp-slider__stop" style={positionStyle(stop)} />
        ))}

        {markItems.map((mark) => (
          <div
            key={`mark-${mark.value}`}
            className="yp-slider__mark"
            style={positionStyle(percentOf(mark.value))}
          >
            <span className="yp-slider__mark-text" style={mark.style}>
              {mark.label}
            </span>
          </div>
        ))}

        {thumbs.map((thumb, idx) => (
          <div
            key={`thumb-${idx}`}
            className={[
              'yp-slider__button-wrap',
              draggingIndex === idx ? 'yp-slider__button-wrap--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={positionStyle(percentOf(thumb))}
          >
            {showTip &&
              (alwaysShowTooltip || hoveringIndex === idx || draggingIndex === idx) && (
                <div className="yp-slider__tooltip">
                  {formatSliderTooltip(thumb, {
                    formatTooltip,
                    tipFormatter,
                    label,
                  }) ?? ''}
                </div>
              )}
            <div
              className="yp-slider__button"
              role="slider"
              tabIndex={disabled ? -1 : 0}
              aria-valuemin={minValue}
              aria-valuemax={maxValue}
              aria-valuenow={thumb}
              aria-disabled={disabled || undefined}
              aria-orientation={isVertical ? 'vertical' : 'horizontal'}
              onMouseDown={(e) => {
                e.stopPropagation()
                startDrag(idx, e.clientX, e.clientY)
              }}
              onTouchStart={(e) => {
                e.stopPropagation()
                const t = e.touches[0]
                startDrag(idx, t.clientX, t.clientY)
              }}
              onMouseEnter={() => setHoveringIndex(idx)}
              onMouseLeave={() => setHoveringIndex(-1)}
              onFocus={() => setHoveringIndex(idx)}
              onBlur={() => setHoveringIndex(-1)}
              onKeyDown={(e) => onThumbKeydown(idx, e)}
            />
          </div>
        ))}
      </div>

      {showNumber && (
        <input
          className="yp-slider__number"
          type="number"
          min={minValue}
          max={maxValue}
          step={typeof stepValue === 'number' ? stepValue : 1}
          value={singleValue}
          disabled={disabled}
          onChange={(e) => {
            const raw = Number(e.target.value)
            if (!Number.isFinite(raw)) return
            commit(roundSliderToStep(raw, minValue, maxValue, stepValue, markValues), true)
          }}
        />
      )}
    </div>
  )
})

Slider.displayName = 'YpSlider'
