import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  calcGridColWidth,
  calcGridContainerHeight,
  calcGridItemPosition,
  calcGridWH,
  calcGridXY,
  cloneGridLayout,
  compactGridLayout,
  findGridItem,
  gridItemClassName,
  gridLayoutClassName,
  gridLayoutEqual,
  moveGridItem,
  normalizeGridItem,
  resizeGridItem,
  resolveGridCols,
  resolveGridCompactType,
  resolveGridContainerPadding,
  resolveGridDraggable,
  resolveGridMargin,
  resolveGridResizable,
  resolveGridRowHeight,
  type GridLayoutBaseProps,
  type GridLayoutItem,
} from 'yp-shared'

export interface GridLayoutProps
  extends GridLayoutBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  children?: ReactNode
  onLayoutChange?: (layout: GridLayoutItem[]) => void
  onDragStart?: (id: string, layout: GridLayoutItem[]) => void
  onDrag?: (id: string, layout: GridLayoutItem[]) => void
  onDragEnd?: (id: string, layout: GridLayoutItem[]) => void
  onResizeStart?: (id: string, layout: GridLayoutItem[]) => void
  onResize?: (id: string, layout: GridLayoutItem[]) => void
  onResizeEnd?: (id: string, layout: GridLayoutItem[]) => void
}

export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  i: string
  x?: number
  y?: number
  w?: number
  h?: number
  minW?: number
  minH?: number
  maxW?: number
  maxH?: number
  static?: boolean
  isDraggable?: boolean
  isResizable?: boolean
  children?: ReactNode
}

interface GridLayoutContextValue {
  cols: number
  rowHeight: number
  margin: [number, number]
  containerPadding: [number, number]
  colWidth: number
  layout: GridLayoutItem[]
  isDraggable: boolean
  isResizable: boolean
  dragHandle: string
  moveItem: (i: string, x: number, y: number) => void
  resizeItem: (i: string, w: number, h: number) => void
  setDragging: (dragging: boolean, id: string | null) => void
  setResizing: (resizing: boolean, id: string | null) => void
  commitLayout: () => void
  registerItem: (item: GridLayoutItem) => void
}

const GridLayoutContext = createContext<GridLayoutContextValue | null>(null)

function useGridLayoutContext() {
  const ctx = useContext(GridLayoutContext)
  if (!ctx) throw new Error('GridItem must be used inside GridLayout')
  return ctx
}

export function GridLayout({
  cols = 12,
  rowHeight = 48,
  margin = [16, 16],
  containerPadding,
  layout = [],
  compactType = 'vertical',
  isDraggable = true,
  isResizable = false,
  dragHandle = '.yp-grid-item__drag',
  preventCollision = false,
  autoSize = true,
  className,
  style,
  children,
  onLayoutChange,
  onDragStart,
  onDrag,
  onDragEnd,
  onResizeStart,
  onResize,
  onResizeEnd,
  ...rest
}: GridLayoutProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [containerWidth, setContainerWidth] = useState(0)
  const resolvedCols = resolveGridCols({ cols })
  const resolvedCompact = resolveGridCompactType({ compactType })
  const [innerLayout, setInnerLayout] = useState(() =>
    compactGridLayout(
      layout.map((item) => normalizeGridItem(item, resolvedCols)),
      resolvedCompact,
      resolvedCols,
    ),
  )
  const [dragging, setDraggingState] = useState(false)
  const [resizing, setResizingState] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const draggingRef = useRef(false)
  const resizingRef = useRef(false)
  const layoutRef = useRef(innerLayout)
  layoutRef.current = innerLayout

  const resolvedRowHeight = resolveGridRowHeight({ rowHeight })
  const resolvedMargin = resolveGridMargin({ margin })
  const resolvedPadding = resolveGridContainerPadding({
    containerPadding,
    margin,
  })
  const canDrag = resolveGridDraggable({ isDraggable })
  const canResize = resolveGridResizable({ isResizable })
  const colWidth = calcGridColWidth(
    containerWidth || 1,
    resolvedCols,
    resolvedMargin,
    resolvedPadding,
  )
  const containerHeight = calcGridContainerHeight(
    innerLayout,
    resolvedRowHeight,
    resolvedMargin,
    resolvedPadding,
  )

  useEffect(() => {
    if (draggingRef.current || resizingRef.current) return
    const next = compactGridLayout(
      layout.map((item) => normalizeGridItem(item, resolvedCols)),
      resolvedCompact,
      resolvedCols,
    )
    setInnerLayout((prev) => (gridLayoutEqual(prev, next) ? prev : next))
  }, [layout, resolvedCols, resolvedCompact])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const measure = () => setContainerWidth(el.clientWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const moveItem = useCallback(
    (i: string, x: number, y: number) => {
      setInnerLayout((prev) => {
        const next = moveGridItem(
          prev,
          i,
          x,
          y,
          resolvedCols,
          resolvedCompact,
          preventCollision,
        )
        if (gridLayoutEqual(prev, next)) return prev
        onLayoutChange?.(cloneGridLayout(next))
        if (draggingRef.current) onDrag?.(i, cloneGridLayout(next))
        return next
      })
    },
    [onDrag, onLayoutChange, preventCollision, resolvedCols, resolvedCompact],
  )

  const resizeItemFn = useCallback(
    (i: string, w: number, h: number) => {
      setInnerLayout((prev) => {
        const next = resizeGridItem(prev, i, w, h, resolvedCols, resolvedCompact)
        if (gridLayoutEqual(prev, next)) return prev
        onLayoutChange?.(cloneGridLayout(next))
        if (resizingRef.current) onResize?.(i, cloneGridLayout(next))
        return next
      })
    },
    [onLayoutChange, onResize, resolvedCols, resolvedCompact],
  )

  const commitLayout = useCallback(() => {
    setInnerLayout((prev) => {
      const next = compactGridLayout(prev, resolvedCompact, resolvedCols)
      if (!gridLayoutEqual(prev, next)) onLayoutChange?.(cloneGridLayout(next))
      return next
    })
  }, [onLayoutChange, resolvedCols, resolvedCompact])

  const setDragging = useCallback(
    (next: boolean, id: string | null) => {
      draggingRef.current = next
      setDraggingState(next)
      setActiveId(id)
      if (next && id) onDragStart?.(id, cloneGridLayout(layoutRef.current))
      if (!next && id) onDragEnd?.(id, cloneGridLayout(layoutRef.current))
    },
    [onDragEnd, onDragStart],
  )

  const setResizing = useCallback(
    (next: boolean, id: string | null) => {
      resizingRef.current = next
      setResizingState(next)
      setActiveId(id)
      if (next && id) onResizeStart?.(id, cloneGridLayout(layoutRef.current))
      if (!next && id) onResizeEnd?.(id, cloneGridLayout(layoutRef.current))
    },
    [onResizeEnd, onResizeStart],
  )

  const registerItem = useCallback(
    (item: GridLayoutItem) => {
      setInnerLayout((prev) => {
        if (findGridItem(prev, item.i)) return prev
        const next = compactGridLayout(
          [...prev, normalizeGridItem(item, resolvedCols)],
          resolvedCompact,
          resolvedCols,
        )
        onLayoutChange?.(cloneGridLayout(next))
        return next
      })
    },
    [onLayoutChange, resolvedCols, resolvedCompact],
  )

  const ctx = useMemo<GridLayoutContextValue>(
    () => ({
      cols: resolvedCols,
      rowHeight: resolvedRowHeight,
      margin: resolvedMargin,
      containerPadding: resolvedPadding,
      colWidth,
      layout: innerLayout,
      isDraggable: canDrag,
      isResizable: canResize,
      dragHandle: dragHandle || '',
      moveItem,
      resizeItem: resizeItemFn,
      setDragging,
      setResizing,
      commitLayout,
      registerItem,
    }),
    [
      canDrag,
      canResize,
      colWidth,
      commitLayout,
      dragHandle,
      innerLayout,
      moveItem,
      registerItem,
      resizeItemFn,
      resolvedCols,
      resolvedMargin,
      resolvedPadding,
      resolvedRowHeight,
      setDragging,
      setResizing,
    ],
  )

  const activeItem = activeId ? findGridItem(innerLayout, activeId) : null
  const placeholderStyle: CSSProperties | undefined = activeItem
    ? (() => {
        const pos = calcGridItemPosition(
          activeItem,
          colWidth,
          resolvedRowHeight,
          resolvedMargin,
          resolvedPadding,
        )
        return {
          transform: `translate(${pos.left}px, ${pos.top}px)`,
          width: pos.width,
          height: pos.height,
        }
      })()
    : undefined

  return (
    <GridLayoutContext.Provider value={ctx}>
      <div
        {...rest}
        ref={rootRef}
        className={gridLayoutClassName({
          dragging,
          resizing,
          className,
        })}
        style={{
          ...style,
          height: autoSize === false ? style?.height : containerHeight,
          minHeight: containerHeight,
        }}
      >
        {children}
        {(dragging || resizing) && placeholderStyle ? (
          <div
            className="yp-grid-item yp-grid-item--placeholder"
            style={placeholderStyle}
            aria-hidden
          />
        ) : null}
      </div>
    </GridLayoutContext.Provider>
  )
}

export function GridItem({
  i,
  x = 0,
  y = 0,
  w = 1,
  h = 1,
  minW,
  minH,
  maxW,
  maxH,
  static: isStatic = false,
  isDraggable,
  isResizable,
  className,
  style,
  children,
  ...rest
}: GridItemProps) {
  const context = useGridLayoutContext()
  const [dragging, setLocalDragging] = useState(false)
  const [resizing, setLocalResizing] = useState(false)
  const [dragPos, setDragPos] = useState({ left: 0, top: 0 })
  const [resizeSize, setResizeSize] = useState({ width: 0, height: 0 })
  const dragOffset = useRef({ x: 0, y: 0 })

  const layoutItem = useMemo(() => {
    const fromLayout = context.layout.find((item) => item.i === i)
    return {
      i,
      x: fromLayout?.x ?? x,
      y: fromLayout?.y ?? y,
      w: fromLayout?.w ?? w,
      h: fromLayout?.h ?? h,
      minW: minW ?? fromLayout?.minW,
      minH: minH ?? fromLayout?.minH,
      maxW: maxW ?? fromLayout?.maxW,
      maxH: maxH ?? fromLayout?.maxH,
      static: isStatic || fromLayout?.static,
      isDraggable: isDraggable ?? fromLayout?.isDraggable,
      isResizable: isResizable ?? fromLayout?.isResizable,
    } satisfies GridLayoutItem
  }, [
    context.layout,
    h,
    i,
    isDraggable,
    isResizable,
    isStatic,
    maxH,
    maxW,
    minH,
    minW,
    w,
    x,
    y,
  ])

  useEffect(() => {
    context.registerItem(layoutItem)
    // only register when id appears
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i])

  const pixel = calcGridItemPosition(
    layoutItem,
    context.colWidth,
    context.rowHeight,
    context.margin,
    context.containerPadding,
  )

  const canDrag =
    !layoutItem.static &&
    layoutItem.isDraggable !== false &&
    context.isDraggable

  const showResize =
    !layoutItem.static &&
    layoutItem.isResizable !== false &&
    context.isResizable

  const itemStyle: CSSProperties = dragging
    ? {
        transform: `translate(${dragPos.left}px, ${dragPos.top}px)`,
        width: pixel.width,
        height: pixel.height,
        zIndex: 20,
      }
    : resizing
      ? {
          transform: `translate(${pixel.left}px, ${pixel.top}px)`,
          width: resizeSize.width,
          height: resizeSize.height,
          zIndex: 20,
        }
      : {
          transform: `translate(${pixel.left}px, ${pixel.top}px)`,
          width: pixel.width,
          height: pixel.height,
        }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || !canDrag) return
    const raw = e.target
    const target =
      raw instanceof Element
        ? raw
        : raw instanceof Text
          ? raw.parentElement
          : null
    if (!target) return
    if (target.closest('.yp-grid-item__resize')) return
    if (context.dragHandle && !target.closest(context.dragHandle)) return

    e.preventDefault()
    setLocalDragging(true)
    context.setDragging(true, i)
    dragOffset.current = {
      x: e.clientX - pixel.left,
      y: e.clientY - pixel.top,
    }
    setDragPos({ left: pixel.left, top: pixel.top })

    const onMove = (ev: PointerEvent) => {
      const left = ev.clientX - dragOffset.current.x
      const top = ev.clientY - dragOffset.current.y
      setDragPos({ left, top })
      const next = calcGridXY(
        left,
        top,
        context.colWidth,
        context.rowHeight,
        context.margin,
        context.containerPadding,
        context.cols,
        layoutItem.w,
      )
      context.moveItem(i, next.x, next.y)
    }

    const onUp = () => {
      setLocalDragging(false)
      context.setDragging(false, i)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      context.commitLayout()
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const onResizeStart = (e: React.PointerEvent) => {
    if (!showResize) return
    e.stopPropagation()
    e.preventDefault()
    setLocalResizing(true)
    context.setResizing(true, i)
    const startX = e.clientX
    const startY = e.clientY
    const startW = pixel.width
    const startH = pixel.height
    setResizeSize({ width: startW, height: startH })

    const onMove = (ev: PointerEvent) => {
      const width = Math.max(40, startW + (ev.clientX - startX))
      const height = Math.max(40, startH + (ev.clientY - startY))
      setResizeSize({ width, height })
      const next = calcGridWH(
        width,
        height,
        context.colWidth,
        context.rowHeight,
        context.margin,
        context.cols,
        layoutItem,
      )
      context.resizeItem(i, next.w, next.h)
    }

    const onUp = () => {
      setLocalResizing(false)
      context.setResizing(false, null)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      context.commitLayout()
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  return (
    <div
      {...rest}
      className={gridItemClassName({
        dragging,
        resizing,
        static: layoutItem.static,
        className,
      })}
      style={{ ...style, ...itemStyle }}
      data-grid-id={i}
      onPointerDown={onPointerDown}
    >
      <div className="yp-grid-item__inner">{children}</div>
      {showResize ? (
        <span
          className="yp-grid-item__resize"
          aria-hidden
          onPointerDown={onResizeStart}
        />
      ) : null}
    </div>
  )
}

GridLayout.displayName = 'YpGridLayout'
GridItem.displayName = 'YpGridItem'
