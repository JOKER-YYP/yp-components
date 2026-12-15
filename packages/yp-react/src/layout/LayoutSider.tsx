import {
  forwardRef,
  useEffect,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  siderBreakpointQuery,
  siderClassName,
  siderInlineStyle,
  shouldShowSiderTrigger,
  type GridBreakpoint,
  type LayoutCollapseType,
  type SiderBaseProps,
} from 'yp-shared'

export interface LayoutSiderProps
  extends SiderBaseProps, Omit<HTMLAttributes<HTMLElement>, 'color'> {
  children?: ReactNode
  triggerNode?: ReactNode
  onCollapse?: (collapsed: boolean, type: LayoutCollapseType) => void
  onBreakpoint?: (broken: boolean) => void
  onCollapsedChange?: (collapsed: boolean) => void
}

export const LayoutSider = forwardRef<HTMLElement, LayoutSiderProps>(function LayoutSider(
  {
    width = 200,
    collapsed,
    collapsedWidth = 64,
    collapsible = false,
    defaultCollapsed = false,
    theme = 'dark',
    breakpoint,
    reverseArrow,
    bordered,
    inverted,
    showTrigger,
    trigger,
    collapseMode = 'width',
    triggerNode,
    className,
    style,
    children,
    onCollapse,
    onBreakpoint,
    onCollapsedChange,
    ...rest
  },
  ref,
) {
  const [uncontrolled, setUncontrolled] = useState(defaultCollapsed)
  const collapsedInner = collapsed ?? uncontrolled

  const props: SiderBaseProps = {
    width,
    collapsed: collapsedInner,
    collapsedWidth,
    collapsible,
    defaultCollapsed,
    theme,
    breakpoint,
    reverseArrow,
    bordered,
    inverted,
    showTrigger,
    trigger,
    collapseMode,
  }

  const setCollapsed = (next: boolean, type: LayoutCollapseType) => {
    setUncontrolled(next)
    onCollapsedChange?.(next)
    onCollapse?.(next, type)
  }

  useEffect(() => {
    if (!breakpoint || typeof window === 'undefined' || !window.matchMedia) return
    const mql = window.matchMedia(siderBreakpointQuery(breakpoint as GridBreakpoint))
    const handler = (e: MediaQueryList | MediaQueryListEvent) => {
      const broken = e.matches
      onBreakpoint?.(broken)
      setCollapsed(broken, 'responsive')
    }
    handler(mql)
    mql.addEventListener?.('change', handler)
    return () => mql.removeEventListener?.('change', handler)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [breakpoint])

  const show = shouldShowSiderTrigger(props)
  const zero = Number.parseFloat(String(collapsedWidth ?? 64)) === 0
  const triggerContent = triggerNode ?? (collapsedInner ? '»' : '«')

  return (
    <aside
      {...rest}
      ref={ref}
      className={siderClassName(props, collapsedInner, className)}
      style={{ ...siderInlineStyle(props, collapsedInner), ...(style as CSSProperties) }}
    >
      <div className="yp-layout-sider__children">{children}</div>
      {show && !zero ? (
        <div
          className="yp-layout-sider__trigger"
          role="button"
          tabIndex={0}
          onClick={() => setCollapsed(!collapsedInner, 'clickTrigger')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setCollapsed(!collapsedInner, 'clickTrigger')
          }}
        >
          {triggerContent}
        </div>
      ) : null}
      {show && zero && collapsedInner ? (
        <div
          className="yp-layout-sider__zero-trigger"
          role="button"
          tabIndex={0}
          onClick={() => setCollapsed(false, 'clickTrigger')}
        >
          {triggerNode ?? '☰'}
        </div>
      ) : null}
    </aside>
  )
})

LayoutSider.displayName = 'YpLayoutSider'
export const LayoutAside = LayoutSider
