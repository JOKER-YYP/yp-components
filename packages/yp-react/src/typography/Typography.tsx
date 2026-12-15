import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { Title } from './Title'
import { Text } from './Text'
import { Paragraph } from './Paragraph'
import { Link } from './Link'

export interface TypographyProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
}

const TypographyRoot = forwardRef<HTMLDivElement, TypographyProps>(function Typography(
  { className, children, ...rest },
  ref,
) {
  return (
    <div {...rest} ref={ref} className={['yp-typography-root', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
})

TypographyRoot.displayName = 'YpTypography'

export const Typography = Object.assign(TypographyRoot, {
  Title,
  Text,
  Paragraph,
  Link,
})
