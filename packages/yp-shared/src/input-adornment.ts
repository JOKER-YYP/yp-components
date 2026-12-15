import {
  cx,
  normalizeSize,
  type ComponentSize,
  type ComponentStatus,
} from './common'

/**
 * InputAdornment 配置并集：
 * 主体：TDesign InputAdornment（prepend / append）；
 * EP Input `#prepend` / `#append`；
 * Ant 历史 `addonBefore` / `addonAfter`（现推荐 Space.Compact，此处作别名）；
 * Naive：无独立组件时对齐 InputGroup 组合场景的尺寸/状态表现。
 */
export interface InputAdornmentBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default' | 'middle'
  /** TD prepend；EP 插槽名同 */
  prepend?: unknown
  /** TD append；EP 插槽名同 */
  append?: unknown
  /** Ant addonBefore（别名 prepend） */
  addonBefore?: unknown
  /** Ant addonAfter（别名 append） */
  addonAfter?: unknown
  disabled?: boolean
  status?: ComponentStatus | 'error' | 'warning' | 'success' | 'danger'
  /** 无边框（装饰区与中间控件一并弱化边框） */
  borderless?: boolean
  /** 占满宽度 */
  block?: boolean
}

export function resolveAdornmentPrepend(
  props: Pick<InputAdornmentBaseProps, 'prepend' | 'addonBefore'>,
): unknown {
  return props.prepend ?? props.addonBefore
}

export function resolveAdornmentAppend(
  props: Pick<InputAdornmentBaseProps, 'append' | 'addonAfter'>,
): unknown {
  return props.append ?? props.addonAfter
}

export function resolveAdornmentStatus(
  props: Pick<InputAdornmentBaseProps, 'status'>,
): Exclude<ComponentStatus, 'default'> | undefined {
  const raw = props.status
  if (!raw || raw === 'default') return undefined
  if (raw === 'danger') return 'error'
  return raw as Exclude<ComponentStatus, 'default'>
}

export function inputAdornmentClassName(
  props: Partial<InputAdornmentBaseProps> & {
    hasPrepend?: boolean
    hasAppend?: boolean
  } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size)
  const status = resolveAdornmentStatus(props)
  return cx(
    'yp-input-adornment',
    size !== 'md' && `yp-input-adornment--${size}`,
    props.disabled && 'yp-input-adornment--disabled',
    props.borderless && 'yp-input-adornment--borderless',
    props.block && 'yp-input-adornment--block',
    status && `yp-input-adornment--${status}`,
    props.hasPrepend && 'yp-input-adornment--with-prepend',
    props.hasAppend && 'yp-input-adornment--with-append',
    extra,
  )
}
