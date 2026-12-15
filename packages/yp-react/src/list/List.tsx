import {
  Children,
  createContext,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  listClassName,
  resolveListData,
  resolveListEmptyText,
  resolveListItemActions,
  resolveListItemAvatar,
  resolveListItemKey,
  resolveListLayout,
  resolveListLoading,
  resolveListLoadMore,
  resolveListSplit,
  type ListBaseProps,
  type ListItemBase,
} from 'yp-shared'
import { Avatar } from '../avatar'

type ListCtx = { layout: 'horizontal' | 'vertical' }
const ListContext = createContext<ListCtx>({ layout: 'horizontal' })

export interface ListItemMetaProps {
  title?: ReactNode
  description?: ReactNode
  avatar?: ReactNode
  image?: string
  className?: string
}

export function ListItemMeta({
  title,
  description,
  avatar,
  image,
  className,
}: ListItemMetaProps) {
  const avatarNode =
    avatar ??
    (image ? <Avatar src={image} size="sm" /> : null)
  return (
    <div className={['yp-list__meta', className].filter(Boolean).join(' ')}>
      {avatarNode ? <div className="yp-list__meta-avatar">{avatarNode}</div> : null}
      <div className="yp-list__meta-content">
        {title != null ? <div className="yp-list__meta-title">{title}</div> : null}
        {description != null ? (
          <div className="yp-list__meta-desc">{description}</div>
        ) : null}
      </div>
    </div>
  )
}
ListItemMeta.displayName = 'YpListItemMeta'

export interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
  action?: string
  actions?: ReactNode
  extra?: ReactNode
  clickable?: boolean
  children?: ReactNode
}

export function ListItem({
  action,
  actions,
  extra,
  clickable,
  className,
  children,
  ...rest
}: ListItemProps) {
  const actionNodes = Array.isArray(actions)
    ? actions
    : actions != null
      ? [actions]
      : action
        ? [action]
        : []
  return (
    <li
      {...rest}
      className={[
        'yp-list__item',
        clickable && 'yp-list__item--clickable',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="yp-list__item-main">{children}</div>
      {actionNodes.length ? (
        <div className="yp-list__actions" onClick={(e) => e.stopPropagation()}>
          {actionNodes.map((act, i) => (
            <span key={i} className="yp-list__action">
              {act}
            </span>
          ))}
        </div>
      ) : null}
      {extra != null ? (
        <div className="yp-list__extra" onClick={(e) => e.stopPropagation()}>
          {extra}
        </div>
      ) : null}
    </li>
  )
}
ListItem.displayName = 'YpListItem'

export interface ListProps
  extends Omit<ListBaseProps, 'header' | 'footer' | 'empty' | 'emptyText'>,
    HTMLAttributes<HTMLDivElement> {
  header?: ReactNode
  footer?: ReactNode
  empty?: ReactNode
  emptyText?: string
  loadMore?: ReactNode
  renderItem?: (item: ListItemBase, index: number) => ReactNode
  children?: ReactNode
  onLoadMore?: () => void
  onItemClick?: (payload: {
    item: ListItemBase
    index: number
    e: React.MouseEvent
  }) => void
}

export const List = forwardRef<HTMLDivElement, ListProps>(function List(
  {
    dataSource,
    items,
    bordered,
    size,
    split,
    showDivider,
    stripe,
    layout,
    itemLayout,
    hoverable,
    clickable,
    header,
    footer,
    loading,
    asyncLoading,
    empty,
    emptyText,
    rowKey,
    loadMore,
    renderItem,
    children,
    className,
    onLoadMore,
    onItemClick,
    ...rest
  },
  ref,
) {
  const propsBag = {
    dataSource,
    items,
    split,
    showDivider,
    layout,
    itemLayout,
    loading,
    asyncLoading,
    empty: typeof empty === 'string' ? empty : undefined,
    emptyText,
  }
  const data = resolveListData(propsBag)
  const splitResolved = resolveListSplit(propsBag)
  const layoutResolved = resolveListLayout(propsBag)
  const isLoading = resolveListLoading(propsBag)
  const showLoadMore = resolveListLoadMore(propsBag)
  const emptyLabel = resolveListEmptyText(propsBag)
  const hasChildItems = Children.toArray(children).some(
    (c) => isValidElement(c) && (c.type === ListItem || (c.type as { displayName?: string })?.displayName === 'YpListItem'),
  )

  return (
    <ListContext.Provider value={{ layout: layoutResolved }}>
      <div
        {...rest}
        ref={ref}
        className={listClassName(
          {
            bordered,
            size,
            split: splitResolved,
            stripe,
            layout: layoutResolved,
            hoverable,
            clickable,
            loading: isLoading,
          },
          className,
        )}
      >
        {header != null ? <div className="yp-list__header">{header}</div> : null}
        {isLoading ? (
          <div className="yp-list__loading">加载中…</div>
        ) : (
          <ul className="yp-list__body">
            {hasChildItems
              ? children
              : data.length
                ? data.map((item, i) =>
                    renderItem ? (
                      <li key={resolveListItemKey(item, i, rowKey)}>
                        {renderItem(item, i)}
                      </li>
                    ) : (
                      <ListItem
                        key={resolveListItemKey(item, i, rowKey)}
                        actions={resolveListItemActions(item)}
                        extra={item.extra}
                        clickable={clickable}
                        onClick={(e) => onItemClick?.({ item, index: i, e })}
                      >
                        <ListItemMeta
                          title={item.title}
                          description={item.description}
                          image={resolveListItemAvatar(item)}
                          avatar={
                            resolveListItemAvatar(item) ? (
                              <Avatar
                                src={resolveListItemAvatar(item)}
                                size="sm"
                              />
                            ) : undefined
                          }
                        />
                      </ListItem>
                    ),
                  )
                : (
                    <li className="yp-list__empty">{empty ?? emptyLabel}</li>
                  )}
            {!hasChildItems && !data.length ? null : null}
          </ul>
        )}
        {showLoadMore || loadMore ? (
          <div className="yp-list__load-more">
            {loadMore ?? (
              <button
                type="button"
                className="yp-list__load-more-btn"
                onClick={() => onLoadMore?.()}
              >
                点击加载更多
              </button>
            )}
          </div>
        ) : null}
        {footer != null ? <div className="yp-list__footer">{footer}</div> : null}
        {!hasChildItems ? null : null}
      </div>
    </ListContext.Provider>
  )
})

List.displayName = 'YpList'

const ListItemWithMeta = Object.assign(ListItem, { Meta: ListItemMeta })
Object.assign(List, { Item: ListItemWithMeta })

export default List
