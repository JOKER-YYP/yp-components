import {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import {
  applyOtpBackspace,
  applyOtpChar,
  applyOtpPaste,
  formatOtpDisplayDigits,
  inputOtpCellClassName,
  inputOtpClassName,
  isOtpComplete,
  joinOtpDigits,
  parseOtpDigits,
  resolveInputOtpAllowInput,
  resolveInputOtpAutocomplete,
  resolveInputOtpInputMode,
  resolveInputOtpLength,
  resolveInputOtpMaskChar,
  resolveInputOtpReadonly,
  resolveInputOtpSeparatorText,
  resolveInputOtpVariant,
  type InputOTPBaseProps,
} from 'yp-shared'

export interface InputOTPProps extends InputOTPBaseProps {
  value?: string | number
  defaultValue?: string | number
  onChange?: (value: string) => void
  /** Ant onInput：每位变化 */
  onInput?: (digits: string[]) => void
  /** EP / Naive finish；Ant onChange（填满时） */
  onFinish?: (value: string) => void
  onFocus?: (e: FocusEvent<HTMLInputElement>, index: number) => void
  onBlur?: (e: FocusEvent<HTMLInputElement>, index: number) => void
  className?: string
  style?: CSSProperties
  /** 自定义分隔节点；优先于 separator 字符串 */
  renderSeparator?: (index: number) => ReactNode
}

export interface InputOTPRef {
  focus: (index?: number) => void
  blur: () => void
}

export const InputOTP = forwardRef<InputOTPRef, InputOTPProps>(function InputOTP(
  props,
  ref,
) {
  const {
    value,
    defaultValue = '',
    onChange,
    onInput,
    onFinish,
    onFocus,
    onBlur,
    className,
    style,
    renderSeparator,
    disabled,
    placeholder,
    formatter,
    gap,
    id,
    ariaLabel,
  } = props

  const length = resolveInputOtpLength(props)
  const [inner, setInner] = useState(String(defaultValue ?? ''))
  const [activeIndex, setActiveIndex] = useState(-1)
  const [focused, setFocused] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const currentValue = value != null ? String(value) : inner
  const digits = useMemo(
    () => parseOtpDigits(currentValue, length),
    [currentValue, length],
  )
  const mergedReadonly = resolveInputOtpReadonly(props)
  const maskChar = resolveInputOtpMaskChar(props)
  const allowInput = resolveInputOtpAllowInput(props)
  const inputModeAttr = resolveInputOtpInputMode(props)
  const autocompleteAttr = resolveInputOtpAutocomplete(props)
  const variant = resolveInputOtpVariant(props)
  const displayDigits = useMemo(
    () => formatOtpDisplayDigits(digits, maskChar, formatter),
    [digits, maskChar, formatter],
  )

  const focusAt = (index: number) => {
    requestAnimationFrame(() => {
      const el = inputRefs.current[index]
      if (!el) return
      el.focus()
      el.select()
    })
  }

  useImperativeHandle(ref, () => ({
    focus: (index = 0) => focusAt(index),
    blur: () => {
      const el =
        inputRefs.current[activeIndex] ?? inputRefs.current.find(Boolean) ?? null
      el?.blur()
    },
  }))

  const commit = (nextDigits: string[], focusIndex?: number) => {
    const next = joinOtpDigits(nextDigits)
    if (value === undefined) setInner(next)
    onChange?.(next)
    onInput?.([...nextDigits])
    if (isOtpComplete(next, length)) onFinish?.(next)
    if (focusIndex != null) focusAt(focusIndex)
  }

  const rootStyle: CSSProperties = {
    ...style,
    ...(gap != null && gap !== ''
      ? { gap: typeof gap === 'number' ? `${gap}px` : gap }
      : null),
  }

  return (
    <div
      id={id}
      className={inputOtpClassName(
        {
          ...props,
          disabled,
          type: variant,
          focused,
        },
        className,
      )}
      style={rootStyle}
      role="group"
      aria-label={ariaLabel || '验证码输入'}
    >
      {digits.map((d, i) => {
        const sepText = resolveInputOtpSeparatorText(props.separator, i)
        const sepNode =
          i < digits.length - 1
            ? renderSeparator
              ? renderSeparator(i)
              : sepText || null
            : null

        return (
          <span key={i} className="yp-input-otp__item">
            <input
              ref={(el) => {
                inputRefs.current[i] = el
              }}
              className={inputOtpCellClassName({
                active: activeIndex === i,
                filled: Boolean(d),
                disabled: Boolean(disabled),
              })}
              type="text"
              value={displayDigits[i] ?? ''}
              disabled={disabled}
              readOnly={mergedReadonly}
              placeholder={placeholder}
              inputMode={inputModeAttr as 'numeric' | 'text' | undefined}
              autoComplete={i === 0 ? autocompleteAttr : 'off'}
              maxLength={1}
              aria-label={`验证码第 ${i + 1} 位`}
              onChange={(e) => {
                if (disabled || mergedReadonly) return
                const typed = e.target.value.slice(-1)
                const result = applyOtpChar({
                  digits,
                  index: i,
                  char: typed || '',
                  allowInput,
                })
                if (!result) {
                  e.target.value = displayDigits[i] ?? ''
                  return
                }
                commit(result.digits, result.focusIndex)
              }}
              onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                if (disabled || mergedReadonly) {
                  if (e.key === 'Backspace' || e.key.length === 1) e.preventDefault()
                  return
                }
                if (e.key === 'Backspace') {
                  e.preventDefault()
                  const result = applyOtpBackspace({ digits, index: i })
                  commit(result.digits, result.focusIndex)
                  return
                }
                if (e.key === 'ArrowLeft') {
                  e.preventDefault()
                  focusAt(Math.max(i - 1, 0))
                  return
                }
                if (e.key === 'ArrowRight') {
                  e.preventDefault()
                  focusAt(Math.min(i + 1, length - 1))
                  return
                }
                if (e.key === 'Delete') {
                  e.preventDefault()
                  const next = [...digits]
                  next[i] = ''
                  commit(next, i)
                }
              }}
              onPaste={(e) => {
                if (disabled || mergedReadonly) return
                const text = e.clipboardData.getData('text')
                if (!text) return
                e.preventDefault()
                const result = applyOtpPaste({
                  digits,
                  index: i,
                  text,
                  allowInput,
                })
                if (result) commit(result.digits, result.focusIndex)
              }}
              onFocus={(e) => {
                setActiveIndex(i)
                setFocused(true)
                onFocus?.(e, i)
                requestAnimationFrame(() => e.target.select())
              }}
              onBlur={(e) => {
                setActiveIndex(-1)
                setFocused(false)
                onBlur?.(e, i)
              }}
            />
            {sepNode != null && sepNode !== '' ? (
              <span className="yp-input-otp__separator" aria-hidden>
                {sepNode}
              </span>
            ) : null}
          </span>
        )
      })}
    </div>
  )
})

InputOTP.displayName = 'YpInputOTP'
export default InputOTP
