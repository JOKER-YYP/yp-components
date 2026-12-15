import {
  forwardRef,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  alertClassName,
  alertIconSvg,
  resolveAlertBordered,
  resolveAlertClassName,
  resolveAlertCloseText,
  resolveAlertClosable,
  resolveAlertDescription,
  resolveAlertEffect,
  resolveAlertIcon,
  resolveAlertShowIcon,
  resolveAlertTitle,
  resolveAlertType,
  resolveAlertVariant,
  type AlertBaseProps,
  type AlertEffect,
  type AlertVariant,
} from 'yp-shared'

export interface AlertProps
  extends Omit<AlertBaseProps, 'icon' | 'title' | 'description' | 'message' | 'closeBtn'>,
    Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  children?: ReactNode
  title?: ReactNode
  message?: ReactNode
  description?: ReactNode
  content?: string
  closeBtn?: boolean | string | ReactNode
  icon?: boolean | ReactNode
  effect?: AlertEffect
  variant?: AlertVariant
  action?: ReactNode
  operation?: ReactNode
  onClose?: () => void
  onClosed?: () => void
  afterClose?: () => void
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
  const {
    type,
    theme,
    status,
    title,
    message,
    description,
    content,
    closable,
    showClose,
    closeBtn,
    closeText,
    showIcon,
    icon,
    banner,
    center,
    effect,
    variant,
    bordered,
    className,
    customClass,
    style,
    children,
    action,
    operation,
    onClose,
    onClosed,
    afterClose,
    ...rest
  } = props

  const [closed, setClosed] = useState(false)
  const [leaving, setLeaving] = useState(false)

  const alertType = resolveAlertType({ type, theme, status })
  const titleText = resolveAlertTitle({
    title: typeof title === 'string' ? title : undefined,
    message: typeof message === 'string' ? message : undefined,
  })
  const descriptionText = resolveAlertDescription({
    description: typeof description === 'string' ? description : undefined,
    content,
    message: typeof message === 'string' ? message : undefined,
    title: typeof title === 'string' ? title : undefined,
  })
  // Prefer explicit title；Ant message 在无 title 时可作标题
  const resolvedTitle =
    title != null
      ? title
      : typeof message === 'string' || message == null
        ? titleText || undefined
        : message
  const resolvedDescription =
    children ??
    description ??
    (typeof content === 'string' ? content : undefined) ??
    (descriptionText || undefined)

  const isClosable = resolveAlertClosable({
    closable,
    showClose,
    closeBtn: typeof closeBtn === 'boolean' || typeof closeBtn === 'string' ? closeBtn : closeBtn != null,
  })
  const closeLabel = resolveAlertCloseText({
    closeText,
    closeBtn: typeof closeBtn === 'string' ? closeBtn : undefined,
  })
  const showIconFlag = resolveAlertShowIcon({ showIcon, icon, banner })
  const iconState = resolveAlertIcon({ showIcon, icon, banner })
  const resolvedEffect = resolveAlertEffect({ effect, variant })
  const resolvedVariant = resolveAlertVariant({ effect, variant })
  const resolvedBordered = resolveAlertBordered({
    bordered,
    banner,
    effect,
    variant,
  })
  const extraClass = resolveAlertClassName({ className, customClass })

  const defaultSvg = useMemo(() => alertIconSvg(alertType), [alertType])

  if (closed && !leaving) return null

  const handleClose = () => {
    setLeaving(true)
    onClose?.()
    window.setTimeout(() => {
      setClosed(true)
      setLeaving(false)
      onClosed?.()
      afterClose?.()
    }, 200)
  }

  const actionNode = action ?? operation

  return (
    <div
      {...rest}
      ref={ref}
      role="alert"
      className={alertClassName(
        {
          type: alertType,
          banner,
          showIcon: showIconFlag,
          center,
          effect: resolvedEffect,
          variant: resolvedVariant,
          bordered: resolvedBordered,
          closable: isClosable,
        },
        `${extraClass}${leaving ? ' yp-alert-fade-leave-to' : ''}`.trim(),
      )}
      style={{
        ...style,
        ...(leaving
          ? { opacity: 0, transform: 'translateY(-4px)', transition: 'opacity .2s ease, transform .2s ease' }
          : undefined),
      }}
    >
      {iconState.mode !== 'none' ? (
        <span className="yp-alert__icon" aria-hidden>
          {iconState.mode === 'default' ? (
            <span
              className="yp-alert__svg-wrap"
              dangerouslySetInnerHTML={{ __html: defaultSvg }}
            />
          ) : typeof icon === 'string' ? (
            icon
          ) : (
            icon
          )}
        </span>
      ) : null}
      <div className="yp-alert__body">
        {resolvedTitle ? <div className="yp-alert__title">{resolvedTitle}</div> : null}
        {resolvedDescription ? (
          <div className="yp-alert__description">{resolvedDescription}</div>
        ) : null}
      </div>
      {actionNode ? <div className="yp-alert__action">{actionNode}</div> : null}
      {isClosable ? (
        <button
          type="button"
          className="yp-alert__close"
          aria-label={closeLabel || 'Close'}
          onClick={handleClose}
        >
          {closeLabel ? (
            <span className="yp-alert__close-text">{closeLabel}</span>
          ) : typeof closeBtn === 'object' && closeBtn !== null && typeof closeBtn !== 'boolean' ? (
            closeBtn
          ) : (
            '×'
          )}
        </button>
      ) : null}
    </div>
  )
})

Alert.displayName = 'YpAlert'
export default Alert
