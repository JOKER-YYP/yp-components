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
  resolveTooltipControlledOpen,
  resolveTooltipDestroyOnHide,
  resolveTooltipEffect,
  resolveTooltipEnterDelay,
  resolveTooltipEnterable,
  resolveTooltipLeaveDelay,
  resolveTooltipOffset,
  resolveTooltipOverlayPlacement,
  resolveTooltipShowArrow,
  resolveTooltipTitle,
  resolveTooltipTrigger,
  tooltipClassName,
  tooltipContentClassName,
  type TooltipBaseProps,
} from 'yp-shared'
import { useOverlayPosition } from '../hooks/useOverlayPosition'

export interface TooltipProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'title' | 'content' | 'color'>,
    Omit<TooltipBaseProps, 'title' | 'content'> {
  title?: ReactNode
  content?: ReactNode
  onOpenChange?: (open: boolean) => void
  onShowChange?: (open: boolean) => void
  children?: ReactNode
}

export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(function Tooltip(props, ref) {
  const {
    title,
    content,
    placement = 'top',
    trigger = 'hover',
    open,
    visible,
    show,
    defaultOpen = false,
    defaultShow = false,
    disabled = false,
    effect,
    theme,
    color,
    showArrow,
    arrow,
    enterable,
    keepAliveOnHover,
    offset = 8,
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

  const resolvedTrigger = resolveTooltipTrigger(trigger)
  const resolvedEffect = resolveTooltipEffect({ effect, theme })
  const withArrow = resolveTooltipShowArrow({ showArrow, arrow })
  const canEnter = resolveTooltipEnterable({ enterable, keepAliveOnHover })
  const destroy = resolveTooltipDestroyOnHide({ destroyOnHide, destroyTooltipOnHide })
  const enterDelay = resolveTooltipEnterDelay(props)
  const leaveDelay = resolveTooltipLeaveDelay(props)
  const gap = resolveTooltipOffset({ offset })
  const overlayPlacement = resolveTooltipOverlayPlacement(placement)

  const titleNode =
    title ??
    content ??
    (typeof title === 'string' || typeof content === 'string'
      ? resolveTooltipTitle({
          title: typeof title === 'string' ? title : undefined,
          content: typeof content === 'string' ? content : undefined,
        })
      : null)

  const controlled = (() => {
    if (open != null) return open
    if (visible != null) return visible
    if (show != null) return show
    return resolveTooltipControlledOpen(props)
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
    ...(color
      ? { background: color, ['--yp-tooltip-bg' as string]: color }
      : null),
  }

  const popup =
    (!destroy || panelVisible) && titleNode != null && titleNode !== '' ? (
      createPortal(
        <div
          ref={popupRef}
          role="tooltip"
          className={[
            'yp-overlay-popup',
            tooltipContentClassName(placement, popperClass || overlayClassName, resolvedEffect),
            withArrow && 'yp-tooltip__content--with-arrow',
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
          {withArrow ? <span className="yp-tooltip__arrow" aria-hidden /> : null}
          <div className="yp-tooltip__inner">{titleNode}</div>
        </div>,
        document.body,
      )
    ) : null

  return (
    <>
      <span
        {...rest}
        ref={mergedRef}
        className={tooltipClassName(
          {
            placement,
            trigger,
            open: panelVisible,
            disabled,
            effect,
            theme,
            color,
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
          // React onFocus 基于 focusin，可收到子按钮聚焦
          if (disabled || resolvedTrigger !== 'focus') return
          if (!e.currentTarget.contains(e.target as Node)) return
          setVisible(true)
        }}
        onBlur={(e) => {
          if (resolvedTrigger !== 'focus') return
          // 焦点仍在触发器内（如移到子元素）则不关
          if (e.currentTarget.contains(e.relatedTarget as Node)) return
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
        <span className="yp-tooltip__trigger">{children}</span>
      </span>
      {popup}
    </>
  )
})

Tooltip.displayName = 'YpTooltip'
export default Tooltip
