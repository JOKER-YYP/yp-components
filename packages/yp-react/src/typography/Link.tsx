import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { linkClassName, type LinkBaseProps } from 'yp-shared'

export interface LinkProps
  extends LinkBaseProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'type'> {
  children?: ReactNode
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, target, type, theme, disabled, underline, hoverable, content, className, children, onClick, ...rest },
  ref,
) {
  return (
    <a
      {...rest}
      ref={ref}
      href={disabled ? undefined : href}
      target={target}
      className={linkClassName({ href, target, type, theme, disabled, underline, hoverable, content }, className)}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault()
          return
        }
        onClick?.(e)
      }}
    >
      {children ?? content}
    </a>
  )
})

Link.displayName = 'YpLink'
