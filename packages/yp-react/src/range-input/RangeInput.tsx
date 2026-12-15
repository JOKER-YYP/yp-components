import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  normalizeRangeValue,
  normalizeSize,
  rangeHasValue,
  rangeInputClassName,
  resolveRangeClearable,
  resolveRangeInputProps,
  resolveRangePlaceholder,
  resolveRangeReadonly,
  resolveRangeSeparator,
  type RangeInputBaseProps,
  type RangeInputChangeTrigger,
  type RangeInputPosition,
  type RangeInputValue,
} from 'yp-shared'
import { Input, type InputRef } from '../input'

export interface RangeInputProps extends RangeInputBaseProps {
  value?: RangeInputValue
  defaultValue?: RangeInputValue
  onChange?: (
    value: RangeInputValue,
    context?: { position?: RangeInputPosition; trigger?: RangeInputChangeTrigger },
  ) => void
  onFocus?: (
    value: RangeInputValue,
    context: { e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>; position: RangeInputPosition },
  ) => void
  onBlur?: (
    value: RangeInputValue,
    context: { e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>; position: RangeInputPosition },
  ) => void
  onClear?: (context: { e?: MouseEvent; position: RangeInputPosition }) => void
  onEnter?: (
    value: RangeInputValue,
    context: { e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>; position: RangeInputPosition },
  ) => void
  className?: string
  suffix?: ReactNode
  labelNode?: ReactNode
  tipsNode?: ReactNode
  separatorNode?: ReactNode
}

export interface RangeInputRef {
  focus: (options?: { position?: RangeInputPosition }) => void
  blur: (options?: { position?: RangeInputPosition }) => void
}

export const RangeInput = forwardRef<RangeInputRef, RangeInputProps>(function RangeInput(
  props,
  ref,
) {
  const {
    value,
    defaultValue = ['', ''],
    onChange,
    onFocus,
    onBlur,
    onClear,
    onEnter,
    className,
    size,
    disabled,
    status,
    variant,
    bordered = true,
    borderless = false,
    round = false,
    block = false,
    tips,
    label,
    suffix,
    labelNode,
    tipsNode,
    separatorNode,
    autofocus = false,
    activeIndex,
    showClearIconOnEmpty = false,
  } = props

  const startRef = useRef<InputRef | null>(null)
  const endRef = useRef<InputRef | null>(null)
  const [inner, setInner] = useState<RangeInputValue>(() =>
    normalizeRangeValue(value ?? defaultValue),
  )
  const [focused, setFocused] = useState(false)
  const [activeSide, setActiveSide] = useState<0 | 1 | undefined>(undefined)

  useEffect(() => {
    if (value !== undefined) setInner(normalizeRangeValue(value))
  }, [value])

  const pair = value !== undefined ? normalizeRangeValue(value) : inner
  const separatorText = resolveRangeSeparator(props)
  const placeholders = resolveRangePlaceholder(props)
  const clearable = resolveRangeClearable(props)
  const mergedReadonly = resolveRangeReadonly(props)
  const showClearBtn =
    clearable &&
    !disabled &&
    !mergedReadonly &&
    (rangeHasValue(pair) || showClearIconOnEmpty)

  const startExtra = resolveRangeInputProps(props, 0)
  const endExtra = resolveRangeInputProps(props, 1)

  const commit = (
    next: RangeInputValue,
    context?: { position?: RangeInputPosition; trigger?: RangeInputChangeTrigger },
  ) => {
    if (value === undefined) setInner(next)
    onChange?.(next, context)
  }

  useImperativeHandle(ref, () => ({
    focus: (options) => {
      const pos = options?.position ?? 'first'
      if (pos === 'second') endRef.current?.focus()
      else startRef.current?.focus()
    },
    blur: (options) => {
      const pos = options?.position ?? 'all'
      if (pos === 'first') startRef.current?.blur()
      else if (pos === 'second') endRef.current?.blur()
      else {
        startRef.current?.blur()
        endRef.current?.blur()
      }
    },
  }))

  const clearIcon = (
    <svg viewBox="0 0 16 16" width={14} height={14} aria-hidden>
      <circle cx="8" cy="8" r="7" fill="currentColor" opacity={0.25} />
      <path
        d="M5.5 5.5l5 5M10.5 5.5l-5 5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )

  return (
    <div
      className={rangeInputClassName(
        {
          ...props,
          focused,
          block,
          round,
          borderless,
          activeIndex: activeIndex ?? activeSide,
        },
        className,
      )}
    >
      {label || labelNode ? (
        <span className="yp-range-input__label">{labelNode ?? label}</span>
      ) : null}
      <div className="yp-range-input__body">
        <Input
          ref={startRef}
          size={normalizeSize(size)}
          placeholder={placeholders[0]}
          disabled={disabled}
          readOnly={mergedReadonly}
          clearable={clearable}
          allowClear={props.allowClear}
          status={status}
          variant={variant}
          bordered={bordered}
          borderless={borderless}
          round={round}
          autofocus={autofocus}
          value={pair[0]}
          onChange={(v) => commit([v, pair[1]], { position: 'first', trigger: 'input' })}
          onFocus={(e) => {
            setFocused(true)
            setActiveSide(0)
            onFocus?.(pair, { e, position: 'first' })
          }}
          onBlur={(e) => {
            setFocused(false)
            setActiveSide(undefined)
            onBlur?.(pair, { e, position: 'first' })
          }}
          onClear={() => onClear?.({ position: 'first' })}
          onEnter={(e) => onEnter?.(pair, { e, position: 'first' })}
          {...startExtra}
        />
        <span className="yp-range-input__sep">{separatorNode ?? separatorText}</span>
        <Input
          ref={endRef}
          size={normalizeSize(size)}
          placeholder={placeholders[1]}
          disabled={disabled}
          readOnly={mergedReadonly}
          clearable={clearable}
          allowClear={props.allowClear}
          status={status}
          variant={variant}
          bordered={bordered}
          borderless={borderless}
          round={round}
          value={pair[1]}
          onChange={(v) => commit([pair[0], v], { position: 'second', trigger: 'input' })}
          onFocus={(e) => {
            setFocused(true)
            setActiveSide(1)
            onFocus?.(pair, { e, position: 'second' })
          }}
          onBlur={(e) => {
            setFocused(false)
            setActiveSide(undefined)
            onBlur?.(pair, { e, position: 'second' })
          }}
          onClear={() => onClear?.({ position: 'second' })}
          onEnter={(e) => onEnter?.(pair, { e, position: 'second' })}
          {...endExtra}
        />
        {showClearBtn ? (
          <button
            type="button"
            className="yp-range-input__clear"
            aria-label="清空"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => {
              commit(['', ''], { position: 'all', trigger: 'clear' })
              onClear?.({ e, position: 'all' })
            }}
          >
            {clearIcon}
          </button>
        ) : null}
        {suffix ? <span className="yp-range-input__suffix">{suffix}</span> : null}
      </div>
      {tips || tipsNode ? (
        <div className="yp-range-input__tips">{tipsNode ?? tips}</div>
      ) : null}
    </div>
  )
})

RangeInput.displayName = 'YpRangeInput'
export default RangeInput
