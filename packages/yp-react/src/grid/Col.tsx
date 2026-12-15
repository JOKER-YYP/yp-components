import {
  createElement,
  forwardRef,
  useContext,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { colClassName, colInlineStyle, type ColBaseProps } from 'yp-shared'
import { RowGutterContext } from '../constants'

export interface ColProps extends ColBaseProps, Omit<HTMLAttributes<HTMLElement>, 'color'> {
  children?: ReactNode
}

export const Col = forwardRef<HTMLElement, ColProps>(function Col(
  {
    span,
    offset,
    push,
    pull,
    order,
    flex,
    xs,
    sm,
    md,
    lg,
    xl,
    xxl,
    tag = 'div',
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const props: ColBaseProps = {
    span,
    offset,
    push,
    pull,
    order,
    flex,
    xs,
    sm,
    md,
    lg,
    xl,
    xxl,
    tag,
  }
  const gutterX = useContext(RowGutterContext)

  return createElement(
    tag || 'div',
    {
      ...rest,
      ref,
      className: colClassName(props, className),
      style: { ...colInlineStyle(props, gutterX), ...(style as CSSProperties) },
    },
    children,
  )
})

Col.displayName = 'YpCol'
export default Col
