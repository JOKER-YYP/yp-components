import { cx, normalizeSize, type ComponentSize } from './common'
import type { ButtonTheme, ButtonType } from './button'

export type ButtonGroupDirection = 'horizontal' | 'vertical'

export interface ButtonGroupBaseProps {
  /** 组内按钮尺寸；设定后覆盖子按钮 size（Element / Naive / Ant） */
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'tiny'
  /** Element type：控制组内按钮类型/主题 */
  type?: ButtonType
  /** TDesign theme 别名，映射到 type/theme */
  theme?: ButtonTheme
  /** Element direction */
  direction?: ButtonGroupDirection
  /** Naive vertical 语法糖 */
  vertical?: boolean
}

export interface ButtonGroupContextValue {
  size?: ComponentSize
  type?: ButtonType
  theme?: ButtonTheme
}

/** provide/inject / React context 标识 */
export const BUTTON_GROUP_KEY = 'ycButtonGroup'

export function resolveButtonGroupDirection(
  props: ButtonGroupBaseProps = {},
): ButtonGroupDirection {
  if (props.direction) return props.direction
  if (props.vertical) return 'vertical'
  return 'horizontal'
}

export function resolveButtonGroupContext(
  props: ButtonGroupBaseProps = {},
): ButtonGroupContextValue {
  const ctx: ButtonGroupContextValue = {}
  if (props.size != null) {
    // tiny → sm（Naive tiny）
    const raw = props.size === 'tiny' ? 'sm' : props.size
    ctx.size = normalizeSize(raw)
  }
  if (props.theme) ctx.theme = props.theme
  if (props.type) ctx.type = props.type
  return ctx
}

export function buttonGroupClassName(props: ButtonGroupBaseProps = {}, extra?: string): string {
  const direction = resolveButtonGroupDirection(props)
  const size = props.size != null ? normalizeSize(props.size === 'tiny' ? 'sm' : props.size) : undefined
  return cx(
    'yp-button-group',
    `yp-button-group--${direction}`,
    size && `yp-button-group--${size}`,
    extra,
  )
}

/** 组上下文覆盖子按钮 size / type / theme（组侧有值时优先） */
export function mergeButtonWithGroup<T extends { size?: unknown; type?: unknown; theme?: unknown }>(
  props: T,
  group?: ButtonGroupContextValue | null,
): T {
  if (!group) return props
  return {
    ...props,
    size: group.size ?? props.size,
    type: group.type ?? props.type,
    theme: group.theme ?? props.theme,
  }
}
