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
  lockBodyScroll,
  modalClassName,
  modalDialogClassName,
  modalMaskClassName,
  modalWrapClassName,
  resolveModalCancelText,
  resolveModalCentered,
  resolveModalClosable,
  resolveModalConfirmLoading,
  resolveModalDestroyOnClose,
  resolveModalKeyboard,
  resolveModalLockScroll,
  resolveModalMask,
  resolveModalMaskClosable,
  resolveModalOkText,
  resolveModalShowFooter,
  resolveModalWidth,
  unlockBodyScroll,
  type ModalBaseProps,
} from 'yp-shared'

export interface ModalProps
  extends Omit<ModalBaseProps, 'footer' | 'title'>,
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
  children?: ReactNode
}

export const Modal = forwardRef<HTMLDivElement, ModalProps>(function Modal(props, ref) {
  const {
    title,
    open,
    visible,
    show,
    width,
    fullscreen,
    centered,
    alignCenter,
    top = '15vh',
    mask,
    modal,
    maskClosable,
    closeOnClickModal,
    keyboard,
    closeOnPressEscape,
    closeOnEsc,
    closable,
    showClose,
    destroyOnClose,
    destroyOnHidden,
    okText,
    confirmButtonText,
    positiveText,
    cancelText,
    cancelButtonText,
    negativeText,
    confirmLoading,
    loading,
    okType = 'primary',
    footer = true,
    lockScroll,
    blockScroll,
    zIndex,
    maskClass,
    modalClass,
    wrapClassName,
    beforeClose,
    className,
    style,
    onOpenChange,
    onOk,
    onCancel,
    onClose,
    afterClose,
    children,
    ...rest
  } = props

  const [hasOpened, setHasOpened] = useState(false)
  const prevOpen = useRef(false)
  const titleId = useId()

  const isOpen = open ?? visible ?? show ?? false
  const destroy = resolveModalDestroyOnClose({ destroyOnClose, destroyOnHidden })
  const showMask = resolveModalMask({ mask, modal })
  const canMaskClose = resolveModalMaskClosable({ maskClosable, closeOnClickModal })
  const canEsc = resolveModalKeyboard({ keyboard, closeOnPressEscape, closeOnEsc })
  const showCloseBtn = resolveModalClosable({ closable, showClose })
  const isCentered = resolveModalCentered({ centered, alignCenter })
  const lockBody = resolveModalLockScroll({ lockScroll, blockScroll })
  const okLabel = resolveModalOkText({ okText, confirmButtonText, positiveText })
  const cancelLabel = resolveModalCancelText({
    cancelText,
    cancelButtonText,
    negativeText,
  })
  const isLoading = resolveModalConfirmLoading({ confirmLoading, loading })
  const showDefaultFooter = resolveModalShowFooter(
    typeof footer === 'boolean' || footer == null ? footer : true,
  )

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

  useEffect(() => {
    if (isOpen) {
      setHasOpened(true)
      if (lockBody) lockBodyScroll()
    } else {
      if (lockBody) unlockBodyScroll()
      if (prevOpen.current) afterClose?.()
    }
    prevOpen.current = isOpen
    return () => {
      if (lockBody) unlockBodyScroll()
    }
  }, [isOpen, lockBody, afterClose])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && canEsc) requestClose('esc')
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, canEsc, requestClose])

  const shouldRender = isOpen || (!destroy && hasOpened)
  if (!shouldRender) return null

  const dialogStyle: CSSProperties = fullscreen
    ? {}
    : {
        width: resolveModalWidth(width),
        ...(!isCentered && top ? { marginTop: top } : null),
      }

  const okBtnClass =
    okType === 'danger'
      ? 'yp-modal__footer-btn yp-modal__footer-btn--danger'
      : okType === 'warning'
        ? 'yp-modal__footer-btn yp-modal__footer-btn--warning'
        : 'yp-modal__footer-btn yp-modal__footer-btn--primary'

  const footerNode =
    footer === false || footer === null
      ? null
      : footer === true || footer == null
        ? (
            <>
              <button
                type="button"
                className="yp-modal__footer-btn"
                onClick={() => {
                  onCancel?.()
                  requestClose('cancel')
                }}
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                className={okBtnClass}
                disabled={isLoading}
                onClick={() => onOk?.()}
              >
                {okLabel}
              </button>
            </>
          )
        : footer

  const dialog = (
    <div
      {...rest}
      ref={ref}
      className={modalClassName(isOpen, className, { fullscreen })}
      style={{ ...(style as CSSProperties), ...(zIndex != null ? { zIndex } : null) }}
      role="presentation"
    >
      {showMask ? (
        <div
          className={modalMaskClassName(maskClass || modalClass)}
          onClick={() => canMaskClose && requestClose('mask')}
        />
      ) : null}
      <div
        className={modalWrapClassName(isCentered, wrapClassName)}
        onClick={(e) => {
          if (e.target === e.currentTarget && canMaskClose) requestClose('mask')
        }}
      >
        <div
          className={modalDialogClassName(undefined, { fullscreen })}
          style={dialogStyle}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          {(title != null && title !== false) || showCloseBtn ? (
            <div className="yp-modal__header">
              <div id={titleId} className="yp-modal__title">
                {title}
              </div>
              {showCloseBtn ? (
                <button
                  type="button"
                  className="yp-modal__close"
                  aria-label="Close"
                  onClick={() => requestClose('close')}
                >
                  ×
                </button>
              ) : null}
            </div>
          ) : null}
          <div className="yp-modal__body">{children}</div>
          {footerNode != null || showDefaultFooter ? (
            <div className="yp-modal__footer">{footerNode}</div>
          ) : null}
        </div>
      </div>
    </div>
  )

  return createPortal(dialog, document.body)
})

Modal.displayName = 'YpModal'
export default Modal
