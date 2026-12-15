import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  computeMarqueeDuration,
  computeMarqueeRepeatCount,
  marqueeClassName,
  marqueeCssVars,
  resolveMarqueeAnimationDirection,
  resolveMarqueeAutoFill,
  resolveMarqueeDelay,
  resolveMarqueeDirection,
  resolveMarqueeGradient,
  resolveMarqueeGradientColor,
  resolveMarqueeGradientWidth,
  resolveMarqueeLoop,
  resolveMarqueePauseOnClick,
  resolveMarqueePauseOnHover,
  resolveMarqueePlay,
  resolveMarqueeSpeed,
  type MarqueeBaseProps,
} from 'yp-shared'

export interface MarqueeProps
  extends MarqueeBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  children?: ReactNode
  onCycleComplete?: () => void
  onFinish?: () => void
  onPlayChange?: (play: boolean) => void
}

export interface MarqueeRef {
  play: () => void
  pause: () => void
  resume: () => void
  measure: () => void
}

export const Marquee = forwardRef<MarqueeRef, MarqueeProps>(function Marquee(
  {
    speed = 48,
    autoFill = false,
    play = true,
    pauseOnHover = true,
    pauseOnClick = false,
    direction = 'left',
    delay = 0,
    loop = 0,
    gradient = false,
    gradientColor,
    gradientWidth,
    className,
    style,
    children,
    onCycleComplete,
    onFinish,
    onPlayChange,
    onMouseEnter,
    onMouseLeave,
    onMouseDown,
    onMouseUp,
    ...rest
  },
  ref,
) {
  const props = {
    speed,
    autoFill,
    play,
    pauseOnHover,
    pauseOnClick,
    direction,
    delay,
    loop,
    gradient,
    gradientColor,
    gradientWidth,
  }

  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [contentSize, setContentSize] = useState(0)
  const [containerSize, setContainerSize] = useState(0)
  const [hoverPaused, setHoverPaused] = useState(false)
  const [clickPaused, setClickPaused] = useState(false)
  const [playOverride, setPlayOverride] = useState<boolean | null>(null)

  const dir = resolveMarqueeDirection(props)
  const vertical = dir === 'up' || dir === 'down'
  const fill = resolveMarqueeAutoFill(props)
  const spd = resolveMarqueeSpeed(props)
  const dly = resolveMarqueeDelay(props)
  const loopLimit = resolveMarqueeLoop(props)
  const gradientEnabled = resolveMarqueeGradient(props)
  const canPauseHover = resolveMarqueePauseOnHover(props)
  const canPauseClick = resolveMarqueePauseOnClick(props)

  const measure = useCallback(() => {
    const container = containerRef.current
    const content = contentRef.current
    if (!container || !content) return
    if (vertical) {
      setContainerSize(container.clientHeight)
      setContentSize(content.offsetHeight)
    } else {
      setContainerSize(container.clientWidth)
      setContentSize(content.offsetWidth)
    }
  }, [vertical])

  useEffect(() => {
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => measure())
    if (containerRef.current) ro.observe(containerRef.current)
    if (contentRef.current) ro.observe(contentRef.current)
    return () => ro.disconnect()
  }, [measure, children, fill, dir])

  useEffect(() => {
    setPlayOverride(null)
  }, [play])

  const repeatCount = computeMarqueeRepeatCount(
    contentSize,
    containerSize,
    fill,
  )
  const groupSize = Math.max(contentSize, 0) * repeatCount
  const duration = computeMarqueeDuration(groupSize, spd)

  const basePlay =
    playOverride != null ? playOverride : resolveMarqueePlay(props)
  const playing = basePlay && !hoverPaused && !clickPaused

  const rootClass = marqueeClassName(
    {
      direction: dir,
      vertical,
      pauseOnHover: canPauseHover,
      pauseOnClick: canPauseClick,
      playing,
      gradient: gradientEnabled,
    },
    className,
  )

  const cssVars = marqueeCssVars({
    duration,
    delay: dly,
    iteration: loopLimit,
    animationDirection: resolveMarqueeAnimationDirection(dir),
    playing,
    gradientColor: resolveMarqueeGradientColor(props),
    gradientWidth: resolveMarqueeGradientWidth(props),
  })

  const doPlay = useCallback(() => {
    setHoverPaused(false)
    setClickPaused(false)
    setPlayOverride(true)
    onPlayChange?.(true)
  }, [onPlayChange])

  const doPause = useCallback(() => {
    setPlayOverride(false)
    onPlayChange?.(false)
  }, [onPlayChange])

  useImperativeHandle(
    ref,
    () => ({
      play: doPlay,
      pause: doPause,
      resume: doPlay,
      measure,
    }),
    [doPlay, doPause, measure],
  )

  const items = useMemo(
    () => Array.from({ length: repeatCount }, (_, i) => i),
    [repeatCount],
  )

  return (
    <div
      {...rest}
      ref={containerRef}
      className={rootClass}
      style={{ ...cssVars, ...style } as CSSProperties}
      onMouseEnter={(e) => {
        if (canPauseHover) setHoverPaused(true)
        onMouseEnter?.(e)
      }}
      onMouseLeave={(e) => {
        setHoverPaused(false)
        setClickPaused(false)
        onMouseLeave?.(e)
      }}
      onMouseDown={(e) => {
        if (canPauseClick) setClickPaused(true)
        onMouseDown?.(e)
      }}
      onMouseUp={(e) => {
        setClickPaused(false)
        onMouseUp?.(e)
      }}
    >
      <div
        className="yp-marquee__track"
        style={
          duration <= 0
            ? ({ animationPlayState: 'paused' } as CSSProperties)
            : undefined
        }
        onAnimationIteration={() => onCycleComplete?.()}
        onAnimationEnd={() => onFinish?.()}
      >
        <div className="yp-marquee__group">
          {items.map((i) => (
            <div
              key={`a-${i}`}
              ref={i === 0 ? contentRef : undefined}
              className="yp-marquee__item"
            >
              {children}
            </div>
          ))}
        </div>
        <div className="yp-marquee__group" aria-hidden>
          {items.map((i) => (
            <div key={`b-${i}`} className="yp-marquee__item">
              {children}
            </div>
          ))}
        </div>
      </div>
      {gradientEnabled ? (
        <>
          <div className="yp-marquee__gradient yp-marquee__gradient--start" />
          <div className="yp-marquee__gradient yp-marquee__gradient--end" />
        </>
      ) : null}
    </div>
  )
})

Marquee.displayName = 'YpMarquee'
export default Marquee
