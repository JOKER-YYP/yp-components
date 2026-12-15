import {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  appendInputTags,
  collapseInputTags,
  inputTagClassName,
  isInputTagTriggerKey,
  moveInputTag,
  resolveInputTagAllowDuplicate,
  resolveInputTagClearable,
  resolveInputTagClosable,
  resolveInputTagCollapseCount,
  resolveInputTagDelimiters,
  resolveInputTagDraggable,
  resolveInputTagMax,
  resolveInputTagMaxLength,
  resolveInputTagSaveOnBlur,
  resolveInputTagTriggers,
  splitInputTagDraft,
  type InputTagBaseProps,
} from 'yp-shared'

export interface InputTagProps extends InputTagBaseProps {
  value?: string[]
  defaultValue?: string[]
  onChange?: (value: string[]) => void
  onInput?: (draft: string) => void
  onAddTag?: (value: string | string[]) => void
  onRemoveTag?: (value: string, index: number) => void
  onClear?: () => void
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  onDragTag?: (payload: { from: number; to: number; value: string[] }) => void
  className?: string
  prefix?: ReactNode
  suffix?: ReactNode
  renderTag?: (tag: string, index: number) => ReactNode
}

export interface InputTagRef {
  focus: () => void
  blur: () => void
}

export const InputTag = forwardRef<InputTagRef, InputTagProps>(function InputTag(props, ref) {
  const {
    size,
    disabled,
    readonly,
    placeholder = '回车添加标签',
    block,
    status,
    trigger = 'Enter',
    saveOnBlur = true,
    closable = true,
    autocomplete = 'off',
    id,
    name,
    autofocus,
    value,
    defaultValue = [],
    onChange,
    onInput,
    onAddTag,
    onRemoveTag,
    onClear,
    onFocus,
    onBlur,
    onDragTag,
    className,
    prefix,
    suffix,
    renderTag,
  } = props

  const [inner, setInner] = useState(defaultValue)
  const tags = value ?? inner
  const [draft, setDraft] = useState('')
  const [focused, setFocused] = useState(false)
  const composing = useRef(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const dragFrom = useRef<number | null>(null)

  const maxTags = resolveInputTagMax(props)
  const clearable = resolveInputTagClearable(props)
  const showClosable = resolveInputTagClosable({ closable }) && !disabled && !readonly
  const allowDuplicate = resolveInputTagAllowDuplicate(props)
  const doSaveOnBlur = resolveInputTagSaveOnBlur({ saveOnBlur })
  const canDrag = resolveInputTagDraggable(props) && !disabled && !readonly
  const triggers = useMemo(() => resolveInputTagTriggers({ trigger }), [trigger])
  const delimiters = useMemo(
    () =>
      resolveInputTagDelimiters({
        delimiter: props.delimiter,
        separators: props.separators,
      }),
    [props.delimiter, props.separators],
  )
  const maxLen = resolveInputTagMaxLength(props)
  const collapseKeep = resolveInputTagCollapseCount(props)
  const { visible, collapsed, collapsedCount } = collapseInputTags(tags, collapseKeep)
  const reachedMax = maxTags != null && tags.length >= maxTags
  const showClear = clearable && tags.length > 0 && !disabled && !readonly

  const commit = (next: string[]) => {
    if (value === undefined) setInner(next)
    onChange?.(next)
  }

  const tryAddFromDraft = (source = draft) => {
    if (disabled || readonly) return
    const candidates = splitInputTagDraft(source, delimiters)
    if (!candidates.length) return
    const { next, added } = appendInputTags(tags, candidates, {
      max: maxTags,
      allowDuplicate,
    })
    setDraft('')
    if (!added.length) return
    commit(next)
    onAddTag?.(added.length === 1 ? added[0] : added)
  }

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
  }))

  return (
    <div
      className={[
        inputTagClassName({ size, disabled, readonly, block, status, focused }),
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={() => {
        if (!disabled) inputRef.current?.focus()
      }}
    >
      {prefix ? <span className="yp-input-tag__prefix">{prefix}</span> : null}

      {visible.map((tag, index) => (
        <span
          key={`${tag}-${index}`}
          className="yp-input-tag__tag"
          draggable={canDrag}
          onDragStart={(e) => {
            if (!canDrag) return
            dragFrom.current = index
            e.dataTransfer.setData('text/plain', String(index))
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            if (!canDrag || dragFrom.current == null) return
            const fromValue = visible[dragFrom.current]
            const toValue = visible[index]
            const from = tags.indexOf(fromValue)
            const to = tags.indexOf(toValue)
            dragFrom.current = null
            if (from < 0 || to < 0 || from === to) return
            const next = moveInputTag(tags, from, to)
            commit(next)
            onDragTag?.({ from, to, value: next })
          }}
        >
          {renderTag ? renderTag(tag, index) : tag}
          {showClosable ? (
            <button
              type="button"
              className="yp-input-tag__tag-close"
              aria-label="移除标签"
              onClick={(e) => {
                e.stopPropagation()
                const realIndex = tags.indexOf(tag)
                if (realIndex < 0) return
                commit(tags.filter((_, i) => i !== realIndex))
                onRemoveTag?.(tag, realIndex)
              }}
            >
              ×
            </button>
          ) : null}
        </span>
      ))}

      {collapsedCount > 0 ? (
        <span
          className="yp-input-tag__tag yp-input-tag__tag--collapse"
          title={props.collapseTagsTooltip ? collapsed.join(', ') : undefined}
        >
          +{collapsedCount}
        </span>
      ) : null}

      {!reachedMax ? (
        <input
          ref={inputRef}
          className="yp-input-tag__input"
          id={id}
          name={name}
          disabled={disabled}
          readOnly={readonly}
          maxLength={maxLen}
          value={draft}
          placeholder={tags.length ? '' : placeholder}
          autoComplete={autocomplete}
          autoFocus={autofocus}
          onChange={(e) => {
            const next = e.target.value
            setDraft(next)
            onInput?.(next)
            if (!delimiters.length) return
            const last = next.slice(-1)
            const hit = delimiters.some((d) =>
              typeof d === 'string' ? last === d : d.test(last),
            )
            if (hit) tryAddFromDraft(next)
          }}
          onKeyDown={(e) => {
            if (composing.current) return
            if (isInputTagTriggerKey(e.key, triggers)) {
              e.preventDefault()
              tryAddFromDraft()
              return
            }
            if (e.key === 'Backspace' && !draft && tags.length && showClosable) {
              const last = tags[tags.length - 1]
              commit(tags.slice(0, -1))
              onRemoveTag?.(last, tags.length - 1)
            }
          }}
          onFocus={(e) => {
            setFocused(true)
            onFocus?.(e)
          }}
          onBlur={(e) => {
            setFocused(false)
            if (doSaveOnBlur) tryAddFromDraft()
            onBlur?.(e)
          }}
          onCompositionStart={() => {
            composing.current = true
          }}
          onCompositionEnd={() => {
            composing.current = false
          }}
        />
      ) : null}

      {showClear ? (
        <button
          type="button"
          className="yp-input-tag__clear"
          aria-label="清空"
          tabIndex={-1}
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.stopPropagation()
            commit([])
            setDraft('')
            onClear?.()
            inputRef.current?.focus()
          }}
        >
          <svg viewBox="0 0 16 16" aria-hidden>
            <circle cx="8" cy="8" r="6.2" />
            <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" />
          </svg>
        </button>
      ) : null}

      {suffix ? <span className="yp-input-tag__suffix">{suffix}</span> : null}
    </div>
  )
})

InputTag.displayName = 'YpInputTag'
