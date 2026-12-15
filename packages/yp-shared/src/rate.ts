import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Rate 配置并集：Element Plus / Ant Design / TDesign / Naive UI
 */
export interface RateBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default'
  disabled?: boolean
  /** Naive readonly */
  readonly?: boolean
  /** Ant / Naive / TD count；EP max */
  count?: number
  max?: number
  allowHalf?: boolean
  /** EP / Naive / TD clearable；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  /** EP colors（三级或阈值）；TD/Naive color */
  colors?: string[] | Record<number, string>
  color?: string | [string, string?]
  /** EP void-color；TD color[1] */
  voidColor?: string
  disabledVoidColor?: string
  lowThreshold?: number
  highThreshold?: number
  /** EP / TD show-text + texts */
  showText?: boolean
  texts?: string[]
  textColor?: string
  /** EP show-score + score-template */
  showScore?: boolean
  scoreTemplate?: string
  /** Ant character；TD icon */
  character?: string
  icon?: string | [string, string?]
  /** Ant tooltips */
  tooltips?: string[]
  /** TD gap */
  gap?: number | string
  keyboard?: boolean
}

export function resolveRateCount(props: Pick<RateBaseProps, 'count' | 'max'>): number {
  const n = props.count ?? props.max ?? 5
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 5
}

export function resolveRateClearable(
  props: Pick<RateBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  if (props.clearable != null) return Boolean(props.clearable)
  if (props.allowClear != null) return Boolean(props.allowClear)
  return false
}

export function resolveRateReadonly(
  props: Pick<RateBaseProps, 'disabled' | 'readonly'>,
): boolean {
  return Boolean(props.disabled || props.readonly)
}

/** 对齐 Ant Rate 高亮金 */
export const RATE_FILL_COLOR = '#fadb14'
/** 对齐 Ant 未选中灰 */
export const RATE_VOID_COLOR = '#f0f0f0'
export const RATE_DISABLED_VOID_COLOR = '#e8e8e8'

/**
 * 圆角实心五角星 path（viewBox 0 0 24 24）
 * 尖角与内凹均做圆弧过渡，体态偏饱满
 */
export const RATE_STAR_PATH =
  'M10.60 5.25Q12.00 2.60 13.40 5.25L13.91 6.21Q14.94 8.15 17.11 8.53L18.17 8.72Q21.13 9.23 19.04 11.39L18.29 12.17Q16.76 13.75 17.07 15.92L17.22 17.00Q17.64 19.97 14.95 18.65L13.98 18.17Q12.00 17.20 10.02 18.17L9.05 18.65Q6.36 19.97 6.78 17.00L6.93 15.92Q7.24 13.75 5.71 12.17L4.96 11.39Q2.87 9.23 5.83 8.72L6.89 8.53Q9.06 8.15 10.09 6.21Z'

export function resolveRateVoidColor(
  props: Pick<RateBaseProps, 'voidColor' | 'color' | 'disabled' | 'disabledVoidColor'>,
): string {
  if (props.disabled) {
    return props.disabledVoidColor || RATE_DISABLED_VOID_COLOR
  }
  if (props.voidColor) return props.voidColor
  if (Array.isArray(props.color) && props.color[1]) return props.color[1]
  return RATE_VOID_COLOR
}

export function isDefaultRateCharacter(
  props: Pick<RateBaseProps, 'character' | 'icon'>,
): boolean {
  return !props.character && props.icon == null
}

export function resolveRateActiveColor(
  value: number,
  props: Pick<RateBaseProps, 'colors' | 'color' | 'lowThreshold' | 'highThreshold'>,
): string {
  if (typeof props.color === 'string' && props.color) return props.color
  if (Array.isArray(props.color) && props.color[0]) return props.color[0]

  const colors = props.colors
  const low = props.lowThreshold ?? 2
  const high = props.highThreshold ?? 4

  if (colors && !Array.isArray(colors)) {
    const keys = Object.keys(colors)
      .map(Number)
      .filter((k) => Number.isFinite(k))
      .sort((a, b) => a - b)
    let picked = colors[keys[0]] ?? RATE_FILL_COLOR
    for (const k of keys) {
      if (value <= k) {
        picked = colors[k]
        break
      }
      picked = colors[k]
    }
    return picked
  }

  if (Array.isArray(colors) && colors.length > 0) {
    if (value <= low) return colors[0] ?? RATE_FILL_COLOR
    if (value < high) return colors[1] ?? colors[0] ?? RATE_FILL_COLOR
    return colors[2] ?? colors[1] ?? colors[0] ?? RATE_FILL_COLOR
  }

  return RATE_FILL_COLOR
}

export function resolveRateCharacter(
  props: Pick<RateBaseProps, 'character' | 'icon'>,
): string {
  if (props.character) return props.character
  if (typeof props.icon === 'string' && props.icon) return props.icon
  if (Array.isArray(props.icon) && props.icon[0]) return props.icon[0]
  return '★'
}

export function resolveRateTexts(props: Pick<RateBaseProps, 'texts' | 'count' | 'max'>): string[] {
  if (props.texts?.length) return props.texts
  const count = resolveRateCount(props)
  const defaults = ['极差', '失望', '一般', '满意', '惊喜']
  if (count <= defaults.length) return defaults.slice(0, count)
  return Array.from({ length: count }, (_, i) => `${i + 1} 分`)
}

export function formatRateScore(
  value: number,
  template = '{value}',
): string {
  return template.replace(/\{value\}/g, String(value))
}

export function getRateText(
  value: number,
  props: Pick<RateBaseProps, 'showText' | 'showScore' | 'texts' | 'scoreTemplate' | 'count' | 'max'>,
): string {
  if (!value) return ''
  if (props.showScore) {
    return formatRateScore(value, props.scoreTemplate ?? '{value}')
  }
  if (props.showText) {
    const texts = resolveRateTexts(props)
    const idx = Math.ceil(value) - 1
    return texts[Math.max(0, Math.min(texts.length - 1, idx))] ?? ''
  }
  return ''
}

/** 根据指针在星星内的相对位置计算分值（支持半星） */
export function calcRateValueFromPointer(
  index: number,
  ratio: number,
  allowHalf: boolean,
): number {
  if (!allowHalf) return index
  return ratio <= 0.5 ? index - 0.5 : index
}

export function normalizeRateValue(
  value: unknown,
  count: number,
  allowHalf: boolean,
): number {
  const n = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(n) || n <= 0) return 0
  const step = allowHalf ? 0.5 : 1
  const rounded = Math.round(n / step) * step
  return Math.min(count, Math.max(0, rounded))
}

/** 单颗星的填充比例 0 / 0.5 / 1 */
export function getRateItemFill(itemIndex: number, displayValue: number): number {
  const diff = displayValue - (itemIndex - 1)
  if (diff >= 1) return 1
  if (diff <= 0) return 0
  return diff >= 0.5 ? 0.5 : diff
}

export function rateClassName(
  props: RateBaseProps & { hovering?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  return cx(
    'yp-rate',
    size !== 'md' && `yp-rate--${size}`,
    props.disabled && 'yp-rate--disabled',
    props.readonly && 'yp-rate--readonly',
    props.hovering && 'yp-rate--hovering',
    extra,
  )
}
