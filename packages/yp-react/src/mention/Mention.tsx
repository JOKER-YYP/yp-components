import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import {
  applyMentionInsert,
  buildMentionHighlightHtml,
  filterMentionOptions,
  findMentionRangeAtCursor,
  findMentionRanges,
  getMentionDropdownOffset,
  getMentionMatch,
  mentionClassName,
  mentionDropdownClassName,
  mentionOptionClassName,
  normalizeMentionOptions,
  resolveAutosizeRows,
  resolveMentionAutosize,
  resolveMentionClearable,
  resolveMentionEmptyText,
  resolveMentionFilterOption,
  resolveMentionHighlight,
  resolveMentionHighlightColor,
  resolveMentionPlacement,
  resolveMentionPrefixes,
  resolveMentionReadonly,
  resolveMentionSplit,
  resolveMentionType,
  type MentionBaseProps,
  type MentionMatch,
  type MentionOption,
} from 'yp-shared'

export interface MentionProps extends MentionBaseProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onSearch?: (pattern: string, prefix: string) => void
  onSelect?: (option: MentionOption, prefix: string) => void
  onFocus?: (e: FocusEvent<HTMLTextAreaElement | HTMLInputElement>) => void
  onBlur?: (e: FocusEvent<HTMLTextAreaElement | HTMLInputElement>) => void
  onClear?: () => void
  onWholeRemove?: (payload: { prefix: string; value: string }) => void
  className?: string
  renderLabel?: (option: MentionOption, index: number) => ReactNode
}

export interface MentionRef {
  focus: () => void
  blur: () => void
}

export const Mention = forwardRef<MentionRef, MentionProps>(function Mention(props, ref) {
  const {
    value,
    defaultValue = '',
    onChange,
    onSearch,
    onSelect,
    onFocus,
    onBlur,
    onClear,
    onWholeRemove,
    className,
    renderLabel,
    options = [],
    disabled,
    placeholder,
    loading,
    whole,
    checkIsWhole,
    rows,
  } = props

  const rootRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement | null>(null)
  const highlightRef = useRef<HTMLDivElement | null>(null)
  const [inner, setInner] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const [focused, setFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [match, setMatch] = useState<MentionMatch | null>(null)
  const [dropdownPos, setDropdownPos] = useState({ left: 0, top: 0 })
  const placement = resolveMentionPlacement(props)

  const currentValue = value ?? inner
  const mergedReadonly = resolveMentionReadonly(props)
  const inputType = resolveMentionType(props)
  const prefixes = useMemo(() => resolveMentionPrefixes(props.prefix), [props.prefix])
  const splitChar = resolveMentionSplit(props)
  const filterFn = resolveMentionFilterOption(props)
  const emptyText = resolveMentionEmptyText(props)
  const showClearable = resolveMentionClearable(props)
  const highlightEnabled = resolveMentionHighlight(props)
  const highlightColor = resolveMentionHighlightColor(props)
  const showClear =
    showClearable && !!currentValue && !disabled && !mergedReadonly
  const showLoading = Boolean(loading)

  const normalizedOptions = useMemo(
    () =>
      normalizeMentionOptions(options, {
        fieldNames: props.fieldNames,
        props: props.props,
        keys: props.keys,
      }),
    [options, props.fieldNames, props.props, props.keys],
  )

  const knownValues = useMemo(
    () => normalizedOptions.map((o) => String(o.value ?? '')),
    [normalizedOptions],
  )

  const mentionRanges = useMemo(
    () =>
      findMentionRanges(
        currentValue,
        prefixes,
        knownValues,
        splitChar,
        checkIsWhole,
      ),
    [currentValue, prefixes, knownValues, splitChar, checkIsWhole],
  )

  const highlightHtml = useMemo(
    () => buildMentionHighlightHtml(currentValue, mentionRanges, highlightColor),
    [currentValue, mentionRanges, highlightColor],
  )

  const filtered = useMemo(
    () => filterMentionOptions(normalizedOptions, match?.query ?? '', filterFn),
    [normalizedOptions, match?.query, filterFn],
  )

  const autosize = resolveMentionAutosize(props)
  const autosizeRows = resolveAutosizeRows(
    autosize === false ? undefined : autosize,
    rows ?? 2,
  )
  const rowConfig = autosizeRows === false ? null : autosizeRows
  const textareaRows = rowConfig?.minRows ?? rows ?? 3
  const textareaStyle: CSSProperties | undefined = rowConfig
    ? {
        minHeight: `${rowConfig.minRows * 1.6}em`,
        ...(rowConfig.maxRows != null ? { maxHeight: `${rowConfig.maxRows * 1.6}em` } : null),
        ...(autosize ? { overflow: 'auto' } : null),
      }
    : undefined

  const queryKey = match?.query ?? ''
  useEffect(() => {
    setActiveIndex(0)
  }, [queryKey])

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
  }))

  const syncHighlightScroll = () => {
    const input = inputRef.current
    const layer = highlightRef.current
    if (!input || !layer) return
    layer.scrollTop = input.scrollTop
    layer.scrollLeft = input.scrollLeft
  }

  const commit = (next: string) => {
    if (value === undefined) setInner(next)
    onChange?.(next)
  }

  const setCursor = (pos: number) => {
    requestAnimationFrame(() => {
      const el = inputRef.current
      if (!el) return
      el.focus()
      el.setSelectionRange(pos, pos)
    })
  }

  const setSelection = (start: number, end: number) => {
    requestAnimationFrame(() => {
      const el = inputRef.current
      if (!el) return
      el.focus()
      el.setSelectionRange(start, end)
    })
  }

  const updateDropdownPosition = (nextMatch: MentionMatch) => {
    const root = rootRef.current
    const input = inputRef.current
    if (!root || !input) return
    setDropdownPos(
      getMentionDropdownOffset({
        root,
        input,
        caretIndex: nextMatch.start,
        placement,
      }),
    )
  }

  const matchRef = useRef(match)
  matchRef.current = match

  const syncMentionFromCursor = (val = currentValue) => {
    if (disabled || mergedReadonly) {
      setOpen(false)
      setMatch(null)
      return
    }
    const el = inputRef.current
    const cursor = el?.selectionStart ?? val.length
    const nextMatch = getMentionMatch(val, cursor, prefixes, splitChar)
    const prev = matchRef.current
    const same =
      (!prev && !nextMatch) ||
      (Boolean(prev) &&
        Boolean(nextMatch) &&
        prev!.start === nextMatch!.start &&
        prev!.end === nextMatch!.end &&
        prev!.query === nextMatch!.query &&
        prev!.prefix === nextMatch!.prefix)
    if (!same) {
      setMatch(nextMatch)
      setOpen(Boolean(nextMatch))
      if (nextMatch) onSearch?.(nextMatch.query, nextMatch.prefix)
    } else if (nextMatch) {
      setOpen(true)
    } else {
      setOpen(false)
    }
    if (nextMatch) {
      requestAnimationFrame(() => updateDropdownPosition(nextMatch))
    }
  }

  const onKeyUp = (e: KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    if (
      open &&
      (e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'Enter' ||
        e.key === 'Escape')
    ) {
      return
    }
    syncMentionFromCursor()
  }

  const onInput = (next: string) => {
    commit(next)
    requestAnimationFrame(() => {
      syncMentionFromCursor(next)
      syncHighlightScroll()
    })
  }

  const pick = (opt: MentionOption) => {
    if (opt.disabled || !match) return
    const { next, cursor } = applyMentionInsert({
      value: currentValue,
      start: match.start,
      end: match.end,
      prefix: match.prefix,
      mentionValue: String(opt.value ?? ''),
      split: splitChar,
    })
    commit(next)
    onSelect?.(opt, match.prefix)
    setOpen(false)
    setMatch(null)
    setCursor(cursor)
  }

  const handleWholeBackspace = (e: KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    if (!whole || disabled || mergedReadonly) return false
    const el = inputRef.current
    if (!el) return false
    const cursor = el.selectionStart ?? currentValue.length
    const selectionEnd = el.selectionEnd ?? cursor
    const hit = findMentionRangeAtCursor(
      mentionRanges,
      cursor,
      el.selectionStart ?? cursor,
      selectionEnd,
    )
    if (!hit) return false

    e.preventDefault()
    if (hit.alreadySelected) {
      const next =
        currentValue.slice(0, hit.range.start) + currentValue.slice(hit.range.end)
      commit(next)
      onWholeRemove?.({ prefix: hit.range.prefix, value: hit.range.value })
      setCursor(hit.range.start)
      setOpen(false)
      return true
    }

    setSelection(hit.range.start, hit.range.end)
    setOpen(false)
    return true
  }

  const onKeydown = (e: KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    if (open && filtered.length) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => (i + 1) % filtered.length)
        return
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length)
        return
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        const opt = filtered[activeIndex]
        if (opt) pick(opt)
        return
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        return
      }
    }

    if (e.key === 'Backspace') {
      handleWholeBackspace(e)
    }
  }

  const overlayClass = highlightEnabled ? ' yp-mention__inner--overlay' : ''
  const controlProps = {
    ref: inputRef as never,
    className:
      (inputType === 'textarea'
        ? 'yp-mention__inner yp-mention__textarea'
        : 'yp-mention__inner yp-mention__input') + overlayClass,
    value: currentValue,
    placeholder,
    disabled,
    readOnly: mergedReadonly,
    onChange: (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) =>
      onInput(e.target.value),
    onKeyDown: onKeydown,
    onFocus: (e: FocusEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      setFocused(true)
      onFocus?.(e)
      syncMentionFromCursor()
    },
    onBlur: (e: FocusEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      setFocused(false)
      onBlur?.(e)
      setTimeout(() => setOpen(false), 150)
    },
    onClick: () => syncMentionFromCursor(),
    onKeyUp,
    onScroll: () => {
      syncHighlightScroll()
      if (match) updateDropdownPosition(match)
    },
  }

  const dropdownStyle: CSSProperties = {
    left: dropdownPos.left,
    top: dropdownPos.top,
    transform: placement === 'top' ? 'translateY(-100%)' : undefined,
  }

  return (
    <div
      ref={rootRef}
      className={mentionClassName(
        {
          ...props,
          disabled,
          type: inputType,
          focused,
        },
        className,
      )}
    >
      <div
        className={
          highlightEnabled
            ? 'yp-mention__control yp-mention__control--highlight'
            : 'yp-mention__control'
        }
      >
        {highlightEnabled ? (
          <div
            ref={highlightRef}
            className={
              inputType === 'textarea'
                ? 'yp-mention__highlight yp-mention__highlight--textarea'
                : 'yp-mention__highlight yp-mention__highlight--input'
            }
            aria-hidden
            dangerouslySetInnerHTML={{ __html: highlightHtml }}
          />
        ) : null}
        {inputType === 'textarea' ? (
          <textarea {...controlProps} rows={textareaRows} style={textareaStyle} />
        ) : (
          <input {...controlProps} type="text" />
        )}
        {showLoading || showClear ? (
          <span className="yp-mention__suffix">
            {showLoading ? <span className="yp-mention__loading" aria-hidden /> : null}
            {showClear ? (
              <button
                type="button"
                className="yp-mention__clear"
                aria-label="清空"
                tabIndex={-1}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  commit('')
                  setOpen(false)
                  setMatch(null)
                  onClear?.()
                  inputRef.current?.focus()
                }}
              >
                ×
              </button>
            ) : null}
          </span>
        ) : null}
      </div>

      {open ? (
        <div
          className={mentionDropdownClassName(props)}
          style={dropdownStyle}
          role="listbox"
        >
          {loading ? (
            <div className="yp-mention__loading-text">加载中</div>
          ) : filtered.length ? (
            filtered.map((opt, index) => (
              <div
                key={`${opt.value}-${index}`}
                role="option"
                className={mentionOptionClassName(opt, index === activeIndex)}
                aria-selected={index === activeIndex}
                onMouseDown={(e) => {
                  e.preventDefault()
                  pick(opt)
                }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                {renderLabel ? renderLabel(opt, index) : opt.label}
              </div>
            ))
          ) : (
            <div className="yp-mention__empty">{emptyText}</div>
          )}
        </div>
      ) : null}
    </div>
  )
})

Mention.displayName = 'YpMention'
export default Mention
