import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import { createPortal } from 'react-dom'
import {
  cascaderClassName,
  cascaderDropdownClassName,
  filterCascaderFlatOptions,
  flattenCascaderOptions,
  getCascaderLabelPath,
  isCascaderValueEmpty,
  normalizeCascaderOptions,
  resolveCascaderChangeOnSelect,
  resolveCascaderClearable,
  resolveCascaderCollapseCount,
  resolveCascaderEmptyText,
  resolveCascaderExpandTrigger,
  resolveCascaderFieldNames,
  resolveCascaderFilterable,
  resolveCascaderPopupClass,
  resolveCascaderSeparator,
  resolveCascaderShowPath,
  type CascaderBaseProps,
  type CascaderFlatOption,
  type CascaderOption,
  type CascaderPath,
  type CascaderValue,
} from 'yp-shared'
import { useClickOutside } from '../hooks/useClickOutside'

export interface CascaderProps extends CascaderBaseProps {
  value?: CascaderValue
  defaultValue?: CascaderValue
  options?: CascaderOption[] | Record<string, unknown>[]
  filter?: (query: string, option: CascaderFlatOption) => boolean
  filterMethod?: (query: string, option: CascaderFlatOption) => boolean
  onChange?: (value: CascaderValue, option?: CascaderOption | CascaderOption[] | null) => void
  onClear?: () => void
  onSearch?: (query: string) => void
  onVisibleChange?: (visible: boolean) => void
  onFocus?: (e: FocusEvent) => void
  onBlur?: (e: FocusEvent) => void
  className?: string
}

export interface CascaderRef {
  focus: () => void
  blur: () => void
  open: () => void
  close: () => void
}

export const Cascader = forwardRef<CascaderRef, CascaderProps>(function Cascader(props, ref) {
  const {
    size,
    disabled,
    readonly,
    clearable,
    allowClear,
    placeholder = '请选择',
    changeOnSelect,
    checkStrictly,
    expandTrigger,
    filterable,
    showSearch,
    multiple,
    showAllLevels,
    showPath,
    separator,
    showArrow = true,
    loading,
    loadingText = '加载中',
    status,
    bordered,
    borderless,
    collapseTags,
    maxTagCount,
    fieldNames,
    keys,
    labelField,
    valueField,
    childrenField,
    popupClassName,
    popperClass,
    overlayClassName,
    block,
    empty,
    noMatchText,
    notFoundContent,
    filter,
    filterMethod,
    value,
    defaultValue = multiple ? [] : [],
    options = [],
    onChange,
    onClear,
    onSearch,
    onVisibleChange,
    onFocus,
    onBlur,
    className,
    id,
  } = props

  const base: CascaderBaseProps = {
    size,
    disabled,
    readonly,
    clearable,
    allowClear,
    changeOnSelect,
    checkStrictly,
    expandTrigger,
    filterable,
    showSearch,
    multiple,
    showAllLevels,
    showPath,
    separator,
    showArrow,
    loading,
    status,
    bordered,
    borderless,
    collapseTags,
    maxTagCount,
    fieldNames,
    keys,
    labelField,
    valueField,
    childrenField,
    block,
  }

  const isMultiple = Boolean(multiple)
  const isFilterable = resolveCascaderFilterable(base)
  const isClearable = resolveCascaderClearable(base)
  const canSelectAny = resolveCascaderChangeOnSelect(base)
  const trigger = resolveCascaderExpandTrigger(base)
  const showFullPath = resolveCascaderShowPath(base)
  const sep = resolveCascaderSeparator(base)
  const fieldNamesResolved = resolveCascaderFieldNames(base)
  const collapse = resolveCascaderCollapseCount(base)

  const [inner, setInner] = useState<CascaderValue>(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value! : inner
  const [open, setOpenState] = useState(false)
  const [query, setQuery] = useState('')
  const [activePath, setActivePath] = useState<CascaderPath>([])
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0, width: 0 })
  const rootRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const updatePanelPos = () => {
    const el = rootRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPanelPos({ top: rect.bottom + 4, left: rect.left, width: rect.width })
  }

  const setOpen = (next: boolean) => {
    setOpenState((prev) => {
      if (prev === next) return prev
      onVisibleChange?.(next)
      if (next) {
        setQuery('')
        updatePanelPos()
      } else setQuery('')
      return next
    })
  }

  useEffect(() => {
    if (!open) return
    const single =
      !isMultiple && Array.isArray(current) && current.length && !Array.isArray(current[0])
        ? (current as CascaderPath)
        : []
    setActivePath(isMultiple ? [] : [...single])
    updatePanelPos()
    if (isFilterable) searchInputRef.current?.focus()
    const onScrollOrResize = () => updatePanelPos()
    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('scroll', onScrollOrResize, true)
    return () => {
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('scroll', onScrollOrResize, true)
    }
  }, [open, isFilterable, isMultiple])

  useImperativeHandle(ref, () => ({
    focus: () => {
      if (isFilterable) searchInputRef.current?.focus()
      else (rootRef.current?.querySelector('.yp-cascader__selector') as HTMLElement | null)?.focus()
    },
    blur: () => {
      searchInputRef.current?.blur()
      ;(rootRef.current?.querySelector('.yp-cascader__selector') as HTMLElement | null)?.blur()
    },
    open: () => {
      if (!disabled && !readonly) setOpen(true)
    },
    close: () => setOpen(false),
  }))

  const resolved = useMemo(
    () => normalizeCascaderOptions(options as unknown[], fieldNamesResolved),
    [options, fieldNamesResolved],
  )

  const singlePath: CascaderPath =
    !isMultiple && Array.isArray(current) && current.length && !Array.isArray(current[0])
      ? (current as CascaderPath)
      : []
  const multiPaths: CascaderPath[] =
    isMultiple && Array.isArray(current) && current.length && Array.isArray(current[0])
      ? (current as CascaderPath[])
      : []

  const display = singlePath.length
    ? getCascaderLabelPath(resolved, singlePath, sep, showFullPath)
    : ''

  const tags = multiPaths.map((p, index) => ({
    key: `${p.join('/')}-${index}`,
    path: p,
    label: getCascaderLabelPath(resolved, p, sep, showFullPath),
    index,
  }))
  const visibleTags = collapse === false ? tags : tags.slice(0, collapse)
  const collapsedCount = collapse === false ? 0 : Math.max(0, tags.length - collapse)

  const showClear =
    isClearable &&
    !disabled &&
    !readonly &&
    !loading &&
    !isCascaderValueEmpty(current, isMultiple)

  const flat = useMemo(
    () => flattenCascaderOptions(resolved, canSelectAny),
    [resolved, canSelectAny],
  )
  const customFilter =
    typeof filter === 'function'
      ? filter
      : typeof filterMethod === 'function'
        ? filterMethod
        : undefined
  const filteredFlat = useMemo(
    () => filterCascaderFlatOptions(flat, query, customFilter),
    [flat, query, customFilter],
  )
  const emptyText = resolveCascaderEmptyText(
    { empty, noMatchText, notFoundContent },
    Boolean(query.trim()),
  )

  const panels = useMemo(() => {
    const result: CascaderOption[][] = []
    let level = resolved
    if (!level.length) return result
    result.push(level)
    const walk = activePath.length ? activePath : isMultiple ? [] : singlePath
    for (const v of walk) {
      const node = level.find((o) => o.value === v)
      if (!node?.children?.length) break
      level = node.children
      result.push(level)
    }
    return result
  }, [resolved, activePath, isMultiple, singlePath])

  useClickOutside([rootRef, dropdownRef], () => setOpen(false), open)

  const setValue = (next: CascaderValue, option?: CascaderOption | CascaderOption[] | null) => {
    if (!controlled) setInner(next)
    onChange?.(next, option)
  }

  const pick = (item: CascaderOption, depth: number) => {
    if (item.disabled || readonly) return
    const next = activePath.slice(0, depth)
    next.push(item.value)
    setActivePath(next)
    const isLeaf = !item.children?.length
    if (!canSelectAny && !isLeaf) return
    if (isMultiple) {
      const exists = multiPaths.findIndex(
        (p) => p.length === next.length && p.every((v, i) => v === next[i]),
      )
      const paths = [...multiPaths]
      if (exists >= 0) paths.splice(exists, 1)
      else paths.push([...next])
      setValue(paths)
      return
    }
    setValue(next, item)
    if (isLeaf) setOpen(false)
  }

  const onHoverExpand = (item: CascaderOption, depth: number) => {
    if (trigger !== 'hover' || item.disabled) return
    const next = activePath.slice(0, depth)
    next.push(item.value)
    setActivePath(next)
  }

  const pickFlat = (item: CascaderFlatOption) => {
    if (item.disabled || readonly) return
    if (isMultiple) {
      const exists = multiPaths.findIndex(
        (p) => p.length === item.path.length && p.every((v, i) => v === item.path[i]),
      )
      const paths = [...multiPaths]
      if (exists >= 0) paths.splice(exists, 1)
      else paths.push([...item.path])
      setValue(paths)
      setQuery('')
      return
    }
    setValue([...item.path], item.option)
    setOpen(false)
  }

  const onSelectorMouseDown = (e: ReactMouseEvent) => {
    if (disabled || readonly) return
    const t = e.target as HTMLElement
    if (isFilterable && t.tagName !== 'INPUT' && !t.closest('button')) e.preventDefault()
  }

  const onSelectorClick = () => {
    if (disabled || readonly) return
    if (!open) setOpen(true)
    else if (isFilterable) searchInputRef.current?.focus()
    else setOpen(false)
  }

  const rootClass = [
    cascaderClassName({ ...base, multiple: isMultiple }),
    open ? 'yp-cascader--open' : '',
    isFilterable ? 'yp-cascader--show-search' : '',
    className || '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={rootRef} id={id} className={rootClass}>
      <div
        className="yp-cascader__selector"
        role="combobox"
        aria-expanded={open}
        tabIndex={isFilterable || disabled || readonly ? -1 : 0}
        onMouseDown={onSelectorMouseDown}
        onClick={onSelectorClick}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        {isMultiple ? (
          <div className="yp-cascader__selection yp-cascader__selection--multiple">
            {visibleTags.map((tag) => (
              <span key={tag.key} className="yp-input-tag__tag">
                {tag.label}
                {!disabled && !readonly ? (
                  <button
                    type="button"
                    className="yp-cascader__tag-close"
                    aria-label="移除"
                    onClick={(e) => {
                      e.stopPropagation()
                      setValue(multiPaths.filter((_, idx) => idx !== tag.index))
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    ×
                  </button>
                ) : null}
              </span>
            ))}
            {collapsedCount > 0 ? (
              <span className="yp-cascader__tag-rest">+{collapsedCount}</span>
            ) : null}
            {isFilterable ? (
              <input
                ref={searchInputRef}
                className="yp-cascader__search yp-cascader__search--inline"
                value={query}
                placeholder={multiPaths.length ? '' : placeholder}
                disabled={disabled}
                readOnly={readonly}
                onChange={(e) => {
                  setQuery(e.target.value)
                  if (!open) setOpen(true)
                  onSearch?.(e.target.value)
                }}
                onFocus={(e) => {
                  onFocus?.(e)
                  if (!open) setOpen(true)
                }}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
              />
            ) : !multiPaths.length ? (
              <span className="yp-cascader__placeholder">{placeholder}</span>
            ) : null}
          </div>
        ) : (
          <div className="yp-cascader__selection yp-cascader__selection--single">
            {isFilterable && open ? (
              <input
                ref={searchInputRef}
                className="yp-cascader__search yp-cascader__search--active"
                value={query}
                placeholder={display || placeholder}
                disabled={disabled}
                readOnly={readonly}
                autoComplete="off"
                onChange={(e) => {
                  setQuery(e.target.value)
                  if (!open) setOpen(true)
                  onSearch?.(e.target.value)
                }}
                onFocus={(e) => {
                  onFocus?.(e)
                  if (!open) setOpen(true)
                }}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
              />
            ) : display ? (
              <span className="yp-cascader__value">{display}</span>
            ) : (
              <span className="yp-cascader__placeholder">{placeholder}</span>
            )}
          </div>
        )}
        {loading ? <span className="yp-cascader__loading" aria-hidden /> : null}
        {!loading && showClear ? (
          <button
            type="button"
            className="yp-cascader__clear"
            aria-label="Clear"
            onClick={(e) => {
              e.stopPropagation()
              setValue([])
              setQuery('')
              onClear?.()
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            ×
          </button>
        ) : null}
        {showArrow !== false && !loading ? (
          <span className="yp-cascader__arrow" aria-hidden />
        ) : null}
      </div>
      {open
        ? createPortal(
            <div
              ref={dropdownRef}
              className={`${cascaderDropdownClassName(
                true,
                resolveCascaderPopupClass({ popupClassName, popperClass, overlayClassName }),
              )} yp-cascader-dropdown--portal`}
              style={{
                position: 'fixed',
                top: panelPos.top,
                left: panelPos.left,
                zIndex: 3100,
              }}
            >
              {isFilterable && query.trim() ? (
                <div className="yp-cascader-dropdown__search-list">
                  {filteredFlat.length ? (
                    <div className="yp-cascader-dropdown__list" role="listbox">
                      {filteredFlat.map((item) => (
                        <div
                          key={item.path.join('/')}
                          role="option"
                          className={[
                            'yp-cascader-panel__item',
                            item.disabled ? 'yp-cascader-panel__item--disabled' : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => pickFlat(item)}
                        >
                          {item.labels.join(sep)}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="yp-cascader-dropdown__empty">{emptyText}</div>
                  )}
                </div>
              ) : (
                <div className="yp-cascader-dropdown__menus">
                  {loading ? (
                    <div className="yp-cascader-dropdown__loading">{loadingText}</div>
                  ) : panels.length ? (
                    panels.map((panel, idx) => (
                      <div key={idx} className="yp-cascader-panel">
                        {panel.map((item) => (
                          <div
                            key={String(item.value)}
                            className={[
                              'yp-cascader-panel__item',
                              activePath[idx] === item.value
                                ? 'yp-cascader-panel__item--active'
                                : '',
                              item.disabled ? 'yp-cascader-panel__item--disabled' : '',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => pick(item, idx)}
                            onMouseEnter={() => onHoverExpand(item, idx)}
                          >
                            <span>{item.label}</span>
                            {item.children?.length ? (
                              <span className="yp-cascader-panel__arrow">›</span>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    ))
                  ) : (
                    <div className="yp-cascader-dropdown__empty">{emptyText}</div>
                  )}
                </div>
              )}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
})

Cascader.displayName = 'YpCascader'
export default Cascader
