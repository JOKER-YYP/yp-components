import {
  cx,
  normalizeSize,
  type ComponentSize,
  type ComponentStatus,
} from './common'
import type { InputVariant } from './input'

/** 范围值 */
export type RangeInputValue = [string, string]

/** 触发位置：首项 / 次项 / 整体（清空） */
export type RangeInputPosition = 'first' | 'second' | 'all'

export type RangeInputChangeTrigger = 'input' | 'clear'

/**
 * RangeInput 配置并集：
 * 主体：TDesign RangeInput；
 * EP / Ant / Naive 无独立组件时，对齐「双 Input + 分隔符」及 Input 常用别名。
 */
export interface RangeInputBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default' | 'middle'
  /**
   * TD separator；别名 rangeSeparator（对齐 DatePicker）
   * @default '至'
   */
  separator?: string
  rangeSeparator?: string
  /** 首项占位（兼容旧 API） */
  startPlaceholder?: string
  /** 次项占位（兼容旧 API） */
  endPlaceholder?: string
  /**
   * TD placeholder：统一字符串或 [首, 次]
   */
  placeholder?: string | [string, string]
  disabled?: boolean
  readonly?: boolean
  readOnly?: boolean
  /** TD / EP / Naive；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  /** TD：空内容时是否仍显示清空按钮 */
  showClearIconOnEmpty?: boolean
  status?: ComponentStatus | 'error' | 'warning' | 'success' | 'danger'
  variant?: InputVariant
  bordered?: boolean
  borderless?: boolean
  /** Naive round（透传两侧 Input） */
  round?: boolean
  /** 占满可用宽度 */
  block?: boolean
  /** TD tips */
  tips?: string
  /** TD label */
  label?: string
  /** 聚焦首项 */
  autofocus?: boolean
  /** TD activeIndex：高亮侧（0 | 1） */
  activeIndex?: number
  /**
   * TD inputProps：单对象两侧共用，或 [首, 次]
   */
  inputProps?: Record<string, unknown> | [Record<string, unknown>?, Record<string, unknown>?]
  /** 仅首项透传（优先于 inputProps[0]） */
  startInputProps?: Record<string, unknown>
  /** 仅次项透传（优先于 inputProps[1]） */
  endInputProps?: Record<string, unknown>
}

export function resolveRangeSeparator(
  props: Pick<RangeInputBaseProps, 'separator' | 'rangeSeparator'>,
): string {
  if (props.separator !== undefined) return props.separator
  if (props.rangeSeparator !== undefined) return props.rangeSeparator
  return '至'
}

export function resolveRangePlaceholder(
  props: Pick<
    RangeInputBaseProps,
    'placeholder' | 'startPlaceholder' | 'endPlaceholder'
  >,
): [string, string] {
  const ph = props.placeholder
  if (Array.isArray(ph)) {
    return [ph[0] ?? '开始', ph[1] ?? '结束']
  }
  if (typeof ph === 'string' && ph) {
    return [ph, ph]
  }
  return [props.startPlaceholder ?? '开始', props.endPlaceholder ?? '结束']
}

export function resolveRangeClearable(
  props: Pick<RangeInputBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveRangeReadonly(
  props: Pick<RangeInputBaseProps, 'readonly' | 'readOnly'>,
): boolean {
  return Boolean(props.readonly ?? props.readOnly)
}

export function resolveRangeStatus(
  props: Pick<RangeInputBaseProps, 'status'>,
): Exclude<ComponentStatus, 'default'> | undefined {
  const raw = props.status
  if (!raw || raw === 'default') return undefined
  if (raw === 'danger') return 'error'
  return raw as Exclude<ComponentStatus, 'default'>
}

export function resolveRangeInputProps(
  props: Pick<RangeInputBaseProps, 'inputProps' | 'startInputProps' | 'endInputProps'>,
  side: 0 | 1,
): Record<string, unknown> {
  const shared = props.inputProps
  let base: Record<string, unknown> = {}
  if (Array.isArray(shared)) {
    base = { ...(shared[side] ?? {}) }
  } else if (shared && typeof shared === 'object') {
    base = { ...shared }
  }
  const override = side === 0 ? props.startInputProps : props.endInputProps
  return override ? { ...base, ...override } : base
}

export function normalizeRangeValue(
  value: RangeInputValue | string[] | null | undefined,
): RangeInputValue {
  if (!value || !Array.isArray(value)) return ['', '']
  return [String(value[0] ?? ''), String(value[1] ?? '')]
}

export function rangeHasValue(value: RangeInputValue): boolean {
  return Boolean(value[0] || value[1])
}

export function rangeInputClassName(
  props: Partial<RangeInputBaseProps> & { focused?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size)
  const status = resolveRangeStatus(props)
  const active =
    props.activeIndex === 0 ? 'first' : props.activeIndex === 1 ? 'second' : undefined
  return cx(
    'yp-range-input',
    size !== 'md' && `yp-range-input--${size}`,
    props.disabled && 'yp-range-input--disabled',
    resolveRangeReadonly(props) && 'yp-range-input--readonly',
    props.focused && 'yp-range-input--focused',
    props.block && 'yp-range-input--block',
    props.round && 'yp-range-input--round',
    props.borderless && 'yp-range-input--borderless',
    status && `yp-range-input--${status}`,
    active && `yp-range-input--active-${active}`,
    extra,
  )
}
