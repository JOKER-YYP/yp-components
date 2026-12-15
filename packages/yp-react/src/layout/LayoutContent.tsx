import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { layoutContentClassName, type LayoutContentBaseProps } from 'yp-shared'

export interface LayoutContentProps
  extends LayoutContentBaseProps, Omit<HTMLAttributes<HTMLElement>, 'color'> {
  children?: ReactNode
}

export const LayoutContent = forwardRef<HTMLElement, LayoutContentProps>(function LayoutContent(
  { position = 'static', embedded, className, children, ...rest },
  ref,
) {
  const props: LayoutContentBaseProps = { position, embedded }
  return (
    <main {...rest} ref={ref} className={layoutContentClassName(props, className)}>
      {children}
    </main>
  )
})

LayoutContent.displayName = 'YpLayoutContent'
