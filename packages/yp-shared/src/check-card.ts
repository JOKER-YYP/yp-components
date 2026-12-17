import { cx } from './common'

export type CheckCardValue = string | number | boolean

export interface CheckCardBaseProps {
  /** 选项值（在 Group 内必填） */
  value?: CheckCardValue
  title?: string
  description?: string
  avatar?: string
  disabled?: boolean
  /** 单独使用时的选中态 */
  checked?: boolean
  defaultChecked?: boolean
  /** 单独使用时可切换 */
  checkable?: boolean
  className?: string
  customClass?: string
}

export interface CheckCardGroupBaseProps {
  /** 选中值；多选时为数组 */
  value?: CheckCardValue | CheckCardValue[] | null
  defaultValue?: CheckCardValue | CheckCardValue[] | null
  multiple?: boolean
  disabled?: boolean
  /** 卡片间距 */
  gap?: number | string
  className?: string
  customClass?: string
}

export function resolveCheckCardGap(
  props: Pick<CheckCardGroupBaseProps, 'gap'>,
): string {
  const g = props.gap
  if (g == null) return '12px'
  if (typeof g === 'number') return `${g}px`
  return String(g)
}

export function isCheckCardChecked(
  value: CheckCardValue | undefined,
  groupValue: CheckCardValue | CheckCardValue[] | null | undefined,
  multiple: boolean,
): boolean {
  if (value === undefined) return false
  if (multiple) {
    const arr = Array.isArray(groupValue) ? groupValue : []
    return arr.some((v) => String(v) === String(value))
  }
  return groupValue != null && String(groupValue) === String(value)
}

export function toggleCheckCardValue(
  current: CheckCardValue | CheckCardValue[] | null | undefined,
  next: CheckCardValue,
  multiple: boolean,
): CheckCardValue | CheckCardValue[] | null {
  if (multiple) {
    const arr = Array.isArray(current) ? [...current] : []
    const idx = arr.findIndex((v) => String(v) === String(next))
    if (idx >= 0) arr.splice(idx, 1)
    else arr.push(next)
    return arr
  }
  if (current != null && String(current) === String(next)) return null
  return next
}

export function checkCardClassName(
  options?: {
    checked?: boolean
    disabled?: boolean
    className?: string
  },
  extra?: string,
): string {
  return cx(
    'yp-check-card',
    options?.checked && 'yp-check-card--checked',
    options?.disabled && 'yp-check-card--disabled',
    options?.className,
    extra,
  )
}

export function checkCardGroupClassName(
  options?: { multiple?: boolean; className?: string },
  extra?: string,
): string {
  return cx(
    'yp-check-card-group',
    options?.multiple && 'yp-check-card-group--multiple',
    options?.className,
    extra,
  )
}
