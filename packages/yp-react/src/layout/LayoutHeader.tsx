import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import {
  layoutHeaderClassName,
  layoutHeaderInlineStyle,
  type LayoutHeaderBaseProps,
} from 'yp-shared'

export interface LayoutHeaderProps
  extends LayoutHeaderBaseProps, Omit<HTMLAttributes<HTMLElement>, 'color'> {
  children?: ReactNode
}

export const LayoutHeader = forwardRef<HTMLElement, LayoutHeaderProps>(function LayoutHeader(
  { height, bordered, inverted, position = 'static', className, style, children, ...rest },
  ref,
) {
  const props: LayoutHeaderBaseProps = { height, bordered, inverted, position }
  return (
    <header
      {...rest}
      ref={ref}
      className={layoutHeaderClassName(props, className)}
      style={{ ...layoutHeaderInlineStyle(props), ...(style as CSSProperties) }}
    >
      {children}
    </header>
  )
})

LayoutHeader.displayName = 'YpLayoutHeader'
