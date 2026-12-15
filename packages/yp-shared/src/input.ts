import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'

export type InputType =
  | 'text'
  | 'password'
  | 'textarea'
  | 'email'
  | 'url'
  | 'tel'
  | 'search'
  | 'number'
  | 'submit'
  | 'hidden'

/** Ant variant；borderless ≡ TD borderless / bordered=false */
export type InputVariant = 'outlined' | 'borderless' | 'filled' | 'underlined'

export type InputAlign = 'left' | 'center' | 'right'

export type InputAutosize = boolean | { minRows?: number; maxRows?: number }

export type InputShowPasswordOn = boolean | 'click' | 'mousedown'

export interface InputBaseProps {
  type?: InputType
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  disabled?: boolean
  readonly?: boolean
  /** EP / TD / Naive；Ant allowClear 别名 */
  clearable?: boolean
  allowClear?: boolean
  /** 空值时是否仍显示清空（TD） */
  showClearIconOnEmpty?: boolean
  /** EP / 现有；Naive showPasswordOn；Ant 用 Password 子组件 */
  showPassword?: InputShowPasswordOn
  showPasswordOn?: 'click' | 'mousedown'
  maxlength?: number | string
  maxLength?: number | string
  minlength?: number | string
  minLength?: number | string
  /** EP show-word-limit / TD showLimitNumber / Ant showCount */
  showCount?: boolean
  showWordLimit?: boolean
  showLimitNumber?: boolean
  /** Ant / TD / Naive；danger ≡ error */
  status?: ComponentStatus | 'danger'
  /** Ant / TD：边框变体 */
  variant?: InputVariant
  /** Ant bordered；false ≡ borderless */
  bordered?: boolean
  /** TD borderless */
  borderless?: boolean
  /** Naive round */
  round?: boolean
  /** Naive loading */
  loading?: boolean
  /** 块级 / TD autoWidth 互斥时优先 autoWidth */
  block?: boolean
  /** TD：宽度随内容 */
  autoWidth?: boolean
  /** TD：文本对齐 */
  align?: InputAlign
  /** TD：下方提示 */
  tips?: string
  rows?: number
  /** EP / Naive textarea 自适应高度 */
  autosize?: InputAutosize
  /** textarea resize */
  resize?: 'none' | 'both' | 'horizontal' | 'vertical'
  placeholder?: string
  name?: string
  autocomplete?: string
  autofocus?: boolean
  /** 原生 id */
  id?: string
}

export function resolveInputClearable(props: Pick<InputBaseProps, 'clearable' | 'allowClear'>): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveInputShowCount(
  props: Pick<InputBaseProps, 'showCount' | 'showWordLimit' | 'showLimitNumber'>,
): boolean {
  return Boolean(props.showCount ?? props.showWordLimit ?? props.showLimitNumber)
}

export function resolveInputMaxLength(
  props: Pick<InputBaseProps, 'maxlength' | 'maxLength'>,
): number | undefined {
  const raw = props.maxlength ?? props.maxLength
  if (raw == null || raw === '') return undefined
  const n = Number(raw)
  return Number.isFinite(n) ? n : undefined
}

export function resolveInputMinLength(
  props: Pick<InputBaseProps, 'minlength' | 'minLength'>,
): number | undefined {
  const raw = props.minlength ?? props.minLength
  if (raw == null || raw === '') return undefined
  const n = Number(raw)
  return Number.isFinite(n) ? n : undefined
}

export function resolveInputStatus(
  props: Pick<InputBaseProps, 'status'>,
): Exclude<ComponentStatus, 'default'> | undefined {
  const raw = props.status
  if (!raw || raw === 'default') return undefined
  if (raw === 'danger') return 'error'
  return raw as Exclude<ComponentStatus, 'default'>
}

export function resolveInputVariant(
  props: Pick<InputBaseProps, 'variant' | 'bordered' | 'borderless'>,
): InputVariant {
  if (props.variant) return props.variant
  // borderless 优先；bordered 仅在显式 false 时生效（Vue Boolean 缺省为 false，调用方需 default true）
  if (props.borderless) return 'borderless'
  if (props.bordered === false) return 'borderless'
  return 'outlined'
}

export function resolveShowPassword(
  props: Pick<InputBaseProps, 'showPassword' | 'showPasswordOn' | 'type'>,
): false | 'click' | 'mousedown' {
  if (props.type !== 'password') return false
  if (props.showPasswordOn) return props.showPasswordOn
  if (props.showPassword === true) return 'click'
  if (props.showPassword === 'click' || props.showPassword === 'mousedown') return props.showPassword
  return false
}

export function inputCountText(value: string, maxLength?: number): string {
  if (maxLength == null) return String(value.length)
  return `${value.length} / ${maxLength}`
}

export function inputWrapperClassName(props: InputBaseProps = {}, extra?: string): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  const status = resolveInputStatus(props)
  const variant = resolveInputVariant(props)
  const showCount = resolveInputShowCount(props)
  return cx(
    'yp-input',
    props.type === 'textarea' && 'yp-input--textarea',
    size !== 'md' && `yp-input--${size}`,
    props.disabled && 'yp-input--disabled',
    status && `yp-input--${status}`,
    props.block && !props.autoWidth && 'yp-input--block',
    props.autoWidth && 'yp-input--auto-width',
    props.round && 'yp-input--round',
    props.loading && 'yp-input--loading',
    variant !== 'outlined' && `yp-input--${variant}`,
    props.align && props.align !== 'left' && `yp-input--align-${props.align}`,
    showCount && 'yp-input--show-count',
    showCount && props.type === 'textarea' && 'yp-input--count-outside',
    extra,
  )
}

/** 简单估算 textarea 行高（组件侧可再精细计算） */
export function resolveAutosizeRows(
  autosize: InputAutosize | undefined,
  fallbackRows = 2,
): { minRows: number; maxRows?: number } | false {
  if (!autosize) return false
  if (autosize === true) return { minRows: fallbackRows }
  return {
    minRows: autosize.minRows ?? fallbackRows,
    maxRows: autosize.maxRows,
  }
}
