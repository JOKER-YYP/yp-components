import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type MouseEvent,
  type MutableRefObject,
  type ReactNode,
  type Ref,
} from 'react'
import {
  checkboxClassName,
  resolveCheckboxFalseValue,
  resolveCheckboxOptionValue,
  resolveCheckboxTrueValue,
  type CheckboxBaseProps,
  type CheckboxValue,
  type ComponentSize,
} from 'yp-shared'
import { useCheckboxGroup } from './context'

export interface CheckboxProps
  extends CheckboxBaseProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      'size' | 'value' | 'checked' | 'defaultChecked' | 'onChange' | 'onClick'
    > {
  checked?: boolean
  defaultChecked?: boolean
  value?: CheckboxValue
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void
  onCheckedChange?: (value: CheckboxValue) => void
  onClick?: (event: MouseEvent<HTMLLabelElement>) => void
  children?: ReactNode
}

function assignRef<T>(ref: Ref<T> | undefined, value: T) {
  if (!ref) return
  if (typeof ref === 'function') ref(value)
  else (ref as MutableRefObject<T>).current = value
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    disabled,
    readonly,
    indeterminate,
    checked,
    defaultChecked,
    value,
    label,
    size,
    border,
    bordered,
    trueValue,
    checkedValue,
    trueLabel,
    falseValue,
    uncheckedValue,
    falseLabel,
    name,
    id,
    checkAll,
    focusable = true,
    className,
    children,
    onChange,
    onCheckedChange,
    onClick,
    tabIndex,
    ...rest
  },
  ref,
) {
  const group = useCheckboxGroup()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [uncontrolled, setUncontrolled] = useState(defaultChecked ?? false)

  const base = {
    disabled,
    readonly,
    indeterminate,
    checked,
    value,
    label,
    size,
    border,
    bordered,
    trueValue,
    checkedValue,
    trueLabel,
    falseValue,
    uncheckedValue,
    falseLabel,
    name,
    id,
    checkAll,
    focusable,
  }

  const optionValue = resolveCheckboxOptionValue(base)
  const tVal = resolveCheckboxTrueValue(base)
  const fVal = resolveCheckboxFalseValue(base)
  const inGroup = !!(group && optionValue !== undefined)

  const isChecked = inGroup
    ? group!.value.includes(optionValue!)
    : checked !== undefined
      ? checked
      : uncontrolled

  const isDisabled = Boolean(disabled || group?.disabled)
  const isReadonly = Boolean(readonly || group?.readonly)
  const resolvedName = name ?? group?.name
  const resolvedSize = (size ?? group?.size) as ComponentSize | 'small' | 'medium' | 'large' | 'default' | undefined

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = !!indeterminate
  }, [indeterminate, isChecked])

  const toggle = (next: boolean, event: ChangeEvent<HTMLInputElement>) => {
    if (isDisabled || isReadonly) {
      event.target.checked = isChecked
      return
    }
    if (inGroup) {
      const current = group!.value
      if (next && group!.max != null && current.length >= group!.max) {
        event.target.checked = false
        return
      }
      if (!next && group!.min != null && current.length <= group!.min) {
        event.target.checked = true
        return
      }
      const set = new Set(current)
      if (next) set.add(optionValue!)
      else set.delete(optionValue!)
      group!.onChange(Array.from(set), { value: optionValue!, checked: next })
      onChange?.(next, event)
      return
    }
    if (checked === undefined) setUncontrolled(next)
    onChange?.(next, event)
    onCheckedChange?.(next ? tVal : fVal)
  }

  return (
    <label
      className={checkboxClassName(
        {
          ...base,
          size: resolvedSize,
          checked: isChecked,
          disabled: isDisabled,
          readonly: isReadonly,
        },
        className,
      )}
      onClick={onClick}
    >
      <input
        {...rest}
        ref={(node) => {
          inputRef.current = node
          assignRef(ref, node)
        }}
        id={id}
        name={resolvedName}
        className="yp-checkbox__input"
        type="checkbox"
        checked={isChecked}
        disabled={isDisabled || isReadonly}
        tabIndex={focusable === false ? -1 : tabIndex}
        aria-checked={indeterminate ? 'mixed' : isChecked}
        onChange={(e) => toggle(e.target.checked, e)}
        onClick={(e) => {
          if (isReadonly) e.preventDefault()
        }}
      />
      <span className="yp-checkbox__box" aria-hidden />
      {(label || children) && <span className="yp-checkbox__label">{children ?? label}</span>}
    </label>
  )
})

Checkbox.displayName = 'YpCheckbox'
export default Checkbox
