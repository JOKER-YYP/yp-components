import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type WheelEvent,
} from 'react'
import {
  clampNumber,
  formatInputNumberDisplay,
  inputNumberClassName,
  normalizeInputNumberValue,
  parseInputNumberText,
  preciseAdd,
  resolveInputNumberClearable,
  resolveInputNumberControls,
  resolveInputNumberStatus,
  resolveInputNumberTheme,
  resolveValueOnClear,
  type InputNumberBaseProps,
} from 'yp-shared'

export interface InputNumberProps
  extends InputNumberBaseProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      'size' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step' | 'prefix' | 'onFocus' | 'onBlur'
    > {
  value?: number | null
  defaultValue?: number | null
  onChange?: (value: number | null) => void
  onClear?: () => void
  onEnter?: (event: KeyboardEvent<HTMLInputElement>) => void
  onStep?: (value: number | null, info: { offset: number; type: 'up' | 'down' }) => void
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void
  prefix?: ReactNode
  suffix?: ReactNode
  label?: ReactNode
  tipsNode?: ReactNode
}

export interface InputNumberRef {
  focus: () => void
  blur: () => void
  input: HTMLInputElement | null
}

const ClearIcon = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="8" cy="8" r="6.2" />
    <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" />
  </svg>
)

export const InputNumber = forwardRef<InputNumberRef, InputNumberProps>(function InputNumber(
  props,
  ref,
) {
  const {
    size,
    disabled,
    readonly,
    min,
    max,
    step = 1,
    stepStrictly,
    precision,
    decimalPlaces,
    controls = true,
    showButton,
    controlsPosition,
    theme,
    buttonPlacement,
    status,
    variant,
    bordered = true,
    borderless = false,
    round,
    block,
    autoWidth,
    align,
    tips,
    tipsNode,
    placeholder,
    name,
    id,
    autoFocus,
    autofocus,
    clearable,
    allowClear,
    valueOnClear,
    keyboard = true,
    changeOnWheel,
    allowInputOverLimit,
    formatter,
    format,
    parser,
    parse,
    value,
    defaultValue,
    className,
    style,
    prefix,
    suffix,
    label,
    onChange,
    onClear,
    onEnter,
    onStep,
    onFocus,
    onBlur,
    ...rest
  } = props

  const baseProps: InputNumberBaseProps = {
    size,
    disabled,
    readonly,
    min,
    max,
    step,
    stepStrictly,
    precision,
    decimalPlaces,
    controls,
    showButton,
    controlsPosition,
    theme,
    buttonPlacement,
    status,
    variant,
    bordered,
    borderless,
    round,
    block,
    autoWidth,
    align,
    tips,
    placeholder,
    name,
    id,
    autofocus: autofocus ?? autoFocus,
    clearable,
    allowClear,
    valueOnClear,
    keyboard,
    changeOnWheel,
    allowInputOverLimit,
    formatter,
    format,
    parser,
    parse,
  }

  const inputEl = useRef<HTMLInputElement | null>(null)
  const [uncontrolled, setUncontrolled] = useState<number | null>(defaultValue ?? null)
  const [drafting, setDrafting] = useState<string | null>(null)
  const controlled = value !== undefined
  const current = controlled ? (value ?? null) : uncontrolled

  const showControls = resolveInputNumberControls(baseProps)
  const resolvedTheme = resolveInputNumberTheme(baseProps)
  const clearableResolved = resolveInputNumberClearable(baseProps)
  const statusResolved = resolveInputNumberStatus(baseProps)

  const display =
    drafting != null ? drafting : formatInputNumberDisplay(current, baseProps)
  const showClear = clearableResolved && !disabled && !readonly && current != null
  const atMin = current != null && min != null && current <= min
  const atMax = current != null && max != null && current >= max

  useImperativeHandle(ref, () => ({
    focus: () => inputEl.current?.focus(),
    blur: () => inputEl.current?.blur(),
    input: inputEl.current,
  }))

  const commit = (raw: number | null, opts: { clamp?: boolean } = {}) => {
    const next = normalizeInputNumberValue(raw, baseProps, { clamp: opts.clamp ?? true })
    setDrafting(null)
    if (!controlled) setUncontrolled(next)
    onChange?.(next)
    return next
  }

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value
    setDrafting(text)
    commit(parseInputNumberText(text, baseProps, current), {
      clamp: !allowInputOverLimit,
    })
  }

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    commit(parseInputNumberText(e.target.value, baseProps, current), { clamp: true })
    onBlur?.(e)
  }

  const handleClear = () => {
    commit(resolveValueOnClear(valueOnClear, min, max))
    onClear?.()
    inputEl.current?.focus()
  }

  const stepBy = (delta: number) => {
    if (disabled || readonly) return
    const base = current ?? 0
    const next = clampNumber(preciseAdd(base, delta, precision ?? decimalPlaces), min, max)
    const committed = commit(next)
    onStep?.(committed, { offset: delta, type: delta >= 0 ? 'up' : 'down' })
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      onEnter?.(e)
      commit(parseInputNumberText(e.currentTarget.value, baseProps, current), { clamp: true })
      return
    }
    if (keyboard === false || disabled || readonly) return
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      stepBy(step)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      stepBy(-step)
    }
  }

  const handleWheel = (e: WheelEvent<HTMLInputElement>) => {
    if (!changeOnWheel || disabled || readonly) return
    if (document.activeElement !== inputEl.current) return
    e.preventDefault()
    stepBy(e.deltaY < 0 ? step : -step)
  }

  const wrapClass = [
    'yp-input-number-wrap',
    block && !autoWidth && 'yp-input-number-wrap--block',
    autoWidth && 'yp-input-number-wrap--auto-width',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={wrapClass}>
      <div
        className={inputNumberClassName(baseProps, className, {
          clear: showClear,
          affix: !!(prefix || label || suffix),
        })}
        style={style}
      >
        {showControls && resolvedTheme === 'row' ? (
          <button
            type="button"
            className="yp-input-number__btn--side yp-input-number__btn--decrease"
            disabled={disabled || readonly || atMin}
            aria-label="Decrease"
            tabIndex={-1}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => stepBy(-step)}
          >
            −
          </button>
        ) : null}
        {prefix || label ? (
          <span className="yp-input-number__prefix">
            {prefix}
            {label}
          </span>
        ) : null}
        <div className="yp-input-number__handler">
          <input
            {...rest}
            ref={inputEl}
            id={id}
            name={name}
            className="yp-input-number__input"
            type="text"
            inputMode="decimal"
            value={display}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readonly}
            autoFocus={autofocus ?? autoFocus}
            onChange={handleInput}
            onFocus={onFocus}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            onWheel={handleWheel}
          />
          {showClear ? (
            <button
              type="button"
              className="yp-input-number__clear"
              aria-label="Clear"
              tabIndex={-1}
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleClear}
            >
              {ClearIcon}
            </button>
          ) : null}
        </div>
        {suffix ? <span className="yp-input-number__suffix">{suffix}</span> : null}
        {showControls && resolvedTheme === 'row' ? (
          <button
            type="button"
            className="yp-input-number__btn--side yp-input-number__btn--increase"
            disabled={disabled || readonly || atMax}
            aria-label="Increase"
            tabIndex={-1}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => stepBy(step)}
          >
            +
          </button>
        ) : null}
        {showControls && resolvedTheme === 'column' ? (
          <div className="yp-input-number__controls">
            <button
              type="button"
              className="yp-input-number__btn"
              disabled={disabled || readonly || atMax}
              aria-label="Increase"
              tabIndex={-1}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => stepBy(step)}
            >
              +
            </button>
            <button
              type="button"
              className="yp-input-number__btn"
              disabled={disabled || readonly || atMin}
              aria-label="Decrease"
              tabIndex={-1}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => stepBy(-step)}
            >
              −
            </button>
          </div>
        ) : null}
      </div>
      {tips || tipsNode ? (
        <div
          className={['yp-input-number__tips', statusResolved && `yp-input-number__tips--${statusResolved}`]
            .filter(Boolean)
            .join(' ')}
        >
          {tipsNode ?? tips}
        </div>
      ) : null}
    </div>
  )
})

InputNumber.displayName = 'YpInputNumber'
export default InputNumber
