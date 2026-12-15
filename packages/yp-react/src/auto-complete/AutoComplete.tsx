import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import {
  autoCompleteClassName,
  autoCompleteDropdownClassName,
  autoCompleteOptionClassName,
  filterAutoCompleteOptions,
  highlightAutoCompleteLabel,
  resolveAutoCompleteClearable,
  resolveAutoCompleteDebounce,
  resolveAutoCompleteEmptyText,
  resolveAutoCompleteFilterOption,
  resolveAutoCompleteFitWidth,
  resolveAutoCompleteHighlightFirst,
  resolveAutoCompleteOptions,
  resolveAutoCompletePopupClass,
  runAutoCompleteFetch,
  type AutoCompleteBaseProps,
  type AutoCompleteOption,
} from 'yp-shared'
import { useClickOutside } from '../hooks/useClickOutside'

export interface AutoCompleteProps extends AutoCompleteBaseProps {
  value?: string
  defaultValue?: string
  defaultOpen?: boolean
  onChange?: (value: string) => void
  onSelect?: (value: string, option: AutoCompleteOption) => void
  onSearch?: (value: string) => void
  onClear?: () => void
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  onOpenChange?: (open: boolean) => void
  className?: string
  children?: ReactNode
}

export interface AutoCompleteRef {
  focus: () => void
  blur: () => void
  close: () => void
}

export const AutoComplete = forwardRef<AutoCompleteRef, AutoCompleteProps>(function AutoComplete(
  props,
  ref,
) {
  const {
    size,
    disabled,
    readonly,
    placeholder = '请输入',
    block,
    status,
    loading,
    hideLoading = false,
    highlightKeyword = true,
    fetchSuggestions,
    triggerOnFocus = true,
    selectWhenUnmatched = false,
    backfill = false,
    blurAfterSelect = false,
    clearAfterSelect = false,
    open: openProp,
    defaultOpen = false,
    value,
    defaultValue = '',
    options,
    dataSource,
    valueKey,
    maxHeight,
    onChange,
    onSelect,
    onSearch,
    onClear,
    onFocus,
    onBlur,
    onOpenChange,
    className,
  } = props

  const [inner, setInner] = useState(defaultValue)
  const current = value ?? inner
  const [innerOpen, setInnerOpen] = useState(defaultOpen)
  const isOpen = openProp ?? innerOpen
  const [activeIndex, setActiveIndex] = useState(-1)
  const [remoteOptions, setRemoteOptions] = useState<AutoCompleteOption[]>([])
  const [remoteLoading, setRemoteLoading] = useState(false)
  const [backfillCache, setBackfillCache] = useState<string | null>(null)
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0, width: 200 })

  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const fetchTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const listboxId = useRef(`yp-ac-${Math.random().toString(36).slice(2, 9)}`).current

  const clearable = resolveAutoCompleteClearable(props)
  const filterOption = resolveAutoCompleteFilterOption(props)
  const highlightFirst = resolveAutoCompleteHighlightFirst(props)
  const fitWidth = resolveAutoCompleteFitWidth(props)
  const emptyText = resolveAutoCompleteEmptyText(props)
  const popupExtra = resolveAutoCompletePopupClass(props)
  const debounceMs = resolveAutoCompleteDebounce(props)
  const isRemote = Boolean(fetchSuggestions)
  const showLoading = Boolean((loading || remoteLoading) && !hideLoading)
  const showClear = clearable && !!current && !disabled && !readonly
  const doHighlight = highlightKeyword !== false && !isRemote
  const displayValue = backfillCache != null && isOpen ? backfillCache : current

  const staticOptions = useMemo(
    () => resolveAutoCompleteOptions({ options, dataSource, valueKey }),
    [options, dataSource, valueKey],
  )
  const suggestions = useMemo(() => {
    if (isRemote) return remoteOptions.filter((o) => !o.disabled)
    return filterAutoCompleteOptions(staticOptions, current, filterOption)
  }, [current, filterOption, isRemote, remoteOptions, staticOptions])

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp == null) setInnerOpen(next)
      onOpenChange?.(next)
      if (!next) {
        setActiveIndex(-1)
        setBackfillCache(null)
      } else if (highlightFirst && suggestions.length) {
        setActiveIndex(0)
      }
    },
    [highlightFirst, onOpenChange, openProp, suggestions.length],
  )

  const updatePanelPos = useCallback(() => {
    const el = rootRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPanelPos({ top: rect.bottom + 4, left: rect.left, width: Math.max(rect.width, 120) })
  }, [])

  useEffect(() => {
    if (!isOpen) return
    updatePanelPos()
    const onWin = () => updatePanelPos()
    window.addEventListener('resize', onWin)
    window.addEventListener('scroll', onWin, true)
    return () => {
      window.removeEventListener('resize', onWin)
      window.removeEventListener('scroll', onWin, true)
    }
  }, [isOpen, updatePanelPos])

  useClickOutside(rootRef, () => {
    if (isOpen) setOpen(false)
  }, isOpen)

  useEffect(
    () => () => {
      if (fetchTimer.current) clearTimeout(fetchTimer.current)
    },
    [],
  )

  const commit = useCallback(
    (next: string) => {
      if (value === undefined) setInner(next)
      onChange?.(next)
    },
    [onChange, value],
  )

  const fetchRemote = useCallback(
    async (query: string) => {
      if (!fetchSuggestions) return
      setRemoteLoading(true)
      try {
        const list = await runAutoCompleteFetch(fetchSuggestions, query)
        setRemoteOptions(list)
        if (highlightFirst && list.length) setActiveIndex(0)
      } finally {
        setRemoteLoading(false)
      }
      setOpen(true)
    },
    [fetchSuggestions, highlightFirst, setOpen],
  )

  const requestSuggestions = useCallback(
    (query: string, immediate = false) => {
      onSearch?.(query)
      if (!isRemote) {
        setOpen(true)
        return
      }
      if (fetchTimer.current) clearTimeout(fetchTimer.current)
      const wait = immediate ? 0 : debounceMs
      if (wait <= 0) {
        void fetchRemote(query)
        return
      }
      fetchTimer.current = setTimeout(() => {
        fetchTimer.current = null
        void fetchRemote(query)
      }, wait)
    },
    [debounceMs, fetchRemote, isRemote, onSearch, setOpen],
  )

  const pick = useCallback(
    (opt: AutoCompleteOption) => {
      if (opt.disabled) return
      setBackfillCache(null)
      if (clearAfterSelect) commit('')
      else commit(opt.value)
      onSelect?.(opt.value, opt)
      setOpen(false)
      if (blurAfterSelect) inputRef.current?.blur()
      else inputRef.current?.focus()
    },
    [blurAfterSelect, clearAfterSelect, commit, onSelect, setOpen],
  )

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
    close: () => setOpen(false),
  }))

  const dropdownStyle: CSSProperties = {
    position: 'fixed',
    top: panelPos.top,
    left: panelPos.left,
    zIndex: 3100,
    ...(fitWidth
      ? { width: panelPos.width, minWidth: panelPos.width }
      : { minWidth: panelPos.width }),
    ...(maxHeight != null
      ? {
          maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight,
          overflow: 'auto',
        }
      : null),
  }

  const inputSizeClass =
    size && size !== 'md' && size !== 'medium' && size !== 'default'
      ? `yp-input--${size === 'small' || size === 'sm' ? 'sm' : size === 'large' || size === 'lg' ? 'lg' : size}`
      : ''

  return (
    <div
      ref={rootRef}
      className={[
        autoCompleteClassName({
          size,
          disabled,
          readonly,
          block,
          status,
          open: isOpen,
          loading: showLoading,
        }),
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          setOpen(false)
        }
      }}
    >
      <div className="yp-auto-complete__inner">
        <div
          className={[
            'yp-input',
            inputSizeClass,
            disabled && 'yp-input--disabled',
            status && `yp-input--${status}`,
            (showClear || showLoading) && 'yp-input--with-suffix',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <input
            ref={inputRef}
            className="yp-input__inner"
            type="text"
            role="combobox"
            aria-expanded={isOpen}
            aria-autocomplete="list"
            aria-controls={listboxId}
            value={displayValue}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readonly}
            onChange={(e) => {
              setBackfillCache(null)
              commit(e.target.value)
              requestSuggestions(e.target.value)
            }}
            onFocus={(e) => {
              onFocus?.(e)
              if (disabled || readonly) return
              if (triggerOnFocus) {
                requestSuggestions(current, true)
                setOpen(true)
              }
            }}
            onBlur={onBlur}
            onKeyDown={(e) => {
              const list = suggestions
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                if (!isOpen) {
                  requestSuggestions(current, true)
                  setOpen(true)
                  return
                }
                if (!list.length) return
                const next = activeIndex < list.length - 1 ? activeIndex + 1 : 0
                setActiveIndex(next)
                if (backfill) setBackfillCache(list[next]?.value ?? null)
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                if (!isOpen || !list.length) return
                const next = activeIndex <= 0 ? list.length - 1 : activeIndex - 1
                setActiveIndex(next)
                if (backfill) setBackfillCache(list[next]?.value ?? null)
              } else if (e.key === 'Enter') {
                if (isOpen && activeIndex >= 0 && list[activeIndex]) {
                  e.preventDefault()
                  pick(list[activeIndex])
                } else if (selectWhenUnmatched) {
                  onSelect?.(current, { value: current, label: current })
                }
              }
            }}
          />
          {showLoading || showClear ? (
            <span className="yp-input__suffix">
              {showLoading ? <span className="yp-input__loading" aria-hidden /> : null}
              {showClear ? (
                <button
                  type="button"
                  className="yp-input__clear"
                  aria-label="清空"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    commit('')
                    onClear?.()
                    setRemoteOptions([])
                    requestSuggestions('', true)
                    inputRef.current?.focus()
                  }}
                >
                  <svg viewBox="0 0 16 16" aria-hidden>
                    <circle cx="8" cy="8" r="6.2" />
                    <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" />
                  </svg>
                </button>
              ) : null}
            </span>
          ) : null}
        </div>

        {isOpen && typeof document !== 'undefined'
          ? createPortal(
              <div
                id={listboxId}
                role="listbox"
                className={autoCompleteDropdownClassName(true, true, popupExtra)}
                style={dropdownStyle}
              >
                {showLoading ? (
                  <div className="yp-auto-complete-dropdown__loading">加载中</div>
                ) : suggestions.length ? (
                  suggestions.map((opt, index) => {
                    const parts = doHighlight
                      ? highlightAutoCompleteLabel(opt.label ?? opt.value, current)
                      : null
                    return (
                      <div
                        key={`${opt.value}-${index}`}
                        role="option"
                        aria-selected={activeIndex === index}
                        className={autoCompleteOptionClassName(
                          opt,
                          activeIndex === index,
                          opt.value === current,
                        )}
                        onMouseDown={(e) => {
                          e.preventDefault()
                          pick(opt)
                        }}
                        onMouseEnter={() => setActiveIndex(index)}
                      >
                        {parts
                          ? parts.map((part, pi) => (
                              <span
                                key={pi}
                                className={part.matched ? 'yp-auto-complete-dropdown__mark' : undefined}
                              >
                                {part.text}
                              </span>
                            ))
                          : opt.label ?? opt.value}
                      </div>
                    )
                  })
                ) : (
                  <div className="yp-auto-complete-dropdown__empty">{emptyText}</div>
                )}
              </div>,
              document.body,
            )
          : null}
      </div>
    </div>
  )
})

AutoComplete.displayName = 'YpAutoComplete'
