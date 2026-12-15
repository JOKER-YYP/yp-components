import {
  Children,
  forwardRef,
  isValidElement,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  containerAsideClassName,
  containerAsideInlineStyle,
  containerClassName,
  containerFooterClassName,
  containerFooterInlineStyle,
  containerHeaderClassName,
  containerHeaderInlineStyle,
  containerInlineStyle,
  containerMainClassName,
  resolveContainerDirection,
  resolveContainerHasSider,
  shouldShowContainerAsideTrigger,
  type ContainerAsideBaseProps,
  type ContainerBaseProps,
  type ContainerFooterBaseProps,
  type ContainerHeaderBaseProps,
  type ContainerMainBaseProps,
} from 'yp-shared'

export interface ContainerProps
  extends ContainerBaseProps,
    HTMLAttributes<HTMLElement> {
  children?: ReactNode
}

function childTypeName(node: ReactNode): string {
  if (!isValidElement(node)) return ''
  const t = node.type as { displayName?: string; name?: string } | string
  if (typeof t === 'string') return t
  return t.displayName || t.name || ''
}

export const Container = forwardRef<HTMLElement, ContainerProps>(
  function Container(
    {
      direction,
      hasSider,
      position,
      siderPlacement,
      embedded = false,
      bordered = false,
      maxWidth,
      tag = 'section',
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) {
    const detected = useMemo(() => {
      let headerOrFooter = false
      let sider = false
      Children.forEach(children, (child) => {
        const name = childTypeName(child)
        if (
          name.includes('Header') ||
          name.includes('Footer') ||
          name === 'YpContainerHeader' ||
          name === 'YpContainerFooter'
        ) {
          headerOrFooter = true
        }
        if (
          name.includes('Aside') ||
          name.includes('Sider') ||
          name === 'YpContainerAside'
        ) {
          sider = true
        }
      })
      return { headerOrFooter, sider }
    }, [children])

    const props = {
      direction,
      hasSider,
      position,
      siderPlacement,
      embedded,
      bordered,
      maxWidth,
    }
    const dir = resolveContainerDirection(props, detected)
    const sider = resolveContainerHasSider(props, detected.sider)
    const Tag = tag as keyof HTMLElementTagNameMap

    return (
      <Tag
        {...(rest as HTMLAttributes<HTMLElement>)}
        ref={ref as never}
        className={containerClassName(props, { direction: dir, hasSider: sider }, className)}
        style={{ ...containerInlineStyle(props), ...style } as CSSProperties}
      >
        {children}
      </Tag>
    )
  },
)
Container.displayName = 'YpContainer'

export interface ContainerHeaderProps
  extends ContainerHeaderBaseProps,
    HTMLAttributes<HTMLElement> {
  children?: ReactNode
}

export const ContainerHeader = forwardRef<HTMLElement, ContainerHeaderProps>(
  function ContainerHeader(
    {
      height = '60px',
      bordered = false,
      inverted = false,
      position = 'static',
      tag = 'header',
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) {
    const props = { height, bordered, inverted, position }
    const Tag = tag as keyof HTMLElementTagNameMap
    return (
      <Tag
        {...(rest as HTMLAttributes<HTMLElement>)}
        ref={ref as never}
        className={containerHeaderClassName(props, className)}
        style={
          {
            ...containerHeaderInlineStyle(props),
            ...style,
          } as CSSProperties
        }
      >
        {children}
      </Tag>
    )
  },
)
ContainerHeader.displayName = 'YpContainerHeader'

export interface ContainerFooterProps
  extends ContainerFooterBaseProps,
    HTMLAttributes<HTMLElement> {
  children?: ReactNode
}

export const ContainerFooter = forwardRef<HTMLElement, ContainerFooterProps>(
  function ContainerFooter(
    {
      height = '60px',
      bordered = false,
      inverted = false,
      position = 'static',
      tag = 'footer',
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) {
    const props = { height, bordered, inverted, position }
    const Tag = tag as keyof HTMLElementTagNameMap
    return (
      <Tag
        {...(rest as HTMLAttributes<HTMLElement>)}
        ref={ref as never}
        className={containerFooterClassName(props, className)}
        style={
          {
            ...containerFooterInlineStyle(props),
            ...style,
          } as CSSProperties
        }
      >
        {children}
      </Tag>
    )
  },
)
ContainerFooter.displayName = 'YpContainerFooter'

export interface ContainerMainProps
  extends ContainerMainBaseProps,
    HTMLAttributes<HTMLElement> {
  children?: ReactNode
}

export const ContainerMain = forwardRef<HTMLElement, ContainerMainProps>(
  function ContainerMain(
    {
      position = 'static',
      embedded = false,
      tag = 'main',
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) {
    const Tag = tag as keyof HTMLElementTagNameMap
    return (
      <Tag
        {...(rest as HTMLAttributes<HTMLElement>)}
        ref={ref as never}
        className={containerMainClassName({ position, embedded }, className)}
        style={style}
      >
        {children}
      </Tag>
    )
  },
)
ContainerMain.displayName = 'YpContainerMain'
export const ContainerContent = ContainerMain

export interface ContainerAsideProps
  extends ContainerAsideBaseProps,
    Omit<HTMLAttributes<HTMLElement>, 'onCollapse'> {
  children?: ReactNode
  trigger?: ReactNode
  onCollapse?: (collapsed: boolean) => void
  onCollapsedChange?: (collapsed: boolean) => void
}

export const ContainerAside = forwardRef<HTMLElement, ContainerAsideProps>(
  function ContainerAside(
    {
      width = '300px',
      collapsed,
      collapsedWidth = 64,
      collapsible = false,
      defaultCollapsed = false,
      theme = 'light',
      bordered = false,
      inverted = false,
      showTrigger,
      tag = 'aside',
      className,
      style,
      children,
      trigger,
      onCollapse,
      onCollapsedChange,
      ...rest
    },
    ref,
  ) {
    const [uncontrolled, setUncontrolled] = useState(defaultCollapsed)
    const controlled = collapsed !== undefined
    const collapsedInner = controlled ? !!collapsed : uncontrolled
    const props = {
      width,
      collapsed,
      collapsedWidth,
      collapsible,
      defaultCollapsed,
      theme,
      bordered,
      inverted,
      showTrigger,
    }
    const Tag = tag as keyof HTMLElementTagNameMap

    const toggle = () => {
      const next = !collapsedInner
      if (!controlled) setUncontrolled(next)
      onCollapsedChange?.(next)
      onCollapse?.(next)
    }

    return (
      <Tag
        {...(rest as HTMLAttributes<HTMLElement>)}
        ref={ref as never}
        className={containerAsideClassName(props, collapsedInner, className)}
        style={
          {
            ...containerAsideInlineStyle(props, collapsedInner),
            ...style,
          } as CSSProperties
        }
      >
        <div className="yp-container__aside-body">{children}</div>
        {shouldShowContainerAsideTrigger(props) ? (
          <button
            type="button"
            className="yp-container__aside-trigger"
            aria-expanded={!collapsedInner}
            onClick={toggle}
          >
            {trigger ?? (collapsedInner ? '»' : '«')}
          </button>
        ) : null}
      </Tag>
    )
  },
)
ContainerAside.displayName = 'YpContainerAside'
export const ContainerSider = ContainerAside

export default Container
