import { cx, normalizeSize, type ComponentSize } from './common'

export type ButtonTheme = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'

/**
 * 色板 / 语法糖类型：
 * - 色板：default/primary/...
 * - Element 兼容：text/link/dashed 会映射到 variant
 */
export type ButtonType = ButtonTheme | 'text' | 'link' | 'dashed'

export type ButtonVariant =
  | 'base'
  | 'solid'
  | 'outline'
  | 'dashed'
  | 'text'
  | 'link'
  | 'plain'
  | 'filled'
  | 'quaternary'

export type ButtonShape = 'rectangle' | 'square' | 'round' | 'circle' | 'default'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type ButtonNativeType = 'button' | 'submit' | 'reset'
export type ButtonTag = 'button' | 'a' | 'div'
export type ButtonIconPlacement = 'left' | 'right' | 'start' | 'end'

export interface ButtonBaseProps {
  theme?: ButtonTheme
  type?: ButtonType
  variant?: ButtonVariant
  color?: string
  danger?: boolean
  shape?: ButtonShape
  round?: boolean
  circle?: boolean
  size?: ButtonSize | 'small' | 'medium' | 'large'
  disabled?: boolean
  loading?: boolean
  block?: boolean
  ghost?: boolean
  plain?: boolean
  text?: boolean
  link?: boolean
  dashed?: boolean
  bg?: boolean
  secondary?: boolean
  quaternary?: boolean
  strong?: boolean
  bordered?: boolean
  iconPlacement?: ButtonIconPlacement
  autoInsertSpace?: boolean
  focusable?: boolean
  keyboard?: boolean
  autofocus?: boolean
  tag?: ButtonTag
  href?: string
  target?: string
  nativeType?: ButtonNativeType
  htmlType?: ButtonNativeType
  attrType?: ButtonNativeType
}

export interface ResolvedButtonProps {
  theme: ButtonTheme
  variant: ButtonVariant
  shape: Exclude<ButtonShape, 'default'>
  size: ButtonSize
  disabled: boolean
  loading: boolean
  block: boolean
  ghost: boolean
  danger: boolean
  plain: boolean
  bg: boolean
  secondary: boolean
  quaternary: boolean
  strong: boolean
  bordered: boolean
  color?: string
  iconPlacement: 'left' | 'right'
  autoInsertSpace: boolean
  focusable: boolean
  keyboard: boolean
  autofocus: boolean
  tag: ButtonTag
  href?: string
  target?: string
  nativeType: ButtonNativeType
}

function normalizeVariant(variant: ButtonVariant): ButtonVariant {
  if (variant === 'solid') return 'base'
  return variant
}

export function resolveButtonProps(props: ButtonBaseProps = {}): ResolvedButtonProps {
  let theme: ButtonTheme = props.theme ?? 'default'
  let variant: ButtonVariant = normalizeVariant(props.variant ?? 'base')
  let shape: Exclude<ButtonShape, 'default'> =
    props.shape === 'default' || !props.shape ? 'rectangle' : props.shape

  if (!props.theme && props.type) {
    if (props.type === 'text' || props.type === 'link' || props.type === 'dashed') {
      if (!props.variant) variant = props.type
    } else {
      theme = props.type
    }
  }

  if (props.plain) variant = 'plain'
  if (props.text) variant = 'text'
  if (props.link) variant = 'link'
  if (props.dashed) variant = 'dashed'
  if (props.secondary) variant = props.variant ? variant : 'outline'
  if (props.quaternary) variant = 'quaternary'
  if (props.round) shape = 'round'
  if (props.circle) shape = 'circle'
  if (props.danger) theme = 'danger'

  const iconPlacementRaw = props.iconPlacement ?? 'left'
  const iconPlacement = iconPlacementRaw === 'end' || iconPlacementRaw === 'right' ? 'right' : 'left'

  let tag: ButtonTag = props.tag ?? 'button'
  if (!props.tag && props.href) tag = 'a'

  const nativeType = props.nativeType ?? props.htmlType ?? props.attrType ?? 'button'

  return {
    theme,
    variant,
    shape,
    size: normalizeSize(props.size as ComponentSize | 'small' | 'medium' | 'large'),
    disabled: Boolean(props.disabled),
    loading: Boolean(props.loading),
    block: Boolean(props.block),
    ghost: Boolean(props.ghost),
    danger: Boolean(props.danger),
    plain: Boolean(props.plain),
    bg: Boolean(props.bg),
    secondary: Boolean(props.secondary),
    quaternary: Boolean(props.quaternary),
    strong: Boolean(props.strong),
    bordered: props.bordered !== false,
    color: props.color,
    iconPlacement,
    autoInsertSpace: Boolean(props.autoInsertSpace),
    focusable: props.focusable !== false,
    keyboard: props.keyboard !== false,
    autofocus: Boolean(props.autofocus),
    tag,
    href: props.href,
    target: props.target,
    nativeType,
  }
}

export function formatButtonLabel(content: string, autoInsertSpace: boolean): string {
  if (!autoInsertSpace) return content
  const trimmed = content.trim()
  if (/^[\u4e00-\u9fff]{2}$/.test(trimmed)) {
    return `${trimmed[0]} ${trimmed[1]}`
  }
  return content
}

export function buttonClassName(props: ButtonBaseProps = {}, extra?: string): string {
  const r = resolveButtonProps(props)
  return cx(
    'yp-btn',
    `yp-btn--${r.theme}`,
    `yp-btn--${r.variant}`,
    r.shape !== 'rectangle' && `yp-btn--${r.shape}`,
    r.size !== 'md' && `yp-btn--${r.size}`,
    r.block && 'yp-btn--block',
    r.loading && 'yp-btn--loading',
    r.disabled && 'yp-btn--disabled',
    r.ghost && 'yp-btn--ghost',
    r.bg && 'yp-btn--bg',
    r.strong && 'yp-btn--strong',
    r.secondary && 'yp-btn--secondary',
    !r.bordered && 'yp-btn--borderless',
    r.color && 'yp-btn--custom-color',
    r.iconPlacement === 'right' && 'yp-btn--icon-right',
    extra,
  )
}

export function buttonInlineStyle(color?: string): Record<string, string> | undefined {
  if (!color) return undefined
  return {
    '--yp-btn-custom': color,
    '--yp-btn-custom-hover': color,
    '--yp-btn-custom-active': color,
  }
}
