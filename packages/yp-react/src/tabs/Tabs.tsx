import {
  Children,
  createContext,
  forwardRef,
  Fragment,
  isValidElement,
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
  applyTabsWheelScroll,
  getTabsScrollState,
  getTabsSegmentThumbStyle,
  resolveTabItemClosable,
  resolveTabItemRenamable,
  resolveTabsActiveKey,
  resolveTabsAddable,
  resolveTabsClosable,
  resolveTabsDestroyOnHidden,
  resolveTabsPosition,
  resolveTabsRenamable,
  resolveTabsSize,
  resolveTabsSlideDirection,
  resolveTabsType,
  scrollTabsActiveIntoView,
  scrollTabsNavByPage,
  tabsClassName,
  tabsNavClassName,
  tabsNavStyle,
  tabsSlidePaneClassName,
  tabsTabClassName,
  type TabItemBase,
  type TabsBaseProps,
  type TabsEditAction,
  type TabsJustifyContent,
  type TabsPosition,
  type TabsScrollState,
  type TabsSizeInput,
  type TabsSlideDirection,
  type TabsTypeInput,
} from 'yp-shared'

export interface TabsItem extends TabItemBase {
  children?: ReactNode
}

export interface TabsProps
  extends Omit<TabsBaseProps, 'items' | 'beforeLeave'>,
    Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  type?: TabsTypeInput
  size?: TabsSizeInput
  tabPosition?: TabsPosition
  placement?: TabsPosition | 'start' | 'end'
  tabPlacement?: TabsPosition | 'start' | 'end'
  justifyContent?: TabsJustifyContent
  items?: TabsItem[]
  children?: ReactNode
  /** Ant tabBarExtraContent；TD action；Naive 可用 extra */
  extra?: ReactNode
  tabBarExtraContent?: ReactNode
  action?: ReactNode
  beforeLeave?: (
    activeName: string,
    oldActiveName: string,
  ) => boolean | Promise<boolean | void>
  onChange?: (key: string) => void
  onTabClick?: (key: string) => void
  onEdit?: (
    key: string | undefined,
    action: TabsEditAction,
    label?: string,
  ) => void
  onAdd?: () => void
  onRemove?: (key: string) => void
  onClose?: (key: string) => void
  onRename?: (key: string, label: string) => void
}

interface TabsContextValue {
  active: string
  animated: boolean
  slideDirection: TabsSlideDirection
  destroyDefault: boolean
  visited: Set<string>
  markVisited: (key: string) => void
}

const TabsContext = createContext<TabsContextValue>({
  active: '',
  animated: false,
  slideDirection: 'next',
  destroyDefault: false,
  visited: new Set(),
  markVisited: () => undefined,
})

function collectPaneItems(children: ReactNode): TabItemBase[] {
  const items: TabItemBase[] = []
  const walk = (nodes: ReactNode) => {
    Children.forEach(nodes, (child) => {
      if (!isValidElement(child)) return
      // 展平 Fragment，避免 map/v-for 等价结构丢页签
      if (child.type === Fragment) {
        walk((child.props as { children?: ReactNode }).children)
        return
      }
      const p = child.props as TabPaneProps
      const key = String(p.tabKey ?? p.name ?? p.value ?? '')
      if (!key) return
      items.push({
        key,
        label: String(p.label ?? p.tab ?? key),
        disabled: Boolean(p.disabled),
        closable: p.closable,
        removable: p.removable,
        renamable: p.renamable,
        forceRender: p.forceRender,
        destroyOnHide: p.destroyOnHide,
        destroyOnHidden: p.destroyOnHidden,
        destroyInactiveTabPane: p.destroyInactiveTabPane,
      })
    })
  }
  walk(children)
  return items
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  {
    activeKey,
    modelValue,
    value,
    defaultActiveKey,
    defaultValue,
    type = 'line',
    theme,
    size,
    tabPosition,
    placement,
    tabPlacement,
    centered = false,
    stretch = false,
    justifyContent,
    closable,
    addable,
    editable = false,
    renamable = false,
    hideAdd = false,
    destroyInactiveTabPane,
    destroyOnHidden,
    animated = false,
    showScrollButton = true,
    disabled = false,
    beforeLeave,
    items,
    tabBarGutter,
    className,
    customClass,
    style,
    children,
    extra,
    tabBarExtraContent,
    action,
    onChange,
    onTabClick,
    onEdit,
    onAdd,
    onRemove,
    onClose,
    onRename,
    ...rest
  },
  ref,
) {
  const propsBag = {
    activeKey,
    modelValue,
    value,
    defaultActiveKey,
    defaultValue,
    type,
    theme,
    size,
    tabPosition,
    placement,
    tabPlacement,
    closable,
    addable,
    editable,
    renamable,
    hideAdd,
    destroyInactiveTabPane,
    destroyOnHidden,
    centered,
    stretch,
    justifyContent,
    animated,
    showScrollButton,
    disabled,
    tabBarGutter,
    className,
    customClass,
    items,
  }

  const paneItems = useMemo(() => collectPaneItems(children), [children])
  const resolvedItems = useMemo<TabsItem[]>(() => {
    if (items?.length) return items
    return paneItems
  }, [items, paneItems])

  const typeResolved = resolveTabsType(propsBag)
  const positionResolved = resolveTabsPosition(propsBag)
  const sizeResolved = resolveTabsSize(size)
  const isClosable = resolveTabsClosable(propsBag)
  const isAddable = resolveTabsAddable(propsBag)
  const isRenamable = resolveTabsRenamable(propsBag)
  const destroyDefault = resolveTabsDestroyOnHidden(propsBag)
  const isVertical =
    positionResolved === 'left' || positionResolved === 'right'
  const [renamingKey, setRenamingKey] = useState<string | null>(null)
  const [renameDraft, setRenameDraft] = useState('')
  const renameInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!renamingKey) return
    const el = renameInputRef.current
    if (!el) return
    el.focus()
    el.select()
  }, [renamingKey])
  const isSegment = typeResolved === 'segment'

  const controlled =
    modelValue ?? activeKey ?? value
  const [inner, setInner] = useState(() =>
    resolveTabsActiveKey(propsBag, resolvedItems),
  )
  const active =
    controlled != null && controlled !== ''
      ? String(controlled)
      : inner || resolveTabsActiveKey(propsBag, resolvedItems)

  const [slideDirection, setSlideDirection] =
    useState<TabsSlideDirection>('next')
  const prevActiveRef = useRef(active)

  useEffect(() => {
    const prev = prevActiveRef.current
    if (prev && prev !== active) {
      setSlideDirection(
        resolveTabsSlideDirection(
          resolvedItems.map((item) => item.key),
          prev,
          active,
        ),
      )
    }
    prevActiveRef.current = active
  }, [active, resolvedItems])

  const visitedRef = useRef(new Set<string>(active ? [active] : []))
  const [, bump] = useState(0)
  const markVisited = useCallback((key: string) => {
    if (visitedRef.current.has(key)) return
    visitedRef.current.add(key)
    bump((n) => n + 1)
  }, [])

  const ctx = useMemo<TabsContextValue>(
    () => ({
      active,
      animated,
      slideDirection,
      destroyDefault,
      visited: visitedRef.current,
      markVisited,
    }),
    [active, animated, slideDirection, destroyDefault, markVisited],
  )

  const tryChange = async (next: string) => {
    if (disabled || next === active) return
    if (beforeLeave) {
      try {
        const ok = await beforeLeave(next, active)
        if (ok === false) return
      } catch {
        return
      }
    }
    setSlideDirection(
      resolveTabsSlideDirection(
        resolvedItems.map((item) => item.key),
        active,
        next,
      ),
    )
    if (controlled == null) setInner(next)
    markVisited(next)
    onChange?.(next)
  }

  const extraNode = extra ?? tabBarExtraContent ?? action
  const navStyle = tabsNavStyle({
    tabBarGutter,
    justifyContent,
    centered,
    stretch,
  }) as CSSProperties | undefined

  const navScrollRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const [scrollState, setScrollState] = useState<TabsScrollState>({
    overflow: false,
    canPrev: false,
    canNext: false,
  })
  const [segmentThumbStyle, setSegmentThumbStyle] = useState<
    Record<string, string>
  >(() => getTabsSegmentThumbStyle(null, null))

  const updateSegmentThumb = useCallback(() => {
    if (!isSegment) {
      setSegmentThumbStyle(getTabsSegmentThumbStyle(null, null))
      return
    }
    const nav = navRef.current
    const activeEl = nav?.querySelector(
      '.yp-tabs__tab--active',
    ) as HTMLElement | null
    setSegmentThumbStyle(getTabsSegmentThumbStyle(nav, activeEl))
  }, [isSegment])

  const updateScrollState = useCallback(() => {
    setScrollState(getTabsScrollState(navScrollRef.current, isVertical))
    updateSegmentThumb()
  }, [isVertical, updateSegmentThumb])

  const scrollActiveIntoView = useCallback(() => {
    const scroller = navScrollRef.current
    if (!scroller) return
    const activeEl = scroller.querySelector(
      '.yp-tabs__tab--active',
    ) as HTMLElement | null
    scrollTabsActiveIntoView(scroller, activeEl, isVertical)
    updateScrollState()
  }, [isVertical, updateScrollState])

  useEffect(() => {
    updateScrollState()
    scrollActiveIntoView()
    updateSegmentThumb()
    const el = navScrollRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (applyTabsWheelScroll(el, e, isVertical)) updateScrollState()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        updateScrollState()
        updateSegmentThumb()
      })
      ro.observe(el)
      if (el.firstElementChild) ro.observe(el.firstElementChild)
    }
    return () => {
      el.removeEventListener('wheel', onWheel)
      ro?.disconnect()
    }
  }, [
    resolvedItems,
    active,
    isVertical,
    isSegment,
    updateScrollState,
    scrollActiveIntoView,
    updateSegmentThumb,
  ])

  const contentFromItems =
    items?.length &&
    !Children.count(children)
      ? resolvedItems.map((item) => (
          <TabPane
            key={item.key}
            tabKey={item.key}
            label={item.label}
            disabled={item.disabled}
            closable={item.closable}
            removable={item.removable}
            forceRender={item.forceRender}
            destroyOnHide={item.destroyOnHide}
            destroyOnHidden={item.destroyOnHidden}
          >
            {item.children}
          </TabPane>
        ))
      : children

  return (
    <TabsContext.Provider value={ctx}>
      <div
        {...rest}
        ref={ref}
        className={tabsClassName(
          {
            ...propsBag,
            typeResolved,
            positionResolved,
            sizeResolved,
            closableResolved: isClosable,
            addableResolved: isAddable,
            renamableResolved: isRenamable,
          },
          undefined,
        )}
        style={style}
      >
        <div className="yp-tabs__nav-wrap">
          <div className="yp-tabs__scroll">
            {showScrollButton && scrollState.overflow ? (
              <button
                type="button"
                className="yp-tabs__scroll-btn yp-tabs__scroll-btn--prev"
                disabled={!scrollState.canPrev}
                aria-label={isVertical ? 'Scroll up' : 'Scroll left'}
                onClick={() => {
                  const el = navScrollRef.current
                  if (!el) return
                  scrollTabsNavByPage(el, 'prev', isVertical)
                  requestAnimationFrame(updateScrollState)
                }}
              >
                {isVertical ? '⌃' : '‹'}
              </button>
            ) : null}
            <div
              ref={navScrollRef}
              className="yp-tabs__nav-scroll"
              onScroll={updateScrollState}
            >
              <div
                ref={navRef}
                className={tabsNavClassName()}
                style={navStyle}
                role="tablist"
                aria-orientation={isVertical ? 'vertical' : 'horizontal'}
              >
                {isSegment ? (
                  <div
                    className="yp-tabs__segment-thumb"
                    style={segmentThumbStyle as CSSProperties}
                    aria-hidden
                  />
                ) : null}
                {resolvedItems.map((item) => {
                  const itemClosable = resolveTabItemClosable(item, isClosable)
                  const itemRenamable = resolveTabItemRenamable(
                    item,
                    isRenamable,
                  )
                  const isRenaming = renamingKey === item.key
                  return (
                    <div
                      key={item.key}
                      role="tab"
                      data-tab-key={item.key}
                      aria-disabled={disabled || item.disabled || undefined}
                      aria-selected={item.key === active}
                      tabIndex={item.key === active ? 0 : -1}
                      className={tabsTabClassName(
                        item.key === active,
                        disabled || item.disabled,
                        itemClosable,
                      )}
                      onClick={(e) => {
                        if (disabled || item.disabled || isRenaming) return
                        if (e.detail >= 2 && itemRenamable) {
                          setRenamingKey(item.key)
                          setRenameDraft(item.label)
                          return
                        }
                        onTabClick?.(item.key)
                        void tryChange(item.key)
                      }}
                      onDoubleClick={() => {
                        if (disabled || item.disabled || !itemRenamable) return
                        setRenamingKey(item.key)
                        setRenameDraft(item.label)
                      }}
                    >
                      {isRenaming ? (
                        <input
                          ref={renameInputRef}
                          className="yp-tabs__tab-input"
                          value={renameDraft}
                          aria-label="Rename tab"
                          onClick={(e) => e.stopPropagation()}
                          onMouseDown={(e) => e.stopPropagation()}
                          onDoubleClick={(e) => e.stopPropagation()}
                          onChange={(e) => setRenameDraft(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault()
                              const next = renameDraft.trim()
                              setRenamingKey(null)
                              if (!next || next === item.label) return
                              onRename?.(item.key, next)
                              onEdit?.(item.key, 'rename', next)
                            } else if (e.key === 'Escape') {
                              e.preventDefault()
                              setRenamingKey(null)
                            }
                          }}
                          onBlur={() => {
                            const next = renameDraft.trim()
                            setRenamingKey(null)
                            if (!next || next === item.label) return
                            onRename?.(item.key, next)
                            onEdit?.(item.key, 'rename', next)
                          }}
                        />
                      ) : (
                        <span className="yp-tabs__tab-label">{item.label}</span>
                      )}
                      {itemClosable && !isRenaming ? (
                        <span
                          className="yp-tabs__close"
                          role="button"
                          aria-label="Close tab"
                          onClick={(e) => {
                            e.stopPropagation()
                            if (disabled || item.disabled) return
                            onClose?.(item.key)
                            onRemove?.(item.key)
                            onEdit?.(item.key, 'remove')
                          }}
                          onDoubleClick={(e) => e.stopPropagation()}
                        >
                          ×
                        </span>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </div>
            {showScrollButton && scrollState.overflow ? (
              <button
                type="button"
                className="yp-tabs__scroll-btn yp-tabs__scroll-btn--next"
                disabled={!scrollState.canNext}
                aria-label={isVertical ? 'Scroll down' : 'Scroll right'}
                onClick={() => {
                  const el = navScrollRef.current
                  if (!el) return
                  scrollTabsNavByPage(el, 'next', isVertical)
                  requestAnimationFrame(updateScrollState)
                }}
              >
                {isVertical ? '⌄' : '›'}
              </button>
            ) : null}
            {isAddable ? (
              <button
                type="button"
                className="yp-tabs__add"
                aria-label="Add tab"
                onClick={() => {
                  if (disabled) return
                  onAdd?.()
                  onEdit?.(undefined, 'add')
                }}
              >
                +
              </button>
            ) : null}
          </div>
          {extraNode ? <div className="yp-tabs__extra">{extraNode}</div> : null}
        </div>
        <div className="yp-tabs__content">{contentFromItems}</div>
      </div>
    </TabsContext.Provider>
  )
})

export interface TabPaneProps {
  tabKey?: string
  name?: string
  value?: string
  label?: string
  tab?: string
  disabled?: boolean
  closable?: boolean
  removable?: boolean
  renamable?: boolean
  forceRender?: boolean
  destroyOnHide?: boolean
  destroyOnHidden?: boolean
  destroyInactiveTabPane?: boolean
  children?: ReactNode
}

export function TabPane(props: TabPaneProps) {
  const {
    tabKey,
    name,
    value,
    forceRender = false,
    destroyOnHide,
    destroyOnHidden,
    destroyInactiveTabPane,
    children,
  } = props
  const key = String(tabKey ?? name ?? value ?? '')
  const ctx = useContext(TabsContext)
  const isActive = key !== '' && ctx.active === key

  useEffect(() => {
    if (isActive && key) ctx.markVisited(key)
  }, [isActive, key, ctx])

  const destroy = resolveTabsDestroyOnHidden(
    { destroyOnHidden: ctx.destroyDefault },
    { destroyOnHide, destroyOnHidden, destroyInactiveTabPane },
  )

  const mounted =
    forceRender || (destroy ? isActive : isActive || ctx.visited.has(key))

  if (!mounted) return null

  if (ctx.animated) {
    if (!isActive) return null
    return (
      <div
        key={`${key}-${ctx.slideDirection}-${ctx.active}`}
        className={`yp-tabs__pane ${tabsSlidePaneClassName(ctx.slideDirection)}`}
        role="tabpanel"
        aria-hidden={false}
      >
        {children}
      </div>
    )
  }

  return (
    <div
      className="yp-tabs__pane"
      role="tabpanel"
      aria-hidden={!isActive}
      hidden={!isActive}
    >
      {children}
    </div>
  )
}

Tabs.displayName = 'YpTabs'
TabPane.displayName = 'YpTabPane'
export default Tabs
