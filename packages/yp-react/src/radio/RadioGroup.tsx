import {
  forwardRef,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  normalizeRadioOptions,
  radioGroupClassName,
  resolveRadioGroupOptionType,
  type RadioGroupBaseProps,
  type RadioValue,
} from 'yp-shared'
import { Radio } from './Radio'
import { RadioButton } from './RadioButton'
import { RadioGroupContext } from './context'

export interface RadioGroupProps
  extends RadioGroupBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  value?: RadioValue
  defaultValue?: RadioValue
  onChange?: (value: RadioValue | undefined) => void
  children?: ReactNode
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(function RadioGroup(
  props,
  ref,
) {
  const {
    value,
    defaultValue,
    disabled,
    readonly,
    name,
    size,
    optionType,
    type,
    buttonStyle = 'outline',
    fill,
    textColor,
    options,
    direction,
    vertical,
    orientation,
    block,
    allowUncheck,
    className,
    style,
    children,
    onChange,
    ...rest
  } = props
  // allowUncheck 可能把值置为 undefined，故用 'value' in props 判定受控
  const controlled = Object.prototype.hasOwnProperty.call(props, 'value')
  const [uncontrolled, setUncontrolled] = useState<RadioValue | undefined>(defaultValue)
  const current = controlled ? value : uncontrolled
  const resolvedOptionType = resolveRadioGroupOptionType({ optionType, type })
  const normalized = useMemo(() => normalizeRadioOptions(options), [options])
  const Item = resolvedOptionType === 'button' ? RadioButton : Radio

  const groupProps: RadioGroupBaseProps = {
    disabled,
    readonly,
    name,
    size,
    optionType,
    type,
    buttonStyle,
    fill,
    textColor,
    options,
    direction,
    vertical,
    orientation,
    block,
    allowUncheck,
  }

  const ctx = useMemo(
    () => ({
      value: current,
      disabled,
      readonly,
      name,
      size,
      optionType: resolvedOptionType,
      allowUncheck,
      onChange: (v: RadioValue | undefined) => {
        if (disabled || readonly) return
        if (!controlled) setUncontrolled(v)
        onChange?.(v)
      },
    }),
    [current, disabled, readonly, name, size, resolvedOptionType, allowUncheck, controlled, onChange],
  )

  const groupStyle: CSSProperties = {
    ...style,
    ...(fill ? { ['--yp-radio-button-fill' as string]: fill } : null),
    ...(textColor ? { ['--yp-radio-button-text' as string]: textColor } : null),
  }

  return (
    <RadioGroupContext.Provider value={ctx}>
      <div
        {...rest}
        ref={ref}
        role="radiogroup"
        className={radioGroupClassName(groupProps, className)}
        style={groupStyle}
      >
        {normalized.map((opt) => (
          <Item key={String(opt.value)} value={opt.value} label={opt.label} disabled={opt.disabled} />
        ))}
        {children}
      </div>
    </RadioGroupContext.Provider>
  )
})

RadioGroup.displayName = 'YpRadioGroup'
