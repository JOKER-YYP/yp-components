import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import {
  clampFloatButtonPoint,
  floatButtonClassName,
  floatButtonGroupClassName,
  floatButtonGroupPositionStyle,
  floatButtonPositionStyle,
  getFloatButtonDragArea,
  isFloatButtonMenuOpen,
  magnetFloatButtonPoint,
  resolveFloatButtonBounds,
  resolveFloatButtonDescription,
  resolveFloatButtonDraggable,
  resolveFloatButtonMagnet,
  resolveFloatButtonMagnetDistance,
  resolveFloatButtonPlacement,
  resolveFloatButtonPosition,
  resolveFloatButtonShape,
  resolveFloatButtonTrigger,
  resolveFloatButtonType,
  type FloatButtonBaseProps,
  type FloatButtonGroupBaseProps,
  type FloatButtonGroupContext,
  type FloatButtonType,
} from 'yp-shared'
import { Badge } from '../badge'

const GroupCtx = createContext<FloatButtonGroupContext | null>(null)

export interface FloatButtonProps
  extends FloatButtonBaseProps,
    Omit<
      ButtonHTMLAttributes<HTMLButtonElement>,
      'type' | 'onClick' | 'draggable' | 'onDragStart' | 'onDragEnd'
    > {
  children?: ReactNode
  icon?: ReactNode
  descriptionNode?: ReactNode
  onClick?: (e: ReactMouseEvent<HTMLElement>) => void
  onDragStart?: (e: ReactPointerEvent<HTMLElement>) => void
  onDragEnd?: (payload: {
    left: number
    top: number
    e: ReactPointerEvent<HTMLElement> | PointerEvent
  }) => void
}

export const FloatButton = forwardRef<HTMLButtonElement, FloatButtonProps>(
  function FloatButton(
    {
      shape,
      type,
      href,
      target,
      description,
      content,
      text,
      tooltip,
      badge,
      disabled = false,
      htmlType = 'button',
      position = 'fixed',
      left,
      right,
      top,
      bottom,
      width,
      height,
      draggable = false,
      magnet,
      adsorb,
      magnetDistance,
      adsorbOffset,
      edgeOffset,
      bounds,
      xBounds,
      yBounds,
      className,
      style,
      children,
      icon,
      descriptionNode,
      onClick,
      onDragStart,
      onDragEnd,
      ...rest
    },
    ref,
  ) {
    const group = useContext(GroupCtx)
    const localRef = useRef<HTMLElement | null>(null)
    const setRef = useCallback(
      (node: HTMLButtonElement | null) => {
        localRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref],
    )

    const dragMode = resolveFloatButtonDraggable(draggable)
    const magnetMode = resolveFloatButtonMagnet({
      magnet,
      adsorb,
      draggable,
    })
    const magnetGap = resolveFloatButtonMagnetDistance({
      magnetDistance,
      adsorbOffset,
      edgeOffset,
    })
    const edgeBounds = resolveFloatButtonBounds({ bounds, xBounds, yBounds })
    const posMode = resolveFloatButtonPosition(position)

    const [dragPos, setDragPos] = useState<{ left: number; top: number } | null>(
      null,
    )
    const [dragging, setDragging] = useState(false)
    const movedRef = useRef(false)
    const originRef = useRef({ left: 0, top: 0, x: 0, y: 0, pointerId: 0 })

    const mergedShape = resolveFloatButtonShape(shape ?? group?.shape)
    const mergedType = resolveFloatButtonType(
      type ?? group?.type ?? 'default',
    ) as FloatButtonType
    const descText = resolveFloatButtonDescription({
      description,
      content,
      text,
    })
    const inGroup = !!group
    const showBadge =
      badge === true || (typeof badge === 'number' && badge !== 0)

    const cls = floatButtonClassName(
      {
        shape: mergedShape,
        type: mergedType,
        disabled,
        hasDescription: !!descText || !!descriptionNode,
        draggable: !!dragMode && !inGroup,
        dragging,
      },
      className,
    )
    const posStyle = floatButtonPositionStyle(
      { position, left, right, top, bottom, width, height },
      { inGroup },
    )
    const mergedStyle = {
      ...posStyle,
      ...(dragPos && !inGroup
        ? {
            left: dragPos.left,
            top: dragPos.top,
            right: 'auto',
            bottom: 'auto',
          }
        : null),
      ...style,
    } as CSSProperties

    const onPointerMove = useCallback(
      (e: PointerEvent) => {
        const node = localRef.current
        const mode = resolveFloatButtonDraggable(draggable)
        if (!node || !mode) return
        if (e.pointerId !== originRef.current.pointerId) return
        let dx = e.clientX - originRef.current.x
        let dy = e.clientY - originRef.current.y
        if (mode === 'horizontal') dy = 0
        if (mode === 'vertical') dx = 0
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) movedRef.current = true
        const area = getFloatButtonDragArea(node, posMode)
        const size = { width: node.offsetWidth, height: node.offsetHeight }
        setDragPos(
          clampFloatButtonPoint(
            {
              left: originRef.current.left + dx,
              top: originRef.current.top + dy,
            },
            size,
            area,
            edgeBounds,
          ),
        )
      },
      [draggable, edgeBounds, posMode],
    )

    const onPointerUp = useCallback(
      (e: PointerEvent) => {
        if (e.pointerId !== originRef.current.pointerId) return
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', onPointerUp)
        window.removeEventListener('pointercancel', onPointerUp)
        setDragging(false)
        const node = localRef.current
        if (!node) return
        setDragPos((prev) => {
          if (!prev) return prev
          const area = getFloatButtonDragArea(node, posMode)
          const size = { width: node.offsetWidth, height: node.offsetHeight }
          const next = magnetFloatButtonPoint(
            prev,
            size,
            area,
            magnetMode,
            magnetGap,
            edgeBounds,
          )
          onDragEnd?.({ ...next, e })
          return next
        })
      },
      [edgeBounds, magnetGap, magnetMode, onDragEnd, onPointerMove, posMode],
    )

    useEffect(
      () => () => {
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', onPointerUp)
        window.removeEventListener('pointercancel', onPointerUp)
      },
      [onPointerMove, onPointerUp],
    )

    const handlePointerDown = (e: ReactPointerEvent<HTMLElement>) => {
      if (disabled || inGroup || !dragMode) return
      if (e.button !== 0) return
      const node = e.currentTarget
      const rect = node.getBoundingClientRect()
      const parent = node.offsetParent as HTMLElement | null
      const parentRect =
        posMode === 'fixed' || !parent
          ? { left: 0, top: 0 }
          : parent.getBoundingClientRect()
      originRef.current = {
        left: rect.left - parentRect.left,
        top: rect.top - parentRect.top,
        x: e.clientX,
        y: e.clientY,
        pointerId: e.pointerId,
      }
      movedRef.current = false
      setDragging(true)
      setDragPos({
        left: originRef.current.left,
        top: originRef.current.top,
      })
      node.setPointerCapture?.(e.pointerId)
      window.addEventListener('pointermove', onPointerMove)
      window.addEventListener('pointerup', onPointerUp)
      window.addEventListener('pointercancel', onPointerUp)
      onDragStart?.(e)
    }

    const handleClick = (e: ReactMouseEvent<HTMLElement>) => {
      if (disabled) {
        e.preventDefault()
        e.stopPropagation()
        return
      }
      if (movedRef.current) {
        e.preventDefault()
        e.stopPropagation()
        movedRef.current = false
        return
      }
      onClick?.(e)
    }

    const inner = (
      <>
        <span className="yp-float-btn__body">
          {(icon || children) && (
            <span className="yp-float-btn__icon">{icon ?? children}</span>
          )}
          {descText ? (
            <span className="yp-float-btn__description">{descText}</span>
          ) : null}
          {descriptionNode ? (
            <span className="yp-float-btn__description">{descriptionNode}</span>
          ) : null}
        </span>
        {showBadge ? (
          <span className="yp-float-btn__badge">
            <Badge
              count={typeof badge === 'number' ? badge : undefined}
              dot={badge === true}
            />
          </span>
        ) : null}
      </>
    )

    const title = tooltip || descText
    const common = {
      className: cls,
      style: mergedStyle,
      title,
      onClick: handleClick,
      onPointerDown: handlePointerDown,
    }

    if (href && !disabled) {
      return (
        <a href={href} target={target} {...common} ref={localRef as never}>
          {inner}
        </a>
      )
    }

    return (
      <button
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
        {...common}
        ref={setRef}
        type={htmlType}
        disabled={disabled}
        aria-disabled={disabled || undefined}
      >
        {inner}
      </button>
    )
  },
)
FloatButton.displayName = 'YpFloatButton'

export interface FloatButtonGroupProps
  extends FloatButtonGroupBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  children?: ReactNode
  icon?: ReactNode
  onOpenChange?: (open: boolean) => void
  onUpdateOpen?: (open: boolean) => void
  onUpdateShowMenu?: (open: boolean) => void
  onClick?: (e: ReactMouseEvent<HTMLButtonElement>) => void
}

export const FloatButtonGroup = forwardRef<HTMLDivElement, FloatButtonGroupProps>(
  function FloatButtonGroup(
    {
      shape = 'circle',
      type = 'default',
      trigger,
      menuTrigger,
      open,
      showMenu,
      placement = 'top',
      position = 'fixed',
      left,
      right,
      top,
      bottom,
      className,
      style,
      children,
      icon,
      onOpenChange,
      onUpdateOpen,
      onUpdateShowMenu,
      onClick,
      ...rest
    },
    ref,
  ) {
    const [uncontrolled, setUncontrolled] = useState(false)
    const triggerMode = resolveFloatButtonTrigger({ trigger, menuTrigger })
    const menuMode = !!triggerMode
    const controlled = open !== undefined || showMenu !== undefined
    const mergedOpen = isFloatButtonMenuOpen(
      { open, showMenu },
      uncontrolled,
      controlled,
    )

    const ctx = useMemo(
      () => ({
        shape: resolveFloatButtonShape(shape),
        type: resolveFloatButtonType(type) as FloatButtonType,
      }),
      [shape, type],
    )

    const setOpen = useCallback(
      (next: boolean) => {
        setUncontrolled(next)
        onUpdateOpen?.(next)
        onUpdateShowMenu?.(next)
        onOpenChange?.(next)
      },
      [onOpenChange, onUpdateOpen, onUpdateShowMenu],
    )

    const cls = floatButtonGroupClassName(
      {
        shape,
        placement: resolveFloatButtonPlacement(placement),
        open: mergedOpen,
        menuMode,
      },
      className,
    )
    const posStyle = floatButtonGroupPositionStyle({
      position,
      left,
      right,
      top,
      bottom,
    })

    return (
      <GroupCtx.Provider value={ctx}>
        <div
          {...rest}
          ref={ref}
          className={cls}
          style={{ ...posStyle, ...style } as CSSProperties}
          onMouseEnter={() => {
            if (triggerMode === 'hover') setOpen(true)
          }}
          onMouseLeave={() => {
            if (triggerMode === 'hover') setOpen(false)
          }}
        >
          <div
            className="yp-float-btn-group__list"
            aria-hidden={menuMode && !mergedOpen ? true : undefined}
          >
            {children}
          </div>
          {menuMode ? (
            <button
              type="button"
              className={floatButtonClassName(
                { shape, type },
                'yp-float-btn-group__trigger',
              )}
              aria-expanded={mergedOpen}
              onClick={(e) => {
                onClick?.(e)
                if (triggerMode === 'click') setOpen(!mergedOpen)
              }}
            >
              <span className="yp-float-btn__icon">
                {icon ?? (
                  <span
                    className="yp-float-btn-group__action-icon"
                    aria-hidden
                  />
                )}
              </span>
            </button>
          ) : null}
        </div>
      </GroupCtx.Provider>
    )
  },
)
FloatButtonGroup.displayName = 'YpFloatButtonGroup'

export default FloatButton
