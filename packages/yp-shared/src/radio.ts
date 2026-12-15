import { cx, normalizeSize, type ComponentSize } from './common'

export type RadioValue = string | number | boolean

export type RadioGroupOptionType = 'default' | 'button'
export type RadioButtonStyle = 'outline' | 'solid'
export type RadioVariant = 'radio' | 'button'

export interface RadioOption {
  label?: string
  value: RadioValue
  disabled?: boolean
  [key: string]: unknown
}

export interface RadioBaseProps {
  disabled?: boolean
  readonly?: boolean
  checked?: boolean
  /** Group 内选项值；EP Vue2 可用 label 充当 */
  value?: RadioValue
  label?: string
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  /** EP：带边框的圆形 Radio */
  border?: boolean
  bordered?: boolean
  /** 按钮形态（单独 RadioButton / type=button） */
  type?: RadioVariant
  button?: boolean
  name?: string
  id?: string
  /** TD：允许再次点击取消选中 */
  allowUncheck?: boolean
}

export interface RadioGroupBaseProps {
  disabled?: boolean
  readonly?: boolean
  name?: string
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  /** Ant optionType；EP type=button 别名 */
  optionType?: RadioGroupOptionType
  type?: RadioGroupOptionType | 'radio'
  /** Ant：按钮实心 / 描边 */
  buttonStyle?: RadioButtonStyle
  /** EP 按钮激活色 */
  fill?: string
  textColor?: string
  /** 选项配置 */
  options?: Array<RadioValue | RadioOption>
  direction?: 'horizontal' | 'vertical'
  vertical?: boolean
  orientation?: 'horizontal' | 'vertical'
  /** Ant：占满父宽 */
  block?: boolean
  allowUncheck?: boolean
}

export function resolveRadioBorder(props: Pick<RadioBaseProps, 'border' | 'bordered'>): boolean {
  return Boolean(props.border ?? props.bordered)
}

export function resolveRadioIsButton(
  props: Pick<RadioBaseProps, 'type' | 'button'>,
  groupOptionType?: RadioGroupOptionType,
): boolean {
  if (props.button || props.type === 'button') return true
  return groupOptionType === 'button'
}

export function resolveRadioOptionValue(
  props: Pick<RadioBaseProps, 'value' | 'label'>,
): RadioValue | undefined {
  if (props.value !== undefined) return props.value
  if (props.label !== undefined && props.label !== '') return props.label
  return undefined
}

export function normalizeRadioOptions(
  options: Array<RadioValue | RadioOption> | undefined,
): RadioOption[] {
  if (!options?.length) return []
  return options.map((item) => {
    if (item != null && typeof item === 'object' && !Array.isArray(item)) {
      const opt = item as RadioOption
      return {
        ...opt,
        value: opt.value ?? (opt.label as RadioValue),
        label: opt.label != null ? String(opt.label) : String(opt.value ?? ''),
      }
    }
    return { value: item as RadioValue, label: String(item) }
  })
}

export function resolveRadioGroupOptionType(
  props: Pick<RadioGroupBaseProps, 'optionType' | 'type'>,
): RadioGroupOptionType {
  if (props.optionType) return props.optionType
  if (props.type === 'button') return 'button'
  return 'default'
}

export function resolveRadioGroupDirection(
  props: Pick<RadioGroupBaseProps, 'direction' | 'vertical' | 'orientation'>,
): 'horizontal' | 'vertical' {
  if (props.direction) return props.direction
  if (props.orientation) return props.orientation
  if (props.vertical) return 'vertical'
  return 'horizontal'
}

export function radioClassName(
  props: RadioBaseProps = {},
  extra?: string,
  flags?: { button?: boolean },
): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  const border = resolveRadioBorder(props)
  const button = flags?.button ?? resolveRadioIsButton(props)
  return cx(
    'yp-radio',
    props.checked && 'yp-radio--checked',
    props.disabled && 'yp-radio--disabled',
    props.readonly && 'yp-radio--readonly',
    border && !button && 'yp-radio--border',
    button && 'yp-radio--button',
    size !== 'md' && `yp-radio--${size}`,
    extra,
  )
}

export function radioGroupClassName(
  props: RadioGroupBaseProps | RadioGroupOptionType = {},
  extra?: string,
): string {
  // 兼容旧签名 radioGroupClassName(optionType, extra)
  const normalized: RadioGroupBaseProps =
    typeof props === 'string' ? { optionType: props } : props
  const size = normalizeSize(normalized.size === 'default' ? 'md' : normalized.size)
  const optionType = resolveRadioGroupOptionType(normalized)
  const direction = resolveRadioGroupDirection(normalized)
  const buttonStyle = normalized.buttonStyle ?? 'outline'
  return cx(
    'yp-radio-group',
    optionType === 'button' && 'yp-radio-group--button',
    optionType === 'button' && `yp-radio-group--button-${buttonStyle}`,
    direction === 'vertical' && 'yp-radio-group--vertical',
    normalized.disabled && 'yp-radio-group--disabled',
    normalized.block && 'yp-radio-group--block',
    size !== 'md' && `yp-radio-group--${size}`,
    extra,
  )
}
