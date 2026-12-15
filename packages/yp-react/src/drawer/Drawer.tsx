import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import {
  DRAWER_MOTION_MS,
  applyDrawerPush,
  clearDrawerPush,
  drawerClassName,
  drawerMaskClassName,
  drawerPanelClassName,
  lockBodyScroll,
  resolveDrawerAttach,
  resolveDrawerCancelText,
  resolveDrawerClosable,
  resolveDrawerConfirmLoading,
  resolveDrawerDestroyOnClose,
  resolveDrawerKeyboard,
  resolveDrawerLockScroll,
  resolveDrawerMask,
  resolveDrawerMaskClosable,
  resolveDrawerMode,
  resolveDrawerOkText,
  resolveDrawerPlacement,
  resolveDrawerShowFooter,
  resolveDrawerSize,
  resolveDrawerWithHeader,
  unlockBodyScroll,
  type DrawerBaseProps,
} from 'yp-shared'

export interface DrawerProps
  extends Omit<DrawerBaseProps, 'footer' | 'title'>,
    Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode
  open?: boolean
  visible?: boolean
  show?: boolean
  footer?: ReactNode | boolean | null
  onOpenChange?: (open: boolean) => void
  onOk?: () => void
  onCancel?: () => void
  onClose?: (reason?: string) => void
  afterClose?: () => void
  afterOpen?: () => void
  children?: ReactNode
}

export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(function Drawer(props, ref) {
  const {
    title,
    open,
    visible,
    show,
    placement,
    direction,
    width,
    height,
    size,
    mode = 'overlay',
    attach = 'body',
    showInAttachedElement,
    closable,
    showClose,
    closeBtn,
    withHeader,
    header,
    mask,
    modal,
    showOverlay,
    showMask,
    maskClosable,
    closeOnClickModal,
    closeOnOverlayClick,
    keyboard,
    closeOnPressEscape,
    closeOnEsc,
    closeOnEscKeydown,
    destroyOnClose,
    destroyOnHidden,
    lockScroll,
    blockScroll,
    preventScrollThrough,
    zIndex,
    maskClass,
    modalClass,
    footer = false,
    okText,
    confirmButtonText,
    cancelText,
    cancelButtonText,
    confirmLoading,
    loading,
    beforeClose,
    className,
    style,
    onOpenChange,
    onOk,
    onCancel,
    onClose,
    afterClose,
    afterOpen,
    children,
    ...rest
  } = props

  const [rendered, setRendered] = useState(false)
  const [active, setActive] = useState(false)
  const [mountNode, setMountNode] = useState<HTMLElement | null>(null)
  const rootRef = useRef<HTMLElement | null>(null)
  const pushParentRef = useRef<HTMLElement | null>(null)
  const titleId = useId()
  const afterCloseRef = useRef(afterClose)
  const afterOpenRef = useRef(afterOpen)
  afterCloseRef.current = afterClose
  afterOpenRef.current = afterOpen

  const isOpen = open ?? visible ?? show ?? false
  const resolvedPlacement = resolveDrawerPlacement({ placement, direction })
  const drawerMode = resolveDrawerMode(mode)
  const destroy = resolveDrawerDestroyOnClose({ destroyOnClose, destroyOnHidden })
  const showMaskLayer = resolveDrawerMask({ mask, modal, showOverlay, showMask })
  const canMaskClose = resolveDrawerMaskClosable({
    maskClosable,
    closeOnClickModal,
    closeOnOverlayClick,
  })
  const canEsc = resolveDrawerKeyboard({
    keyboard,
    closeOnPressEscape,
    closeOnEsc,
    closeOnEscKeydown,
  })
  const showCloseBtn = resolveDrawerClosable({ closable, showClose, closeBtn })
  const showHeader = resolveDrawerWithHeader({ withHeader, header })
  const lockBody = resolveDrawerLockScroll({
    lockScroll,
    blockScroll,
    preventScrollThrough,
  })
  const showDefaultFooter = resolveDrawerShowFooter(
    typeof footer === 'boolean' || footer == null ? footer : true,
  )
  const okLabel = resolveDrawerOkText({ okText, confirmButtonText })
  const cancelLabel = resolveDrawerCancelText({ cancelText, cancelButtonText })
  const isLoading = resolveDrawerConfirmLoading({ confirmLoading, loading })
  const sizeValue = resolveDrawerSize(resolvedPlacement, width, height, size)
  const isAttached = Boolean(showInAttachedElement)

  const doClose = useCallback(
    (reason = 'close') => {
      onOpenChange?.(false)
      onClose?.(reason)
    },
    [onOpenChange, onClose],
  )

  const requestClose = useCallback(
    (reason = 'close') => {
      if (typeof beforeClose === 'function') {
        beforeClose(() => doClose(reason))
        return
      }
      doClose(reason)
    },
    [beforeClose, doClose],
  )

  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) (ref as { current: HTMLDivElement | null }).current = node
    },
    [ref],
  )

  useEffect(() => {
    setMountNode(resolveDrawerAttach(attach))
  }, [attach])

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    let raf1 = 0
    let raf2 = 0

    const syncPush = (nextOpen: boolean) => {
      const parent = rootRef.current?.parentElement ?? pushParentRef.current
      if (drawerMode !== 'push') {
        clearDrawerPush(parent)
        pushParentRef.current = null
        return
      }
      if (parent) pushParentRef.current = parent
      applyDrawerPush(pushParentRef.current, resolvedPlacement, sizeValue, nextOpen)
    }

    if (isOpen) {
      setRendered(true)
      if (lockBody && !isAttached) lockBodyScroll()
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setActive(true)
          syncPush(true)
          afterOpenRef.current?.()
        })
      })
    } else if (rendered || active) {
      setActive(false)
      syncPush(false)
      if (lockBody && !isAttached) unlockBodyScroll()
      timer = setTimeout(() => {
        if (destroy) setRendered(false)
        afterCloseRef.current?.()
      }, DRAWER_MOTION_MS)
    }

    return () => {
      if (timer) clearTimeout(timer)
      if (raf1) cancelAnimationFrame(raf1)
      if (raf2) cancelAnimationFrame(raf2)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, destroy, lockBody, drawerMode, resolvedPlacement, sizeValue, isAttached])

  useEffect(() => {
    if (!active || drawerMode !== 'push') return
    const parent = rootRef.current?.parentElement ?? pushParentRef.current
    if (parent) pushParentRef.current = parent
    applyDrawerPush(pushParentRef.current, resolvedPlacement, sizeValue, true)
  }, [active, drawerMode, resolvedPlacement, sizeValue])

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && canEsc) requestClose('esc')
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [active, canEsc, requestClose])

  useEffect(() => {
    return () => {
      clearDrawerPush(pushParentRef.current || rootRef.current?.parentElement)
      if (lockBody) unlockBodyScroll()
    }
  }, [lockBody])

  if (!rendered || !mountNode) return null

  const footerNode =
    footer === false || footer === null
      ? null
      : footer === true
        ? (
            <>
              <button
                type="button"
                className="yp-drawer__footer-btn"
                onClick={() => {
                  onCancel?.()
                  requestClose('cancel')
                }}
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                className="yp-drawer__footer-btn yp-drawer__footer-btn--primary"
                disabled={isLoading}
                onClick={() => onOk?.()}
              >
                {okLabel}
              </button>
            </>
          )
        : footer

  const drawer = (
    <div
      {...rest}
      ref={setRefs}
      className={drawerClassName(active, resolvedPlacement, className, {
        mode: drawerMode,
        attached: isAttached,
        withoutMask: !showMaskLayer,
      })}
      style={{
        ...(style as CSSProperties),
        ...(zIndex != null ? { zIndex } : null),
      }}
      role="presentation"
    >
      {showMaskLayer ? (
        <div
          className={drawerMaskClassName(maskClass || modalClass)}
          onClick={() => canMaskClose && requestClose('mask')}
        />
      ) : null}
      <div
        className={drawerPanelClassName(resolvedPlacement)}
        style={
          {
            ['--yp-drawer-size' as string]: sizeValue,
          } as CSSProperties
        }
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        {showHeader && ((title != null && title !== false) || showCloseBtn) ? (
          <div className="yp-drawer__header">
            <div id={titleId} className="yp-drawer__title">
              {title}
            </div>
            {showCloseBtn ? (
              <button
                type="button"
                className="yp-drawer__close"
                aria-label="Close"
                onClick={() => requestClose('close')}
              >
                ×
              </button>
            ) : null}
          </div>
        ) : null}
        <div className="yp-drawer__body">{children}</div>
        {footerNode != null || showDefaultFooter ? (
          <div className="yp-drawer__footer">{footerNode}</div>
        ) : null}
      </div>
    </div>
  )

  return createPortal(drawer, mountNode)
})

Drawer.displayName = 'YpDrawer'
export default Drawer
