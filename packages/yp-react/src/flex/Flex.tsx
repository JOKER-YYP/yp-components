import {
  createElement,
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  flexClassName,
  flexInlineStyle,
  resolveFlexProps,
  type FlexBaseProps,
} from 'yp-shared'

export interface FlexProps extends FlexBaseProps, Omit<HTMLAttributes<HTMLElement>, 'color'> {
  children?: ReactNode
}

export const Flex = forwardRef<HTMLElement, FlexProps>(function Flex(
  {
    vertical,
    orientation,
    wrap,
    justify,
    align,
    gap,
    size,
    inline,
    reverse,
    flex,
    component,
    tag,
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const props: FlexBaseProps = {
    vertical,
    orientation,
    wrap,
    justify,
    align,
    gap,
    size,
    inline,
    reverse,
    flex,
    component,
    tag,
  }
  const resolved = resolveFlexProps(props)
  const Comp = resolved.tag

  return createElement(
    Comp,
    {
      ...rest,
      ref,
      className: flexClassName(props, className),
      style: { ...flexInlineStyle(props), ...(style as CSSProperties) },
    },
    children,
  )
})

Flex.displayName = 'YpFlex'

export default Flex
