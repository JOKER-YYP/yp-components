import {
  cx,
  normalizeSize,
  type ComponentSize,
  type ComponentStatus,
} from './common'

/** EP type / Ant variant */
export type InputOtpVariant =
  | 'outlined'
  | 'filled'
  | 'underlined'
  | 'borderless'

export type InputOtpMask = boolean | string

/** EP validator / Naive allowInput */
export type InputOtpAllowInput = (char: string) => boolean

/** 单元格之间的分隔：字符串，或按左侧格子 index 返回 */
export type InputOtpSeparator = string | ((index: number) => string)

/**
 * InputOTP 配置并集：Element Plus InputOtp / Ant Design Input.OTP / Naive UI InputOtp
 *（TDesign 无独立 OTP，对齐其输入类 size / status / disabled / readonly）
 */
export interface InputOTPBaseProps {
  /** 位数，默认 6 */
  length?: number
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default' | 'middle'
  disabled?: boolean
  readonly?: boolean
  readOnly?: boolean
  /** EP / Naive boolean；Ant 可为自定义遮罩字符 */
  mask?: InputOtpMask
  status?: ComponentStatus | 'error' | 'warning' | 'success' | 'validating'
  /** EP type */
  type?: InputOtpVariant
  /** Ant variant */
  variant?: InputOtpVariant
  separator?: InputOtpSeparator
  /** EP validator */
  validator?: InputOtpAllowInput
  /** Naive allowInput */
  allowInput?: InputOtpAllowInput
  /** 原生 inputmode，如 numeric */
  inputmode?: string
  inputMode?: string
  /** Naive：空格占位符 */
  placeholder?: string
  /** Naive gap */
  gap?: number | string
  /** Naive block：占满宽度 */
  block?: boolean
  /** Ant formatter：仅影响展示，不改真实值 */
  formatter?: (value: string) => string
  /** Ant autoComplete，建议 one-time-code */
  autocomplete?: string
  autoComplete?: string
  /** 无障碍 */
  id?: string
  ariaLabel?: string
}

export function resolveInputOtpLength(
  props: Pick<InputOTPBaseProps, 'length'>,
): number {
  const n = Number(props.length ?? 6)
  if (!Number.isFinite(n) || n < 1) return 6
  return Math.floor(n)
}

export function resolveInputOtpReadonly(
  props: Pick<InputOTPBaseProps, 'readonly' | 'readOnly'>,
): boolean {
  return Boolean(props.readonly ?? props.readOnly)
}

export function resolveInputOtpVariant(
  props: Pick<InputOTPBaseProps, 'type' | 'variant'>,
): InputOtpVariant {
  const raw = props.type ?? props.variant ?? 'outlined'
  if (
    raw === 'filled' ||
    raw === 'underlined' ||
    raw === 'borderless' ||
    raw === 'outlined'
  ) {
    return raw
  }
  return 'outlined'
}

/** 遮罩字符；关闭时返回 null */
export function resolveInputOtpMaskChar(
  props: Pick<InputOTPBaseProps, 'mask'>,
): string | null {
  const mask = props.mask
  if (mask === true) return '•'
  if (typeof mask === 'string' && mask.length > 0) return mask[0]!
  return null
}

export function resolveInputOtpAllowInput(
  props: Pick<InputOTPBaseProps, 'validator' | 'allowInput'>,
): InputOtpAllowInput {
  if (typeof props.validator === 'function') return props.validator
  if (typeof props.allowInput === 'function') return props.allowInput
  return () => true
}

export function resolveInputOtpInputMode(
  props: Pick<InputOTPBaseProps, 'inputmode' | 'inputMode'>,
): string | undefined {
  return props.inputmode ?? props.inputMode
}

export function resolveInputOtpAutocomplete(
  props: Pick<InputOTPBaseProps, 'autocomplete' | 'autoComplete'>,
): string | undefined {
  return props.autocomplete ?? props.autoComplete
}

export function resolveInputOtpSeparatorText(
  separator: InputOtpSeparator | undefined,
  index: number,
): string {
  if (separator == null) return ''
  if (typeof separator === 'function') return separator(index) || ''
  return String(separator)
}

export function parseOtpDigits(value: string | number | undefined | null, length: number): string[] {
  const raw = value == null ? '' : String(value)
  const chars = raw.replace(/\s/g, '').slice(0, length).split('')
  while (chars.length < length) chars.push('')
  return chars
}

export function joinOtpDigits(digits: string[]): string {
  return digits.join('')
}

export function isOtpComplete(value: string, length: number): boolean {
  return value.length >= length && !parseOtpDigits(value, length).some((c) => !c)
}

/** 展示用字符（mask / formatter） */
export function formatOtpDisplayDigits(
  digits: string[],
  maskChar: string | null,
  formatter?: (value: string) => string,
): string[] {
  let display = [...digits]
  if (typeof formatter === 'function') {
    const formatted = formatter(joinOtpDigits(digits))
    display = parseOtpDigits(formatted, digits.length)
  }
  if (!maskChar) return display
  return display.map((ch) => (ch ? maskChar : ''))
}

export function applyOtpChar(options: {
  digits: string[]
  index: number
  char: string
  allowInput: InputOtpAllowInput
}): { digits: string[]; focusIndex: number } | null {
  const { digits, index, allowInput } = options
  const char = options.char.slice(-1)
  if (!char) {
    const next = [...digits]
    next[index] = ''
    return { digits: next, focusIndex: index }
  }
  if (!allowInput(char)) return null
  const next = [...digits]
  next[index] = char
  const focusIndex = Math.min(index + 1, digits.length - 1)
  return { digits: next, focusIndex }
}

export function applyOtpPaste(options: {
  digits: string[]
  index: number
  text: string
  allowInput: InputOtpAllowInput
}): { digits: string[]; focusIndex: number } | null {
  const { digits, index, allowInput } = options
  const chars = String(options.text ?? '')
    .replace(/\s/g, '')
    .split('')
    .filter((c) => allowInput(c))
  if (!chars.length) return null
  const next = [...digits]
  let cursor = index
  for (const ch of chars) {
    if (cursor >= digits.length) break
    next[cursor] = ch
    cursor += 1
  }
  const focusIndex = Math.min(cursor, digits.length - 1)
  return { digits: next, focusIndex }
}

export function applyOtpBackspace(options: {
  digits: string[]
  index: number
}): { digits: string[]; focusIndex: number } {
  const { digits, index } = options
  const next = [...digits]
  if (next[index]) {
    next[index] = ''
    return { digits: next, focusIndex: index }
  }
  const focusIndex = Math.max(index - 1, 0)
  if (focusIndex !== index) next[focusIndex] = ''
  return { digits: next, focusIndex }
}

export function inputOtpClassName(
  props: Partial<InputOTPBaseProps> & { focused?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size)
  const variant = resolveInputOtpVariant(props)
  return cx(
    'yp-input-otp',
    size !== 'md' && `yp-input-otp--${size}`,
    variant !== 'outlined' && `yp-input-otp--${variant}`,
    props.disabled && 'yp-input-otp--disabled',
    resolveInputOtpReadonly(props) && 'yp-input-otp--readonly',
    props.status && props.status !== 'default' && `yp-input-otp--${props.status}`,
    props.block && 'yp-input-otp--block',
    props.focused && 'yp-input-otp--focused',
    resolveInputOtpMaskChar(props) && 'yp-input-otp--mask',
    extra,
  )
}

export function inputOtpCellClassName(
  options: {
    active?: boolean
    filled?: boolean
    disabled?: boolean
  } = {},
  extra?: string,
): string {
  return cx(
    'yp-input-otp__cell',
    options.active && 'yp-input-otp__cell--active',
    options.filled && 'yp-input-otp__cell--filled',
    options.disabled && 'yp-input-otp__cell--disabled',
    extra,
  )
}
