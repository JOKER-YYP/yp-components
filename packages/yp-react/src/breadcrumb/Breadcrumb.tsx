import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  breadcrumbClassName,
  breadcrumbEllipsisClassName,
  breadcrumbItemClassName,
  breadcrumbSepClassName,
  buildBreadcrumbDisplayNodes,
  isBreadcrumbSvgIcon,
  resolveBreadcrumbItemHref,
  resolveBreadcrumbItemMaxWidth,
  resolveBreadcrumbItemTitle,
  resolveBreadcrumbItems,
  type BreadcrumbBaseProps,
  type BreadcrumbItemBase,
} from 'yp-shared'

export interface BreadcrumbProps
  extends BreadcrumbBaseProps,
    Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  children?: ReactNode
  separatorSlot?: ReactNode
  onItemClick?: (payload: {
    item: BreadcrumbItemBase
    index: number
    e: MouseEvent
  }) => void
  onClickItem?: (payload: {
    item: BreadcrumbItemBase
    index: number
    e: MouseEvent
  }) => void
}

function Icon({ icon }: { icon?: string }) {
  if (!icon) return null
  if (isBreadcrumbSvgIcon(icon)) {
    return (
      <span
        className="yp-breadcrumb__icon"
        dangerouslySetInnerHTML={{ __html: icon }}
      />
    )
  }
  return <span className="yp-breadcrumb__icon">{icon}</span>
}

function Sep({
  separator,
  separatorIcon,
  separatorSlot,
}: {
  separator?: string
  separatorIcon?: string
  separatorSlot?: ReactNode
}) {
  let content: ReactNode = separator ?? '/'
  if (separatorSlot != null) content = separatorSlot
  else if (separatorIcon) {
    content = isBreadcrumbSvgIcon(separatorIcon) ? (
      <span
        className="yp-breadcrumb__sep-icon"
        dangerouslySetInnerHTML={{ __html: separatorIcon }}
      />
    ) : (
      <span className="yp-breadcrumb__sep-icon">{separatorIcon}</span>
    )
  }
  return (
    <span className={breadcrumbSepClassName()} aria-hidden="true">
      {content}
    </span>
  )
}

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  function Breadcrumb(
    {
      items,
      options,
      separator = '/',
      separatorIcon,
      separatorSlot,
      maxItemWidth,
      maxItems,
      itemsBeforeCollapse = 1,
      itemsAfterCollapse = 1,
      className,
      style,
      children,
      onItemClick,
      onClickItem,
      ...rest
    },
    ref,
  ) {
    const [expanded, setExpanded] = useState(false)
    const resolvedItems = useMemo(
      () => resolveBreadcrumbItems({ items, options }),
      [items, options],
    )

    useEffect(() => {
      setExpanded(false)
    }, [maxItems, itemsBeforeCollapse, itemsAfterCollapse, resolvedItems])

    const displayNodes = useMemo(
      () =>
        buildBreadcrumbDisplayNodes(
          resolvedItems,
          maxItems,
          itemsBeforeCollapse,
          itemsAfterCollapse,
          expanded,
        ),
      [
        resolvedItems,
        maxItems,
        itemsBeforeCollapse,
        itemsAfterCollapse,
        expanded,
      ],
    )

    const handleClick = (
      item: BreadcrumbItemBase,
      index: number,
      e: MouseEvent,
    ) => {
      if (item.disabled) {
        e.preventDefault()
        return
      }
      item.onClick?.(e as unknown as globalThis.MouseEvent)
      const payload = { item, index, e }
      onItemClick?.(payload)
      onClickItem?.(payload)
    }

    return (
      <nav
        {...rest}
        ref={ref}
        className={breadcrumbClassName(className)}
        style={style}
        aria-label="Breadcrumb"
      >
        {resolvedItems.length
          ? displayNodes.map((node, i) => {
              if (node.kind === 'ellipsis') {
                const title = (node.hiddenItems ?? [])
                  .map((it) => resolveBreadcrumbItemTitle(it))
                  .filter(Boolean)
                  .join(' / ')
                return (
                  <span
                    key={`ellipsis-${i}`}
                    className={breadcrumbItemClassName(false, false, true)}
                  >
                    <button
                      type="button"
                      className={breadcrumbEllipsisClassName()}
                      title={title}
                      aria-label="展开被省略的面包屑"
                      onClick={() => setExpanded(true)}
                    >
                      ···
                    </button>
                    {i < displayNodes.length - 1 ? (
                      <Sep
                        separator={separator}
                        separatorIcon={separatorIcon}
                        separatorSlot={separatorSlot}
                      />
                    ) : null}
                  </span>
                )
              }

              const item = node.item!
              const href = resolveBreadcrumbItemHref(item)
              const isLink = !node.isLast && !item.disabled && Boolean(href)
              const maxWidth = resolveBreadcrumbItemMaxWidth(
                item,
                maxItemWidth,
              )
              const linkStyle: CSSProperties | undefined = maxWidth
                ? { maxWidth }
                : undefined
              const title = resolveBreadcrumbItemTitle(item)

              const inner = (
                <>
                  <Icon icon={item.icon} />
                  <span className="yp-breadcrumb__text">{title}</span>
                </>
              )

              return (
                <span
                  key={item.key ?? `item-${node.index}`}
                  className={breadcrumbItemClassName(
                    node.isLast,
                    item.disabled,
                    isLink,
                  )}
                >
                  {isLink ? (
                    <a
                      className="yp-breadcrumb__link"
                      href={href}
                      target={item.target}
                      style={linkStyle}
                      title={title}
                      onClick={(e) => handleClick(item, node.index, e)}
                    >
                      {inner}
                    </a>
                  ) : (
                    <span
                      className={`yp-breadcrumb__link${
                        item.disabled ? ' yp-breadcrumb__link--disabled' : ''
                      }${node.isLast ? ' yp-breadcrumb__link--current' : ''}`}
                      style={linkStyle}
                      title={title}
                      aria-current={node.isLast ? 'page' : undefined}
                      onClick={(e) => handleClick(item, node.index, e)}
                    >
                      {inner}
                    </span>
                  )}
                  {!node.isLast ? (
                    <Sep
                      separator={separator}
                      separatorIcon={separatorIcon}
                      separatorSlot={separatorSlot}
                    />
                  ) : null}
                </span>
              )
            })
          : children}
      </nav>
    )
  },
)

Breadcrumb.displayName = 'YpBreadcrumb'
export default Breadcrumb
