import { cx, normalizeSize, type ComponentSize } from './common'

export type CheckboxValue = string | number | boolean

export interface CheckboxOption {
  label?: string
  value: CheckboxValue
  disabled?: boolean
  indeterminate?: boolean
  /** 自定义字段兼容 */
  [key: string]: unknown
}

export interface CheckboxBaseProps {
  disabled?: boolean
  readonly?: boolean
  indeterminate?: boolean
  checked?: boolean
  /** Group 内选项值；EP 历史可用 label 充当 value */
  value?: CheckboxValue
  label?: string
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  /** EP：带边框 */
  border?: boolean
  /** Ant / EP 别名 */
  bordered?: boolean
  /** Naive / EP：选中时绑定值 */
  trueValue?: CheckboxValue
  checkedValue?: CheckboxValue
  trueLabel?: CheckboxValue
  /** Naive / EP：未选中时绑定值 */
  falseValue?: CheckboxValue
  uncheckedValue?: CheckboxValue
  falseLabel?: CheckboxValue
  name?: string
  id?: string
  /** TD：标记为全选框（样式/语义） */
  checkAll?: boolean
  /** Naive */
  focusable?: boolean
}

export interface CheckboxGroupBaseProps {
  disabled?: boolean
  readonly?: boolean
  name?: string
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  min?: number
  max?: number
  /** 选项配置；可与默认插槽并存 */
  options?: Array<CheckboxValue | CheckboxOption>
  /** 排列方向 */
  direction?: 'horizontal' | 'vertical'
  vertical?: boolean
}

export function resolveCheckboxBorder(
  props: Pick<CheckboxBaseProps, 'border' | 'bordered'>,
): boolean {
  return Boolean(props.border ?? props.bordered)
}

export function resolveCheckboxTrueValue(
  props: Pick<CheckboxBaseProps, 'trueValue' | 'checkedValue' | 'trueLabel'>,
): CheckboxValue {
  return props.trueValue ?? props.checkedValue ?? props.trueLabel ?? true
}

export function resolveCheckboxFalseValue(
  props: Pick<CheckboxBaseProps, 'falseValue' | 'uncheckedValue' | 'falseLabel'>,
): CheckboxValue {
  return props.falseValue ?? props.uncheckedValue ?? props.falseLabel ?? false
}

/** Group 内用于匹配的选项值：优先 value，其次 label（EP 兼容） */
export function resolveCheckboxOptionValue(
  props: Pick<CheckboxBaseProps, 'value' | 'label'>,
): CheckboxValue | undefined {
  if (props.value !== undefined) return props.value
  if (props.label !== undefined && props.label !== '') return props.label
  return undefined
}

export function normalizeCheckboxOptions(
  options: Array<CheckboxValue | CheckboxOption> | undefined,
): CheckboxOption[] {
  if (!options?.length) return []
  return options.map((item) => {
    if (item != null && typeof item === 'object' && !Array.isArray(item)) {
      const opt = item as CheckboxOption
      return {
        ...opt,
        value: opt.value ?? (opt.label as CheckboxValue),
        label: opt.label != null ? String(opt.label) : String(opt.value ?? ''),
      }
    }
    return { value: item as CheckboxValue, label: String(item) }
  })
}

export function resolveCheckboxGroupDirection(
  props: Pick<CheckboxGroupBaseProps, 'direction' | 'vertical'>,
): 'horizontal' | 'vertical' {
  if (props.direction) return props.direction
  if (props.vertical) return 'vertical'
  return 'horizontal'
}

export function canToggleCheckboxInGroup(
  checked: boolean,
  current: CheckboxValue[],
  opts: { min?: number; max?: number; disabled?: boolean; readonly?: boolean },
): boolean {
  if (opts.disabled || opts.readonly) return false
  if (checked) {
    if (opts.max != null && current.length >= opts.max) return false
  } else if (opts.min != null && current.length <= opts.min) {
    return false
  }
  return true
}

export function toggleCheckboxGroupValue(
  current: CheckboxValue[],
  option: CheckboxValue,
  checked: boolean,
): CheckboxValue[] {
  const set = new Set(current)
  if (checked) set.add(option)
  else set.delete(option)
  return Array.from(set)
}

export function checkboxClassName(props: CheckboxBaseProps = {}, extra?: string): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  const border = resolveCheckboxBorder(props)
  return cx(
    'yp-checkbox',
    props.checked && 'yp-checkbox--checked',
    props.indeterminate && 'yp-checkbox--indeterminate',
    props.disabled && 'yp-checkbox--disabled',
    props.readonly && 'yp-checkbox--readonly',
    border && 'yp-checkbox--border',
    size !== 'md' && `yp-checkbox--${size}`,
    props.checkAll && 'yp-checkbox--check-all',
    extra,
  )
}

export function checkboxGroupClassName(
  props: CheckboxGroupBaseProps = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  const direction = resolveCheckboxGroupDirection(props)
  return cx(
    'yp-checkbox-group',
    direction === 'vertical' && 'yp-checkbox-group--vertical',
    props.disabled && 'yp-checkbox-group--disabled',
    size !== 'md' && `yp-checkbox-group--${size}`,
    extra,
  )
}
