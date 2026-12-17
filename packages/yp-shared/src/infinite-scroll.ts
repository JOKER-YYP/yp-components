import { cx } from './common'

export interface InfiniteScrollBaseProps {
  /** 是否还有更多 @default true */
  hasMore?: boolean
  /** 加载中 */
  loading?: boolean
  /** 禁用触底检测 */
  disabled?: boolean
  /** 距底部多少 px 触发 @default 80 */
  threshold?: number
  /** 立即检查一次 @default true */
  immediate?: boolean
  className?: string
  customClass?: string
}

export function resolveInfiniteScrollHasMore(
  props: Pick<InfiniteScrollBaseProps, 'hasMore'>,
): boolean {
  return props.hasMore !== false
}

export function resolveInfiniteScrollThreshold(
  props: Pick<InfiniteScrollBaseProps, 'threshold'>,
): number {
  const n = Number(props.threshold ?? 80)
  return Number.isFinite(n) && n >= 0 ? n : 80
}

export function resolveInfiniteScrollImmediate(
  props: Pick<InfiniteScrollBaseProps, 'immediate'>,
): boolean {
  return props.immediate !== false
}

/** 判断滚动容器是否接近底部 */
export function isScrollNearBottom(
  el: HTMLElement,
  threshold: number,
): boolean {
  const remain = el.scrollHeight - el.scrollTop - el.clientHeight
  return remain <= threshold
}

export function infiniteScrollClassName(
  options?: {
    loading?: boolean
    disabled?: boolean
    finished?: boolean
    className?: string
  },
  extra?: string,
): string {
  return cx(
    'yp-infinite-scroll',
    options?.loading && 'yp-infinite-scroll--loading',
    options?.disabled && 'yp-infinite-scroll--disabled',
    options?.finished && 'yp-infinite-scroll--finished',
    options?.className,
    extra,
  )
}
