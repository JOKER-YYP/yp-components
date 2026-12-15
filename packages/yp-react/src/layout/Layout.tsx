import {
  Children,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react'
import { layoutClassName, resolveLayoutHasSider, type LayoutBaseProps } from 'yp-shared'
import { LayoutHeader } from './LayoutHeader'
import { LayoutFooter } from './LayoutFooter'
import { LayoutContent } from './LayoutContent'
import { LayoutSider, LayoutAside } from './LayoutSider'

export interface LayoutProps extends LayoutBaseProps, Omit<HTMLAttributes<HTMLElement>, 'color'> {
  children?: ReactNode
}

function hasSiderChild(children: ReactNode): boolean {
  let found = false
  Children.forEach(children, (child) => {
    if (found || !isValidElement(child)) return
    const el = child as ReactElement
    const type = el.type as { displayName?: string }
    if (
      el.type === LayoutSider ||
      el.type === LayoutAside ||
      type.displayName === 'YpLayoutSider'
    ) {
      found = true
    }
  })
  return found
}

const LayoutInner = forwardRef<HTMLElement, LayoutProps>(function Layout(
  {
    direction,
    hasSider,
    position = 'static',
    siderPlacement = 'left',
    embedded,
    className,
    children,
    ...rest
  },
  ref,
) {
  const detected = hasSiderChild(children)
  const sider = resolveLayoutHasSider(
    { direction, hasSider, position, siderPlacement, embedded },
    detected,
  )
  return (
    <section
      {...rest}
      ref={ref}
      className={layoutClassName(
        { direction, hasSider: sider, position, siderPlacement, embedded },
        className,
      )}
    >
      {children}
    </section>
  )
})

LayoutInner.displayName = 'YpLayout'

export const Layout = Object.assign(LayoutInner, {
  Header: LayoutHeader,
  Footer: LayoutFooter,
  Content: LayoutContent,
  Sider: LayoutSider,
  Aside: LayoutAside,
})

export default Layout
