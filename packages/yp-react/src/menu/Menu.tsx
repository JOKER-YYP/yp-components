import {
  createContext,
  forwardRef,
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
  collectDescendantSubmenuKeys,
  collectSiblingSubmenuKeys,
  findMenuItemPath,
  isMenuSubmenu,
  isMenuSvgIcon,
  menuClassName,
  menuDividerClassName,
  menuGroupClassName,
  menuHasSelectedDescendant,
  menuItemClassName,
  mergeMenuOpenWithParents,
  resolveMenuAccordion,
  resolveMenuCollapsed,
  resolveMenuExpandType,
  resolveMenuInlineIndent,
  resolveMenuItemKey,
  resolveMenuItemLabel,
  resolveMenuItemPaddingLeft,
  resolveMenuItemType,
  resolveMenuItems,
  resolveMenuMode,
  resolveMenuOpenKeys,
  resolveMenuPopup,
  resolveMenuSelectedKeys,
  resolveMenuTheme,
  resolveMenuTrigger,
  resolveMenuWidth,
  selectMenuKeys,
  setMenuOpenKey,
  toggleMenuOpenKeys,
  type MenuBaseProps,
  type MenuItemBase,
  type MenuMode,
  type MenuSelectInfo,
  type MenuTheme,
  type MenuTrigger,
  type OverlayPlacement,
} from 'yp-shared'
import { MenuSubmenuPopup } from './MenuSubmenuPopup'

function findItemByKey(
  key: string,
  items: MenuItemBase[],
): MenuItemBase | null {
  for (const item of items) {
    if (item.type === 'divider') continue
    if (item.type === 'group') {
      const found = findItemByKey(key, item.children ?? [])
      if (found) return found
      continue
    }
    if (resolveMenuItemKey(item) === key) return item
    if (item.children?.length) {
      const found = findItemByKey(key, item.children)
      if (found) return found
    }
  }
  return null
}

export interface MenuProps
  extends MenuBaseProps,
    Omit<
      HTMLAttributes<HTMLDivElement>,
      'onSelect' | 'onClick' | 'onChange' | 'defaultValue'
    > {
  onMenuSelect?: (key: string, info: MenuSelectInfo) => void
  onSelect?: (info: MenuSelectInfo) => void
  onClick?: (info: MenuSelectInfo) => void
  onChange?: (key: string) => void
  onOpenChange?: (keys: string[]) => void
  onExpand?: (keys: string[]) => void
  logo?: ReactNode
  operations?: ReactNode
  children?: ReactNode
}

interface MenuContextValue {
  mode: MenuMode
  theme: MenuTheme
  collapsed: boolean
  usePopup: boolean
  accordion: boolean
  trigger: MenuTrigger
  indent: number
  selectedKeys: string[]
  isSelected: (key: string) => boolean
  isOpen: (key: string) => boolean
  toggleOpen: (key: string, siblings: MenuItemBase[]) => void
  setOpen: (key: string, open: boolean, siblings: MenuItemBase[]) => void
  selectItem: (item: MenuItemBase) => void
}

const MenuContext = createContext<MenuContextValue | null>(null)

function MenuIcon({ icon }: { icon?: string }) {
  if (!icon) return null
  if (isMenuSvgIcon(icon)) {
    return (
      <span
        className="yp-menu__icon"
        dangerouslySetInnerHTML={{ __html: icon }}
      />
    )
  }
  return <span className="yp-menu__icon">{icon}</span>
}

function MenuArrow({ active }: { active?: boolean }) {
  return (
    <svg
      className={`yp-menu__arrow${active ? ' yp-menu__arrow--active' : ''}`}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3.75 5.8L7.993 10.043 12.236 5.8"
        stroke="currentColor"
        strokeOpacity="0.9"
        strokeWidth="1.3"
      />
    </svg>
  )
}

/** 收起时不占位（避免嵌套子菜单留下空行），展开时 height 过渡 */
function MenuCollapse({
  open,
  children,
}: {
  open: boolean
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [render, setRender] = useState(open)

  useEffect(() => {
    const el = ref.current
    if (open) {
      setRender(true)
      requestAnimationFrame(() => {
        const node = ref.current
        if (!node) return
        node.style.overflow = 'hidden'
        node.style.height = '0px'
        requestAnimationFrame(() => {
          node.style.height = `${node.scrollHeight}px`
        })
      })
      return
    }
    if (!el) {
      setRender(false)
      return
    }
    el.style.overflow = 'hidden'
    el.style.height = `${el.scrollHeight}px`
    void el.offsetHeight
    el.style.height = '0px'
    const onEnd = (e: TransitionEvent) => {
      if (e.propertyName !== 'height') return
      el.removeEventListener('transitionend', onEnd)
      el.style.height = ''
      el.style.overflow = ''
      setRender(false)
    }
    el.addEventListener('transitionend', onEnd)
    return () => el.removeEventListener('transitionend', onEnd)
  }, [open])

  useEffect(() => {
    const el = ref.current
    if (!open || !el) return
    const onEnd = (e: TransitionEvent) => {
      if (e.propertyName !== 'height') return
      el.style.height = ''
      el.style.overflow = ''
    }
    el.addEventListener('transitionend', onEnd)
    return () => el.removeEventListener('transitionend', onEnd)
  }, [open, render])

  if (!render) return null

  return (
    <div
      ref={ref}
      className="yp-menu__collapse"
      aria-hidden={!open}
      style={{
        transition: 'height 0.28s cubic-bezier(0.38, 0, 0.24, 1)',
        overflow: 'hidden',
      }}
    >
      <ul className="yp-menu__submenu yp-menu__submenu--inline" role="menu">
        {children}
      </ul>
    </div>
  )
}

function MenuNode({
  item,
  level,
  siblings,
}: {
  item: MenuItemBase
  level: number
  siblings: MenuItemBase[]
}) {
  const ctx = useContext(MenuContext)!
  const itemType = resolveMenuItemType(item)
  const itemKey = resolveMenuItemKey(item)
  const label = resolveMenuItemLabel(item)
  const groupLabel = item.groupTitle || label
  const isSub = isMenuSubmenu(item)
  const opened = ctx.isOpen(itemKey)
  const selected = ctx.isSelected(itemKey)
  const childActive = menuHasSelectedDescendant(item, ctx.selectedKeys)
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const submenuRowRef = useRef<HTMLLIElement>(null)

  const popupPlacement: OverlayPlacement =
    ctx.mode === 'horizontal' ? 'bottom' : 'right'

  const clearHoverTimer = useCallback(() => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current)
      hoverTimer.current = null
    }
  }, [])

  useEffect(() => clearHoverTimer, [clearHoverTimer])

  const itemStyle: CSSProperties | undefined =
    ctx.usePopup || ctx.collapsed || ctx.mode === 'horizontal'
      ? undefined
      : (() => {
          const pad = resolveMenuItemPaddingLeft(level)
          return pad != null ? { paddingLeft: pad } : undefined
        })()

  if (itemType === 'divider') {
    return <li className={menuDividerClassName()} role="separator" />
  }

  if (itemType === 'group') {
    return (
      <li className={menuGroupClassName()} role="none">
        {!ctx.collapsed && groupLabel ? (
          <div className="yp-menu__group-title">{groupLabel}</div>
        ) : null}
        <ul className="yp-menu__submenu yp-menu__submenu--inline" role="group">
          {(item.children ?? []).map((child, i) => (
            <MenuNode
              key={resolveMenuItemKey(child, `${itemKey}-g-${i}`)}
              item={child}
              level={level}
              siblings={item.children ?? []}
            />
          ))}
        </ul>
      </li>
    )
  }

  if (isSub) {
    const children = (item.children ?? []).map((child, i) => (
      <MenuNode
        key={resolveMenuItemKey(child, `${itemKey}-${i}`)}
        item={child}
        level={level + 1}
        siblings={item.children ?? []}
      />
    ))

    return (
      <li
        ref={submenuRowRef}
        className={`yp-menu__li${childActive ? ' yp-menu__li--active' : ''}`}
        role="none"
        onMouseEnter={() => {
          if (item.disabled) return
          if (ctx.trigger !== 'hover' || !ctx.usePopup) return
          clearHoverTimer()
          if (!opened) {
            hoverTimer.current = setTimeout(() => {
              ctx.setOpen(itemKey, true, siblings)
            }, 80)
          }
        }}
        onMouseLeave={() => {
          if (ctx.trigger !== 'hover' || !ctx.usePopup) return
          clearHoverTimer()
          hoverTimer.current = setTimeout(() => {
            ctx.setOpen(itemKey, false, siblings)
          }, 160)
        }}
      >
        <button
          type="button"
          role="menuitem"
          className={menuItemClassName(
            childActive,
            item.disabled,
            true,
            item.danger,
            opened,
          )}
          disabled={item.disabled}
          aria-expanded={opened}
          style={itemStyle}
          title={ctx.collapsed ? label : undefined}
          onClick={() => {
            if (item.disabled) return
            if (ctx.trigger === 'hover' && ctx.usePopup && !ctx.collapsed) return
            ctx.toggleOpen(itemKey, siblings)
          }}
        >
          <MenuIcon icon={item.icon} />
          <span className="yp-menu__label">{label}</span>
          <MenuArrow active={opened} />
        </button>
        {ctx.usePopup ? (
          <MenuSubmenuPopup
            open={opened}
            placement={popupPlacement}
            triggerRef={submenuRowRef}
            theme={ctx.theme}
            mode={ctx.mode}
            onPopupEnter={() => {
              if (ctx.trigger !== 'hover' || !ctx.usePopup) return
              clearHoverTimer()
            }}
            onPopupLeave={() => {
              if (ctx.trigger !== 'hover' || !ctx.usePopup) return
              clearHoverTimer()
              hoverTimer.current = setTimeout(() => {
                ctx.setOpen(itemKey, false, siblings)
              }, 160)
            }}
          >
            {children}
          </MenuSubmenuPopup>
        ) : (
          <MenuCollapse open={opened}>{children}</MenuCollapse>
        )}
      </li>
    )
  }

  return (
    <li className="yp-menu__li" role="none">
      <button
        type="button"
        role="menuitem"
        className={menuItemClassName(
          selected,
          item.disabled,
          false,
          item.danger,
        )}
        disabled={item.disabled}
        aria-current={selected ? 'page' : undefined}
        style={itemStyle}
        title={ctx.collapsed ? label : undefined}
        onClick={() => {
          if (item.disabled) return
          ctx.selectItem(item)
        }}
      >
        <MenuIcon icon={item.icon} />
        <span className="yp-menu__label">{label}</span>
      </button>
    </li>
  )
}

export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu(
  {
    mode = 'vertical',
    theme = 'light',
    inverted = false,
    collapsed,
    collapse,
    inlineCollapsed,
    accordion,
    uniqueOpened,
    expandMutex,
    expandType = 'normal',
    multiple = false,
    selectable = true,
    trigger,
    menuTrigger,
    triggerSubMenuAction,
    inlineIndent,
    indent,
    collapsedWidth,
    width,
    items,
    options,
    selectedKeys,
    value,
    modelValue,
    defaultSelectedKeys,
    defaultActive,
    defaultValue,
    openKeys,
    expandedKeys,
    expanded,
    defaultOpenKeys,
    defaultOpeneds,
    defaultExpandedKeys,
    defaultExpanded,
    router,
    className,
    customClass,
    style,
    logo,
    operations,
    onMenuSelect,
    onSelect,
    onClick,
    onChange,
    onOpenChange,
    onExpand,
    children,
    ...rest
  },
  ref,
) {
  const propsBag: MenuBaseProps = {
    mode,
    theme,
    inverted,
    collapsed,
    collapse,
    inlineCollapsed,
    accordion,
    uniqueOpened,
    expandMutex,
    expandType,
    multiple,
    selectable,
    trigger,
    menuTrigger,
    triggerSubMenuAction,
    inlineIndent,
    indent,
    collapsedWidth,
    width,
    items,
    options,
    selectedKeys,
    value,
    modelValue,
    defaultSelectedKeys,
    defaultActive,
    defaultValue,
    openKeys,
    expandedKeys,
    expanded,
    defaultOpenKeys,
    defaultOpeneds,
    defaultExpandedKeys,
    defaultExpanded,
    router,
    className,
    customClass,
  }

  const modeResolved = resolveMenuMode(propsBag)
  const themeResolved = resolveMenuTheme(propsBag)
  const collapsedResolved = resolveMenuCollapsed(propsBag)
  const accordionResolved = resolveMenuAccordion(propsBag)
  const expandTypeResolved = resolveMenuExpandType(propsBag)
  const indentResolved = resolveMenuInlineIndent(propsBag)
  const widths = resolveMenuWidth(propsBag)
  const usePopup = resolveMenuPopup(
    modeResolved,
    collapsedResolved,
    expandTypeResolved,
  )
  const triggerResolved =
    trigger || menuTrigger || triggerSubMenuAction
      ? resolveMenuTrigger(propsBag)
      : usePopup
        ? 'hover'
        : 'click'

  const resolvedItems = useMemo(
    () => resolveMenuItems(propsBag),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, options],
  )

  const [selected, setSelected] = useState(() =>
    resolveMenuSelectedKeys(propsBag),
  )
  const [open, setOpenState] = useState(() =>
    collapsedResolved
      ? []
      : mergeMenuOpenWithParents(
          resolveMenuOpenKeys(propsBag),
          resolveMenuItems(propsBag),
          resolveMenuSelectedKeys(propsBag),
        ),
  )

  useEffect(() => {
    if (selectedKeys != null || value != null || modelValue != null) {
      const nextSelected = resolveMenuSelectedKeys(propsBag)
      setSelected(nextSelected)
      if (!usePopup) {
        setOpenState((prev) =>
          mergeMenuOpenWithParents(prev, resolvedItems, nextSelected),
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKeys, value, modelValue])

  useEffect(() => {
    if (openKeys != null || expandedKeys != null || expanded != null) {
      if (collapsedResolved && usePopup) return
      setOpenState(
        collapsedResolved ? [] : resolveMenuOpenKeys(propsBag),
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openKeys, expandedKeys, expanded, collapsedResolved])

  useEffect(() => {
    if (collapsedResolved) setOpenState([])
  }, [collapsedResolved])

  const emitOpen = useCallback(
    (next: string[]) => {
      setOpenState(next)
      onOpenChange?.(next)
      onExpand?.(next)
    },
    [onOpenChange, onExpand],
  )

  const toggleOpen = useCallback(
    (key: string, siblings: MenuItemBase[]) => {
      if (!key) return
      const siblingKeys = collectSiblingSubmenuKeys(siblings)
      const target = findItemByKey(key, resolvedItems)
      const descendants = target ? collectDescendantSubmenuKeys(target) : []
      emitOpen(
        toggleMenuOpenKeys(
          open,
          key,
          accordionResolved,
          siblingKeys,
          descendants,
        ),
      )
    },
    [open, accordionResolved, emitOpen, resolvedItems],
  )

  const setOpen = useCallback(
    (key: string, nextOpen: boolean, siblings: MenuItemBase[]) => {
      if (!key) return
      const siblingKeys = collectSiblingSubmenuKeys(siblings)
      const target = findItemByKey(key, resolvedItems)
      const descendants = target ? collectDescendantSubmenuKeys(target) : []
      const next = setMenuOpenKey(
        open,
        key,
        nextOpen,
        accordionResolved,
        siblingKeys,
        descendants,
      )
      if (next !== open) emitOpen(next)
    },
    [open, accordionResolved, emitOpen, resolvedItems],
  )

  const selectItem = useCallback(
    (item: MenuItemBase) => {
      if (selectable === false) return
      const key = resolveMenuItemKey(item)
      if (!key) return
      const next = selectMenuKeys(selected, key, Boolean(multiple))
      setSelected(next)
      const keyPath = findMenuItemPath(resolvedItems, key) ?? [key]
      if (!usePopup && keyPath.length > 1) {
        const nextOpen = mergeMenuOpenWithParents(open, resolvedItems, next)
        if (nextOpen !== open) emitOpen(nextOpen)
      }
      const info: MenuSelectInfo = {
        key,
        keyPath,
        selectedKeys: next,
        item,
      }
      onChange?.(key)
      onMenuSelect?.(key, info)
      onSelect?.(info)
      onClick?.(info)
    },
    [
      selectable,
      selected,
      multiple,
      resolvedItems,
      usePopup,
      open,
      emitOpen,
      onChange,
      onMenuSelect,
      onSelect,
      onClick,
    ],
  )

  const ctx = useMemo<MenuContextValue>(
    () => ({
      mode: modeResolved,
      theme: themeResolved,
      collapsed: collapsedResolved,
      usePopup,
      accordion: accordionResolved,
      trigger: triggerResolved,
      indent: indentResolved,
      selectedKeys: selected,
      isSelected: (key) => selected.includes(key),
      isOpen: (key) => open.includes(key),
      toggleOpen,
      setOpen,
      selectItem,
    }),
    [
      modeResolved,
      themeResolved,
      collapsedResolved,
      usePopup,
      accordionResolved,
      triggerResolved,
      indentResolved,
      selected,
      open,
      toggleOpen,
      setOpen,
      selectItem,
    ],
  )

  const rootStyle: CSSProperties = {
    ...(style as CSSProperties),
    ['--yp-menu-width' as string]: widths.expanded,
    ['--yp-menu-collapsed-width' as string]: widths.collapsed,
  }
  if (modeResolved !== 'horizontal') {
    rootStyle.width = collapsedResolved ? widths.collapsed : widths.expanded
  }

  return (
    <MenuContext.Provider value={ctx}>
      <div
        {...rest}
        ref={ref}
        className={menuClassName(
          {
            ...propsBag,
            modeResolved,
            themeResolved,
            collapsedResolved,
            expandTypeResolved,
            popupResolved: usePopup,
          },
          undefined,
        )}
        style={rootStyle}
      >
        <div className="yp-menu__inner">
          {logo ? <div className="yp-menu__logo">{logo}</div> : null}
          <ul
            className="yp-menu__list"
            role="menu"
            aria-orientation={
              modeResolved === 'horizontal' ? 'horizontal' : 'vertical'
            }
          >
            {resolvedItems.map((item, i) => (
              <MenuNode
                key={resolveMenuItemKey(item, `root-${i}`)}
                item={item}
                level={0}
                siblings={resolvedItems}
              />
            ))}
            {children}
          </ul>
          {operations ? (
            <div className="yp-menu__operations">{operations}</div>
          ) : null}
        </div>
      </div>
    </MenuContext.Provider>
  )
})

Menu.displayName = 'YpMenu'
export default Menu
