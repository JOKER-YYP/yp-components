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
  anchorClassName,
  anchorLinkClassName,
  flattenAnchorItems,
  getActiveAnchorHref,
  resolveAnchorBounds,
  resolveAnchorDirection,
  resolveAnchorDuration,
  resolveAnchorScrollContainer,
  resolveAnchorShowMarker,
  resolveAnchorSize,
  resolveAnchorTargetOffset,
  resolveAnchorType,
  scrollToAnchorHref,
  updateAnchorHistory,
  type AnchorBaseProps,
  type AnchorItemBase,
} from 'yp-shared'

export interface AnchorProps
  extends AnchorBaseProps,
    Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'onClick'> {
  cursor?: ReactNode
  onChange?: (current: string, prev: string) => void
  onClick?: (payload: {
    e: ReactMouseEvent<HTMLAnchorElement>
    href: string
    title: string
  }) => void
  onUpdateActiveHref?: (href: string) => void
}

export interface AnchorRef {
  scrollTo: (href: string) => void
}

function escapeAttr(value: string) {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return CSS.escape(value)
  }
  return value.replace(/"/g, '\\"')
}

export const Anchor = forwardRef<AnchorRef, AnchorProps>(function Anchor(
  {
    items = [],
    affix = false,
    offsetTop,
    offsetBottom,
    targetOffset,
    offset,
    bounds,
    bound,
    getContainer,
    container,
    listenTo,
    direction = 'vertical',
    type = 'default',
    size = 'md',
    marker = true,
    showInkInFixed,
    showRail = true,
    showBackground = false,
    updateHash = false,
    replace = false,
    ignoreGap = false,
    duration = 300,
    activeHref,
    getCurrentAnchor,
    cursor,
    className,
    style,
    onChange,
    onClick,
    onUpdateActiveHref,
    ...rest
  },
  ref,
) {
  const rootRef = useRef<HTMLElement>(null)
  const listenRef = useRef<Window | HTMLElement | Document>(window)
  const animatingRef = useRef(false)
  const flatItems = useMemo(() => flattenAnchorItems(items), [items])
  const hrefs = useMemo(() => flatItems.map((i) => i.href), [flatItems])
  const dir = resolveAnchorDirection(direction)
  const resolvedType = resolveAnchorType(type)
  const resolvedSize = resolveAnchorSize(size)
  const scrollOffset = resolveAnchorTargetOffset({
    targetOffset,
    offset,
    offsetTop,
  })
  const boundVal = resolveAnchorBounds({ bounds, bound })
  const durationMs = resolveAnchorDuration(duration)
  const showMarker = resolveAnchorShowMarker({
    marker,
    showRail,
    showInkInFixed,
    affix,
    type,
  })

  const [active, setActive] = useState(
    () => activeHref || flatItems[0]?.href || '',
  )
  const [ink, setInk] = useState({ top: 0, height: 0 })

  const applyActive = useCallback(
    (href: string) => {
      const next = getCurrentAnchor ? getCurrentAnchor(href) : href
      setActive((prev) => {
        if (prev === next) return prev
        onChange?.(next, prev)
        onUpdateActiveHref?.(next)
        return next
      })
    },
    [getCurrentAnchor, onChange, onUpdateActiveHref],
  )

  const updateInk = useCallback(() => {
    if (!showMarker || !rootRef.current || dir === 'horizontal') return
    const link = rootRef.current.querySelector(
      `.yp-anchor__link[data-href="${escapeAttr(active)}"]`,
    ) as HTMLElement | null
    const list = rootRef.current.querySelector(
      '.yp-anchor__list',
    ) as HTMLElement | null
    if (!link || !list) {
      setInk({ top: 0, height: 0 })
      return
    }
    setInk({
      top: link.offsetTop - list.offsetTop,
      height: link.offsetHeight,
    })
  }, [active, dir, showMarker])

  const syncFromScroll = useCallback(() => {
    if (animatingRef.current) return
    if (activeHref != null && activeHref !== '') {
      applyActive(activeHref)
      return
    }
    const linkOffsets: Record<string, number> = {}
    flatItems.forEach((item) => {
      if (item.targetOffset != null) linkOffsets[item.href] = item.targetOffset
    })
    const found = getActiveAnchorHref(
      hrefs,
      listenRef.current,
      ignoreGap ? 0 : scrollOffset,
      ignoreGap ? 0 : boundVal,
      linkOffsets,
    )
    if (found) applyActive(found)
  }, [
    activeHref,
    applyActive,
    boundVal,
    flatItems,
    hrefs,
    ignoreGap,
    scrollOffset,
  ])

  useEffect(() => {
    listenRef.current = resolveAnchorScrollContainer({
      getContainer,
      container,
      listenTo,
    })
    const node =
      listenRef.current === document ? window : listenRef.current
    const onScroll = () => syncFromScroll()
    node.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateInk)
    syncFromScroll()
    return () => {
      node.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateInk)
    }
  }, [
    getContainer,
    container,
    listenTo,
    syncFromScroll,
    updateInk,
  ])

  useEffect(() => {
    updateInk()
  }, [active, updateInk, flatItems])

  useEffect(() => {
    if (activeHref != null && activeHref !== '') applyActive(activeHref)
  }, [activeHref, applyActive])

  const scrollTo = useCallback(
    (href: string) => {
      const item = flatItems.find((i) => i.href === href)
      animatingRef.current = true
      applyActive(href)
      scrollToAnchorHref(href, {
        container: listenRef.current,
        targetOffset: item?.targetOffset ?? scrollOffset,
        duration: durationMs,
        customScroll: item?.customScroll,
      })
      window.setTimeout(() => {
        animatingRef.current = false
      }, durationMs + 50)
    },
    [applyActive, durationMs, flatItems, scrollOffset],
  )

  useImperativeHandle(ref, () => ({ scrollTo }), [scrollTo])

  const onLinkClick = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    item: AnchorItemBase,
  ) => {
    e.preventDefault()
    e.stopPropagation()
    onClick?.({ e, href: item.href, title: item.title })
    updateAnchorHistory(item.href, {
      replace: item.replace ?? replace,
      updateHash: updateHash || item.replace || replace,
    })
    if (item.customScroll) {
      applyActive(item.href)
      return
    }
    scrollTo(item.href)
  }

  const rootStyle: CSSProperties = {
    ...(affix ? { top: offsetTop ?? 0 } : null),
    ...style,
  }

  return (
    <nav
      {...rest}
      ref={rootRef}
      className={anchorClassName(
        {
          affix,
          direction: dir,
          type: resolvedType,
          size: resolvedSize,
          showBackground,
        },
        className,
      )}
      style={rootStyle}
    >
      {showMarker && dir !== 'horizontal' ? (
        <div className="yp-anchor__rail" aria-hidden>
          <span
            className="yp-anchor__ink"
            style={{
              transform: `translateY(${ink.top}px)`,
              height: ink.height,
            }}
          />
          {cursor}
        </div>
      ) : null}
      <div className="yp-anchor__list" role="list">
        {flatItems.map((item) => (
          <a
            key={item.flatKey}
            role="listitem"
            href={
              updateHash || replace || item.replace
                ? item.href
                : 'javascript:void(0)'
            }
            target={item.target}
            data-href={item.href}
            className={anchorLinkClassName({
              active: active === item.href,
              depth: item.depth,
            })}
            style={
              dir !== 'horizontal' && item.depth
                ? { paddingLeft: 12 + item.depth * 16 }
                : undefined
            }
            onClick={(e) => onLinkClick(e, item)}
          >
            {item.title}
          </a>
        ))}
      </div>
    </nav>
  )
})
Anchor.displayName = 'YpAnchor'
export default Anchor
