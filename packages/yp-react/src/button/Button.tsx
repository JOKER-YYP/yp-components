import {
  forwardRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  buttonClassName,
  buttonInlineStyle,
  mergeButtonWithGroup,
  resolveButtonProps,
  resolveConfigSize,
  type ButtonBaseProps,
  type ButtonSize,
} from 'yp-shared'
import { useButtonGroup } from '../button-group/context'
import { ButtonGroup } from '../button-group'
import { useFormContext, useFormItemContext } from '../form/context'
import { useConfig } from '../config-provider/useConfig'

export interface ButtonProps
  extends ButtonBaseProps, Omit<ButtonHTMLAttributes<HTMLElement>, 'type' | 'color'> {
  htmlType?: ButtonBaseProps['htmlType']
  icon?: ReactNode
  suffix?: ReactNode
  loadingIcon?: ReactNode
  children?: ReactNode
}

const ButtonInner = forwardRef<HTMLElement, ButtonProps>(function Button(
  {
    theme,
    type,
    variant,
    color,
    danger,
    shape,
    round,
    circle,
    size,
    disabled = false,
    loading = false,
    block = false,
    ghost = false,
    plain,
    text,
    link,
    dashed,
    bg,
    secondary,
    quaternary,
    strong,
    bordered = true,
    iconPlacement = 'left',
    autoInsertSpace,
    focusable = true,
    keyboard = true,
    autofocus,
    tag,
    href,
    target,
    nativeType,
    htmlType,
    attrType,
    icon,
    suffix,
    loadingIcon,
    className,
    style,
    children,
    onClick,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const group = useButtonGroup()
  const form = useFormContext()
  const formItem = useFormItemContext()
  const config = useConfig()
  const mergedSize = (size ??
    formItem?.size ??
    form?.size ??
    resolveConfigSize(config)) as
    | ButtonSize
    | 'small'
    | 'medium'
    | 'large'
    | undefined
  const mergedDisabled = Boolean(
    disabled || form?.disabled || config.componentDisabled,
  )
  const merged = mergeButtonWithGroup(
    {
      theme,
      type,
      variant,
      color,
      danger,
      shape,
      round,
      circle,
      size: mergedSize,
      disabled: mergedDisabled,
      loading,
      block,
      ghost,
      plain,
      text,
      link,
      dashed,
      bg,
      secondary,
      quaternary,
      strong,
      bordered,
      iconPlacement,
      autoInsertSpace,
      focusable,
      keyboard,
      autofocus,
      tag,
      href,
      target,
      nativeType,
      htmlType,
      attrType,
    },
    group,
  )

  const resolved = resolveButtonProps(merged)

  const Comp = resolved.tag
  const customStyle = buttonInlineStyle(color)

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (mergedDisabled || loading) {
      event.preventDefault()
      return
    }
    onClick?.(event as MouseEvent<HTMLButtonElement>)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event as KeyboardEvent<HTMLButtonElement>)
    if (!keyboard || mergedDisabled || loading || Comp === 'button') return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      event.currentTarget.click()
    }
  }

  return (
    <Comp
      {...(rest as object)}
      ref={ref as never}
      className={buttonClassName(merged, className)}
      style={{ ...(customStyle as CSSProperties), ...(style as CSSProperties) }}
      type={Comp === 'button' ? resolved.nativeType : undefined}
      disabled={Comp === 'button' ? mergedDisabled || loading : undefined}
      href={Comp === 'a' ? href : undefined}
      target={Comp === 'a' ? target : undefined}
      autoFocus={autofocus}
      tabIndex={!focusable || mergedDisabled || loading ? -1 : 0}
      role="button"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {loading ? (
        <span className="yp-btn__loading" aria-hidden="true">
          {loadingIcon}
        </span>
      ) : null}
      {!loading && icon ? <span className="yp-btn__icon">{icon}</span> : null}
      {children != null && children !== false ? (
        <span className="yp-btn__content">{children}</span>
      ) : null}
      {suffix ? <span className="yp-btn__suffix">{suffix}</span> : null}
    </Comp>
  )
})

ButtonInner.displayName = 'YpButton'

export const Button = Object.assign(ButtonInner, { Group: ButtonGroup })

export default Button
