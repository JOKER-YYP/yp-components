import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
} from 'react'
import {
  formatNumberAnimationValue,
  interpolateNumberValue,
  numberAnimationClassName,
  resolveNumberAnimationActive,
  resolveNumberAnimationDecimal,
  resolveNumberAnimationDuration,
  resolveNumberAnimationFrom,
  resolveNumberAnimationPrecision,
  resolveNumberAnimationProgress,
  resolveNumberAnimationSeparator,
  resolveNumberAnimationShowSeparator,
  resolveNumberAnimationTo,
  resolveNumberAnimationUseEasing,
  type NumberAnimationBaseProps,
} from 'yp-shared'

export interface NumberAnimationProps
  extends NumberAnimationBaseProps,
    Omit<HTMLAttributes<HTMLSpanElement>, 'prefix'> {
  onFinish?: () => void
  onStart?: () => void
}

export interface NumberAnimationRef {
  play: () => void
  start: () => void
}

export const NumberAnimation = forwardRef<
  NumberAnimationRef,
  NumberAnimationProps
>(function NumberAnimation(
  {
    from,
    start: startProp,
    valueFrom,
    to,
    end,
    value,
    duration,
    precision,
    decimalPlaces,
    decimals,
    showSeparator,
    separator,
    groupSeparator,
    decimal,
    decimalSeparator,
    locale,
    active = true,
    animationStart,
    animation,
    prefix = '',
    suffix = '',
    useEasing = true,
    className,
    onFinish,
    onStart,
    ...rest
  },
  ref,
) {
  const props = {
    from,
    start: startProp,
    valueFrom,
    to,
    end,
    value,
    duration,
    precision,
    decimalPlaces,
    decimals,
    showSeparator,
    separator,
    groupSeparator,
    decimal,
    decimalSeparator,
    locale,
    active,
    animationStart,
    animation,
    prefix,
    suffix,
    useEasing,
  }

  const fromVal = resolveNumberAnimationFrom(props)
  const toVal = resolveNumberAnimationTo(props)
  const durationVal = resolveNumberAnimationDuration(props)
  const precisionVal = resolveNumberAnimationPrecision(props)
  const showSep = resolveNumberAnimationShowSeparator(props)
  const sep = resolveNumberAnimationSeparator(props)
  const dec = resolveNumberAnimationDecimal(props)
  const easing = resolveNumberAnimationUseEasing(props)
  const isActive = resolveNumberAnimationActive(props)

  const format = useCallback(
    (n: number) =>
      formatNumberAnimationValue(n, {
        precision: precisionVal,
        showSeparator: showSep,
        separator: sep,
        decimal: dec,
        locale,
        prefix,
        suffix,
      }),
    [precisionVal, showSep, sep, dec, locale, prefix, suffix],
  )

  const [current, setCurrent] = useState(fromVal)
  const rafRef = useRef(0)
  const animatingRef = useRef(false)
  const onFinishRef = useRef(onFinish)
  const onStartRef = useRef(onStart)
  onFinishRef.current = onFinish
  onStartRef.current = onStart

  const stop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = 0
    animatingRef.current = false
  }, [])

  const run = useCallback(
    (fromN = fromVal, toN = toVal) => {
      stop()
      setCurrent(fromN)
      if (fromN === toN || durationVal <= 0) {
        setCurrent(toN)
        onFinishRef.current?.()
        return
      }
      animatingRef.current = true
      onStartRef.current?.()
      const startAt = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - startAt) / durationVal)
        const progress = resolveNumberAnimationProgress(t, easing)
        setCurrent(interpolateNumberValue(fromN, toN, progress))
        if (t < 1) {
          rafRef.current = requestAnimationFrame(tick)
        } else {
          setCurrent(toN)
          animatingRef.current = false
          rafRef.current = 0
          onFinishRef.current?.()
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    },
    [fromVal, toVal, durationVal, easing, stop],
  )

  const play = useCallback(() => {
    if (animatingRef.current) return
    run(fromVal, toVal)
  }, [run, fromVal, toVal])

  useImperativeHandle(
    ref,
    () => ({
      play,
      start: play,
    }),
    [play],
  )

  useEffect(() => {
    if (isActive) play()
    else {
      stop()
      setCurrent(fromVal)
    }
    return stop
  }, [isActive, fromVal, toVal, durationVal, precisionVal, play, stop])

  const display = useMemo(() => format(current), [format, current])

  return (
    <span
      {...rest}
      className={numberAnimationClassName(props, className)}
    >
      {display}
    </span>
  )
})

NumberAnimation.displayName = 'YpNumberAnimation'
export default NumberAnimation
