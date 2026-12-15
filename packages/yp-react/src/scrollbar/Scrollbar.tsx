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
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'
import {
  collectEndReached,
  computeScrollbarThumb,
  readScrollbarValues,
  resolveScrollbarMasks,
  resolveScrollbarMinThumb,
  resolveScrollbarNoResize,
  resolveScrollbarTag,
  resolveScrollbarTrigger,
  resolveScrollbarViewClass,
  resolveScrollbarViewStyle,
  resolveScrollbarWrapClass,
  resolveScrollbarXScrollable,
  scrollbarClassName,
  scrollbarRootStyle,
  scrollbarScrollBy,
  scrollbarScrollTo,
  scrollbarScrollToEdge,
  scrollbarSetScrollLeft,
  scrollbarSetScrollTop,
  scrollbarViewClassName,
  scrollbarWrapClassName,
  type ScrollbarBaseProps,
  type ScrollbarDirection,
  type ScrollbarPositionValues,
  type ScrollbarScrollBehavior,
} from 'yp-shared'

export interface ScrollbarProps
  extends ScrollbarBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'onScroll'> {
  children?: ReactNode
  onScroll?: (payload: { scrollTop: number; scrollLeft: number }) => void
  onEndReached?: (direction: ScrollbarDirection) => void
}

export interface ScrollbarRef {
  scrollTo: (options: ScrollToOptions | number, yCoord?: number) => void
  scrollBy: (options: ScrollToOptions | number, yCoord?: number) => void
  setScrollTop: (top: number, behavior?: ScrollbarScrollBehavior) => void
  setScrollLeft: (left: number, behavior?: ScrollbarScrollBehavior) => void
  scrollToEdge: (
    position: ScrollbarDirection,
    behavior?: ScrollbarScrollBehavior,
  ) => void
  update: () => void
  getValues: () => ScrollbarPositionValues
  wrapRef: HTMLDivElement | null
}

type Thumb = { size: number; offset: number; visible: boolean }

const emptyThumb: Thumb = { size: 0, offset: 0, visible: false }

export const Scrollbar = forwardRef<ScrollbarRef, ScrollbarProps>(
  function Scrollbar(
    {
      height,
      maxHeight,
      width,
      maxWidth,
      native = false,
      always = false,
      trigger,
      visibility,
      xScrollable = true,
      disabled = false,
      noresize = false,
      autoresize,
      minSize,
      thumbMinSize,
      size,
      wrapClass,
      wrapClassName,
      wrapStyle,
      viewClass,
      viewClassName,
      contentClass,
      viewStyle,
      contentStyle,
      tag,
      viewTag,
      yPlacement = 'right',
      xPlacement = 'bottom',
      distance = 0,
      mask,
      tabindex,
      className,
      style,
      children,
      onScroll,
      onEndReached,
      ...rest
    },
    ref,
  ) {
    const wrapEl = useRef<HTMLDivElement | null>(null)
    const viewEl = useRef<HTMLDivElement | null>(null)
    const [thumbY, setThumbY] = useState<Thumb>(emptyThumb)
    const [thumbX, setThumbX] = useState<Thumb>(emptyThumb)
    const [dragging, setDragging] = useState(false)
    const [maskActive, setMaskActive] = useState<Record<ScrollbarDirection, boolean>>({
      top: false,
      bottom: false,
      left: false,
      right: false,
    })
    const lastEnded = useRef(new Set<ScrollbarDirection>())
    const drag = useRef<{
      axis: 'y' | 'x'
      start: number
      scrollStart: number
    } | null>(null)

    const triggerMode = resolveScrollbarTrigger({ always, trigger, visibility })
    const minThumb = resolveScrollbarMinThumb({ minSize, thumbMinSize })
    const ViewTag = resolveScrollbarTag({ tag, viewTag }) as keyof HTMLElementTagNameMap
    const xScroll = resolveScrollbarXScrollable(xScrollable)
    const skipResize = resolveScrollbarNoResize({ noresize, autoresize })
    const maskSet = useMemo(() => resolveScrollbarMasks(mask), [mask])

    const update = useCallback(() => {
      const wrap = wrapEl.current
      if (!wrap) return
      const y = computeScrollbarThumb(
        wrap.clientHeight,
        wrap.scrollHeight,
        wrap.scrollTop,
        minThumb,
      )
      const x = computeScrollbarThumb(
        wrap.clientWidth,
        wrap.scrollWidth,
        wrap.scrollLeft,
        minThumb,
      )
      setThumbY({ size: y.size, offset: y.offset, visible: y.visible })
      setThumbX({ size: x.size, offset: x.offset, visible: x.visible })
      if (maskSet.size) {
        const ends = new Set(collectEndReached(wrap, 0))
        setMaskActive({
          top: maskSet.has('top') && !ends.has('top') && y.visible,
          bottom: maskSet.has('bottom') && !ends.has('bottom') && y.visible,
          left: maskSet.has('left') && !ends.has('left') && x.visible,
          right: maskSet.has('right') && !ends.has('right') && x.visible,
        })
      }
    }, [maskSet, minThumb])

    const emitEnds = useCallback(() => {
      const wrap = wrapEl.current
      if (!wrap) return
      const dirs = collectEndReached(wrap, distance)
      for (const d of dirs) {
        if (lastEnded.current.has(d)) continue
        lastEnded.current.add(d)
        onEndReached?.(d)
      }
      for (const d of Array.from(lastEnded.current)) {
        if (!dirs.includes(d)) lastEnded.current.delete(d)
      }
    }, [distance, onEndReached])

    const handleScroll = useCallback(() => {
      const wrap = wrapEl.current
      if (!wrap) return
      onScroll?.({ scrollTop: wrap.scrollTop, scrollLeft: wrap.scrollLeft })
      update()
      emitEnds()
    }, [emitEnds, onScroll, update])

    useEffect(() => {
      update()
      if (skipResize || typeof ResizeObserver === 'undefined') return
      const ro = new ResizeObserver(() => update())
      if (wrapEl.current) ro.observe(wrapEl.current)
      if (viewEl.current) ro.observe(viewEl.current)
      return () => ro.disconnect()
    }, [skipResize, update, children, height, maxHeight, width, maxWidth])

    const scrollTo = useCallback(
      (options: ScrollToOptions | number, yCoord?: number) => {
        scrollbarScrollTo(wrapEl.current, options, yCoord)
      },
      [],
    )
    const scrollByFn = useCallback(
      (options: ScrollToOptions | number, yCoord?: number) => {
        scrollbarScrollBy(wrapEl.current, options, yCoord)
      },
      [],
    )

    useImperativeHandle(
      ref,
      () => ({
        scrollTo,
        scrollBy: scrollByFn,
        setScrollTop: (top, behavior = 'smooth') => {
          scrollbarSetScrollTop(wrapEl.current, top, behavior)
        },
        setScrollLeft: (left, behavior = 'smooth') => {
          scrollbarSetScrollLeft(wrapEl.current, left, behavior)
        },
        scrollToEdge: (position, behavior = 'smooth') => {
          scrollbarScrollToEdge(wrapEl.current, position, behavior)
        },
        update,
        getValues: () => readScrollbarValues(wrapEl.current),
        wrapRef: wrapEl.current,
      }),
      [scrollByFn, scrollTo, update],
    )

    const onDragMove = useCallback((e: MouseEvent) => {
      const wrap = wrapEl.current
      const state = drag.current
      if (!wrap || !state) return
      if (state.axis === 'y') {
        const maxOffset = Math.max(0, wrap.clientHeight - (thumbY.size || 0))
        const maxScroll = wrap.scrollHeight - wrap.clientHeight
        const ratio = maxOffset <= 0 ? 0 : maxScroll / maxOffset
        wrap.scrollTop = state.scrollStart + (e.clientY - state.start) * ratio
      } else {
        const maxOffset = Math.max(0, wrap.clientWidth - (thumbX.size || 0))
        const maxScroll = wrap.scrollWidth - wrap.clientWidth
        const ratio = maxOffset <= 0 ? 0 : maxScroll / maxOffset
        wrap.scrollLeft = state.scrollStart + (e.clientX - state.start) * ratio
      }
    }, [thumbX.size, thumbY.size])

    const onDragUp = useCallback(() => {
      setDragging(false)
      drag.current = null
      window.removeEventListener('mousemove', onDragMove)
      window.removeEventListener('mouseup', onDragUp)
    }, [onDragMove])

    useEffect(() => () => onDragUp(), [onDragUp])

    const startDrag = (axis: 'y' | 'x', client: number, scrollStart: number) => {
      setDragging(true)
      drag.current = { axis, start: client, scrollStart }
      window.addEventListener('mousemove', onDragMove)
      window.addEventListener('mouseup', onDragUp)
    }

    const rootStyle = {
      ...scrollbarRootStyle({ height, maxHeight, width, maxWidth, size }),
      ...style,
    } as CSSProperties

    const wrapMergedStyle = {
      overflowX: disabled ? 'hidden' : xScroll ? 'auto' : 'hidden',
      overflowY: disabled ? 'hidden' : 'auto',
      ...(typeof wrapStyle === 'object' ? wrapStyle : null),
    } as CSSProperties

    const viewMergedStyle = (() => {
      const extra = resolveScrollbarViewStyle({ viewStyle, contentStyle })
      return typeof extra === 'object' ? (extra as CSSProperties) : undefined
    })()

    return (
      <div
        {...rest}
        className={scrollbarClassName(
          {
            native,
            disabled,
            trigger: triggerMode,
            yPlacement,
            xPlacement,
            vertical: thumbY.visible,
            horizontal: thumbX.visible,
            dragging,
          },
          className,
        )}
        style={rootStyle}
      >
        <div
          ref={wrapEl}
          className={scrollbarWrapClassName(
            resolveScrollbarWrapClass({ wrapClass, wrapClassName }),
          )}
          style={wrapMergedStyle}
          tabIndex={tabindex as number | undefined}
          onScroll={handleScroll}
        >
          <ViewTag
            ref={viewEl as never}
            className={scrollbarViewClassName(
              resolveScrollbarViewClass({
                viewClass,
                viewClassName,
                contentClass,
              }),
            )}
            style={viewMergedStyle}
          >
            {children}
          </ViewTag>
        </div>

        {!native && !disabled ? (
          <>
            {thumbY.visible ? (
              <div
                className="yp-scrollbar__bar yp-scrollbar__bar--vertical"
                onMouseDown={(e: ReactMouseEvent<HTMLDivElement>) => {
                  const wrap = wrapEl.current
                  if (!wrap) return
                  const rect = e.currentTarget.getBoundingClientRect()
                  const offset = e.clientY - rect.top - thumbY.size / 2
                  const maxOffset = Math.max(0, wrap.clientHeight - thumbY.size)
                  const ratio = maxOffset <= 0 ? 0 : offset / maxOffset
                  wrap.scrollTop = ratio * (wrap.scrollHeight - wrap.clientHeight)
                }}
              >
                <div
                  className="yp-scrollbar__thumb yp-scrollbar__thumb--vertical"
                  style={{
                    height: thumbY.size,
                    transform: `translateY(${thumbY.offset}px)`,
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    if (disabled) return
                    startDrag('y', e.clientY, wrapEl.current?.scrollTop ?? 0)
                  }}
                />
              </div>
            ) : null}
            {thumbX.visible ? (
              <div
                className="yp-scrollbar__bar yp-scrollbar__bar--horizontal"
                onMouseDown={(e: ReactMouseEvent<HTMLDivElement>) => {
                  const wrap = wrapEl.current
                  if (!wrap) return
                  const rect = e.currentTarget.getBoundingClientRect()
                  const offset = e.clientX - rect.left - thumbX.size / 2
                  const maxOffset = Math.max(0, wrap.clientWidth - thumbX.size)
                  const ratio = maxOffset <= 0 ? 0 : offset / maxOffset
                  wrap.scrollLeft = ratio * (wrap.scrollWidth - wrap.clientWidth)
                }}
              >
                <div
                  className="yp-scrollbar__thumb yp-scrollbar__thumb--horizontal"
                  style={{
                    width: thumbX.size,
                    transform: `translateX(${thumbX.offset}px)`,
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    if (disabled) return
                    startDrag('x', e.clientX, wrapEl.current?.scrollLeft ?? 0)
                  }}
                />
              </div>
            ) : null}
          </>
        ) : null}

        {Array.from(maskSet).map((edge) => (
          <div
            key={edge}
            className={`yp-scrollbar__mask yp-scrollbar__mask--${edge}`}
            data-active={maskActive[edge] ? '' : undefined}
          />
        ))}
      </div>
    )
  },
)
Scrollbar.displayName = 'YpScrollbar'
export default Scrollbar
