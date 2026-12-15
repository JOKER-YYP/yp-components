import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react'
import { createPortal } from 'react-dom'
import {
  computeMenuPopupFixedPosition,
  menuThemeCssVars,
  overlayPopupClassName,
  resolveMenuTheme,
  type MenuMode,
  type MenuTheme,
  type OverlayPlacement,
} from 'yp-shared'

export interface MenuSubmenuPopupProps {
  open: boolean
  placement: OverlayPlacement
  triggerRef: RefObject<HTMLElement | null>
  theme?: MenuTheme
  mode?: MenuMode
  gap?: number
  onPopupEnter?: () => void
  onPopupLeave?: () => void
  children: ReactNode
}

export function MenuSubmenuPopup({
  open,
  placement,
  triggerRef,
  theme = resolveMenuTheme({}),
  mode = 'vertical',
  gap,
  onPopupEnter,
  onPopupLeave,
  children,
}: MenuSubmenuPopupProps) {
  const popupRef = useRef<HTMLUListElement>(null)
  const [position, setPosition] = useState({ top: 0, left: 0 })

  const resolvedGap = gap ?? 8

  useEffect(() => {
    const update = () => {
      const trigger = triggerRef.current
      if (!trigger || !open) return
      const rect = trigger.getBoundingClientRect()
      setPosition(computeMenuPopupFixedPosition(rect, placement, resolvedGap))
    }
    if (!open) return
    update()
    requestAnimationFrame(update)
    window.addEventListener('scroll', update, true)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update, true)
      window.removeEventListener('resize', update)
    }
  }, [open, placement, resolvedGap, triggerRef])

  const panelStyle = useMemo((): CSSProperties => {
    const horizontal = mode === 'horizontal'
    return {
      ...menuThemeCssVars(theme),
      position: 'fixed',
      zIndex: 'var(--yp-z-dropdown, 1050)',
      top: position.top,
      left: position.left,
      maxWidth: 'none',
      display: open ? undefined : 'none',
      boxSizing: 'border-box',
      background: 'var(--yp-menu-bg)',
      border: '1px solid var(--yp-menu-border)',
      borderRadius: 6,
      boxShadow: 'var(--yp-menu-shadow)',
      padding: horizontal ? 6 : 8,
      minWidth: horizontal ? 160 : 120,
      width: 'max-content',
    }
  }, [mode, open, position.left, position.top, theme])

  const className = [
    overlayPopupClassName(placement, 'yp-menu__submenu yp-menu__submenu--popup'),
    mode !== 'horizontal' ? 'yp-menu__submenu--popup-side' : '',
    theme === 'dark' ? 'yp-menu--dark' : '',
  ]
    .filter(Boolean)
    .join(' ')

  if (typeof document === 'undefined') return null

  return createPortal(
    <ul
      ref={popupRef}
      role="menu"
      className={className}
      style={panelStyle}
      onMouseEnter={onPopupEnter}
      onMouseLeave={onPopupLeave}
    >
      {children}
    </ul>,
    document.body,
  )
}