import { forwardRef, useMemo, useState, type HTMLAttributes, type ReactNode } from 'react'
import {
  checkboxGroupClassName,
  normalizeCheckboxOptions,
  type CheckboxGroupBaseProps,
  type CheckboxValue,
} from 'yp-shared'
import { Checkbox } from './Checkbox'
import { CheckboxGroupContext } from './context'

export interface CheckboxGroupProps
  extends CheckboxGroupBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  value?: CheckboxValue[]
  defaultValue?: CheckboxValue[]
  onChange?: (value: CheckboxValue[], meta?: { value: CheckboxValue; checked: boolean }) => void
  children?: ReactNode
}

export const CheckboxGroup = forwardRef<HTMLDivElement, CheckboxGroupProps>(function CheckboxGroup(
  {
    value,
    defaultValue = [],
    disabled,
    readonly,
    name,
    size,
    min,
    max,
    options,
    direction,
    vertical,
    className,
    children,
    onChange,
    ...rest
  },
  ref,
) {
  const controlled = value !== undefined
  const [uncontrolled, setUncontrolled] = useState<CheckboxValue[]>(defaultValue)
  const current = controlled ? value! : uncontrolled
  const normalized = useMemo(() => normalizeCheckboxOptions(options), [options])

  const ctx = useMemo(
    () => ({
      value: current,
      disabled,
      readonly,
      name,
      size,
      min,
      max,
      onChange: (next: CheckboxValue[], meta?: { value: CheckboxValue; checked: boolean }) => {
        if (!controlled) setUncontrolled(next)
        onChange?.(next, meta)
      },
    }),
    [current, disabled, readonly, name, size, min, max, controlled, onChange],
  )

  return (
    <CheckboxGroupContext.Provider value={ctx}>
      <div
        {...rest}
        ref={ref}
        role="group"
        className={checkboxGroupClassName(
          { disabled, readonly, name, size, min, max, options, direction, vertical },
          className,
        )}
      >
        {normalized.map((opt) => (
          <Checkbox
            key={String(opt.value)}
            value={opt.value}
            label={opt.label}
            disabled={opt.disabled}
            indeterminate={opt.indeterminate}
          />
        ))}
        {children}
      </div>
    </CheckboxGroupContext.Provider>
  )
})

CheckboxGroup.displayName = 'YpCheckboxGroup'
