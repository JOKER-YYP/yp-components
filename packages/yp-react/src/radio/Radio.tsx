import {
  forwardRef,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  radioClassName,
  resolveRadioIsButton,
  resolveRadioOptionValue,
  type RadioBaseProps,
  type RadioValue,
} from 'yp-shared'
import { useRadioGroup } from './context'

export interface RadioProps
  extends RadioBaseProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      'size' | 'value' | 'checked' | 'defaultChecked' | 'onChange' | 'onClick' | 'type'
    > {
  children?: ReactNode
  onChange?: (value?: RadioValue) => void
  onCheckedChange?: (checked: boolean) => void
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  {
    disabled,
    readonly,
    checked,
    value,
    label,
    size,
    border,
    bordered,
    type,
    button,
    name,
    id,
    allowUncheck,
    className,
    children,
    onChange,
    onCheckedChange,
    ...rest
  },
  ref,
) {
  const group = useRadioGroup()
  const optionValue = resolveRadioOptionValue({ value, label })
  const isChecked = group && optionValue !== undefined ? group.value === optionValue : checked ?? false
  const isDisabled = Boolean(disabled || group?.disabled)
  const isReadonly = Boolean(readonly || group?.readonly)
  const resolvedName = name ?? group?.name
  const resolvedSize = size ?? group?.size
  const isButton = resolveRadioIsButton({ type, button }, group?.optionType)
  const canUncheck = allowUncheck ?? group?.allowUncheck ?? false

  const base = {
    disabled: isDisabled,
    readonly: isReadonly,
    checked: isChecked,
    value,
    label,
    size: resolvedSize,
    border,
    bordered,
    type,
    button,
    name: resolvedName,
    id,
    allowUncheck: canUncheck,
  }

  function handleClick(event: MouseEvent<HTMLInputElement>) {
    if (isReadonly) {
      event.preventDefault()
      return
    }
    if (!canUncheck || isDisabled || !group) return
    if (isChecked && optionValue !== undefined) {
      event.preventDefault()
      group.onChange(undefined)
    }
  }

  function handleChange() {
    if (isDisabled || isReadonly) return
    if (group) {
      if (optionValue !== undefined) group.onChange(optionValue)
      onChange?.(optionValue)
      onCheckedChange?.(true)
      return
    }
    onCheckedChange?.(true)
    onChange?.(optionValue)
  }

  return (
    <label className={radioClassName(base, className, { button: isButton })}>
      <input
        {...rest}
        ref={ref}
        id={id}
        name={resolvedName}
        className="yp-radio__input"
        type="radio"
        value={optionValue == null ? undefined : String(optionValue)}
        checked={isChecked}
        disabled={isDisabled || isReadonly}
        onClick={handleClick}
        onChange={handleChange}
      />
      <span className="yp-radio__dot" aria-hidden />
      {(label || children) && <span className="yp-radio__label">{children ?? label}</span>}
    </label>
  )
})

Radio.displayName = 'YpRadio'
export default Radio
