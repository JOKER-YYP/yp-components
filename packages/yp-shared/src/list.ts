import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * List 能力并集（视觉主对齐 TDesign）
 * - TD：header/footer / split / stripe / size / layout / asyncLoading / load-more / ListItem(action) / image·title·description
 * - Ant：bordered / split / size / itemLayout / loading / loadMore / dataSource / List.Item(actions,extra) / Meta(avatar)
 * - Naive：bordered / show-divider / size / hoverable / header·footer slot
 * - EP：无独立 List；无限滚动思路参考触底 load-more
 */

export type ListSize = ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default'
export type ListLayout = 'horizontal' | 'vertical'
export type ListAsyncLoading = boolean | 'loading' | 'load-more' | string

export interface ListItemBase {
  key?: string | number
  title?: string
  description?: string
  /** Ant Meta avatar；TD 倾向 image */
  avatar?: string
  image?: string
  /** TD action；Ant actions */
  action?: string
  actions?: string[]
  extra?: string
  [key: string]: unknown
}

export interface ListBaseProps {
  dataSource?: ListItemBase[]
  items?: ListItemBase[]
  bordered?: boolean
  size?: ListSize
  /** 分割线；默认 true（Ant/Naive）；TD 默认 false */
  split?: boolean
  /** Naive show-divider 别名 */
  showDivider?: boolean
  /** TD stripe */
  stripe?: boolean
  /** TD layout；Ant itemLayout */
  layout?: ListLayout
  itemLayout?: ListLayout
  /** Naive */
  hoverable?: boolean
  clickable?: boolean
  header?: string
  footer?: string
  /** Ant loading；TD asyncLoading=true/'loading' */
  loading?: boolean
  asyncLoading?: ListAsyncLoading
  /** 空态文案 */
  empty?: string
  emptyText?: string
  /** 自定义行 key 字段名 */
  rowKey?: string
}

export function resolveListData(props: Partial<ListBaseProps>): ListItemBase[] {
  return props.dataSource ?? props.items ?? []
}

export function resolveListSplit(
  props: Pick<ListBaseProps, 'split' | 'showDivider'>,
): boolean {
  if (props.split != null) return Boolean(props.split)
  if (props.showDivider != null) return Boolean(props.showDivider)
  return true
}

export function resolveListLayout(
  props: Pick<ListBaseProps, 'layout' | 'itemLayout'>,
): ListLayout {
  if (props.layout === 'vertical' || props.layout === 'horizontal') {
    return props.layout
  }
  if (props.itemLayout === 'vertical' || props.itemLayout === 'horizontal') {
    return props.itemLayout
  }
  return 'horizontal'
}

export function resolveListLoading(
  props: Pick<ListBaseProps, 'loading' | 'asyncLoading'>,
): boolean {
  if (props.loading) return true
  const a = props.asyncLoading
  return a === true || a === 'loading'
}

export function resolveListLoadMore(
  props: Pick<ListBaseProps, 'asyncLoading'>,
): boolean {
  return props.asyncLoading === 'load-more'
}

export function resolveListEmptyText(
  props: Pick<ListBaseProps, 'empty' | 'emptyText'>,
): string {
  return props.empty ?? props.emptyText ?? '暂无数据'
}

export function resolveListItemKey(
  item: ListItemBase,
  index: number,
  rowKey?: string,
): string | number {
  if (rowKey && item[rowKey] != null) return item[rowKey] as string | number
  if (item.key != null) return item.key
  return index
}

export function resolveListItemAvatar(
  item: Pick<ListItemBase, 'avatar' | 'image'>,
): string | undefined {
  const v = item.image ?? item.avatar
  return v != null ? String(v) : undefined
}

export function resolveListItemActions(
  item: Pick<ListItemBase, 'action' | 'actions'>,
): string[] {
  if (Array.isArray(item.actions) && item.actions.length) {
    return item.actions.map(String)
  }
  if (item.action != null && item.action !== '') return [String(item.action)]
  return []
}

export function listClassName(
  props?: Partial<ListBaseProps> & {
    split?: boolean
    layout?: ListLayout
    loading?: boolean
  },
  extra?: string,
): string {
  const size = normalizeSize(props?.size)
  const split = props?.split ?? resolveListSplit(props ?? {})
  const layout = props?.layout ?? resolveListLayout(props ?? {})
  const loading = props?.loading ?? resolveListLoading(props ?? {})
  return cx(
    'yp-list',
    props?.bordered && 'yp-list--bordered',
    split && 'yp-list--split',
    props?.stripe && 'yp-list--stripe',
    layout === 'vertical' && 'yp-list--vertical',
    props?.hoverable && 'yp-list--hoverable',
    props?.clickable && 'yp-list--clickable',
    loading && 'yp-list--loading',
    size !== 'md' && `yp-list--${size}`,
    extra,
  )
}

export function listItemClassName(extra?: string): string {
  return cx('yp-list__item', extra)
}
