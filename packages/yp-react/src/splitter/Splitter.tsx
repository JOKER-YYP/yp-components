import {
  Children,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react'
import {
  clampSplitterPair,
  initSplitterSizes,
  isSplitterHandleResizable,
  parseSplitterSize,
  resolvePanelCollapsible,
  resolveSplitterHandleSize,
  resolveSplitterLayout,
  splitterClassName,
  splitterHandleClassName,
  splitterPaneClassName,
  type SplitterBaseProps,
  type SplitterPanelBaseProps,
  type SplitterPanelConfig,
  type SplitterSizeValue,
} from 'yp-shared'

const PanelMarker = Symbol('YpSplitterPanel')

export interface SplitterPanelProps
  extends SplitterPanelBaseProps,
    HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
}

export function SplitterPanel({ children }: SplitterPanelProps) {
  return <>{children}</>
}
;(SplitterPanel as unknown as { __ypPanel?: symbol }).__ypPanel = PanelMarker

function isPanelElement(
  node: ReactNode,
): node is ReactElement<SplitterPanelProps> {
  return (
    isValidElement(node) &&
    (node.type as { __ypPanel?: symbol }).__ypPanel === PanelMarker
  )
}

export interface SplitterProps
  extends SplitterBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'onResize'> {
  children?: ReactNode
  first?: ReactNode
  second?: ReactNode
  pane1?: ReactNode
  pane2?: ReactNode
  resizeTrigger?: ReactNode
  onResize?: (sizes: number[], index?: number) => void
  onResizeStart?: (sizes: number[], index?: number) => void
  onResizeEnd?: (sizes: number[], index?: number) => void
  onCollapse?: (collapsed: boolean[], sizes: number[], index?: number) => void
  onSizeChange?: (size: number) => void
}

export interface SplitterRef {
  getSizes: () => number[]
  setSizes: (sizes: Array<number | string | 'auto'>) => void
  reset: () => void
}

interface PaneItem {
  key: string
  config: SplitterPanelConfig
  content: ReactNode
}

export const Splitter = forwardRef<SplitterRef, SplitterProps>(
  function Splitter(
    {
      layout,
      direction,
      orientation,
      vertical,
      lazy = false,
      disabled = false,
      size,
      defaultSize = '40%',
      min,
      max,
      resizable = true,
      splitSize,
      resizeTriggerSize,
      panelSize,
      className,
      style,
      children,
      first,
      second,
      pane1,
      pane2,
      resizeTrigger,
      onResize,
      onResizeStart,
      onResizeEnd,
      onCollapse,
      onSizeChange,
      ...rest
    },
    ref,
  ) {
    const rootRef = useRef<HTMLDivElement | null>(null)
    const [sizes, setSizesState] = useState<number[]>([])
    const initialRef = useRef<number[]>([])
    const cacheRef = useRef<Array<number | null>>([])
    const [dragging, setDragging] = useState(false)
    const [activeHandle, setActiveHandle] = useState(-1)
    const [lazyOffset, setLazyOffset] = useState(0)
    const dragRef = useRef<{ index: number; start: number; base: number } | null>(
      null,
    )

    const layoutMode = resolveSplitterLayout({
      layout,
      direction,
      orientation,
      vertical,
    })
    const handlePx = resolveSplitterHandleSize({ splitSize, resizeTriggerSize })
    const isVertical = layoutMode === 'vertical'

    const panes: PaneItem[] = useMemo(() => {
      const panelChildren = Children.toArray(children).filter(isPanelElement)
      if (panelChildren.length >= 2) {
        return panelChildren.map((el, i) => ({
          key: el.key?.toString() || `panel-${i}`,
          config: {
            size: el.props.size,
            defaultSize: el.props.defaultSize,
            min: el.props.min,
            max: el.props.max,
            resizable: el.props.resizable,
            collapsible: el.props.collapsible,
          },
          content: el.props.children,
        }))
      }
      return [
        {
          key: 'pane-0',
          config: {
            size,
            defaultSize,
            min,
            max,
            resizable,
          },
          content: pane1 ?? first ?? children,
        },
        {
          key: 'pane-1',
          config: {
            min: panelSize?.min,
            max: panelSize?.max,
            resizable,
          },
          content: pane2 ?? second,
        },
      ]
    }, [
      children,
      defaultSize,
      first,
      max,
      min,
      pane1,
      pane2,
      panelSize?.max,
      panelSize?.min,
      resizable,
      second,
      size,
    ])

    const configs = panes.map((p) => p.config)

    const containerSize = useCallback(() => {
      const el = rootRef.current
      if (!el) return 0
      return isVertical ? el.clientHeight : el.clientWidth
    }, [isVertical])

    const reinit = useCallback(() => {
      const total = containerSize()
      if (total <= 0) return
      const next = initSplitterSizes(total, handlePx, configs, {
        defaultSize,
        size,
        panelSize,
      })
      setSizesState(next)
      initialRef.current = next.slice()
      cacheRef.current = next.map(() => null)
    }, [configs, containerSize, defaultSize, handlePx, panelSize, size])

    useEffect(() => {
      reinit()
    }, [reinit, layoutMode, panes.length])

    useEffect(() => {
      if (typeof ResizeObserver === 'undefined' || !rootRef.current) return
      const ro = new ResizeObserver(() => {
        if (dragRef.current) return
        const total = containerSize()
        const gap = handlePx * Math.max(0, sizes.length - 1)
        const available = Math.max(0, total - gap)
        const sum = sizes.reduce((a, b) => a + b, 0)
        if (sum <= 0) {
          reinit()
          return
        }
        if (Math.abs(sum - available) > 1) {
          const scale = available / sum
          setSizesState(sizes.map((v) => v * scale))
        }
      })
      ro.observe(rootRef.current)
      return () => ro.disconnect()
    }, [containerSize, handlePx, reinit, sizes])

    const emitResize = useCallback(
      (next: number[], index?: number) => {
        onResize?.(next, index)
        if (next.length) onSizeChange?.(next[0])
      },
      [onResize, onSizeChange],
    )

    const applyPair = useCallback(
      (index: number, primary: number) => {
        setSizesState((prev) => {
          const next = clampSplitterPair(
            prev,
            index,
            primary,
            configs,
            containerSize(),
            handlePx,
            { min, max, panelSize },
          )
          emitResize(next, index)
          return next
        })
      },
      [configs, containerSize, emitResize, handlePx, max, min, panelSize],
    )

    useEffect(() => {
      const move = (ev: MouseEvent) => {
        const drag = dragRef.current
        if (!drag) return
        const pos = isVertical ? ev.clientY : ev.clientX
        const delta = pos - drag.start
        if (lazy) {
          setLazyOffset(delta)
          return
        }
        applyPair(drag.index, drag.base + delta)
      }
      const up = (ev: MouseEvent) => {
        const drag = dragRef.current
        if (!drag) return
        if (lazy) {
          const pos = isVertical ? ev.clientY : ev.clientX
          applyPair(drag.index, drag.base + (pos - drag.start))
        }
        onResizeEnd?.(
          // read latest via functional - approximate with current sizes state
          sizes,
          drag.index,
        )
        dragRef.current = null
        setDragging(false)
        setActiveHandle(-1)
        setLazyOffset(0)
        window.removeEventListener('mousemove', move)
        window.removeEventListener('mouseup', up)
      }
      return () => {
        window.removeEventListener('mousemove', move)
        window.removeEventListener('mouseup', up)
      }
    }, [applyPair, isVertical, lazy, onResizeEnd, sizes])

    const onHandleDown = (e: React.MouseEvent, index: number) => {
      if (
        !isSplitterHandleResizable(configs, index, resizable, disabled)
      ) {
        return
      }
      e.preventDefault()
      dragRef.current = {
        index,
        start: isVertical ? e.clientY : e.clientX,
        base: sizes[index] ?? 0,
      }
      setDragging(true)
      setActiveHandle(index)
      setLazyOffset(0)
      onResizeStart?.(sizes, index)

      const move = (ev: MouseEvent) => {
        const drag = dragRef.current
        if (!drag) return
        const pos = isVertical ? ev.clientY : ev.clientX
        const delta = pos - drag.start
        if (lazy) {
          setLazyOffset(delta)
          return
        }
        applyPair(drag.index, drag.base + delta)
      }
      const up = (ev: MouseEvent) => {
        const drag = dragRef.current
        if (!drag) return
        if (lazy) {
          const pos = isVertical ? ev.clientY : ev.clientX
          applyPair(drag.index, drag.base + (pos - drag.start))
        }
        setSizesState((prev) => {
          onResizeEnd?.(prev, drag.index)
          return prev
        })
        dragRef.current = null
        setDragging(false)
        setActiveHandle(-1)
        setLazyOffset(0)
        window.removeEventListener('mousemove', move)
        window.removeEventListener('mouseup', up)
      }
      window.addEventListener('mousemove', move)
      window.addEventListener('mouseup', up)
    }

    const toggleCollapse = (handleIndex: number, side: 'start' | 'end') => {
      const paneIndex = side === 'start' ? handleIndex : handleIndex + 1
      const neighbor = side === 'start' ? handleIndex + 1 : handleIndex
      setSizesState((prev) => {
        const next = prev.slice()
        const current = next[paneIndex] ?? 0
        if (current <= 0.5) {
          const restored =
            cacheRef.current[paneIndex] ?? initialRef.current[paneIndex] ?? 120
          const give = Math.min(restored, next[neighbor] ?? restored)
          next[paneIndex] = give
          next[neighbor] = Math.max(0, (next[neighbor] ?? 0) - give)
          cacheRef.current[paneIndex] = null
        } else {
          cacheRef.current[paneIndex] = current
          next[neighbor] = (next[neighbor] ?? 0) + current
          next[paneIndex] = 0
        }
        onCollapse?.(
          next.map((v) => v <= 0.5),
          next,
          handleIndex,
        )
        emitResize(next, handleIndex)
        return next
      })
    }

    useImperativeHandle(
      ref,
      () => ({
        getSizes: () => sizes.slice(),
        setSizes: (next) => {
          const total = containerSize()
          const gap = handlePx * Math.max(0, panes.length - 1)
          const available = Math.max(0, total - gap)
          const parsed = next.map((v, i) => {
            if (v === 'auto') return null
            return parseSplitterSize(
              v as SplitterSizeValue,
              available,
              sizes[i] ?? available / next.length,
            )
          })
          const known = parsed.reduce<number>((s, v) => s + (v ?? 0), 0)
          const unknown = parsed.filter((v) => v == null).length
          const each = unknown ? Math.max(0, available - known) / unknown : 0
          const resolved = parsed.map((v) => (v == null ? each : v))
          setSizesState(resolved)
          emitResize(resolved)
        },
        reset: () => {
          const next = initialRef.current.slice()
          setSizesState(next)
          cacheRef.current = next.map(() => null)
          emitResize(next)
        },
      }),
      [containerSize, emitResize, handlePx, panes.length, sizes],
    )

    return (
      <div
        {...rest}
        ref={rootRef}
        className={splitterClassName(
          { layout: layoutMode, disabled, lazy, dragging },
          className,
        )}
        style={
          {
            '--yp-splitter-handle-size': `${handlePx}px`,
            ...style,
          } as CSSProperties
        }
      >
        {panes.flatMap((pane, index) => {
          const nodes = [
            <div
              key={pane.key}
              className={splitterPaneClassName({
                collapsed: (sizes[index] ?? 0) <= 0.5,
              })}
              style={
                isVertical
                  ? {
                      height: sizes[index] ?? 0,
                      flexGrow: 0,
                      flexShrink: 0,
                      flexBasis: sizes[index] ?? 0,
                    }
                  : {
                      width: sizes[index] ?? 0,
                      flexGrow: 0,
                      flexShrink: 0,
                      flexBasis: sizes[index] ?? 0,
                    }
              }
            >
              {pane.content}
            </div>,
          ]
          if (index < panes.length - 1) {
            const startCollapse = resolvePanelCollapsible(
              configs[index]?.collapsible,
            ).start
            const endCollapse = resolvePanelCollapsible(
              configs[index + 1]?.collapsible,
            ).end
            nodes.push(
              <div
                key={`handle-${index}`}
                className={splitterHandleClassName({
                  disabled: !isSplitterHandleResizable(
                    configs,
                    index,
                    resizable,
                    disabled,
                  ),
                  active: dragging && activeHandle === index,
                })}
                style={isVertical ? { height: handlePx } : { width: handlePx }}
                onMouseDown={(e) => onHandleDown(e, index)}
              >
                {resizeTrigger ?? (
                  <span className="yp-splitter__handle-bar" aria-hidden />
                )}
                {startCollapse ? (
                  <button
                    type="button"
                    className="yp-splitter__collapse yp-splitter__collapse--start"
                    aria-label="collapse start"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleCollapse(index, 'start')
                    }}
                  >
                    ‹
                  </button>
                ) : null}
                {endCollapse ? (
                  <button
                    type="button"
                    className="yp-splitter__collapse yp-splitter__collapse--end"
                    aria-label="collapse end"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleCollapse(index, 'end')
                    }}
                  >
                    ›
                  </button>
                ) : null}
                {lazy && dragging && activeHandle === index ? (
                  <div
                    className="yp-splitter__ghost"
                    style={
                      isVertical
                        ? { transform: `translateY(${lazyOffset}px)` }
                        : { transform: `translateX(${lazyOffset}px)` }
                    }
                  />
                ) : null}
              </div>,
            )
          }
          return nodes
        })}
      </div>
    )
  },
)
Splitter.displayName = 'YpSplitter'

export const SplitterPack = Object.assign(Splitter, { Panel: SplitterPanel })
export default SplitterPack
