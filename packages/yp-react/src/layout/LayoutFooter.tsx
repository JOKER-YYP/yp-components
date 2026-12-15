import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import {
  layoutFooterClassName,
  layoutFooterInlineStyle,
  type LayoutFooterBaseProps,
} from 'yp-shared'

export interface LayoutFooterProps
  extends LayoutFooterBaseProps, Omit<HTMLAttributes<HTMLElement>, 'color'> {
  children?: ReactNode
}

export const LayoutFooter = forwardRef<HTMLElement, LayoutFooterProps>(function LayoutFooter(
  { height, bordered, inverted, position = 'static', className, style, children, ...rest },
  ref,
) {
  const props: LayoutFooterBaseProps = { height, bordered, inverted, position }
  return (
    <footer
      {...rest}
      ref={ref}
      className={layoutFooterClassName(props, className)}
      style={{ ...layoutFooterInlineStyle(props), ...(style as CSSProperties) }}
    >
      {children}
    </footer>
  )
})

LayoutFooter.displayName = 'YpLayoutFooter'
