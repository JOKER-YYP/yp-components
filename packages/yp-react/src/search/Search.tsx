import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  normalizeSize,
  resolveSearchButtonLabel,
  resolveSearchClearable,
  resolveSearchEnterButton,
  resolveSearchHasTextButton,
  resolveSearchIconPlacement,
  resolveSearchReadonly,
  resolveSearchShowIcon,
  searchClassName,
  type SearchBaseProps,
  type SearchSource,
} from 'yp-shared'
import { Input, type InputRef } from '../input'

export interface SearchProps extends SearchBaseProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onSearch?: (
    value: string,
    event?: KeyboardEvent | MouseEvent | FocusEvent,
    info?: { source: SearchSource },
  ) => void
  onFocus?: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onBlur?: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onClear?: () => void
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  className?: string
  prefix?: ReactNode
  suffix?: ReactNode
  enterButtonNode?: ReactNode
  searchIcon?: ReactNode
}

export interface SearchRef {
  focus: () => void
  blur: () => void
  search: () => void
}

export const Search = forwardRef<SearchRef, SearchProps>(function Search(props, ref) {
  const {
    value,
    defaultValue = '',
    onChange,
    onSearch,
    onFocus,
    onBlur,
    onClear,
    onKeyDown,
    className,
    prefix,
    suffix,
    enterButtonNode,
    searchIcon,
    placeholder = '请输入关键词',
    disabled,
    loading = false,
    size,
    status,
    variant,
    bordered = true,
    borderless = false,
    round = false,
    block = false,
    maxlength,
    maxLength,
    autofocus,
    id,
    name,
    autocomplete,
    ariaLabel,
    searchOnClear = false,
  } = props

  const inputRef = useRef<InputRef | null>(null)
  const [inner, setInner] = useState(defaultValue)
  const [focused, setFocused] = useState(false)
  const currentValue = value !== undefined ? value : inner

  const enterButton = resolveSearchEnterButton(props)
  const hasTextButton = resolveSearchHasTextButton(enterButton)
  const buttonLabel = resolveSearchButtonLabel(enterButton)
  const clearable = resolveSearchClearable(props)
  const mergedReadonly = resolveSearchReadonly(props)
  const iconPlacement = resolveSearchIconPlacement(props)
  const showIcon = resolveSearchShowIcon(props)

  const commit = (next: string) => {
    if (value === undefined) setInner(next)
    onChange?.(next)
  }

  const fireSearch = (
    source: SearchSource,
    event?: KeyboardEvent | MouseEvent | FocusEvent,
  ) => {
    if (disabled || mergedReadonly) return
    if (loading && source === 'button') return
    onSearch?.(currentValue, event, { source })
  }

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
    search: () => fireSearch('button'),
  }))

  const defaultSearchIcon = (
    <svg className="yp-search__icon" viewBox="0 0 16 16" aria-hidden>
      <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M11 11l3.5 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )

  const iconSearchBtn = showIcon ? (
    <button
      type="button"
      className="yp-search__icon-btn"
      disabled={disabled || loading || mergedReadonly}
      aria-label={ariaLabel || '搜索'}
      onMouseDown={(e) => e.preventDefault()}
      onClick={(e) => fireSearch('button', e)}
    >
      {loading ? (
        <span className="yp-search__spinner" aria-hidden />
      ) : (
        searchIcon ?? defaultSearchIcon
      )}
    </button>
  ) : null

  const mergedPrefix =
    prefix || (iconSearchBtn && iconPlacement === 'left') ? (
      <>
        {iconPlacement === 'left' ? iconSearchBtn : null}
        {prefix}
      </>
    ) : undefined

  const mergedSuffix =
    suffix || (iconSearchBtn && iconPlacement === 'right') ? (
      <>
        {suffix}
        {iconPlacement === 'right' ? iconSearchBtn : null}
      </>
    ) : undefined

  return (
    <div
      className={searchClassName(
        {
          ...props,
          disabled,
          enterButton,
          focused,
          block,
          round,
        },
        className,
      )}
      role="search"
    >
      <div className="yp-search__field">
        <Input
          ref={inputRef}
          value={currentValue}
          size={normalizeSize(size)}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={mergedReadonly}
          clearable={clearable}
          allowClear={props.allowClear}
          loading={loading && showIcon && iconPlacement === 'right'}
          status={status}
          variant={variant}
          bordered={bordered}
          borderless={borderless}
          round={round}
          maxlength={maxlength}
          maxLength={maxLength}
          autofocus={autofocus}
          id={id}
          name={name}
          autocomplete={autocomplete}
          onChange={commit}
          onFocus={(e) => {
            setFocused(true)
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setFocused(false)
            onBlur?.(e)
          }}
          onClear={() => {
            onClear?.()
            if (searchOnClear) fireSearch('clear')
          }}
          onEnter={(e) => fireSearch('input', e)}
          onKeyDown={onKeyDown}
          prefix={mergedPrefix}
          suffix={mergedSuffix}
        />
      </div>
      {hasTextButton ? (
        <button
          type="button"
          className="yp-search__btn"
          disabled={disabled || loading || mergedReadonly}
          onClick={(e) => fireSearch('button', e)}
        >
          {loading ? (
            <span className="yp-search__spinner yp-search__spinner--light" aria-hidden />
          ) : null}
          {enterButtonNode ?? buttonLabel}
        </button>
      ) : null}
    </div>
  )
})

Search.displayName = 'YpSearch'
export default Search
