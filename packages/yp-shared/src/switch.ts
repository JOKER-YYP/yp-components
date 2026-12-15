import { cx, normalizeSize, type ComponentSize } from './common'

export type SwitchValue = string | number | boolean

export interface SwitchBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  disabled?: boolean
  /** 只读（不可切换，仍可聚焦展示） */
  readonly?: boolean
  loading?: boolean
  /** Ant / 视觉选中；与 modelValue/value 二选一 */
  checked?: boolean
  /** Naive / TD / Vue2：绑定值 */
  value?: SwitchValue
  /** Naive round，默认 true；false 为方角 */
  round?: boolean
  /**
   * 打开时的绑定值
   * 别名：checkedValue（Naive）、trueValue、customValue[0]（TD）
   */
  activeValue?: SwitchValue
  checkedValue?: SwitchValue
  trueValue?: SwitchValue
  /**
   * 关闭时的绑定值
   * 别名：uncheckedValue（Naive）、falseValue、customValue[1]（TD）
   */
  inactiveValue?: SwitchValue
  uncheckedValue?: SwitchValue
  falseValue?: SwitchValue
  /** TD：`[打开值, 关闭值]` */
  customValue?: [SwitchValue, SwitchValue]
  /** EP：打开文案；Ant：checkedChildren */
  activeText?: string
  checkedChildren?: string
  /** EP：关闭文案；Ant：unCheckedChildren */
  inactiveText?: string
  unCheckedChildren?: string
  /** EP：文案/图标显示在轨道内侧 */
  inlinePrompt?: boolean
  /** EP：打开 / 关闭底色（也可用 CSS 变量） */
  activeColor?: string
  inactiveColor?: string
  /** EP：自定义宽度 */
  width?: number | string
  name?: string
  id?: string
  tabindex?: number | string
  /**
   * 切换前钩子；返回 false 或 Promise reject/false 则阻止切换（EP）
   */
  beforeChange?: () => boolean | Promise<boolean>
}

export function resolveSwitchActiveValue(
  props: Pick<
    SwitchBaseProps,
    'activeValue' | 'checkedValue' | 'trueValue' | 'customValue'
  >,
): SwitchValue {
  if (props.activeValue !== undefined) return props.activeValue
  if (props.checkedValue !== undefined) return props.checkedValue
  if (props.trueValue !== undefined) return props.trueValue
  if (props.customValue?.[0] !== undefined) return props.customValue[0]
  return true
}

export function resolveSwitchInactiveValue(
  props: Pick<
    SwitchBaseProps,
    'inactiveValue' | 'uncheckedValue' | 'falseValue' | 'customValue'
  >,
): SwitchValue {
  if (props.inactiveValue !== undefined) return props.inactiveValue
  if (props.uncheckedValue !== undefined) return props.uncheckedValue
  if (props.falseValue !== undefined) return props.falseValue
  if (props.customValue?.[1] !== undefined) return props.customValue[1]
  return false
}

export function resolveSwitchActiveText(
  props: Pick<SwitchBaseProps, 'activeText' | 'checkedChildren'>,
): string | undefined {
  return props.activeText ?? props.checkedChildren
}

export function resolveSwitchInactiveText(
  props: Pick<SwitchBaseProps, 'inactiveText' | 'unCheckedChildren'>,
): string | undefined {
  return props.inactiveText ?? props.unCheckedChildren
}

export function isSwitchChecked(
  current: SwitchValue | undefined,
  active: SwitchValue,
  fallbackChecked?: boolean,
): boolean {
  if (current !== undefined) return current === active || current === true
  return fallbackChecked ?? false
}

export function resolveSwitchWidth(width?: number | string): string | undefined {
  if (width == null || width === '') return undefined
  return typeof width === 'number' ? `${width}px` : String(width)
}

export async function runSwitchBeforeChange(
  beforeChange?: () => boolean | Promise<boolean>,
): Promise<boolean> {
  if (!beforeChange) return true
  try {
    const result = await beforeChange()
    return result !== false
  } catch {
    return false
  }
}

export function switchClassName(props: SwitchBaseProps = {}, extra?: string): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  const hasInner =
    Boolean(props.inlinePrompt) &&
    Boolean(resolveSwitchActiveText(props) || resolveSwitchInactiveText(props))
  return cx(
    'yp-switch',
    size !== 'md' && `yp-switch--${size}`,
    props.checked && 'yp-switch--checked',
    props.disabled && 'yp-switch--disabled',
    props.readonly && 'yp-switch--readonly',
    props.loading && 'yp-switch--loading',
    props.round === false && 'yp-switch--square',
    props.round !== false && 'yp-switch--round',
    props.inlinePrompt && 'yp-switch--inline',
    hasInner && 'yp-switch--with-text',
    extra,
  )
}
