import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import {
  backTopClassName,
  backTopPositionStyle,
  getScrollTop,
  resolveBackTopDuration,
  resolveBackTopListenTarget,
  resolveBackTopScrollElement,
  resolveBackTopShape,
  resolveBackTopSize,
  resolveBackTopTheme,
  resolveBackTopVisibilityHeight,
  scrollBackToTop,
  shouldShowBackTop,
  type BackTopBaseProps,
} from 'yp-shared'

export interface BackTopProps
  extends BackTopBaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  children?: ReactNode
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  onShow?: () => void
  onHide?: () => void
  onUpdateShow?: (visible: boolean) => void
}

export const BackTop = forwardRef<HTMLButtonElement, BackTopProps>(function BackTop(
  {
    visibilityHeight,
    visibleHeight,
    duration = 300,
    target,
    container,
    listenTo,
    scrollTarget,
    right,
    bottom,
    offset,
    shape = 'circle',
    size = 'md',
    theme = 'light',
    show,
    to = 'body' as BackTopBaseProps['to'],
    className,
    style,
    children,
    onClick,
    onShow,
    onHide,
    onUpdateShow,
    ...rest
  },
  ref,
) {
  const placeholderRef = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(
    () =>
      show === true ||
      resolveBackTopVisibilityHeight({ visibilityHeight, visibleHeight }) === 0,
  )
  const [mounted, setMounted] = useState(false)

  const height = useMemo(
    () => resolveBackTopVisibilityHeight({ visibilityHeight, visibleHeight }),
    [visibilityHeight, visibleHeight],
  )
  const durationMs = resolveBackTopDuration(duration)
  const posStyle = backTopPositionStyle({ right, bottom, offset })

  const sync = useCallback(
    (listenEl: Window | HTMLElement | Document) => {
      // React：仅当 show 显式传入时受控（与 Vue Boolean 默认 false 对齐处理）
      const controlled = show !== undefined
      const next = shouldShowBackTop(
        getScrollTop(listenEl),
        height,
        controlled ? show : undefined,
      )
      setVisible((prev) => {
        if (prev === next) return prev
        onUpdateShow?.(next)
        if (next) onShow?.()
        else onHide?.()
        return next
      })
    },
    [height, show, onUpdateShow, onShow, onHide],
  )

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    let disposed = false
    let listenEl = resolveBackTopListenTarget(
      { target, container, listenTo },
      placeholderRef.current,
    )
    let node: Window | HTMLElement | Document =
      listenEl === document ? window : listenEl
    let raf = 0
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        raf = 0
        sync(listenEl)
      })
    }
    const attach = (el: Window | HTMLElement | Document) => {
      listenEl = el
      node = el === document ? window : el
      node.addEventListener('scroll', onScroll, { passive: true })
      if (node !== window) {
        window.addEventListener('scroll', onScroll, { passive: true })
      }
      sync(listenEl)
    }
    attach(listenEl)

    const raw = listenTo ?? container ?? target
    let retryRaf = 0
    if (
      typeof raw === 'function' &&
      (listenEl === window || listenEl === document)
    ) {
      retryRaf = requestAnimationFrame(() => {
        if (disposed) return
        const again = resolveBackTopListenTarget(
          { target, container, listenTo },
          placeholderRef.current,
        )
        if (again !== window && again !== document) {
          node.removeEventListener('scroll', onScroll)
          window.removeEventListener('scroll', onScroll)
          attach(again)
        }
      })
    }

    return () => {
      disposed = true
      node.removeEventListener('scroll', onScroll)
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      if (retryRaf) cancelAnimationFrame(retryRaf)
    }
  }, [mounted, target, container, listenTo, sync])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const scrollEl = resolveBackTopScrollElement(
      {
        scrollTarget,
        target,
        container,
        listenTo,
      },
      placeholderRef.current,
    )
    scrollBackToTop(scrollEl, durationMs)
    onClick?.(e)
  }

  const teleportOff = to === false || to == null || to === ''

  const button =
    mounted && visible ? (
      <button
        {...rest}
        ref={ref}
        type="button"
        className={backTopClassName(
          {
            visible: true,
            shape: resolveBackTopShape(shape),
            size: resolveBackTopSize(size),
            theme: resolveBackTopTheme(theme),
          },
          className,
        )}
        style={{ ...posStyle, ...style } as CSSProperties}
        aria-label="回到顶部"
        onClick={handleClick}
      >
        {children ?? (
          <span className="yp-back-top__icon" aria-hidden>
            ↑
          </span>
        )}
      </button>
    ) : null

  return (
    <>
      <span
        ref={placeholderRef}
        className="yp-back-top-placeholder"
        aria-hidden
      />
      {teleportOff || typeof document === 'undefined'
        ? button
        : button &&
          createPortal(
            button,
            typeof to === 'string'
              ? (to ? document.querySelector(to) : null) ?? document.body
              : to,
          )}
    </>
  )
})
BackTop.displayName = 'YpBackTop'
export default BackTop
