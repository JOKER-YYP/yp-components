import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Pagination 配置并集：
 * Element Plus Pagination / Ant Design Pagination / TDesign Pagination / Naive UI Pagination
 */
export type PaginationSizeInput =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'default'

export interface PaginationBaseProps {
  /** 当前页；EP current-page；Naive page；亦可 v-model / modelValue */
  current?: number
  page?: number
  modelValue?: number
  /** 每页条数；EP page-size */
  pageSize?: number
  /** 总条数；Naive itemCount */
  total?: number
  itemCount?: number
  /** 总页数；有值时优先于 total 计算；EP·Naive page-count */
  pageCount?: number
  /** 显示 pageSize 选择；Ant showSizeChanger；TD showPageSize；Naive show-size-picker */
  showSizeChanger?: boolean
  showPageSize?: boolean
  showSizePicker?: boolean
  /** 可选 pageSize；EP page-sizes；Naive page-sizes */
  pageSizeOptions?: number[]
  pageSizes?: number[]
  /** 快速跳转；Ant showQuickJumper；TD showJumper；EP layout jumper */
  showQuickJumper?: boolean
  showJumper?: boolean
  /** 显示总数；Ant showTotal；TD totalContent（boolean） */
  showTotal?: boolean
  totalContent?: boolean
  /** 禁用 */
  disabled?: boolean
  /** 简洁模式；Ant·Naive simple；TD theme=simple */
  simple?: boolean
  /** TD theme */
  theme?: 'default' | 'simple'
  /** 尺寸 */
  size?: PaginationSizeInput
  /** 仅一页时隐藏；Ant·EP hideOnSinglePage */
  hideOnSinglePage?: boolean
  /** EP background：页码带底色 */
  background?: boolean
  /**
   * 页码按钮数量（含首尾）；
   * EP pager-count；Naive page-slot；Ant showLessItems≈5；TD maxPageBtn/foldedMaxPageBtn
   */
  pagerCount?: number
  pageSlot?: number
  maxPageBtn?: number
  foldedMaxPageBtn?: number
  showLessItems?: boolean
  /** 上一页/下一页文案；EP prev-text / next-text */
  prevText?: string
  nextText?: string
  /** 是否显示上一页/下一页；TD showPreviousAndNextBtn */
  showPreviousAndNextBtn?: boolean
  showPrevNext?: boolean
  className?: string
  customClass?: string
}

export const PAGINATION_DEFAULT_PAGE_SIZE = 10
export const PAGINATION_DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50, 100]

export function resolvePaginationCurrent(
  props: Pick<PaginationBaseProps, 'current' | 'page' | 'modelValue'>,
): number {
  const raw = props.modelValue ?? props.current ?? props.page ?? 1
  return Math.max(1, Number(raw) || 1)
}

export function resolvePaginationPageSize(pageSize?: number): number {
  const n = Number(pageSize)
  return n > 0 ? n : PAGINATION_DEFAULT_PAGE_SIZE
}

export function resolvePaginationTotal(
  props: Pick<PaginationBaseProps, 'total' | 'itemCount'>,
): number {
  const raw = props.total ?? props.itemCount ?? 0
  return Math.max(0, Number(raw) || 0)
}

export function paginationTotalPages(
  total = 0,
  pageSize = PAGINATION_DEFAULT_PAGE_SIZE,
  pageCount?: number,
): number {
  if (pageCount != null && pageCount > 0) return Math.max(1, Math.floor(pageCount))
  const ps = resolvePaginationPageSize(pageSize)
  if (total <= 0) return 1
  return Math.max(1, Math.ceil(total / ps))
}

export function resolvePaginationShowSizeChanger(
  props: Pick<PaginationBaseProps, 'showSizeChanger' | 'showPageSize' | 'showSizePicker'>,
): boolean {
  if (props.showSizeChanger != null) return Boolean(props.showSizeChanger)
  if (props.showPageSize != null) return Boolean(props.showPageSize)
  if (props.showSizePicker != null) return Boolean(props.showSizePicker)
  return false
}

export function resolvePaginationPageSizeOptions(
  props: Pick<PaginationBaseProps, 'pageSizeOptions' | 'pageSizes'>,
): number[] {
  const raw = props.pageSizeOptions ?? props.pageSizes
  if (Array.isArray(raw) && raw.length) {
    return raw.map((n) => Number(n)).filter((n) => n > 0)
  }
  return [...PAGINATION_DEFAULT_PAGE_SIZE_OPTIONS]
}

export function resolvePaginationShowJumper(
  props: Pick<PaginationBaseProps, 'showQuickJumper' | 'showJumper'>,
): boolean {
  if (props.showQuickJumper != null) return Boolean(props.showQuickJumper)
  if (props.showJumper != null) return Boolean(props.showJumper)
  return false
}

export function resolvePaginationShowTotal(
  props: Pick<PaginationBaseProps, 'showTotal' | 'totalContent'>,
): boolean {
  if (props.showTotal != null) return Boolean(props.showTotal)
  if (props.totalContent != null) return Boolean(props.totalContent)
  return false
}

export function resolvePaginationSimple(
  props: Pick<PaginationBaseProps, 'simple' | 'theme'>,
): boolean {
  if (props.simple != null) return Boolean(props.simple)
  if (props.theme === 'simple') return true
  return false
}

export function resolvePaginationSize(size?: PaginationSizeInput): ComponentSize {
  return normalizeSize(size as ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default')
}

export function resolvePaginationPagerCount(props: PaginationBaseProps): number {
  if (props.showLessItems) return 5
  const raw =
    props.pagerCount ?? props.pageSlot ?? props.foldedMaxPageBtn ?? props.maxPageBtn ?? 7
  const n = Math.floor(Number(raw) || 7)
  // 至少 5，且尽量奇数更对称
  const clamped = Math.max(5, n)
  return clamped % 2 === 0 ? clamped + 1 : clamped
}

export function resolvePaginationShowPrevNext(
  props: Pick<PaginationBaseProps, 'showPreviousAndNextBtn' | 'showPrevNext'>,
): boolean {
  if (props.showPreviousAndNextBtn != null) return Boolean(props.showPreviousAndNextBtn)
  if (props.showPrevNext != null) return Boolean(props.showPrevNext)
  return true
}

export function resolvePaginationClassName(
  props: Pick<PaginationBaseProps, 'className' | 'customClass'>,
): string {
  return props.className ?? props.customClass ?? ''
}

export function clampPaginationPage(page: number, totalPages: number): number {
  return Math.min(Math.max(1, page), Math.max(1, totalPages))
}

/** pageSize 变化后推荐页码（尽量保持浏览位置） */
export function recommendPageAfterSizeChange(
  current: number,
  oldSize: number,
  newSize: number,
  total: number,
): number {
  const startIndex = (Math.max(1, current) - 1) * Math.max(1, oldSize)
  const pages = paginationTotalPages(total, newSize)
  return clampPaginationPage(Math.floor(startIndex / Math.max(1, newSize)) + 1, pages)
}

export function formatPaginationTotalText(
  total: number,
  current: number,
  pageSize: number,
): string {
  if (total <= 0) return '共 0 条'
  const start = (current - 1) * pageSize + 1
  const end = Math.min(current * pageSize, total)
  return `第 ${start}-${end} 条 / 共 ${total} 条`
}

/**
 * 生成页码列表（含省略号），对齐 Ant/EP 折叠逻辑
 */
export function buildPageList(
  current: number,
  totalPages: number,
  pagerCount = 7,
): Array<number | 'ellipsis'> {
  const total = Math.max(1, totalPages)
  const cur = clampPaginationPage(current, total)
  const max = resolvePaginationPagerCount({ pagerCount })

  if (total <= max) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const sideCount = Math.floor((max - 3) / 2) // 中间区域左右兄弟数（扣除首尾与当前）
  let left = Math.max(2, cur - sideCount)
  let right = Math.min(total - 1, cur + sideCount)

  // 补齐窗口宽度
  const windowSize = max - 2 // 不含首尾
  while (right - left + 1 < windowSize) {
    if (left > 2) left -= 1
    else if (right < total - 1) right += 1
    else break
  }

  const pages: Array<number | 'ellipsis'> = [1]
  if (left > 2) pages.push('ellipsis')
  else if (left === 2) pages.push(2)

  for (let i = Math.max(left, 3); i <= Math.min(right, total - 2); i += 1) {
    pages.push(i)
  }

  if (right < total - 1) pages.push('ellipsis')
  else if (right === total - 1) pages.push(total - 1)

  pages.push(total)
  return pages
}

export function paginationClassName(
  props: {
    disabled?: boolean
    simple?: boolean
    background?: boolean
    size?: ComponentSize
  } = {},
  extra?: string,
): string {
  return cx(
    'yp-pagination',
    props.disabled && 'yp-pagination--disabled',
    props.simple && 'yp-pagination--simple',
    props.background && 'yp-pagination--background',
    props.size && `yp-pagination--${props.size}`,
    extra,
  )
}
