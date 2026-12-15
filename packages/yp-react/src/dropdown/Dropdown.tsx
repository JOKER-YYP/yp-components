import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import {
  dropdownClassName,
  dropdownMenuItemClassName,
  dropdownPanelClassName,
  resolveDropdownControlledOpen,
  resolveDropdownDestroyOnHide,
  resolveDropdownEnterDelay,
  resolveDropdownEnterable,
  resolveDropdownHideOnClick,
  resolveDropdownLeaveDelay,
  resolveDropdownMaxHeight,
  resolveDropdownOffset,
  resolveDropdownOptionKey,
  resolveDropdownOptionLabel,
  resolveDropdownOptions,
  resolveDropdownOverlayPlacement,
  resolveDropdownTrigger,
  type DropdownBaseProps,
  type DropdownMenuOption,
} from 'yp-shared'
import { useOverlayPosition } from '../hooks/useOverlayPosition'

export interface DropdownProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClick' | 'onSelect'>,
    Omit<DropdownBaseProps, 'options' | 'items'> {
  options?: DropdownMenuOption[]
  items?: DropdownMenuOption[]
  onOpenChange?: (open: boolean) => void
  onShowChange?: (open: boolean) => void
  onMenuSelect?: (key: string | number, option: DropdownMenuOption) => void
  onSelect?: (key: string | number, option: DropdownMenuOption) => void
  onCommand?: (key: string | number, option: DropdownMenuOption) => void
  onItemClick?: (option: DropdownMenuOption, info: { key: string | number }) => void
  children?: ReactNode
  renderItem?: (option: DropdownMenuOption, index: number) => ReactNode
}

export const Dropdown = forwardRef<HTMLSpanElement, DropdownProps>(function Dropdown(props, ref) {
  const {
    options,
    items,
    trigger = 'hover',
    placement = 'bottom',
    open,
    visible,
    show,
    defaultOpen = false,
    defaultShow = false,
    disabled = false,
    hideOnClick,
    hideAfterItemClick,
    showTimeout,
    mouseEnterDelay,
    delay,
    hideTimeout,
    mouseLeaveDelay,
    duration,
    enterable,
    keepAliveOnHover,
    offset = 4,
    maxHeight,
    showArrow,
    arrow,
    popperClass,
    overlayClassName,
    destroyOnHide,
    destroyPopupOnHide,
    destroyOnHidden,
    className,
    style,
    children,
    renderItem,
    onOpenChange,
    onShowChange,
    onMenuSelect,
    onSelect,
    onCommand,
    onItemClick,
    ...rest
  } = props

  const [innerOpen, setInnerOpen] = useState(Boolean(defaultOpen || defaultShow))
  const triggerRef = useRef<HTMLSpanElement | null>(null)
  const popupRef = useRef<HTMLUListElement | null>(null)
  const enterTimer = useRef<ReturnType<typeof setTimeout>>()
  const leaveTimer = useRef<ReturnType<typeof setTimeout>>()

  const menuOptions = resolveDropdownOptions({ options, items })
  const resolvedTrigger = resolveDropdownTrigger(trigger)
  const canEnter = resolveDropdownEnterable({ enterable, keepAliveOnHover })
  const destroy = resolveDropdownDestroyOnHide({
    destroyOnHide,
    destroyPopupOnHide,
    destroyOnHidden,
  })
  const shouldHideOnClick = resolveDropdownHideOnClick({ hideOnClick, hideAfterItemClick })
  const enterDelay = resolveDropdownEnterDelay({ showTimeout, mouseEnterDelay, delay })
  const leaveDelay = resolveDropdownLeaveDelay({ hideTimeout, mouseLeaveDelay, duration })
  const gap = resolveDropdownOffset({ offset })
  const overlayPlacement = resolveDropdownOverlayPlacement(placement)
  const maxHeightCss = resolveDropdownMaxHeight(maxHeight)
  const withArrow =
    showArrow != null ? Boolean(showArrow) : arrow != null ? Boolean(arrow) : false

  const controlled = (() => {
    if (open != null) return open
    if (visible != null) return visible
    if (show != null) return show
    return resolveDropdownControlledOpen(props)
  })()

  const panelVisible = disabled ? false : controlled !== undefined ? controlled : innerOpen
  const overlayStyle = useOverlayPosition(
    triggerRef,
    popupRef,
    overlayPlacement,
    panelVisible,
    gap,
  )

  const setVisible = (value: boolean) => {
    if (disabled && value) return
    if (controlled === undefined) setInnerOpen(value)
    onOpenChange?.(value)
    onShowChange?.(value)
  }

  useEffect(() => {
    if (disabled) setVisible(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled])

  useEffect(() => {
    const onDoc = (event: MouseEvent) => {
      if (resolvedTrigger !== 'click' && resolvedTrigger !== 'contextmenu') return
      if (!panelVisible) return
      const t = event.target as Node
      if (triggerRef.current?.contains(t) || popupRef.current?.contains(t)) return
      setVisible(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedTrigger, panelVisible])

  useEffect(
    () => () => {
      clearTimeout(enterTimer.current)
      clearTimeout(leaveTimer.current)
    },
    [],
  )

  const mergedRef = (el: HTMLSpanElement | null) => {
    triggerRef.current = el
    if (typeof ref === 'function') ref(el)
    else if (ref) ref.current = el
  }

  const panelStyle: CSSProperties = {
    ...overlayStyle,
    ...(maxHeightCss ? { maxHeight: maxHeightCss, overflowY: 'auto' } : null),
    display: panelVisible ? undefined : 'none',
  }

  const handleSelect = (opt: DropdownMenuOption, index: number) => {
    if (opt.disabled) return
    const key = resolveDropdownOptionKey(opt, index)
    onMenuSelect?.(key, opt)
    onSelect?.(key, opt)
    onCommand?.(key, opt)
    onItemClick?.(opt, { key })
    if (shouldHideOnClick) setVisible(false)
  }

  const menu =
    !destroy || panelVisible ? (
      createPortal(
        <ul
          ref={popupRef}
          role="menu"
          className={[
            'yp-overlay-popup',
            dropdownPanelClassName(placement, popperClass || overlayClassName),
            withArrow && 'yp-dropdown__menu--with-arrow',
          ]
            .filter(Boolean)
            .join(' ')}
          style={panelStyle}
          onMouseEnter={() => {
            if (!canEnter || resolvedTrigger !== 'hover') return
            clearTimeout(leaveTimer.current)
          }}
          onMouseLeave={() => {
            if (!canEnter || resolvedTrigger !== 'hover') return
            leaveTimer.current = setTimeout(() => setVisible(false), leaveDelay)
          }}
        >
          {menuOptions.map((opt, index) => (
            <li
              key={String(resolveDropdownOptionKey(opt, index))}
              role="menuitem"
              aria-disabled={opt.disabled || undefined}
              className={dropdownMenuItemClassName(opt)}
              onClick={() => handleSelect(opt, index)}
            >
              {renderItem ? renderItem(opt, index) : resolveDropdownOptionLabel(opt)}
            </li>
          ))}
        </ul>,
        document.body,
      )
    ) : null

  return (
    <>
      <span
        {...rest}
        ref={mergedRef}
        className={dropdownClassName(
          {
            placement,
            trigger,
            open: panelVisible,
            disabled,
          },
          className,
        )}
        style={style}
        tabIndex={disabled || resolvedTrigger !== 'focus' ? -1 : 0}
        onMouseEnter={() => {
          if (disabled || resolvedTrigger !== 'hover') return
          clearTimeout(leaveTimer.current)
          enterTimer.current = setTimeout(() => setVisible(true), enterDelay)
        }}
        onMouseLeave={() => {
          if (resolvedTrigger !== 'hover') return
          clearTimeout(enterTimer.current)
          leaveTimer.current = setTimeout(() => setVisible(false), leaveDelay)
        }}
        onFocus={(e) => {
          if (disabled || resolvedTrigger !== 'focus') return
          if (!e.currentTarget.contains(e.target as Node)) return
          setVisible(true)
        }}
        onBlur={(e) => {
          if (resolvedTrigger !== 'focus') return
          const next = e.relatedTarget as Node | null
          if (
            next &&
            (e.currentTarget.contains(next) || popupRef.current?.contains(next))
          ) {
            return
          }
          setVisible(false)
        }}
        onClick={(e) => {
          e.stopPropagation()
          if (disabled || resolvedTrigger !== 'click') return
          setVisible(!panelVisible)
        }}
        onContextMenu={(e) => {
          if (disabled || resolvedTrigger !== 'contextmenu') return
          e.preventDefault()
          setVisible(!panelVisible)
        }}
      >
        <span className="yp-dropdown__trigger">{children}</span>
      </span>
      {menu}
    </>
  )
})

Dropdown.displayName = 'YpDropdown'
export default Dropdown
