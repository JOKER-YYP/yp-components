import {
  cx,
  normalizeSize,
  type ComponentSize,
  type ComponentStatus,
} from './common'
import type { InputVariant } from './input'

export type SearchEnterButton = boolean | string

export type SearchSource = 'input' | 'button' | 'clear'

/** 搜索图标位置：左侧前缀 / 右侧后缀 */
export type SearchIconPlacement = 'left' | 'right' | 'prefix' | 'suffix'

/**
 * Search 配置并集：
 * Ant Design Input.Search 为主；
 * Element Plus / Naive / TDesign 无独立 Search 时，对齐其 Input 搜索场景常用别名。
 */
export interface SearchBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default' | 'middle'
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  readOnly?: boolean
  /** Ant loading */
  loading?: boolean
  /**
   * Ant enterButton：
   * - false：仅搜索图标按钮
   * - true：主色「搜索」按钮
   * - string：自定义按钮文案
   */
  enterButton?: SearchEnterButton
  /** 同 enterButton（别名） */
  searchButton?: SearchEnterButton
  /**
   * 搜索图标位置（图标按钮或前缀装饰）
   * left/prefix 左侧；right/suffix 右侧（对齐 Ant 默认）
   */
  iconPlacement?: SearchIconPlacement
  searchIconPosition?: SearchIconPlacement
  /** EP / TD / Naive；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  /** 清空时是否触发 search（Ant onSearch source=clear） */
  searchOnClear?: boolean
  status?: ComponentStatus | 'error' | 'warning' | 'success' | 'danger'
  variant?: InputVariant
  bordered?: boolean
  borderless?: boolean
  /** Naive round */
  round?: boolean
  /** 占满宽度 */
  block?: boolean
  maxlength?: number | string
  maxLength?: number | string
  autofocus?: boolean
  id?: string
  name?: string
  autocomplete?: string
  /** 无障碍 */
  ariaLabel?: string
}

export function resolveSearchEnterButton(
  props: Pick<SearchBaseProps, 'enterButton' | 'searchButton'>,
): SearchEnterButton {
  if (props.enterButton !== undefined) return props.enterButton
  if (props.searchButton !== undefined) return props.searchButton
  return true
}

export function resolveSearchClearable(
  props: Pick<SearchBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveSearchReadonly(
  props: Pick<SearchBaseProps, 'readonly' | 'readOnly'>,
): boolean {
  return Boolean(props.readonly ?? props.readOnly)
}

export function resolveSearchButtonLabel(enterButton: SearchEnterButton): string {
  if (enterButton === true) return '搜索'
  if (typeof enterButton === 'string' && enterButton) return enterButton
  return '搜索'
}

export function resolveSearchHasTextButton(enterButton: SearchEnterButton): boolean {
  return enterButton === true || typeof enterButton === 'string'
}

export function resolveSearchIconPlacement(
  props: Pick<SearchBaseProps, 'iconPlacement' | 'searchIconPosition' | 'enterButton' | 'searchButton'>,
): 'left' | 'right' {
  const raw = props.iconPlacement ?? props.searchIconPosition
  if (raw === 'left' || raw === 'prefix') return 'left'
  if (raw === 'right' || raw === 'suffix') return 'right'
  // 图标搜索默认左侧；带文字按钮时默认不再额外放图标
  return resolveSearchHasTextButton(resolveSearchEnterButton(props)) ? 'right' : 'left'
}

/** 是否渲染搜索图标（图标模式，或显式要求左侧图标） */
export function resolveSearchShowIcon(
  props: Pick<
    SearchBaseProps,
    'enterButton' | 'searchButton' | 'iconPlacement' | 'searchIconPosition'
  >,
): boolean {
  const enterButton = resolveSearchEnterButton(props)
  if (!resolveSearchHasTextButton(enterButton)) return true
  const raw = props.iconPlacement ?? props.searchIconPosition
  return raw === 'left' || raw === 'prefix'
}

export function searchClassName(
  props: Partial<SearchBaseProps> & { focused?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size)
  const enterButton = resolveSearchEnterButton(props)
  const iconPlacement = resolveSearchIconPlacement(props)
  return cx(
    'yp-search',
    size !== 'md' && `yp-search--${size}`,
    props.disabled && 'yp-search--disabled',
    resolveSearchReadonly(props) && 'yp-search--readonly',
    props.loading && 'yp-search--loading',
    props.focused && 'yp-search--focused',
    props.round && 'yp-search--round',
    props.block && 'yp-search--block',
    props.status && props.status !== 'default' && `yp-search--${props.status}`,
    resolveSearchHasTextButton(enterButton)
      ? 'yp-search--with-button'
      : 'yp-search--icon-only',
    resolveSearchShowIcon(props) && `yp-search--icon-${iconPlacement}`,
    extra,
  )
}
