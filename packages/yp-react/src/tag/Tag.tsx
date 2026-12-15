import {
  forwardRef,
  useState,
  type AnchorHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  resolveTagTitle,
  tagClassName,
  tagInlineStyle,
  type TagBaseProps,
} from 'yp-shared'

export interface TagProps
  extends TagBaseProps,
    Omit<HTMLAttributes<HTMLElement>, 'color' | 'title' | 'onChange'> {
  children?: ReactNode
  icon?: ReactNode
  closeIcon?: ReactNode
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void
  onCheckedChange?: (checked: boolean) => void
}

export const Tag = forwardRef<HTMLElement, TagProps>(function Tag(
  {
    theme,
    type,
    variant,
    effect,
    size,
    closable,
    disabled,
    round,
    shape,
    bordered,
    hit,
    strong,
    checkable,
    checked,
    defaultChecked = false,
    color,
    maxWidth,
    content,
    title,
    href,
    target,
    className,
    style,
    children,
    icon,
    closeIcon,
    onClose,
    onClick,
    onCheckedChange,
    ...rest
  },
  ref,
) {
  const [innerChecked, setInnerChecked] = useState(checked ?? defaultChecked)
  const mergedChecked = checkable ? (checked ?? innerChecked) : checked
  const props: TagBaseProps = {
    theme,
    type,
    variant,
    effect,
    size,
    closable,
    disabled,
    round,
    shape,
    bordered,
    hit,
    strong,
    checkable,
    checked: mergedChecked,
    color,
    maxWidth,
    content,
    title,
    href,
    target,
  }

  const nativeTitle = resolveTagTitle(props, typeof children === 'string' ? children : content)
  const mergedStyle = { ...tagInlineStyle(props), ...(style as CSSProperties) } as CSSProperties
  const classNames = tagClassName(props, className)
  const body = (
    <>
      {icon ? <span className="yp-tag__icon">{icon}</span> : null}
      <span className="yp-tag__text">{children ?? content}</span>
      {closable ? (
        <button
          type="button"
          className="yp-tag__close"
          disabled={disabled}
          aria-label="Close"
          onClick={(e) => {
            e.stopPropagation()
            if (!disabled) onClose?.(e)
          }}
        >
          {closeIcon ?? '×'}
        </button>
      ) : null}
    </>
  )

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    if (disabled) return
    onClick?.(e)
    if (!checkable) return
    const next = !mergedChecked
    if (checked == null) setInnerChecked(next)
    onCheckedChange?.(next)
  }

  if (href) {
    return (
      <a
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={disabled ? undefined : href}
        target={target}
        title={nativeTitle}
        className={classNames}
        style={mergedStyle}
        onClick={handleClick}
      >
        {body}
      </a>
    )
  }

  return (
    <span
      {...rest}
      ref={ref as React.Ref<HTMLSpanElement>}
      title={nativeTitle}
      className={classNames}
      style={mergedStyle}
      onClick={handleClick}
    >
      {body}
    </span>
  )
})

Tag.displayName = 'YpTag'

export interface CheckableTagProps extends Omit<TagProps, 'checkable' | 'closable' | 'checked'> {
  checked: boolean
  onChange?: (checked: boolean) => void
}

export const CheckableTag = forwardRef<HTMLElement, CheckableTagProps>(function CheckableTag(
  { checked, onChange, onCheckedChange, ...rest },
  ref,
) {
  return (
    <Tag
      {...rest}
      ref={ref}
      checkable
      checked={checked}
      onCheckedChange={(v) => {
        onChange?.(v)
        onCheckedChange?.(v)
      }}
    />
  )
})

CheckableTag.displayName = 'YpCheckableTag'

export const TagWithCheckable = Object.assign(Tag, { CheckableTag })
export default TagWithCheckable
