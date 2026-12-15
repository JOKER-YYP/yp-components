import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react'
import {
  inputCountText,
  inputWrapperClassName,
  resolveAutosizeRows,
  resolveConfigSize,
  resolveInputClearable,
  resolveInputMaxLength,
  resolveInputMinLength,
  resolveInputShowCount,
  resolveInputStatus,
  resolveShowPassword,
  type ComponentSize,
  type InputBaseProps,
  type InputType,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'
import { useConfig } from '../config-provider/useConfig'

export interface InputProps
  extends InputBaseProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      | 'size'
      | 'type'
      | 'value'
      | 'defaultValue'
      | 'onChange'
      | 'onInput'
      | 'prefix'
      | 'onKeyDown'
      | 'maxLength'
      | 'minLength'
      | 'autoComplete'
      | 'autoFocus'
    > {
  value?: string
  defaultValue?: string
  onChange?: (value: string, event?: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onInput?: (value: string, event?: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onClear?: () => void
  onEnter?: (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  prefix?: ReactNode
  suffix?: ReactNode
  addonBefore?: ReactNode
  addonAfter?: ReactNode
  prepend?: ReactNode
  append?: ReactNode
  tipsNode?: ReactNode
  type?: InputType
  /** React 原生别名 → autocomplete / autofocus */
  autoComplete?: string
  autoFocus?: boolean
}

export interface InputRef {
  focus: () => void
  blur: () => void
  select: () => void
  input: HTMLInputElement | HTMLTextAreaElement | null
}

const ClearIcon = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="8" cy="8" r="6.2" />
    <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" />
  </svg>
)

const EyeIcon = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
    <circle cx="8" cy="8" r="2.2" />
  </svg>
)

const EyeOffIcon = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
    <path d="M3 13L13 3" />
  </svg>
)

export const Input = forwardRef<InputRef, InputProps>(function Input(props, ref) {
  const {
    type = 'text',
    size,
    disabled,
    readonly,
    clearable,
    allowClear,
    showClearIconOnEmpty,
    showPassword,
    showPasswordOn,
    maxlength,
    maxLength,
    minlength,
    minLength,
    showCount,
    showWordLimit,
    showLimitNumber,
    status,
    variant,
    bordered,
    borderless,
    round,
    loading,
    block,
    autoWidth,
    align,
    tips,
    tipsNode,
    rows = 3,
    autosize,
    resize,
    placeholder,
    name,
    autoComplete,
    autocomplete,
    autoFocus,
    autofocus,
    id,
    value,
    defaultValue,
    className,
    style,
    prefix,
    suffix,
    addonBefore,
    addonAfter,
    prepend,
    append,
    onChange,
    onInput,
    onClear,
    onEnter,
    onKeyDown,
    onFocus,
    onBlur,
    ...rest
  } = props

  const form = useFormContext()
  const formItem = useFormItemContext()
  const config = useConfig()
  const mergedSize = (size ??
    formItem?.size ??
    form?.size ??
    resolveConfigSize(config)) as
    | ComponentSize
    | 'small'
    | 'medium'
    | 'large'
    | 'default'
    | undefined
  const mergedDisabled = Boolean(
    disabled || form?.disabled || config.componentDisabled,
  )

  const baseProps: InputBaseProps = {
    type,
    size: mergedSize,
    disabled: mergedDisabled,
    readonly,
    clearable,
    allowClear,
    showClearIconOnEmpty,
    showPassword,
    showPasswordOn,
    maxlength,
    maxLength,
    minlength,
    minLength,
    showCount,
    showWordLimit,
    showLimitNumber,
    status,
    variant,
    bordered,
    borderless,
    round,
    loading,
    block,
    autoWidth,
    align,
    tips,
    rows,
    autosize,
    resize,
    placeholder,
    name,
    autocomplete: autocomplete ?? autoComplete,
    autofocus: autofocus ?? autoFocus,
    id,
  }

  const isTextarea = type === 'textarea'
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [uncontrolled, setUncontrolled] = useState(defaultValue ?? '')
  const controlled = value !== undefined
  const str = controlled ? (value ?? '') : uncontrolled
  const inputEl = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null)

  const maxLen = resolveInputMaxLength(baseProps)
  const minLen = resolveInputMinLength(baseProps)
  const clearableResolved = resolveInputClearable(baseProps)
  const countEnabled = resolveInputShowCount(baseProps)
  const passwordMode = resolveShowPassword(baseProps)
  const statusResolved = resolveInputStatus(baseProps)
  const autosizeOpt = resolveAutosizeRows(autosize, rows)

  const before = addonBefore ?? prepend
  const after = addonAfter ?? append
  const hasAddon = !!(before || after)

  const showClear =
    clearableResolved && !mergedDisabled && !readonly && (showClearIconOnEmpty || str.length > 0)
  const showSuffix =
    showClear || !!passwordMode || (countEnabled && !isTextarea) || !!loading || !!suffix
  const inputType =
    type === 'password' && passwordMode
      ? passwordVisible
        ? 'text'
        : 'password'
      : isTextarea
        ? 'text'
        : type

  const wrapClass = [
    'yp-input-wrap',
    block && !autoWidth && 'yp-input-wrap--block',
    autoWidth && 'yp-input-wrap--auto-width',
  ]
    .filter(Boolean)
    .join(' ')

  const textareaStyle: CSSProperties = {
    ...(resize ? { resize } : null),
    ...(autosizeOpt
      ? {
          minHeight: `${autosizeOpt.minRows * 1.6}em`,
          maxHeight: autosizeOpt.maxRows != null ? `${autosizeOpt.maxRows * 1.6}em` : undefined,
          overflowY: (autosizeOpt.maxRows != null ? 'auto' : 'hidden') as CSSProperties['overflowY'],
        }
      : null),
  }

  useImperativeHandle(ref, () => ({
    focus: () => inputEl.current?.focus(),
    blur: () => inputEl.current?.blur(),
    select: () => inputEl.current?.select(),
    input: inputEl.current,
  }))

  useEffect(() => {
    const el = inputEl.current
    if (!el || !isTextarea || !autosizeOpt) return
    el.style.height = 'auto'
    const line = parseFloat(getComputedStyle(el).lineHeight) || 22
    const minH = autosizeOpt.minRows * line
    const maxH = autosizeOpt.maxRows != null ? autosizeOpt.maxRows * line : Infinity
    el.style.height = `${Math.min(Math.max(el.scrollHeight, minH), maxH)}px`
  }, [str, autosize, rows, isTextarea, autosizeOpt])

  const commit = (next: string, event?: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!controlled) setUncontrolled(next)
    onChange?.(next, event)
    onInput?.(next, event)
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    commit(e.target.value, e)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onKeyDown?.(e)
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) onEnter?.(e)
  }

  const handleClear = () => {
    commit('')
    onClear?.()
    inputEl.current?.focus()
  }

  const onEyeClick = (e: MouseEvent) => {
    if (passwordMode === 'mousedown') {
      e.preventDefault()
      return
    }
    setPasswordVisible((v) => !v)
  }

  const onEyeMouseDown = (e: MouseEvent) => {
    if (passwordMode !== 'mousedown') return
    e.preventDefault()
    setPasswordVisible(true)
    const up = () => {
      setPasswordVisible(false)
      window.removeEventListener('mouseup', up)
    }
    window.addEventListener('mouseup', up)
  }

  const valueProps = controlled
    ? { value: value ?? '' }
    : { defaultValue: defaultValue }

  const sharedField = {
    id,
    name,
    placeholder,
    disabled: mergedDisabled,
    readOnly: readonly,
    maxLength: maxLen,
    minLength: minLen,
    autoFocus: autofocus ?? autoFocus,
    onChange: handleChange,
    onFocus: onFocus as ((e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void) | undefined,
    onBlur: onBlur as ((e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void) | undefined,
    onKeyDown: handleKeyDown,
    ...valueProps,
  }

  const field = isTextarea ? (
    <textarea
      {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
      {...sharedField}
      ref={inputEl as never}
      className="yp-input__inner yp-input__textarea"
      rows={autosizeOpt ? autosizeOpt.minRows : rows}
      style={textareaStyle}
    />
  ) : (
    <input
      {...rest}
      {...sharedField}
      ref={inputEl as never}
      className="yp-input__inner"
      type={inputType}
      autoComplete={autocomplete ?? autoComplete}
    />
  )

  return (
    <div className={wrapClass}>
      <div className={hasAddon ? 'yp-input-wrap__row' : 'yp-input-wrap__solo'}>
        {before ? <span className="yp-input-group__addon yp-input-group__addon--before">{before}</span> : null}
        <div className={inputWrapperClassName(baseProps, className)} style={style}>
          {prefix ? <span className="yp-input__prefix">{prefix}</span> : null}
          {field}
          {showSuffix ? (
            <span className="yp-input__suffix">
              {loading ? <span className="yp-input__loading" aria-hidden /> : null}
              {showClear ? (
                <button
                  type="button"
                  className="yp-input__clear"
                  aria-label="Clear"
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleClear}
                >
                  {ClearIcon}
                </button>
              ) : null}
              {passwordMode ? (
                <button
                  type="button"
                  className="yp-input__eye"
                  aria-label="Toggle password"
                  tabIndex={-1}
                  onMouseDown={onEyeMouseDown}
                  onClick={onEyeClick}
                >
                  {passwordVisible ? EyeOffIcon : EyeIcon}
                </button>
              ) : null}
              {countEnabled && !isTextarea ? (
                <span className="yp-input__count">{inputCountText(str, maxLen)}</span>
              ) : null}
              {suffix}
            </span>
          ) : null}
        </div>
        {after ? <span className="yp-input-group__addon yp-input-group__addon--after">{after}</span> : null}
      </div>
      {countEnabled && isTextarea ? (
        <div className="yp-input__count yp-input__count--outside">{inputCountText(str, maxLen)}</div>
      ) : null}
      {tips || tipsNode ? (
        <div
          className={['yp-input__tips', statusResolved && `yp-input__tips--${statusResolved}`]
            .filter(Boolean)
            .join(' ')}
        >
          {tipsNode ?? tips}
        </div>
      ) : null}
    </div>
  )
})

Input.displayName = 'YpInput'
export default Input
