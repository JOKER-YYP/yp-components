import {
  forwardRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import {
  isSwitchChecked,
  resolveSwitchActiveText,
  resolveSwitchActiveValue,
  resolveSwitchInactiveText,
  resolveSwitchInactiveValue,
  resolveSwitchWidth,
  runSwitchBeforeChange,
  switchClassName,
  type SwitchBaseProps,
  type SwitchValue,
} from 'yp-shared'

export interface SwitchProps
  extends Omit<SwitchBaseProps, 'checked' | 'value' | 'checkedChildren' | 'unCheckedChildren'>,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size' | 'onChange' | 'value' | 'defaultValue' | 'defaultChecked'> {
  checked?: boolean
  defaultChecked?: boolean
  value?: SwitchValue
  defaultValue?: SwitchValue
  onChange?: (value: SwitchValue) => void
  onCheckedChange?: (checked: boolean) => void
  checkedChildren?: ReactNode
  unCheckedChildren?: ReactNode
  activeText?: string
  inactiveText?: string
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(props, ref) {
  const {
    size,
    disabled,
    readonly,
    loading,
    checked,
    defaultChecked = false,
    value,
    defaultValue,
    round = true,
    activeValue,
    checkedValue,
    trueValue,
    inactiveValue,
    uncheckedValue,
    falseValue,
    customValue,
    activeText,
    checkedChildren,
    inactiveText,
    unCheckedChildren,
    inlinePrompt = false,
    activeColor,
    inactiveColor,
    width,
    name,
    id,
    tabIndex,
    beforeChange,
    className,
    style,
    onChange,
    onCheckedChange,
    onKeyDown,
    ...rest
  } = props

  const baseForResolve = {
    activeValue,
    checkedValue,
    trueValue,
    inactiveValue,
    uncheckedValue,
    falseValue,
    customValue,
    activeText,
    checkedChildren: typeof checkedChildren === 'string' ? checkedChildren : undefined,
    inactiveText,
    unCheckedChildren: typeof unCheckedChildren === 'string' ? unCheckedChildren : undefined,
  }

  const activeVal = resolveSwitchActiveValue(baseForResolve)
  const inactiveVal = resolveSwitchInactiveValue(baseForResolve)
  const activeTextStr = resolveSwitchActiveText(baseForResolve)
  const inactiveTextStr = resolveSwitchInactiveText(baseForResolve)

  const isValueControlled = Object.prototype.hasOwnProperty.call(props, 'value')
  const isCheckedControlled = Object.prototype.hasOwnProperty.call(props, 'checked')

  const [innerValue, setInnerValue] = useState<SwitchValue | undefined>(() => {
    if (defaultValue !== undefined) return defaultValue
    return defaultChecked ? activeVal : inactiveVal
  })
  const [pending, setPending] = useState(false)

  const currentValue = isValueControlled
    ? value
    : isCheckedControlled
      ? checked
        ? activeVal
        : inactiveVal
      : innerValue

  const isOn = isSwitchChecked(currentValue, activeVal, checked ?? defaultChecked)

  const onContent = checkedChildren ?? activeTextStr
  const offContent = unCheckedChildren ?? inactiveTextStr
  const hasTextContent = Boolean(onContent || offContent)
  const showOuter = !inlinePrompt && hasTextContent
  const showInner = inlinePrompt && hasTextContent
  const busy = Boolean(disabled || loading || pending)

  const widthCss = resolveSwitchWidth(width)
  const railStyle: CSSProperties = {
    ...style,
    ...(widthCss ? { ['--yp-switch-width' as string]: widthCss } : null),
    ...(activeColor ? { ['--yp-switch-on-color' as string]: activeColor } : null),
    ...(inactiveColor ? { ['--yp-switch-off-color' as string]: inactiveColor } : null),
  }

  async function toggle() {
    if (busy || readonly) return
    setPending(true)
    const ok = await runSwitchBeforeChange(beforeChange)
    setPending(false)
    if (!ok) return
    const next = isOn ? inactiveVal : activeVal
    if (!isValueControlled && !isCheckedControlled) setInnerValue(next)
    onChange?.(next)
    onCheckedChange?.(!isOn)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      void toggle()
    }
    onKeyDown?.(e)
  }

  const wrapClass = [
    'yp-switch-wrap',
    (disabled || loading) && 'yp-switch-wrap--disabled',
    readonly && 'yp-switch-wrap--readonly',
  ]
    .filter(Boolean)
    .join(' ')

  const button = (
    <button
      {...rest}
      ref={ref}
      id={id}
      name={name}
      type="button"
      role="switch"
      aria-checked={isOn}
      disabled={busy}
      tabIndex={disabled ? -1 : tabIndex}
      className={switchClassName(
        {
          size,
          disabled,
          readonly,
          loading: loading || pending,
          checked: isOn,
          round,
          inlinePrompt,
          activeText: activeTextStr,
          inactiveText: inactiveTextStr,
        },
        className,
      )}
      style={railStyle}
      onClick={() => void toggle()}
      onKeyDown={handleKeyDown}
    >
      {showInner && (
        <span className="yp-switch__inner" aria-hidden>
          <span className="yp-switch__inner-on">{onContent}</span>
          <span className="yp-switch__inner-off">{offContent}</span>
        </span>
      )}
      <span className="yp-switch__handle" />
    </button>
  )

  if (!showOuter) {
    return <div className={wrapClass}>{button}</div>
  }

  return (
    <div className={wrapClass}>
      {offContent != null && offContent !== false && (
        <span className="yp-switch-wrap__label yp-switch-wrap__label--inactive">{offContent}</span>
      )}
      {button}
      {onContent != null && onContent !== false && (
        <span className="yp-switch-wrap__label">{onContent}</span>
      )}
    </div>
  )
})

Switch.displayName = 'YpSwitch'
export default Switch
