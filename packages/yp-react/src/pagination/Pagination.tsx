import {
  forwardRef,
  useMemo,
  useState,
  useEffect,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import {
  buildPageList,
  clampPaginationPage,
  formatPaginationTotalText,
  paginationClassName,
  paginationTotalPages,
  recommendPageAfterSizeChange,
  resolvePaginationClassName,
  resolvePaginationCurrent,
  resolvePaginationPageSize,
  resolvePaginationPageSizeOptions,
  resolvePaginationPagerCount,
  resolvePaginationShowJumper,
  resolvePaginationShowPrevNext,
  resolvePaginationShowSizeChanger,
  resolvePaginationShowTotal,
  resolvePaginationSimple,
  resolvePaginationSize,
  resolvePaginationTotal,
  type PaginationBaseProps,
} from 'yp-shared'
import { Select } from '../select'

export interface PaginationProps
  extends PaginationBaseProps,
    Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  current?: number
  onChange?: (page: number, pageSize: number) => void
  onShowSizeChange?: (current: number, size: number) => void
  onPageSizeChange?: (size: number) => void
  /** Ant showTotal 渲染函数；也可用 children.total */
  showTotalRender?: (total: number, range: [number, number]) => ReactNode
}

export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  {
    current,
    page,
    modelValue,
    pageSize,
    total,
    itemCount,
    pageCount,
    showSizeChanger,
    showPageSize,
    showSizePicker,
    pageSizeOptions,
    pageSizes,
    showQuickJumper,
    showJumper,
    showTotal,
    totalContent,
    disabled,
    simple,
    theme,
    size,
    hideOnSinglePage,
    background,
    pagerCount,
    pageSlot,
    maxPageBtn,
    foldedMaxPageBtn,
    showLessItems,
    prevText,
    nextText,
    showPreviousAndNextBtn,
    showPrevNext,
    className,
    customClass,
    style,
    onChange,
    onShowSizeChange,
    onPageSizeChange,
    showTotalRender,
    ...rest
  },
  ref,
) {
  const resolvedCurrent = resolvePaginationCurrent({ current, page, modelValue })
  const resolvedPageSize = resolvePaginationPageSize(pageSize)
  const resolvedTotal = resolvePaginationTotal({ total, itemCount })
  const totalPages = useMemo(
    () => paginationTotalPages(resolvedTotal, resolvedPageSize, pageCount),
    [resolvedTotal, resolvedPageSize, pageCount],
  )
  const pager = resolvePaginationPagerCount({
    pagerCount,
    pageSlot,
    maxPageBtn,
    foldedMaxPageBtn,
    showLessItems,
  })
  const pages = useMemo(
    () => buildPageList(resolvedCurrent, totalPages, pager),
    [resolvedCurrent, totalPages, pager],
  )
  const sizeToken = resolvePaginationSize(size)
  const isSimple = resolvePaginationSimple({ simple, theme })
  const showSize = resolvePaginationShowSizeChanger({
    showSizeChanger,
    showPageSize,
    showSizePicker,
  })
  const showJump = resolvePaginationShowJumper({ showQuickJumper, showJumper })
  const showTotalText = resolvePaginationShowTotal({ showTotal, totalContent })
  const showPrev = resolvePaginationShowPrevNext({ showPreviousAndNextBtn, showPrevNext })
  const sizeOpts = resolvePaginationPageSizeOptions({ pageSizeOptions, pageSizes })
  const shouldHide = Boolean(hideOnSinglePage) && totalPages <= 1

  const range: [number, number] =
    resolvedTotal <= 0
      ? [0, 0]
      : [
          (resolvedCurrent - 1) * resolvedPageSize + 1,
          Math.min(resolvedCurrent * resolvedPageSize, resolvedTotal),
        ]

  const [jumperInput, setJumperInput] = useState(String(resolvedCurrent))
  const [simpleInput, setSimpleInput] = useState(String(resolvedCurrent))

  useEffect(() => {
    setJumperInput(String(resolvedCurrent))
    setSimpleInput(String(resolvedCurrent))
  }, [resolvedCurrent])

  if (shouldHide) return null

  const go = (nextPage: number) => {
    if (disabled) return
    const next = clampPaginationPage(nextPage, totalPages)
    if (next === resolvedCurrent) return
    onChange?.(next, resolvedPageSize)
  }

  const commitJump = (raw: string, kind: 'jumper' | 'simple') => {
    const n = Math.floor(Number(String(raw).trim()))
    if (!Number.isFinite(n) || n < 1) {
      if (kind === 'jumper') setJumperInput(String(resolvedCurrent))
      else setSimpleInput(String(resolvedCurrent))
      return
    }
    const next = clampPaginationPage(n, totalPages)
    go(next)
    if (kind === 'jumper') setJumperInput(String(next))
    else setSimpleInput(String(next))
  }

  const sizeSelectOptions = useMemo(
    () => sizeOpts.map((n) => ({ label: `${n} 条/页`, value: n })),
    [sizeOpts],
  )

  const onSizeSelect = (value: string | number | Array<string | number> | null) => {
    const nextSize = Number(Array.isArray(value) ? value[0] : value)
    if (!nextSize || nextSize === resolvedPageSize) return
    const nextPage = recommendPageAfterSizeChange(
      resolvedCurrent,
      resolvedPageSize,
      nextSize,
      resolvedTotal,
    )
    onShowSizeChange?.(nextPage, nextSize)
    onPageSizeChange?.(nextSize)
    onChange?.(nextPage, nextSize)
  }

  const onJumpKey = (e: KeyboardEvent<HTMLInputElement>, kind: 'jumper' | 'simple') => {
    if (e.key === 'Enter') commitJump((e.target as HTMLInputElement).value, kind)
  }

  return (
    <nav
      {...rest}
      ref={ref}
      aria-label="Pagination"
      className={paginationClassName(
        {
          disabled,
          simple: isSimple,
          background,
          size: sizeToken,
        },
        resolvePaginationClassName({ className, customClass }),
      )}
      style={style}
    >
      {showTotalText || showTotalRender ? (
        <span className="yp-pagination__total">
          {showTotalRender
            ? showTotalRender(resolvedTotal, range)
            : formatPaginationTotalText(resolvedTotal, resolvedCurrent, resolvedPageSize)}
        </span>
      ) : null}

      {showPrev ? (
        <button
          type="button"
          className="yp-pagination__item yp-pagination__item--nav"
          disabled={disabled || resolvedCurrent <= 1}
          aria-label="Previous page"
          onClick={() => go(resolvedCurrent - 1)}
        >
          {prevText ? (
            prevText
          ) : (
            <svg
              className="yp-pagination__arrow"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      ) : null}

      {isSimple ? (
        <span className="yp-pagination__simple">
          <input
            className="yp-pagination__simple-input"
            type="text"
            inputMode="numeric"
            disabled={disabled}
            value={simpleInput}
            onChange={(e) => setSimpleInput(e.target.value)}
            onBlur={(e) => commitJump(e.target.value, 'simple')}
            onKeyDown={(e) => onJumpKey(e, 'simple')}
          />
          <span>/ {totalPages}</span>
        </span>
      ) : (
        pages.map((p, index) =>
          p === 'ellipsis' ? (
            <span key={`e-${index}`} className="yp-pagination__ellipsis">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              className={`yp-pagination__item${p === resolvedCurrent ? ' yp-pagination__item--active' : ''}`}
              disabled={disabled}
              onClick={() => go(p)}
            >
              {p}
            </button>
          ),
        )
      )}

      {showPrev ? (
        <button
          type="button"
          className="yp-pagination__item yp-pagination__item--nav"
          disabled={disabled || resolvedCurrent >= totalPages}
          aria-label="Next page"
          onClick={() => go(resolvedCurrent + 1)}
        >
          {nextText ? (
            nextText
          ) : (
            <svg
              className="yp-pagination__arrow"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      ) : null}

      {showSize ? (
        <Select
          className="yp-pagination__size"
          value={resolvedPageSize}
          options={sizeSelectOptions}
          disabled={disabled}
          size={sizeToken}
          clearable={false}
          placeholder="条/页"
          onChange={onSizeSelect}
        />
      ) : null}

      {showJump && !isSimple ? (
        <span className="yp-pagination__jumper">
          前往
          <input
            className="yp-pagination__jumper-input"
            type="text"
            inputMode="numeric"
            disabled={disabled}
            value={jumperInput}
            onChange={(e) => setJumperInput(e.target.value)}
            onBlur={(e) => commitJump(e.target.value, 'jumper')}
            onKeyDown={(e) => onJumpKey(e, 'jumper')}
          />
          页
        </span>
      ) : null}
    </nav>
  )
})

Pagination.displayName = 'YpPagination'
export default Pagination
