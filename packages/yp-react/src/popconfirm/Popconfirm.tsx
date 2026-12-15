import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  popconfirmClassName,
  popconfirmContentClassName,
  resolvePopconfirmCancelText,
  resolvePopconfirmControlledOpen,
  resolvePopconfirmDestroyOnHide,
  resolvePopconfirmOkText,
  resolvePopconfirmOkType,
  resolvePopconfirmShowArrow,
  resolvePopconfirmShowCancel,
  resolvePopconfirmShowIcon,
  resolvePopconfirmTitle,
  type PopconfirmBaseProps,
} from 'yp-shared'
import { Popover } from '../popover'

export interface PopconfirmProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'title' | 'content'>,
    Omit<PopconfirmBaseProps, 'title' | 'content' | 'description'> {
  title?: ReactNode
  content?: ReactNode
  description?: ReactNode
  icon?: ReactNode
  onConfirm?: (e: MouseEvent<HTMLButtonElement>) => void
  onCancel?: (e: MouseEvent<HTMLButtonElement>) => void
  onOpenChange?: (open: boolean) => void
  onShowChange?: (open: boolean) => void
  children?: ReactNode
}

export const Popconfirm = forwardRef<HTMLSpanElement, PopconfirmProps>(function Popconfirm(
  props,
  ref,
) {
  const {
    title,
    content,
    description,
    icon,
    okText,
    confirmButtonText,
    positiveText,
    cancelText,
    cancelButtonText,
    negativeText,
    showCancel,
    okType,
    confirmButtonType,
    theme = 'default',
    placement = 'top',
    trigger = 'click',
    open,
    visible,
    show,
    defaultOpen = false,
    defaultShow = false,
    disabled = false,
    showIcon,
    hideIcon,
    showArrow,
    arrow,
    offset = 8,
    width,
    popperClass,
    overlayClassName,
    destroyOnHide,
    destroyTooltipOnHide,
    className,
    style,
    children,
    onConfirm,
    onCancel,
    onOpenChange,
    onShowChange,
    ...rest
  } = props

  const [innerOpen, setInnerOpen] = useState(Boolean(defaultOpen || defaultShow))

  const controlled = (() => {
    if (open != null) return open
    if (visible != null) return visible
    if (show != null) return show
    return resolvePopconfirmControlledOpen(props)
  })()

  const panelOpen = disabled ? false : controlled !== undefined ? controlled : innerOpen

  const textProps = { okText, confirmButtonText, positiveText, cancelText, cancelButtonText, negativeText }
  const okLabel = resolvePopconfirmOkText(textProps)
  const cancelLabel = resolvePopconfirmCancelText(textProps)
  const withCancel = resolvePopconfirmShowCancel({ ...textProps, showCancel })
  const withIcon = resolvePopconfirmShowIcon({ showIcon, hideIcon })
  const withArrow = resolvePopconfirmShowArrow({ showArrow, arrow })
  const destroy = resolvePopconfirmDestroyOnHide({ destroyOnHide, destroyTooltipOnHide })
  const resolvedOkType = resolvePopconfirmOkType({ okType, confirmButtonType, theme })

  const titleNode =
    title ??
    content ??
    (typeof title === 'string' || typeof content === 'string'
      ? resolvePopconfirmTitle({
          title: typeof title === 'string' ? title : undefined,
          content: typeof content === 'string' ? content : undefined,
        })
      : null)

  const setVisible = (value: boolean) => {
    if (disabled && value) return
    if (controlled === undefined) setInnerOpen(value)
    onOpenChange?.(value)
    onShowChange?.(value)
  }

  const okBtnClass =
    resolvedOkType === 'danger'
      ? 'yp-popconfirm__btn yp-popconfirm__btn--danger'
      : resolvedOkType === 'warning'
        ? 'yp-popconfirm__btn yp-popconfirm__btn--warning'
        : 'yp-popconfirm__btn yp-popconfirm__btn--primary'

  const panel = (
    <>
      <div className="yp-popconfirm__main">
        {withIcon ? (
          <span className="yp-popconfirm__icon" aria-hidden>
            {icon ?? '!'}
          </span>
        ) : null}
        <div className="yp-popconfirm__body">
          {titleNode != null && titleNode !== '' ? (
            <div className="yp-popconfirm__title">{titleNode}</div>
          ) : null}
          {description != null && description !== false && description !== '' ? (
            <div className="yp-popconfirm__description">{description}</div>
          ) : null}
        </div>
      </div>
      <div className="yp-popconfirm__actions">
        {withCancel && cancelLabel != null ? (
          <button
            type="button"
            className="yp-popconfirm__btn"
            onClick={(e) => {
              onCancel?.(e)
              setVisible(false)
            }}
          >
            {cancelLabel}
          </button>
        ) : null}
        {okLabel != null ? (
          <button
            type="button"
            className={okBtnClass}
            onClick={(e) => {
              onConfirm?.(e)
              setVisible(false)
            }}
          >
            {okLabel}
          </button>
        ) : null}
      </div>
    </>
  )

  return (
    <Popover
      {...rest}
      ref={ref}
      className={popconfirmClassName(
        {
          theme,
          disabled,
          open: panelOpen,
        },
        className,
      )}
      style={style}
      placement={placement}
      trigger={trigger}
      open={panelOpen}
      disabled={disabled}
      showArrow={withArrow}
      offset={offset}
      width={width}
      destroyOnHide={destroy}
      popperClass={[
        popconfirmContentClassName(placement, popperClass || overlayClassName, theme),
        withArrow && 'yp-popconfirm__content--with-arrow',
      ]
        .filter(Boolean)
        .join(' ')}
      content={panel}
      onOpenChange={setVisible}
    >
      {children}
    </Popover>
  )
})

Popconfirm.displayName = 'YpPopconfirm'
export default Popconfirm
