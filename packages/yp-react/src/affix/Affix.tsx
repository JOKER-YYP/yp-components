import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  affixClassName,
  affixFixedStyle,
  affixPlaceholderStyle,
  computeAffixLayout,
  getScrollTop,
  prepareAffixScrollContainer,
  resolveAffixOffsets,
  resolveAffixTargets,
  type AffixBaseProps,
  type AffixLayoutState,
} from 'yp-shared'

export interface AffixProps
  extends AffixBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'onScroll'> {
  children?: ReactNode
  onChange?: (fixed: boolean) => void
  onFixedChange?: (fixed: boolean, context: { top: number }) => void
  onScroll?: (payload: { scrollTop: number; fixed: boolean }) => void
}

export interface AffixRef {
  update: () => void
  updatePosition: () => void
  updateRoot: () => void
}

export const Affix = forwardRef<AffixRef, AffixProps>(function Affix(
  {
    offsetTop,
    offsetBottom,
    offset,
    position = 'top',
    top,
    bottom,
    triggerTop,
    triggerBottom,
    target,
    container,
    listenTo,
    boundary,
    zIndex,
    positionType = 'fixed',
    className,
    style,
    children,
    onChange,
    onFixedChange,
    onScroll,
    ...rest
  },
  ref,
) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const scrollTargetRef = useRef<Window | HTMLElement | Document>(window)
  const affixedRef = useRef(false)
  const [layout, setLayout] = useState<AffixLayoutState>({
    affixed: false,
    edge: 'top',
    inset: 0,
    left: 0,
    width: 0,
    height: 0,
    transformY: 0,
    positionType: 'fixed',
  })

  const updatePosition = useCallback(() => {
    const root = rootRef.current
    const content = contentRef.current
    if (!root || !content) return

    const rect = affixedRef.current
      ? root.getBoundingClientRect()
      : content.getBoundingClientRect()

    const offsets = resolveAffixOffsets({
      offsetTop,
      offsetBottom,
      offset,
      position,
      top,
      bottom,
      triggerTop,
      triggerBottom,
    })
    const targets = resolveAffixTargets({ target, container, listenTo, boundary })
    scrollTargetRef.current = targets.scroll
    prepareAffixScrollContainer(targets.scroll)

    const next = computeAffixLayout({
      placeholderRect: rect,
      scrollTarget: targets.scroll,
      offsets,
      zIndex,
      positionType,
      boundaryRect: targets.boundary?.getBoundingClientRect() ?? null,
    })

    const prev = affixedRef.current
    affixedRef.current = next.affixed
    setLayout(next)

    if (prev !== next.affixed) {
      onChange?.(next.affixed)
      onFixedChange?.(next.affixed, { top: next.edge === 'top' ? next.inset : 0 })
    }
  }, [
    offsetTop,
    offsetBottom,
    offset,
    position,
    top,
    bottom,
    triggerTop,
    triggerBottom,
    target,
    container,
    listenTo,
    boundary,
    zIndex,
    positionType,
    onChange,
    onFixedChange,
  ])

  useImperativeHandle(
    ref,
    () => ({
      update: updatePosition,
      updatePosition,
      updateRoot: updatePosition,
    }),
    [updatePosition],
  )

  useEffect(() => {
    const targets = resolveAffixTargets({ target, container, listenTo, boundary })
    scrollTargetRef.current = targets.scroll
    prepareAffixScrollContainer(targets.scroll)
    const node = targets.scroll === document ? window : targets.scroll
    let raf = 0

    const handle = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        raf = 0
        updatePosition()
        onScroll?.({
          scrollTop: getScrollTop(scrollTargetRef.current),
          fixed: affixedRef.current,
        })
      })
    }

    node.addEventListener('scroll', handle, { passive: true })
    if (node !== window) {
      window.addEventListener('scroll', handle, { passive: true })
    }
    window.addEventListener('resize', handle, { passive: true })
    updatePosition()

    return () => {
      node.removeEventListener('scroll', handle)
      window.removeEventListener('scroll', handle)
      window.removeEventListener('resize', handle)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [target, container, listenTo, boundary, updatePosition, onScroll])

  const rootStyle: CSSProperties = {
    ...affixPlaceholderStyle(layout),
    ...style,
  }
  const contentStyle = affixFixedStyle(layout) as CSSProperties | undefined

  return (
    <div {...rest} ref={rootRef} className={affixClassName(false, className)} style={rootStyle}>
      <div
        ref={contentRef}
        className={affixClassName(layout.affixed)}
        style={contentStyle}
      >
        {children}
      </div>
    </div>
  )
})
Affix.displayName = 'YpAffix'
export default Affix
