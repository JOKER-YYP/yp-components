import {
  Children,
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
  type WheelEvent as ReactWheelEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import {
  carouselClassName,
  carouselCoverflowSlideStyle,
  carouselSlideClassName,
  clampCarouselIndex,
  resolveCarouselAutoplay,
  resolveCarouselCoverflow,
  resolveCarouselDirection,
  resolveCarouselEffect,
  resolveCarouselHeight,
  resolveCarouselInitialIndex,
  resolveCarouselLoop,
  resolveCarouselNavigation,
  resolveCarouselPagination,
  resolveCarouselRewind,
  resolveCarouselSpeed,
  type CarouselBaseProps,
  type CarouselChangeSource,
} from 'yp-shared'

export interface CarouselProps
  extends CarouselBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  children?: ReactNode
  onChange?: (current: number, prev: number) => void
  onBeforeChange?: (current: number, next: number) => void
  onAfterChange?: (current: number) => void
  onSlideChange?: (index: number) => void
}

export interface CarouselRef {
  activeIndex: number
  prev: () => void
  next: () => void
  slideTo: (index: number, animate?: boolean) => void
  slideNext: () => void
  slidePrev: () => void
  goTo: (index: number, animate?: boolean) => void
}

export const Carousel = forwardRef<CarouselRef, CarouselProps>(function Carousel(
  props,
  ref,
) {
  const {
    className,
    children,
    onChange,
    onBeforeChange,
    onAfterChange,
    onSlideChange,
    style,
    type = 'default',
    cardScale = 0.83,
    loop: loopProp = true,
    infinite,
    dots = true,
    trigger = 'hover',
    slidesPerView = 1,
    slidesPerGroup = 1,
    spaceBetween = 0,
    centeredSlides = false,
    allowTouchMove = true,
    draggable = true,
    grabCursor = false,
    threshold = 10,
    resistanceRatio = 0.85,
    touchRatio = 1,
    keyboard = false,
    mousewheel = false,
    enabled = true,
    ...rest
  } = props

  const slides = useMemo(() => Children.toArray(children), [children])
  const slideCount = slides.length

  const [activeIndex, setActiveIndex] = useState(() =>
    resolveCarouselInitialIndex(props),
  )
  const [trackIndex, setTrackIndex] = useState(activeIndex)
  const [animating, setAnimating] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const [viewportSize, setViewportSize] = useState(0)
  const [hoverPaused, setHoverPaused] = useState(false)
  const [interactionStopped, setInteractionStopped] = useState(false)

  const viewportRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ pointerId: null as number | null, start: 0, offset: 0 })

  const direction = resolveCarouselDirection(props)
  const effect = resolveCarouselEffect(props)
  const speed = resolveCarouselSpeed(props)
  const loop = resolveCarouselLoop({ loop: loopProp, infinite })
  const rewind = resolveCarouselRewind(props)
  const autoplay = resolveCarouselAutoplay(props)
  const nav = resolveCarouselNavigation(props)
  const pagination = resolveCarouselPagination({ ...props, dots })
  const isVertical = direction === 'vertical'
  const isFade = effect === 'fade'
  const isCoverflow = effect === 'coverflow'
  const isCard = type === 'card' && !isCoverflow
  const coverflowCfg = resolveCarouselCoverflow(props)
  const rawPerView = Number(slidesPerView)
  const perView = Number.isFinite(rawPerView) && rawPerView > 0
    ? isCoverflow && rawPerView <= 1
      ? 3
      : isCard && rawPerView <= 1
        ? 2
        : Math.max(1, rawPerView)
    : isCoverflow
      ? 3
      : isCard
        ? 2
        : 1
  const perGroup = Math.max(1, Number(slidesPerGroup) || 1)
  const space = Math.max(0, Number(spaceBetween) || 0)
  const centered = Boolean(centeredSlides) || isCard || isCoverflow
  const cloneCount =
    loop && !rewind && !isFade && slideCount > 1
      ? Math.max(1, Math.ceil(perView))
      : 0

  const renderSlides = useMemo(() => {
    if (!cloneCount) {
      return slides.map((node, i) => ({ node, realIndex: i, key: `s-${i}`, duplicate: false }))
    }
    const head = slides.slice(-cloneCount).map((node, i) => ({
      node,
      realIndex: slideCount - cloneCount + i,
      key: `dup-h-${i}`,
      duplicate: true,
    }))
    const mid = slides.map((node, i) => ({
      node,
      realIndex: i,
      key: `s-${i}`,
      duplicate: false,
    }))
    const tail = slides.slice(0, cloneCount).map((node, i) => ({
      node,
      realIndex: i,
      key: `dup-t-${i}`,
      duplicate: true,
    }))
    return [...head, ...mid, ...tail]
  }, [slides, cloneCount, slideCount])

  const measure = useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    setViewportSize(isVertical ? el.clientHeight : el.clientWidth)
  }, [isVertical])

  const slideSize = useMemo(() => {
    if (viewportSize <= 0) return 0
    const avail = isCoverflow ? viewportSize * 0.72 : viewportSize
    return (avail - space * (perView - 1)) / perView
  }, [viewportSize, space, perView, isCoverflow])

  const goTo = useCallback(
    (index: number, source: CarouselChangeSource = 'api', animate = true) => {
      if (enabled === false || slideCount <= 0) return
      const next = clampCarouselIndex(index, slideCount, loop)
      if (next === activeIndex) return
      onBeforeChange?.(activeIndex, next)
      const prev = activeIndex
      setActiveIndex(next)
      onChange?.(next, prev)
      onAfterChange?.(next)
      onSlideChange?.(next)
      void source
      if (isFade) {
        if (animate) {
          setAnimating(true)
          window.setTimeout(() => setAnimating(false), speed)
        }
        return
      }
      if (animate) {
        setAnimating(true)
        setTrackIndex(next + cloneCount)
      } else {
        setAnimating(false)
        setTrackIndex(next + cloneCount)
      }
    },
    [
      enabled,
      slideCount,
      loop,
      activeIndex,
      onBeforeChange,
      onChange,
      onAfterChange,
      onSlideChange,
      isFade,
      speed,
      cloneCount,
    ],
  )

  const next = useCallback(
    (source: CarouselChangeSource = 'api') => {
      if (slideCount <= 0) return
      if (!loop && activeIndex >= slideCount - 1) return
      if (loop && cloneCount > 0 && !isFade) {
        const nextIdx = (activeIndex + perGroup) % slideCount
        onBeforeChange?.(activeIndex, nextIdx)
        setActiveIndex(nextIdx)
        onChange?.(nextIdx, activeIndex)
        onAfterChange?.(nextIdx)
        onSlideChange?.(nextIdx)
        void source
        setAnimating(true)
        setTrackIndex((t) => t + perGroup)
        return
      }
      goTo(activeIndex + perGroup, source)
    },
    [
      slideCount,
      loop,
      activeIndex,
      cloneCount,
      isFade,
      perGroup,
      goTo,
      onBeforeChange,
      onChange,
      onAfterChange,
      onSlideChange,
    ],
  )

  const prev = useCallback(
    (source: CarouselChangeSource = 'api') => {
      if (slideCount <= 0) return
      if (!loop && activeIndex <= 0) return
      if (loop && cloneCount > 0 && !isFade) {
        const nextIdx = (activeIndex - perGroup + slideCount) % slideCount
        onBeforeChange?.(activeIndex, nextIdx)
        setActiveIndex(nextIdx)
        onChange?.(nextIdx, activeIndex)
        onAfterChange?.(nextIdx)
        onSlideChange?.(nextIdx)
        void source
        setAnimating(true)
        setTrackIndex((t) => t - perGroup)
        return
      }
      goTo(activeIndex - perGroup, source)
    },
    [
      slideCount,
      loop,
      activeIndex,
      cloneCount,
      isFade,
      perGroup,
      goTo,
      onBeforeChange,
      onChange,
      onAfterChange,
      onSlideChange,
    ],
  )

  useImperativeHandle(
    ref,
    () => ({
      activeIndex,
      prev: () => prev('api'),
      next: () => next('api'),
      slideTo: (i, animate = true) => goTo(i, 'api', animate),
      slideNext: () => next('api'),
      slidePrev: () => prev('api'),
      goTo: (i, animate = true) => goTo(i, 'api', animate),
    }),
    [activeIndex, prev, next, goTo],
  )

  useEffect(() => {
    measure()
    setTrackIndex(activeIndex + cloneCount)
  }, [measure, activeIndex, cloneCount])

  useEffect(() => {
    const el = viewportRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => measure())
    ro.observe(el)
    return () => ro.disconnect()
  }, [measure])

  useEffect(() => {
    const v = props.modelValue ?? props.current
    if (typeof v === 'number' && v !== activeIndex) goTo(v, 'api')
  }, [props.modelValue, props.current]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (
      !autoplay.enabled ||
      hoverPaused ||
      interactionStopped ||
      dragging ||
      slideCount <= 1
    ) {
      return
    }
    if (autoplay.stopOnLastSlide && !loop && activeIndex >= slideCount - 1) return
    const id = window.setTimeout(() => {
      if (dragging) return
      if (autoplay.reverseDirection) prev('autoplay')
      else next('autoplay')
    }, autoplay.delay)
    return () => clearTimeout(id)
  }, [
    autoplay,
    hoverPaused,
    interactionStopped,
    dragging,
    slideCount,
    loop,
    activeIndex,
    next,
    prev,
  ])

  const baseTranslate = -(trackIndex * (slideSize + space)) +
    (centered && perView < slideCount
      ? (viewportSize - slideSize) / 2
      : 0)

  const trackStyle: CSSProperties = isFade
    ? {}
    : {
        display: 'flex',
        flexDirection: isVertical ? 'column' : 'row',
        gap: space ? `${space}px` : undefined,
        transform: `translate3d(${isVertical ? 0 : baseTranslate + dragOffset}px, ${
          isVertical ? baseTranslate + dragOffset : 0
        }px, 0)`,
        transition:
          dragging || !animating ? 'none' : `transform ${speed}ms ease`,
        transformStyle: isCoverflow ? 'preserve-3d' : undefined,
      }

  const rootCls = carouselClassName(
    {
      direction,
      effect,
      type,
      arrowMode: nav.arrowMode,
      paginationType: pagination.type,
      paginationPlacement: pagination.placement,
      paginationSide: pagination.placementSide,
      grabCursor,
      grabbing: dragging,
      animating,
      autoHeight: props.autoHeight || props.adaptiveHeight,
    },
    className,
  )

  const height = resolveCarouselHeight(props.height)

  const onPointerDown = (e: ReactPointerEvent) => {
    if (!enabled || allowTouchMove === false || draggable === false || isFade) return
    if (e.button !== 0) return
    measure()
    setDragging(true)
    setAnimating(false)
    dragRef.current = { pointerId: e.pointerId, start: isVertical ? e.clientY : e.clientX, offset: 0 }
    setDragOffset(0)
    ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
  }

  const onPointerMove = (e: ReactPointerEvent) => {
    if (!dragging || dragRef.current.pointerId !== e.pointerId) return
    const pos = isVertical ? e.clientY : e.clientX
    let delta = (pos - dragRef.current.start) * touchRatio
    const atStart = activeIndex <= 0 && !loop
    const atEnd = activeIndex >= slideCount - 1 && !loop
    if ((atStart && delta > 0) || (atEnd && delta < 0)) delta *= resistanceRatio
    dragRef.current.offset = delta
    setDragOffset(delta)
  }

  const onPointerUp = (e: ReactPointerEvent) => {
    if (dragRef.current.pointerId !== e.pointerId) return
    const delta = dragRef.current.offset
    dragRef.current.pointerId = null
    setDragging(false)
    if (Math.abs(delta) < threshold) {
      setDragOffset(0)
      setAnimating(true)
      setTrackIndex(activeIndex + cloneCount)
      return
    }
    const size = slideSize || 1
    const steps = Math.max(1, Math.round(Math.abs(delta) / size)) * perGroup
    if (autoplay.disableOnInteraction) setInteractionStopped(true)
    const fromTrack = trackIndex
    const targetActive = delta < 0 ? activeIndex + steps : activeIndex - steps
    const toTrack =
      clampCarouselIndex(targetActive, slideCount, loop) + cloneCount
    goTo(targetActive, 'touch')
    setDragOffset(delta + (toTrack - fromTrack) * size)
    requestAnimationFrame(() => {
      setAnimating(true)
      setDragOffset(0)
    })
  }

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (!keyboard || !enabled) return
    if (isVertical) {
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        prev('keyboard')
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        next('keyboard')
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev('keyboard')
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      next('keyboard')
    }
  }

  const wheelLock = useRef(false)
  const onWheel = (e: ReactWheelEvent) => {
    if (!mousewheel || !enabled || wheelLock.current) return
    const delta = isVertical ? e.deltaY : e.deltaX || e.deltaY
    if (Math.abs(delta) < 4) return
    wheelLock.current = true
    if (delta > 0) next('mousewheel')
    else prev('mousewheel')
    window.setTimeout(() => {
      wheelLock.current = false
    }, speed + 50)
  }

  const progressPct = ((activeIndex + 1) / Math.max(slideCount, 1)) * 100

  const pagCls = [
    'yp-carousel__pagination',
    'yp-carousel__dots',
    `yp-carousel__pagination--${pagination.type}`,
    `yp-carousel__pagination--${pagination.placement}`,
    `yp-carousel__pagination--${pagination.placementSide}`,
    `yp-carousel__pagination--${pagination.size}`,
  ].join(' ')

  const renderPagination = () => {
    if (!pagination.enabled || slideCount <= 0) return null
    if (pagination.type === 'fraction') {
      return (
        <span className="yp-carousel__fraction">
          <span className="yp-carousel__fraction-current">{activeIndex + 1}</span>
          <span className="yp-carousel__fraction-sep">/</span>
          <span className="yp-carousel__fraction-total">{slideCount}</span>
        </span>
      )
    }
    if (pagination.type === 'progressbar') {
      return (
        <div className="yp-carousel__progress">
          <div
            className="yp-carousel__progress-fill"
            style={
              isVertical
                ? { height: `${progressPct}%`, width: '100%' }
                : { width: `${progressPct}%`, height: '100%' }
            }
          />
        </div>
      )
    }
    return slides.map((_, i) => (
      <button
        key={i}
        type="button"
        className={
          'yp-carousel__dot' +
          (i === activeIndex ? ' yp-carousel__dot--active' : '') +
          (pagination.type === 'dots-bar' || pagination.type === 'bars'
            ? ' yp-carousel__dot--bar'
            : '')
        }
        aria-label={`切换到第 ${i + 1} 项`}
        onClick={() => {
          if (trigger === 'click' || pagination.clickable) {
            goTo(i, 'click')
            if (autoplay.disableOnInteraction) setInteractionStopped(true)
          }
        }}
        onMouseEnter={() => {
          if (trigger === 'hover') goTo(i, 'hover')
        }}
      />
    ))
  }

  return (
    <div
      {...rest}
      className={rootCls}
      style={{
        ...style,
        ...(grabCursor ? { cursor: dragging ? 'grabbing' : 'grab' } : null),
      }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      onMouseEnter={() => {
        if (autoplay.pauseOnMouseEnter) setHoverPaused(true)
      }}
      onMouseLeave={() => setHoverPaused(false)}
      onKeyDown={onKeyDown}
      onWheel={onWheel}
    >
      <div
        className="yp-carousel__body"
        style={height && height !== 'auto' ? { height } : undefined}
      >
      <div
        ref={viewportRef}
        className={
          'yp-carousel__viewport' + (dragging ? ' yp-carousel__viewport--dragging' : '')
        }
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="yp-carousel__track"
          style={trackStyle}
          onTransitionEnd={(e) => {
            if (e.target !== e.currentTarget) return
            setAnimating(false)
            if (!cloneCount) return
            const ti = trackIndex
            if (ti < cloneCount) setTrackIndex(ti + slideCount)
            else if (ti >= cloneCount + slideCount) setTrackIndex(ti - slideCount)
          }}
        >
          {renderSlides.map((slide, renderIndex) => {
            const active = slide.realIndex === activeIndex
            const sizeStyle: CSSProperties = {}
            if (!isFade && slideSize > 0) {
              if (isVertical) {
                sizeStyle.height = `${slideSize}px`
                sizeStyle.flex = `0 0 ${slideSize}px`
              } else {
                sizeStyle.width = `${slideSize}px`
                sizeStyle.flex = `0 0 ${slideSize}px`
              }
            }
            if (isFade) {
              Object.assign(sizeStyle, {
                opacity: slide.realIndex === activeIndex ? 1 : 0,
                pointerEvents: slide.realIndex === activeIndex ? 'auto' : 'none',
                transition: animating ? `opacity ${speed}ms ease` : 'none',
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
              } as CSSProperties)
            }
            if (isCard && !isFade) {
              const step = slideSize + space
              const center =
                step > 0 ? trackIndex - dragOffset / step : trackIndex
              const dist = renderIndex - center
              const ad = Math.abs(dist)
              const axis = isVertical ? 'Y' : 'X'
              let scale = cardScale
              let shift = 0
              let z = 0
              if (ad < 0.001) {
                scale = 1
                z = 4
              } else if (ad <= 1) {
                scale = 1 - ad * (1 - cardScale)
                shift =
                  slideSize > 0 ? -Math.sign(dist) * ad * slideSize * 0.5 : 0
                z = Math.round(4 - ad * 2)
              } else if (slideSize > 0) {
                shift = -Math.sign(dist) * slideSize * 0.5
                scale = cardScale
                z = 0
              }
              Object.assign(sizeStyle, {
                transform: shift
                  ? `translate${axis}(${shift}px) scale(${scale})`
                  : `scale(${scale})`,
                transformOrigin: 'center center',
                opacity: 1,
                transition: 'none',
                cursor: 'pointer',
                zIndex: z,
                position: 'relative',
              })
            }
            if (isCoverflow && !isFade) {
              const step = slideSize + space
              const center =
                step > 0 ? trackIndex - dragOffset / step : trackIndex
              const dist = renderIndex - center
              const cf = carouselCoverflowSlideStyle(
                dist,
                coverflowCfg,
                isVertical,
              )
              Object.assign(sizeStyle, {
                transform: cf.transform,
                transformOrigin: 'center center',
                opacity: 1,
                transition: 'none',
                cursor: 'pointer',
                zIndex: cf.zIndex,
                position: 'relative',
              })
            }
            return (
              <div
                key={slide.key}
                className={carouselSlideClassName({
                  active: slide.realIndex === activeIndex,
                  duplicate: slide.duplicate,
                })}
                style={sizeStyle}
                aria-hidden={active ? 'false' : 'true'}
                onClick={() => {
                  if ((isCard || isCoverflow) && !active)
                    goTo(slide.realIndex, 'click')
                }}
              >
                {slide.node}
              </div>
            )
          })}
        </div>
      </div>

      {nav.showArrows ? (
        <>
          <button
            type="button"
            className="yp-carousel__arrow yp-carousel__arrow--prev"
            aria-label="上一张"
            disabled={!loop && activeIndex <= 0}
            onClick={() => prev('click')}
          >
            <svg className="yp-carousel__arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={
                  isVertical
                    ? 'M5.3 14.7a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.4 0l6 6a1 1 0 1 1-1.4 1.4L12 9.4l-5.3 5.3a1 1 0 0 1-1.4 0Z'
                    : 'M14.7 5.3a1 1 0 0 1 0 1.4L9.4 12l5.3 5.3a1 1 0 1 1-1.4 1.4l-6-6a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.4 0Z'
                }
                fill="currentColor"
              />
            </svg>
          </button>
          <button
            type="button"
            className="yp-carousel__arrow yp-carousel__arrow--next"
            aria-label="下一张"
            disabled={!loop && activeIndex >= slideCount - 1}
            onClick={() => next('click')}
          >
            <svg className="yp-carousel__arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={
                  isVertical
                    ? 'M5.3 9.3a1 1 0 0 1 1.4 0L12 14.6l5.3-5.3a1 1 0 1 1 1.4 1.4l-6 6a1 1 0 0 1-1.4 0l-6-6a1 1 0 0 1 0-1.4Z'
                    : 'M9.3 5.3a1 1 0 0 1 1.4 0l6 6a1 1 0 0 1 0 1.4l-6 6a1 1 0 1 1-1.4-1.4l5.3-5.3-5.3-5.3a1 1 0 0 1 0-1.4Z'
                }
                fill="currentColor"
              />
            </svg>
          </button>
        </>
      ) : null}

      {pagination.enabled &&
      slideCount > 0 &&
      pagination.placement === 'inside' ? (
        <div className={pagCls}>{renderPagination()}</div>
      ) : null}
      </div>

      {pagination.enabled &&
      slideCount > 0 &&
      pagination.placement === 'outside' ? (
        <div className={pagCls}>{renderPagination()}</div>
      ) : null}
    </div>
  )
})

Carousel.displayName = 'YpCarousel'
export default Carousel
