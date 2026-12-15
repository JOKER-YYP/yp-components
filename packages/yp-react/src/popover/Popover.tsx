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
  popoverClassName,
  popoverContentClassName,
  resolvePopoverControlledOpen,
  resolvePopoverDestroyOnHide,
  resolvePopoverEnterDelay,
  resolvePopoverEnterable,
  resolvePopoverLeaveDelay,
  resolvePopoverOffset,
  resolvePopoverOverlayPlacement,
  resolvePopoverShowArrow,
  resolvePopoverTrigger,
  resolvePopoverWidth,
  type PopoverBaseProps,
} from 'yp-shared'
import { useOverlayPosition } from '../hooks/useOverlayPosition'

export interface PopoverProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'title' | 'content'>,
    Omit<PopoverBaseProps, 'title' | 'content'> {
  title?: ReactNode
  content?: ReactNode
  onOpenChange?: (open: boolean) => void
  onShowChange?: (open: boolean) => void
  children?: ReactNode
}

export const Popover = forwardRef<HTMLSpanElement, PopoverProps>(function Popover(props, ref) {
  const {
    title,
    content,
    placement = 'top',
    trigger = 'click',
    open,
    visible,
    show,
    defaultOpen = false,
    defaultShow = false,
    disabled = false,
    showArrow,
    arrow,
    enterable,
    keepAliveOnHover,
    offset = 8,
    width,
    popperClass,
    overlayClassName,
    destroyOnHide,
    destroyTooltipOnHide,
    className,
    style,
    children,
    onOpenChange,
    onShowChange,
    ...rest
  } = props

  const [innerOpen, setInnerOpen] = useState(Boolean(defaultOpen || defaultShow))
  const triggerRef = useRef<HTMLSpanElement | null>(null)
  const popupRef = useRef<HTMLDivElement | null>(null)
  const enterTimer = useRef<ReturnType<typeof setTimeout>>()
  const leaveTimer = useRef<ReturnType<typeof setTimeout>>()

  const resolvedTrigger = resolvePopoverTrigger(trigger)
  const withArrow = resolvePopoverShowArrow({ showArrow, arrow })
  const canEnter = resolvePopoverEnterable({ enterable, keepAliveOnHover })
  const destroy = resolvePopoverDestroyOnHide({ destroyOnHide, destroyTooltipOnHide })
  const enterDelay = resolvePopoverEnterDelay(props)
  const leaveDelay = resolvePopoverLeaveDelay(props)
  const gap = resolvePopoverOffset({ offset })
  const overlayPlacement = resolvePopoverOverlayPlacement(placement)
  const widthCss = resolvePopoverWidth(width)

  const controlled = (() => {
    if (open != null) return open
    if (visible != null) return visible
    if (show != null) return show
    return resolvePopoverControlledOpen(props)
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

  const contentStyle: CSSProperties = {
    ...overlayStyle,
    ...(widthCss ? { width: widthCss } : null),
  }

  const hasTitle = title != null && title !== false && title !== ''
  const hasContent = content != null && content !== false && content !== ''

  const popup =
    (!destroy || panelVisible) && (hasTitle || hasContent) ? (
      createPortal(
        <div
          ref={popupRef}
          role="dialog"
          className={[
            'yp-overlay-popup',
            popoverContentClassName(placement, popperClass || overlayClassName),
            withArrow && 'yp-popover__content--with-arrow',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{
            ...contentStyle,
            display: panelVisible ? undefined : 'none',
          }}
          onMouseEnter={() => {
            if (!canEnter || resolvedTrigger !== 'hover') return
            clearTimeout(leaveTimer.current)
          }}
          onMouseLeave={() => {
            if (!canEnter || resolvedTrigger !== 'hover') return
            leaveTimer.current = setTimeout(() => setVisible(false), leaveDelay)
          }}
        >
          {withArrow ? <span className="yp-popover__arrow" aria-hidden /> : null}
          {hasTitle ? <div className="yp-popover__title">{title}</div> : null}
          {hasContent ? <div className="yp-popover__body">{content}</div> : null}
        </div>,
        document.body,
      )
    ) : null

  return (
    <>
      <span
        {...rest}
        ref={mergedRef}
        className={popoverClassName(
          {
            placement,
            trigger,
            open: panelVisible,
            disabled,
            showArrow,
            arrow,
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
        onClick={() => {
          if (disabled || resolvedTrigger !== 'click') return
          setVisible(!panelVisible)
        }}
        onContextMenu={(e) => {
          if (disabled || resolvedTrigger !== 'contextmenu') return
          e.preventDefault()
          setVisible(!panelVisible)
        }}
      >
        <span className="yp-popover__trigger">{children}</span>
      </span>
      {popup}
    </>
  )
})

Popover.displayName = 'YpPopover'
export default Popover
