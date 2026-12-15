import { cx, normalizeSize, type ComponentSize, type ComponentTheme } from './common'

/** TD / 现有：dark | light | outline | solid；并兼容 Ant / EP 别名 */
export type TagVariant =
  | 'dark'
  | 'light'
  | 'outline'
  | 'solid'
  | 'filled'
  | 'outlined'
  | 'plain'
  | 'light-outline'

/** TD shape；round 布尔为 Naive/EP 别名 */
export type TagShape = 'square' | 'round' | 'mark'

export type TagTheme = ComponentTheme | 'error' | ''

export type TagColorObject = {
  color?: string
  borderColor?: string
  textColor?: string
}

export interface TagBaseProps {
  /** TDesign / 主名 */
  theme?: TagTheme
  /** Element Plus / Naive type ≡ theme */
  type?: TagTheme
  /** 变体；EP effect / Ant variant 见 resolveTagVariant */
  variant?: TagVariant
  /** Element Plus effect ≡ variant */
  effect?: 'dark' | 'light' | 'plain' | TagVariant
  size?: ComponentSize | 'tiny' | 'small' | 'medium' | 'large' | 'default'
  closable?: boolean
  disabled?: boolean
  /** Naive / EP */
  round?: boolean
  /** TDesign shape；优先于 round */
  shape?: TagShape
  /** Ant / Naive */
  bordered?: boolean
  /** Element Plus：高亮描边 */
  hit?: boolean
  /** Naive */
  strong?: boolean
  checkable?: boolean
  checked?: boolean
  defaultChecked?: boolean
  /** 自定义色：字符串或 Naive { color, borderColor, textColor } */
  color?: string | TagColorObject
  /** TDesign：最大宽度，超出省略 */
  maxWidth?: number | string
  /** TDesign content */
  content?: string
  /** TDesign title（hover）；false 禁用 */
  title?: string | boolean
  /** Ant：有 href 时渲染为 a */
  href?: string
  target?: string
}

export function resolveTagTheme(props: Pick<TagBaseProps, 'theme' | 'type'> = {}): ComponentTheme {
  const raw = props.theme ?? props.type ?? 'default'
  if (!raw || raw === 'default') return 'default'
  if (raw === 'error') return 'danger'
  return raw as ComponentTheme
}

export function resolveTagVariant(
  props: Pick<TagBaseProps, 'variant' | 'effect'> = {},
): 'dark' | 'light' | 'outline' | 'solid' | 'light-outline' {
  const raw = props.variant ?? props.effect ?? 'light'
  if (raw === 'filled') return 'light'
  if (raw === 'outlined' || raw === 'plain') return 'outline'
  if (raw === 'dark') return 'dark'
  if (raw === 'solid') return 'solid'
  if (raw === 'light-outline') return 'light-outline'
  if (raw === 'outline') return 'outline'
  return 'light'
}

export function resolveTagShape(props: Pick<TagBaseProps, 'shape' | 'round'> = {}): TagShape {
  if (props.shape) return props.shape
  if (props.round) return 'round'
  return 'square'
}

export function resolveTagSize(
  size?: TagBaseProps['size'],
): ComponentSize | 'xs' {
  if (size === 'tiny') return 'xs'
  return normalizeSize(size === 'default' ? 'md' : size)
}

export function toTagCssSize(value: number | string | undefined): string | undefined {
  if (value == null) return undefined
  return typeof value === 'number' ? `${value}px` : String(value)
}

export function tagClassName(props: TagBaseProps = {}, extra?: string): string {
  const theme = resolveTagTheme(props)
  const variant = resolveTagVariant(props)
  const shape = resolveTagShape(props)
  const size = resolveTagSize(props.size)
  const hasCustomColor = Boolean(props.color)
  return cx(
    'yp-tag',
    `yp-tag--${theme}`,
    `yp-tag--${variant}`,
    size !== 'md' && `yp-tag--${size}`,
    shape !== 'square' && `yp-tag--${shape}`,
    props.bordered === false && 'yp-tag--borderless',
    props.hit && 'yp-tag--hit',
    props.strong && 'yp-tag--strong',
    props.disabled && 'yp-tag--disabled',
    props.checkable && 'yp-tag--checkable',
    props.checked && 'yp-tag--checked',
    props.maxWidth != null && 'yp-tag--ellipsis',
    hasCustomColor && 'yp-tag--custom',
    props.closable && 'yp-tag--closable',
    props.href && 'yp-tag--link',
    extra,
  )
}

export function tagInlineStyle(props: Pick<TagBaseProps, 'color' | 'maxWidth'> = {}): Record<string, string> | undefined {
  const style: Record<string, string> = {}
  const maxW = toTagCssSize(props.maxWidth)
  if (maxW) style.maxWidth = maxW

  const color = props.color
  if (typeof color === 'string' && color) {
    style['--yp-tag-custom'] = color
  } else if (color && typeof color === 'object') {
    if (color.color) style['--yp-tag-bg'] = color.color
    if (color.textColor) style['--yp-tag-color'] = color.textColor
    if (color.borderColor) style['--yp-tag-border'] = color.borderColor
  }

  return Object.keys(style).length ? style : undefined
}

export function resolveTagTitle(
  props: Pick<TagBaseProps, 'title' | 'content' | 'maxWidth'>,
  slotText?: string,
): string | undefined {
  if (props.title === false) return undefined
  if (typeof props.title === 'string') return props.title
  if (props.maxWidth != null) return props.content || slotText || undefined
  return undefined
}
