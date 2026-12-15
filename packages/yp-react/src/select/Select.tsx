import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import { createPortal } from 'react-dom'
import {
  filterSelectList,
  flattenSelectList,
  isSelectValueEmpty,
  normalizeSelectOptions,
  resolveSelectAllowCreate,
  resolveSelectClearable,
  resolveSelectClearFilterAfterSelect,
  resolveSelectCollapseCount,
  resolveSelectEmptyText,
  resolveSelectFieldNames,
  resolveSelectFilterable,
  resolveSelectMultiple,
  resolveSelectMultipleLimit,
  resolveSelectPopupClass,
  selectClassName,
  selectDropdownClassName,
  type SelectBaseProps,
  type SelectOption,
} from 'yp-shared'
import { useClickOutside } from '../hooks/useClickOutside'

export interface SelectProps extends SelectBaseProps {
  value?: string | number | Array<string | number> | null
  defaultValue?: string | number | Array<string | number> | null
  options?: SelectOption[] | Record<string, unknown>[]
  filter?: (query: string, option: SelectOption) => boolean
  filterMethod?: (query: string, option: SelectOption) => boolean
  filterOption?: boolean | ((query: string, option: SelectOption) => boolean)
  remoteMethod?: (query: string) => void
  filterPlaceholder?: string
  labelField?: string
  valueField?: string
  childrenField?: string
  clearFilterAfterSelect?: boolean
  onChange?: (
    value: string | number | Array<string | number> | null,
    option?: SelectOption | SelectOption[] | null,
  ) => void
  onClear?: () => void
  onSearch?: (query: string) => void
  onFocus?: (e: FocusEvent) => void
  onBlur?: (e: FocusEvent) => void
  onVisibleChange?: (visible: boolean) => void
  onSelect?: (value: string | number, option: SelectOption) => void
  onRemoveTag?: (value: string | number) => void
  className?: string
}

export interface SelectRef {
  focus: () => void
  blur: () => void
  open: () => void
  close: () => void
}

export const Select = forwardRef<SelectRef, SelectProps>(function Select(props, ref) {
  const {
    size,
    disabled,
    readonly,
    clearable,
    allowClear,
    filterable,
    showSearch,
    multiple,
    mode,
    placeholder = '请选择',
    block,
    loading,
    loadingText = '加载中',
    remote,
    remoteMethod,
    allowCreate,
    tag,
    multipleLimit,
    max,
    collapseTags,
    maxTagCount,
    noMatchText,
    noDataText,
    notFoundContent,
    empty,
    showArrow = true,
    status,
    bordered,
    borderless,
    popupClassName,
    popperClass,
    overlayClassName,
    fieldNames,
    keys,
    maxHeight,
    filter,
    filterMethod,
    filterOption,
    labelField,
    valueField,
    childrenField,
    clearFilterAfterSelect,
    value,
    defaultValue,
    options = [],
    onChange,
    onClear,
    onSearch,
    onFocus,
    onBlur,
    onVisibleChange,
    onSelect,
    onRemoveTag,
    className,
    id,
  } = props

  const baseProps: SelectBaseProps = {
    size,
    disabled,
    readonly,
    clearable,
    allowClear,
    filterable,
    showSearch,
    multiple,
    mode,
    block,
    loading,
    remote,
    allowCreate,
    tag,
    multipleLimit,
    max,
    collapseTags,
    maxTagCount,
    status,
    bordered,
    borderless,
    showArrow,
  }

  const isMultiple = resolveSelectMultiple(baseProps)
  const isFilterable = resolveSelectFilterable(baseProps)
  const isClearable = resolveSelectClearable(baseProps)
  const isAllowCreate = resolveSelectAllowCreate(baseProps)
  const limit = resolveSelectMultipleLimit(baseProps)
  const collapse = resolveSelectCollapseCount(baseProps)
  const shouldClearFilter = resolveSelectClearFilterAfterSelect({ clearFilterAfterSelect })
  const fieldNamesResolved = resolveSelectFieldNames({
    fieldNames,
    keys,
    labelField,
    valueField,
    childrenField,
  })

  const [inner, setInner] = useState<string | number | Array<string | number> | null>(
    defaultValue ?? (isMultiple ? [] : null),
  )
  const controlled = value !== undefined
  const current = controlled ? value! : inner
  const [open, setOpenState] = useState(false)
  const [query, setQuery] = useState('')
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0, width: 0 })
  const rootRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const updatePanelPos = () => {
    const el = rootRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPanelPos({
      top: rect.bottom + 4,
      left: rect.left,
      width: Math.max(rect.width, 120),
    })
  }

  const setOpen = (next: boolean) => {
    setOpenState((prev) => {
      if (prev === next) return prev
      onVisibleChange?.(next)
      if (next) {
        setQuery('')
        updatePanelPos()
      } else {
        setQuery('')
      }
      return next
    })
  }

  useEffect(() => {
    if (!open) return
    updatePanelPos()
    if (isFilterable) searchInputRef.current?.focus()
    const onScrollOrResize = () => updatePanelPos()
    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('scroll', onScrollOrResize, true)
    return () => {
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('scroll', onScrollOrResize, true)
    }
  }, [open, isFilterable])

  useImperativeHandle(ref, () => ({
    focus: () => {
      if (isFilterable) searchInputRef.current?.focus()
      else (rootRef.current?.querySelector('.yp-select__selector') as HTMLElement | null)?.focus()
    },
    blur: () => {
      searchInputRef.current?.blur()
      ;(rootRef.current?.querySelector('.yp-select__selector') as HTMLElement | null)?.blur()
    },
    open: () => {
      if (!disabled && !readonly) setOpen(true)
    },
    close: () => setOpen(false),
  }))

  const resolved = useMemo(
    () => normalizeSelectOptions(options as unknown[], fieldNamesResolved),
    [options, fieldNamesResolved],
  )

  const customFilter =
    typeof filter === 'function'
      ? filter
      : typeof filterMethod === 'function'
        ? filterMethod
        : typeof filterOption === 'function'
          ? filterOption
          : undefined

  const displayList = useMemo(() => {
    let list = flattenSelectList(options as unknown[], fieldNamesResolved)
    if (!remote && isFilterable && filterOption !== false) {
      list = filterSelectList(list, query, customFilter)
    }
    const q = query.trim()
    if (
      isAllowCreate &&
      isFilterable &&
      q &&
      !list.some(
        (item) =>
          item.kind === 'option' &&
          (item.option.label === q || String(item.option.value) === q),
      )
    ) {
      list = [{ kind: 'option', option: { value: q, label: q } }, ...list]
    }
    return list
  }, [options, fieldNamesResolved, remote, isFilterable, filterOption, query, customFilter, isAllowCreate])

  const displayOptions = useMemo(
    () =>
      displayList
        .filter((i) => i.kind === 'option')
        .map((i) => (i as { kind: 'option'; option: SelectOption }).option),
    [displayList],
  )

  const selectedOptions = useMemo(() => {
    if (!isMultiple || !Array.isArray(current)) return []
    return resolved.filter((o) => current.includes(o.value))
  }, [isMultiple, current, resolved])

  const visibleTags =
    collapse === false ? selectedOptions : selectedOptions.slice(0, collapse)
  const collapsedCount =
    collapse === false ? 0 : Math.max(0, selectedOptions.length - collapse)

  const setValue = (
    next: string | number | Array<string | number> | null,
    option?: SelectOption | SelectOption[] | null,
  ) => {
    if (!controlled) setInner(next)
    onChange?.(next, option)
  }

  const display = useMemo(() => {
    if (isMultiple) return ''
    if (current == null || current === '') return ''
    return resolved.find((o) => o.value === current)?.label ?? String(current)
  }, [current, isMultiple, resolved])

  const showClear =
    isClearable &&
    !disabled &&
    !readonly &&
    !loading &&
    !isSelectValueEmpty(current, isMultiple)

  useClickOutside([rootRef, dropdownRef], () => setOpen(false), open)

  const isSelected = (opt: SelectOption) =>
    isMultiple && Array.isArray(current) ? current.includes(opt.value) : current === opt.value

  const emptyText = resolveSelectEmptyText(
    { noMatchText, noDataText, notFoundContent, empty },
    Boolean(query.trim()),
  )

  const dropdownStyle: CSSProperties = {
    position: 'fixed',
    top: panelPos.top,
    left: panelPos.left,
    width: panelPos.width,
    minWidth: panelPos.width,
    zIndex: 3100,
    ...(maxHeight != null
      ? {
          maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight,
          overflow: 'auto',
        }
      : null),
  }

  const inlineSearchWidth =
    !query && !selectedOptions.length
      ? '100%'
      : `${Math.min(Math.max(Math.max(query.length, 1) + 1, 2), 20)}em`

  function onQueryChange(next: string) {
    setQuery(next)
    if (!open) setOpen(true)
    onSearch?.(next)
    if (remote) remoteMethod?.(next)
  }

  function openDropdown() {
    if (disabled || readonly) return
    setOpen(true)
  }

  function onSelectorClick() {
    if (disabled || readonly) return
    if (!open) {
      openDropdown()
      return
    }
    if (isFilterable) {
      searchInputRef.current?.focus()
      return
    }
    setOpen(false)
  }

  function onSelectorMouseDown(e: ReactMouseEvent) {
    if (disabled || readonly) return
    const t = e.target as HTMLElement
    if (isFilterable && t.tagName !== 'INPUT' && !t.closest('button')) {
      e.preventDefault()
    }
  }

  function selectOption(opt: SelectOption) {
    if (opt.disabled || readonly) return
    if (isMultiple) {
      const list = Array.isArray(current) ? [...current] : []
      const i = list.indexOf(opt.value)
      if (i >= 0) {
        list.splice(i, 1)
        onRemoveTag?.(opt.value)
      } else {
        if (limit > 0 && list.length >= limit) return
        list.push(opt.value)
        onSelect?.(opt.value, opt)
      }
      setValue(
        list,
        resolved.filter((o) => list.includes(o.value)),
      )
      if (shouldClearFilter) setQuery('')
      searchInputRef.current?.focus()
      return
    }
    onSelect?.(opt.value, opt)
    setValue(opt.value, opt)
    setOpen(false)
  }

  function removeTag(opt: SelectOption) {
    if (!Array.isArray(current)) return
    const next = current.filter((v) => v !== opt.value)
    onRemoveTag?.(opt.value)
    setValue(
      next,
      resolved.filter((item) => next.includes(item.value)),
    )
  }

  function onSearchKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      e.stopPropagation()
      setOpen(false)
      return
    }
    if (e.key === 'Backspace' && isMultiple && !query && selectedOptions.length) {
      removeTag(selectedOptions[selectedOptions.length - 1])
      return
    }
    if (e.key === 'Enter' && open) {
      e.preventDefault()
      const first = displayOptions.find((o) => !o.disabled)
      if (first) selectOption(first)
    }
  }

  const rootClass = [
    selectClassName({ ...baseProps, multiple: isMultiple }),
    open ? 'yp-select--open' : '',
    query ? 'yp-select--searching' : '',
    isFilterable ? 'yp-select--show-search' : '',
    className || '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={rootRef}
      id={id}
      className={rootClass}
      onKeyDown={(e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div
        className="yp-select__selector"
        role="combobox"
        aria-expanded={open}
        tabIndex={isFilterable || disabled || readonly ? -1 : 0}
        onMouseDown={onSelectorMouseDown}
        onClick={onSelectorClick}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        {isMultiple ? (
          <div className="yp-select__selection yp-select__selection--multiple">
            {visibleTags.map((o) => (
              <span key={String(o.value)} className="yp-input-tag__tag">
                {o.label}
                {!disabled && !readonly ? (
                  <button
                    type="button"
                    className="yp-select__tag-close"
                    aria-label="移除"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeTag(o)
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    ×
                  </button>
                ) : null}
              </span>
            ))}
            {collapsedCount > 0 ? (
              <span className="yp-select__tag-rest">+{collapsedCount}</span>
            ) : null}
            {isFilterable ? (
              <input
                ref={searchInputRef}
                className="yp-select__search yp-select__search--inline"
                value={query}
                placeholder={selectedOptions.length ? '' : placeholder}
                disabled={disabled}
                readOnly={readonly}
                style={{ width: inlineSearchWidth }}
                onChange={(e) => onQueryChange(e.target.value)}
                onKeyDown={onSearchKeyDown}
                onFocus={(e) => {
                  onFocus?.(e)
                  if (!open && !disabled && !readonly) openDropdown()
                }}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
              />
            ) : !selectedOptions.length ? (
              <span className="yp-select__placeholder">{placeholder}</span>
            ) : null}
          </div>
        ) : (
          <div className="yp-select__selection yp-select__selection--single">
            {isFilterable && open ? (
              <input
                ref={searchInputRef}
                className="yp-select__search yp-select__search--active"
                value={query}
                placeholder={display || placeholder}
                disabled={disabled}
                readOnly={readonly}
                autoComplete="off"
                onChange={(e) => onQueryChange(e.target.value)}
                onKeyDown={onSearchKeyDown}
                onFocus={(e) => {
                  onFocus?.(e)
                  if (!open && !disabled && !readonly) openDropdown()
                }}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
              />
            ) : display ? (
              <span className="yp-select__value">{display}</span>
            ) : (
              <span className="yp-select__placeholder">{placeholder}</span>
            )}
          </div>
        )}
        {loading ? <span className="yp-select__loading" aria-hidden /> : null}
        {!loading && showClear ? (
          <button
            type="button"
            className="yp-select__clear"
            aria-label="Clear"
            onClick={(e) => {
              e.stopPropagation()
              setValue(isMultiple ? [] : null, isMultiple ? [] : null)
              setQuery('')
              onClear?.()
              if (isFilterable) searchInputRef.current?.focus()
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            ×
          </button>
        ) : null}
        {showArrow !== false && !loading ? (
          <span className="yp-select__arrow" aria-hidden />
        ) : null}
      </div>
      {open
        ? createPortal(
            <div
              ref={dropdownRef}
              className={`${selectDropdownClassName(
                true,
                resolveSelectPopupClass({ popupClassName, popperClass, overlayClassName }),
              )} yp-select-dropdown--portal`}
              style={dropdownStyle}
            >
              {loading ? (
                <div className="yp-select-dropdown__loading">{loadingText}</div>
              ) : displayList.length ? (
                <div className="yp-select-dropdown__list" role="listbox">
                  {displayList.map((item) =>
                    item.kind === 'group' ? (
                      <div key={`g-${item.key}`} className="yp-select-dropdown__group">
                        {item.label}
                      </div>
                    ) : (
                      <div
                        key={String(item.option.value)}
                        role="option"
                        aria-selected={isSelected(item.option)}
                        className={[
                          'yp-select-dropdown__option',
                          isSelected(item.option) ? 'yp-select-dropdown__option--selected' : '',
                          item.option.disabled ? 'yp-select-dropdown__option--disabled' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => selectOption(item.option)}
                      >
                        {item.option.label}
                      </div>
                    ),
                  )}
                </div>
              ) : (
                <div className="yp-select-dropdown__empty">{emptyText}</div>
              )}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
})

Select.displayName = 'YpSelect'
export default Select
