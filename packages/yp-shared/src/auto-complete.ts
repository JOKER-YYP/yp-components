import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'
import { dropdownPanelClassName } from './dropdown'

export interface AutoCompleteOption {
  value: string
  label?: string
  disabled?: boolean
  [key: string]: unknown
}

export type AutoCompleteRawOption = AutoCompleteOption | string | number

/** EP fetch-suggestions：callback 或 Promise */
export type AutoCompleteFetchSuggestions = (
  query: string,
  cb: (data: AutoCompleteRawOption[]) => void,
) => void | Promise<AutoCompleteRawOption[] | void>

export type AutoCompleteFilterOption =
  | boolean
  | ((inputValue: string, option: AutoCompleteOption) => boolean)

/**
 * AutoComplete 配置并集：Element Plus / Ant Design / TDesign / Naive UI
 */
export interface AutoCompleteBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  disabled?: boolean
  readonly?: boolean
  /** EP / Naive / TD；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  placeholder?: string
  block?: boolean
  /** Ant / TD / Naive 校验态 */
  status?: ComponentStatus
  /** 远程加载中；EP hide-loading 反义由调用方控制 */
  loading?: boolean
  hideLoading?: boolean
  /** TD filterable；Ant filterOption!==false */
  filterable?: boolean
  /** Ant filterOption；TD filter */
  filterOption?: AutoCompleteFilterOption
  filter?: AutoCompleteFilterOption
  /** TD：高亮匹配关键字，默认 true */
  highlightKeyword?: boolean
  /** EP：远程拉取建议 */
  fetchSuggestions?: AutoCompleteFetchSuggestions
  /** EP debounce，默认 300 */
  debounce?: number
  /** EP：聚焦时是否触发建议，默认 true */
  triggerOnFocus?: boolean
  /** EP：无匹配时按 Enter 仍触发 select */
  selectWhenUnmatched?: boolean
  /** Ant defaultActiveFirstOption；EP highlight-first-item */
  defaultActiveFirstOption?: boolean
  highlightFirstItem?: boolean
  /** Ant：键盘高亮时回填输入框 */
  backfill?: boolean
  /** Naive：选中后失焦 */
  blurAfterSelect?: boolean
  /** Naive：选中后清空 */
  clearAfterSelect?: boolean
  /** 无数据文案；Ant notFoundContent；TD empty */
  notFoundContent?: string
  empty?: string
  noDataText?: string
  /** 受控展开 */
  open?: boolean
  defaultOpen?: boolean
  /** 下拉与输入同宽；EP fit-input-width；Ant popupMatchSelectWidth，默认 true */
  fitInputWidth?: boolean
  popupMatchSelectWidth?: boolean
  dropdownMatchSelectWidth?: boolean
  /** 下拉 class */
  popupClassName?: string
  popperClass?: string
  overlayClassName?: string
  dropdownClassName?: string
  /** EP value-key */
  valueKey?: string
  /** 候选项；Ant dataSource 别名 */
  options?: AutoCompleteRawOption[]
  dataSource?: AutoCompleteRawOption[]
  maxHeight?: number | string
}

export function resolveAutoCompleteClearable(
  props: Pick<AutoCompleteBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveAutoCompleteFilterOption(
  props: Pick<AutoCompleteBaseProps, 'filterOption' | 'filter' | 'filterable' | 'fetchSuggestions'>,
): AutoCompleteFilterOption {
  if (props.fetchSuggestions) return false
  if (props.filterOption !== undefined && props.filterOption !== null) return props.filterOption
  if (props.filter !== undefined && props.filter !== null) return props.filter
  // filterable 未传时默认开启；仅显式 false 才关闭（避免 Vue Boolean 缺省 false 误伤）
  if (props.filterable === false) return false
  return true
}

export function resolveAutoCompleteHighlightFirst(
  props: Pick<AutoCompleteBaseProps, 'defaultActiveFirstOption' | 'highlightFirstItem'>,
): boolean {
  if (props.highlightFirstItem != null) return Boolean(props.highlightFirstItem)
  if (props.defaultActiveFirstOption != null) return Boolean(props.defaultActiveFirstOption)
  return true
}

export function resolveAutoCompleteFitWidth(
  props: Pick<
    AutoCompleteBaseProps,
    'fitInputWidth' | 'popupMatchSelectWidth' | 'dropdownMatchSelectWidth'
  >,
): boolean {
  if (props.fitInputWidth !== undefined && props.fitInputWidth !== null) {
    return Boolean(props.fitInputWidth)
  }
  if (props.popupMatchSelectWidth !== undefined && props.popupMatchSelectWidth !== null) {
    return Boolean(props.popupMatchSelectWidth)
  }
  if (props.dropdownMatchSelectWidth !== undefined && props.dropdownMatchSelectWidth !== null) {
    return Boolean(props.dropdownMatchSelectWidth)
  }
  return true
}

export function resolveAutoCompleteEmptyText(
  props: Pick<AutoCompleteBaseProps, 'notFoundContent' | 'empty' | 'noDataText'>,
): string {
  return props.notFoundContent || props.empty || props.noDataText || '无匹配数据'
}

export function resolveAutoCompletePopupClass(
  props: Pick<
    AutoCompleteBaseProps,
    'popupClassName' | 'popperClass' | 'overlayClassName' | 'dropdownClassName'
  >,
): string {
  return (
    props.popupClassName ||
    props.popperClass ||
    props.overlayClassName ||
    props.dropdownClassName ||
    ''
  )
}

export function resolveAutoCompleteDebounce(
  props: Pick<AutoCompleteBaseProps, 'debounce'>,
): number {
  return props.debounce != null && props.debounce >= 0 ? props.debounce : 300
}

export function normalizeAutoCompleteOptions(
  raw?: AutoCompleteRawOption[] | null,
  valueKey = 'value',
): AutoCompleteOption[] {
  if (!raw?.length) return []
  return raw.map((item) => {
    if (typeof item === 'string' || typeof item === 'number') {
      const v = String(item)
      return { value: v, label: v }
    }
    const value = String(item[valueKey] ?? item.value ?? '')
    const label = item.label != null ? String(item.label) : value
    return { ...item, value, label, disabled: Boolean(item.disabled) }
  })
}

export function resolveAutoCompleteOptions(
  props: Pick<AutoCompleteBaseProps, 'options' | 'dataSource' | 'valueKey'>,
): AutoCompleteOption[] {
  const raw = props.options ?? props.dataSource
  return normalizeAutoCompleteOptions(raw, props.valueKey || 'value')
}

export function filterAutoCompleteOptions(
  options: AutoCompleteOption[],
  query: string,
  filterOption: AutoCompleteFilterOption = true,
): AutoCompleteOption[] {
  if (filterOption === false) return options
  const q = query.trim().toLowerCase()
  if (typeof filterOption === 'function') {
    return options.filter((o) => {
      if (o.disabled) return false
      return filterOption(query, o)
    })
  }
  if (!q) return options.filter((o) => !o.disabled)
  return options.filter((o) => {
    if (o.disabled) return false
    const label = (o.label ?? o.value).toLowerCase()
    return label.includes(q) || o.value.toLowerCase().includes(q)
  })
}

export interface AutoCompleteHighlightPart {
  text: string
  matched: boolean
}

/** 将 label 按 query 拆成高亮片段 */
export function highlightAutoCompleteLabel(
  label: string,
  query: string,
): AutoCompleteHighlightPart[] {
  const q = query.trim()
  if (!q) return [{ text: label, matched: false }]
  const lower = label.toLowerCase()
  const qLower = q.toLowerCase()
  const parts: AutoCompleteHighlightPart[] = []
  let start = 0
  let idx = lower.indexOf(qLower, start)
  if (idx < 0) return [{ text: label, matched: false }]
  while (idx >= 0) {
    if (idx > start) parts.push({ text: label.slice(start, idx), matched: false })
    parts.push({ text: label.slice(idx, idx + q.length), matched: true })
    start = idx + q.length
    idx = lower.indexOf(qLower, start)
  }
  if (start < label.length) parts.push({ text: label.slice(start), matched: false })
  return parts
}

export function autoCompleteClassName(
  props: AutoCompleteBaseProps & { open?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  return cx(
    'yp-auto-complete',
    size !== 'md' && `yp-auto-complete--${size}`,
    props.disabled && 'yp-auto-complete--disabled',
    props.readonly && 'yp-auto-complete--readonly',
    props.block && 'yp-auto-complete--block',
    props.status && `yp-auto-complete--${props.status}`,
    props.open && 'yp-auto-complete--open',
    props.loading && 'yp-auto-complete--loading',
    extra,
  )
}

export function autoCompleteDropdownClassName(
  open?: boolean,
  portal?: boolean,
  extra?: string,
): string {
  return cx(
    'yp-auto-complete-dropdown',
    dropdownPanelClassName(),
    open && 'yp-auto-complete-dropdown--open',
    portal && 'yp-auto-complete-dropdown--portal',
    extra,
  )
}

export function autoCompleteOptionClassName(
  option: AutoCompleteOption,
  active?: boolean,
  selected?: boolean,
): string {
  return cx(
    'yp-auto-complete-dropdown__option',
    option.disabled && 'yp-auto-complete-dropdown__option--disabled',
    active && 'yp-auto-complete-dropdown__option--active',
    selected && 'yp-auto-complete-dropdown__option--selected',
  )
}

export function createDebouncedFn<T extends (...args: never[]) => void>(
  fn: T,
  wait: number,
): T & { cancel: () => void } {
  let timer: ReturnType<typeof setTimeout> | null = null
  const wrapped = ((...args: never[]) => {
    if (timer) clearTimeout(timer)
    if (wait <= 0) {
      fn(...args)
      return
    }
    timer = setTimeout(() => {
      timer = null
      fn(...args)
    }, wait)
  }) as T & { cancel: () => void }
  wrapped.cancel = () => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }
  return wrapped
}

/** 统一执行 fetchSuggestions，返回规范化 options */
export async function runAutoCompleteFetch(
  fetchSuggestions: AutoCompleteFetchSuggestions | undefined,
  query: string,
): Promise<AutoCompleteOption[]> {
  if (!fetchSuggestions) return []
  return new Promise((resolve) => {
    let settled = false
    const finish = (data: AutoCompleteRawOption[] | void) => {
      if (settled) return
      settled = true
      resolve(normalizeAutoCompleteOptions(data || []))
    }
    try {
      const ret = fetchSuggestions(query, (data) => finish(data))
      if (ret && typeof (ret as Promise<unknown>).then === 'function') {
        ;(ret as Promise<AutoCompleteRawOption[] | void>).then(finish).catch(() => finish([]))
      }
    } catch {
      finish([])
    }
  })
}
