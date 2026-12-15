import {
  cx,
  normalizeSize,
  type ComponentSize,
  type ComponentStatus,
} from './common'

/** Naive preset：单输入 / 键值对 */
export type DynamicInputPreset = 'input' | 'pair'

/** pair 预设项 */
export interface DynamicInputPairItem {
  key: string
  value: string
}

export type DynamicInputValueItem = string | DynamicInputPairItem | Record<string, unknown>

/**
 * DynamicInput 配置并集：
 * 主体：Naive UI DynamicInput；
 * EP / Ant / TD 无同名组件时，对齐 Form 动态增删行（Form.List / 动态表单项）常用约束。
 */
export interface DynamicInputBaseProps {
  disabled?: boolean
  /** 最少项数（Naive，默认 0） */
  min?: number
  /** 最多项数（Naive） */
  max?: number
  /** Naive preset */
  preset?: DynamicInputPreset
  /** input 预设占位 */
  placeholder?: string
  /** pair 预设：键占位 */
  keyPlaceholder?: string
  /** pair 预设：值占位 */
  valuePlaceholder?: string
  /** 对象项的 key 字段名（列表渲染） */
  keyField?: string
  /** 是否显示上移/下移（Naive showSortButton） */
  showSortButton?: boolean
  /** 添加按钮文案（便捷；Naive 多用 create-button 插槽 / createButtonProps） */
  createButtonText?: string
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default' | 'middle'
  clearable?: boolean
  allowClear?: boolean
  status?: ComponentStatus | 'error' | 'warning' | 'success' | 'danger'
  block?: boolean
}

export function resolveDynamicMin(props: Pick<DynamicInputBaseProps, 'min'>): number {
  return props.min ?? 0
}

export function resolveDynamicPreset(
  props: Pick<DynamicInputBaseProps, 'preset'>,
): DynamicInputPreset {
  return props.preset === 'pair' ? 'pair' : 'input'
}

export function resolveDynamicClearable(
  props: Pick<DynamicInputBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveDynamicCreateText(
  props: Pick<DynamicInputBaseProps, 'createButtonText'>,
): string {
  return props.createButtonText?.trim() || '添加'
}

export function createDynamicDefaultItem(
  preset: DynamicInputPreset,
): DynamicInputValueItem {
  if (preset === 'pair') return { key: '', value: '' }
  return ''
}

export function normalizeDynamicList(
  value: unknown,
  preset: DynamicInputPreset,
): DynamicInputValueItem[] {
  if (!Array.isArray(value)) return []
  if (preset === 'pair') {
    return value.map((item) => {
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        const obj = item as Record<string, unknown>
        return {
          key: String(obj.key ?? ''),
          value: String(obj.value ?? ''),
        }
      }
      return { key: '', value: String(item ?? '') }
    })
  }
  // input / 自定义插槽：标量转 string；对象项原样保留（避免自定义字段被冲掉）
  return value.map((item) => {
    if (item == null) return ''
    if (typeof item === 'object') {
      if (Array.isArray(item)) return String(item)
      return item as DynamicInputValueItem
    }
    return String(item)
  })
}

export function canDynamicAdd(
  length: number,
  props: Pick<DynamicInputBaseProps, 'max' | 'disabled'>,
): boolean {
  if (props.disabled) return false
  if (props.max == null) return true
  return length < props.max
}

export function canDynamicRemove(
  length: number,
  props: Pick<DynamicInputBaseProps, 'min' | 'disabled'>,
): boolean {
  if (props.disabled) return false
  return length > resolveDynamicMin(props)
}

export function moveDynamicItem<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length || from === to) return list
  const next = [...list]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

export function dynamicInputClassName(
  props: Partial<DynamicInputBaseProps> = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size)
  const preset = resolveDynamicPreset(props)
  return cx(
    'yp-dynamic-input',
    size !== 'md' && `yp-dynamic-input--${size}`,
    props.disabled && 'yp-dynamic-input--disabled',
    props.block && 'yp-dynamic-input--block',
    `yp-dynamic-input--preset-${preset}`,
    props.showSortButton && 'yp-dynamic-input--sortable',
    extra,
  )
}
