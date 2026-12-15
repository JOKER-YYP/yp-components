import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Segmented 分段控制器能力并集
 * - Ant Design：options / size / block / disabled / vertical·orientation / shape(round) / name / icon·tooltip
 * - Element Plus：direction / props 字段别名 / boolean value / 自定义项插槽
 * - TDesign：Mobile Segmented + Desktop Radio.button filled 视觉（variant）
 * - Naive UI：无独立 Segmented，对齐 Tabs type="segment" 的尺寸与分段外观
 * @see https://ant.design/components/segmented/
 * @see https://element-plus.org/zh-CN/component/segmented
 * @see https://tdesign.tencent.com/mobile-vue/components/segmented
 * @see https://www.naiveui.com/zh-CN/os-theme/components/tabs（type=segment）
 */

export type SegmentedValue = string | number | boolean

export type SegmentedSizeInput =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'default'

export type SegmentedShape = 'default' | 'round'

export type SegmentedDirection = 'horizontal' | 'vertical'

/** TDesign Radio.button filled 风格映射到 Segmented */
export type SegmentedVariant = 'default' | 'primary-filled' | 'outline'

export interface SegmentedOptionObject {
  label?: string
  value?: SegmentedValue
  disabled?: boolean
  /** Ant / TD：图标标识（字符串，由插槽或渲染层解释） */
  icon?: string
  className?: string
  /** Ant：提示文案 */
  tooltip?: string
  [key: string]: unknown
}

export type SegmentedOption = string | number | boolean | SegmentedOptionObject

export interface SegmentedFieldNames {
  label?: string
  value?: string
  disabled?: string
  icon?: string
}

export const defaultSegmentedFieldNames: Required<SegmentedFieldNames> = {
  label: 'label',
  value: 'value',
  disabled: 'disabled',
  icon: 'icon',
}

export interface NormalizedSegmentedOption {
  label: string
  value: SegmentedValue
  disabled?: boolean
  icon?: string
  className?: string
  tooltip?: string
  raw: SegmentedOption
}

export interface SegmentedBaseProps {
  options?: SegmentedOption[]
  /** 受控值（Ant / React）；Vue 亦可用 modelValue */
  value?: SegmentedValue
  /** 非受控默认值（Ant / TD） */
  defaultValue?: SegmentedValue
  size?: SegmentedSizeInput
  block?: boolean
  disabled?: boolean
  /**
   * 形状：round 为胶囊形（Ant 5.24+）
   * @default 'default'
   */
  shape?: SegmentedShape
  /**
   * 排列方向（EP）；亦可用 vertical / orientation
   * @default 'horizontal'
   */
  direction?: SegmentedDirection
  /** Ant：vertical 简写 */
  vertical?: boolean
  /** Ant 6：orientation，优先于 vertical */
  orientation?: SegmentedDirection
  /**
   * 视觉变体：primary-filled 对齐 TD Radio.button 填充主色
   * @default 'default'
   */
  variant?: SegmentedVariant
  /** 原生 radio name（Ant / EP） */
  name?: string
  /** EP：自定义 options 字段名（props） */
  fieldNames?: SegmentedFieldNames
  /** EP 别名，等价 fieldNames */
  props?: SegmentedFieldNames
}

export function resolveSegmentedSize(size?: SegmentedSizeInput): ComponentSize {
  return normalizeSize(size)
}

export function resolveSegmentedDirection(
  props: Pick<SegmentedBaseProps, 'direction' | 'vertical' | 'orientation'>,
): SegmentedDirection {
  if (props.orientation === 'vertical' || props.orientation === 'horizontal') {
    return props.orientation
  }
  if (props.direction === 'vertical' || props.direction === 'horizontal') {
    return props.direction
  }
  if (props.vertical) return 'vertical'
  return 'horizontal'
}

export function resolveSegmentedShape(shape?: SegmentedShape): SegmentedShape {
  return shape === 'round' ? 'round' : 'default'
}

export function resolveSegmentedVariant(variant?: SegmentedVariant): SegmentedVariant {
  if (variant === 'primary-filled' || variant === 'outline') return variant
  return 'default'
}

export function resolveSegmentedFieldNames(
  props?: Pick<SegmentedBaseProps, 'fieldNames' | 'props'>,
): Required<SegmentedFieldNames> {
  const custom = props?.fieldNames ?? props?.props
  return {
    label: custom?.label || defaultSegmentedFieldNames.label,
    value: custom?.value || defaultSegmentedFieldNames.value,
    disabled: custom?.disabled || defaultSegmentedFieldNames.disabled,
    icon: custom?.icon || defaultSegmentedFieldNames.icon,
  }
}

export function normalizeSegmentedOption(
  opt: SegmentedOption,
  fieldNames?: SegmentedFieldNames,
): NormalizedSegmentedOption {
  const fields = resolveSegmentedFieldNames({ fieldNames })
  if (typeof opt === 'string' || typeof opt === 'number' || typeof opt === 'boolean') {
    return {
      label: String(opt),
      value: opt,
      raw: opt,
    }
  }
  const obj = opt as SegmentedOptionObject
  const value = (obj[fields.value] ?? obj.value ?? obj[fields.label] ?? obj.label) as
    | SegmentedValue
    | undefined
  const labelRaw = obj[fields.label] ?? obj.label ?? value
  const disabled = Boolean(obj[fields.disabled] ?? obj.disabled)
  const iconVal = obj[fields.icon] ?? obj.icon
  return {
    label: labelRaw == null ? '' : String(labelRaw),
    value: value as SegmentedValue,
    disabled,
    icon: iconVal == null ? undefined : String(iconVal),
    className: typeof obj.className === 'string' ? obj.className : undefined,
    tooltip: typeof obj.tooltip === 'string' ? obj.tooltip : undefined,
    raw: opt,
  }
}

export function normalizeSegmentedOptions(
  options: SegmentedOption[] | undefined,
  fieldNames?: SegmentedFieldNames,
): NormalizedSegmentedOption[] {
  return (options ?? []).map((opt) => normalizeSegmentedOption(opt, fieldNames))
}

export function resolveSegmentedValue(
  props: {
    value?: SegmentedValue
    modelValue?: SegmentedValue
    defaultValue?: SegmentedValue
  },
  options: NormalizedSegmentedOption[],
): SegmentedValue | undefined {
  if (props.modelValue !== undefined) return props.modelValue
  if (props.value !== undefined) return props.value
  if (props.defaultValue !== undefined) return props.defaultValue
  return options[0]?.value
}

export function segmentedClassName(
  props?: Partial<SegmentedBaseProps> & {
    sizeResolved?: ComponentSize
    directionResolved?: SegmentedDirection
    shapeResolved?: SegmentedShape
    variantResolved?: SegmentedVariant
  },
  extra?: string,
): string {
  const size = props?.sizeResolved ?? resolveSegmentedSize(props?.size)
  const direction =
    props?.directionResolved ??
    resolveSegmentedDirection({
      direction: props?.direction,
      vertical: props?.vertical,
      orientation: props?.orientation,
    })
  const shape = props?.shapeResolved ?? resolveSegmentedShape(props?.shape)
  const variant = props?.variantResolved ?? resolveSegmentedVariant(props?.variant)
  return cx(
    'yp-segmented',
    props?.block && 'yp-segmented--block',
    props?.disabled && 'yp-segmented--disabled',
    size !== 'md' && `yp-segmented--${size}`,
    direction === 'vertical' && 'yp-segmented--vertical',
    shape === 'round' && 'yp-segmented--round',
    variant === 'primary-filled' && 'yp-segmented--primary-filled',
    variant === 'outline' && 'yp-segmented--outline',
    extra,
  )
}

export function segmentedItemClassName(
  options?: {
    selected?: boolean
    disabled?: boolean
    className?: string
  },
  extra?: string,
): string {
  return cx(
    'yp-segmented__item',
    options?.selected && 'yp-segmented__item--selected',
    options?.disabled && 'yp-segmented__item--disabled',
    options?.className,
    extra,
  )
}
