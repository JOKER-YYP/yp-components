import { cx, type ComponentTheme } from './common'

/** Ant status 点模式 */
export type BadgeStatus = 'default' | 'processing' | 'success' | 'warning' | 'error'

/** EP / Naive：徽标底色类型；error ≡ danger */
export type BadgeType = ComponentTheme | 'error' | ''

/** TD shape；circle 为默认胶囊圆 */
export type BadgeShape = 'circle' | 'round'

export type BadgeSize = 'small' | 'medium' | 'default' | 'sm' | 'md'

export interface BadgeBaseProps {
  /** Ant / TD：展示数字或文案 */
  count?: number | string
  /** EP / Naive value ≡ count */
  value?: number | string
  /** EP / 现有 max */
  max?: number
  /** Ant overflowCount ≡ max */
  overflowCount?: number
  /** TD maxCount ≡ max */
  maxCount?: number
  /** 红点 */
  dot?: boolean
  /** EP is-dot ≡ dot */
  isDot?: boolean
  /** count/value 为 0 时是否展示；默认 false（Ant/TD/Naive）；EP 默认 true */
  showZero?: boolean
  /** Naive：是否展示徽标，默认 true */
  show?: boolean
  /** EP：隐藏徽标 ≡ show=false */
  hidden?: boolean
  /** 偏移 [x, y]；Ant/TD/Naive/EP */
  offset?: [number | string, number | string]
  /** 自定义徽标颜色 */
  color?: string
  /** Ant：独立状态点模式 */
  status?: BadgeStatus
  /** Ant：状态点旁文字 */
  text?: string
  /** EP / Naive：徽标类型色 */
  type?: BadgeType
  /** Naive：processing 动画（可用 status=processing 或本属性） */
  processing?: boolean
  /** Ant / TD：徽标尺寸 */
  size?: BadgeSize
  /** TD：形状 circle | round */
  shape?: BadgeShape
  /** TD：被包裹内容别名（同默认插槽） */
  content?: string
  /** Ant：徽标 hover title；false/null 关闭 */
  title?: string | null | false
}

export interface BadgeRibbonBaseProps {
  text?: string
  color?: string
  placement?: 'start' | 'end'
}

export function resolveBadgeCount(props: Pick<BadgeBaseProps, 'count' | 'value'>): number | string | undefined {
  if (props.count !== undefined && props.count !== null && props.count !== '') return props.count
  if (props.value !== undefined && props.value !== null && props.value !== '') return props.value
  return undefined
}

export function resolveBadgeMax(
  props: Pick<BadgeBaseProps, 'max' | 'overflowCount' | 'maxCount'>,
): number {
  return props.max ?? props.overflowCount ?? props.maxCount ?? 99
}

export function resolveBadgeDot(props: Pick<BadgeBaseProps, 'dot' | 'isDot'>): boolean {
  return Boolean(props.dot ?? props.isDot)
}

export function resolveBadgeVisible(props: BadgeBaseProps): boolean {
  if (props.hidden) return false
  if (props.show === false) return false
  return true
}

export function resolveBadgeType(props: Pick<BadgeBaseProps, 'type'>): ComponentTheme | undefined {
  const raw = props.type
  if (!raw || raw === 'default') return undefined
  if (raw === 'error') return 'danger'
  return raw as ComponentTheme
}

export function resolveBadgeSize(size?: BadgeSize): 'sm' | 'md' {
  if (size === 'small' || size === 'sm') return 'sm'
  return 'md'
}

export function formatBadgeCount(props: BadgeBaseProps): string | null {
  if (resolveBadgeDot(props)) return null
  const count = resolveBadgeCount(props)
  if (count == null) return null
  const max = resolveBadgeMax(props)
  if (typeof count === 'number') {
    if (count === 0 && !props.showZero) return null
    if (count > max) return `${max}+`
    return String(count)
  }
  if (count === '0' && !props.showZero) return null
  const n = Number(count)
  if (!Number.isNaN(n) && n > max) return `${max}+`
  return String(count)
}

export function shouldShowBadgeIndicator(props: BadgeBaseProps, hasCountSlot = false): boolean {
  if (!resolveBadgeVisible(props)) return false
  if (props.status) return true
  if (resolveBadgeDot(props)) return true
  if (hasCountSlot) return true
  return formatBadgeCount(props) != null
}

export function badgeClassName(props: BadgeBaseProps = {}, extra?: string): string {
  const type = resolveBadgeType(props)
  const size = resolveBadgeSize(props.size)
  const shape = props.shape ?? 'circle'
  const processing = props.processing || props.status === 'processing'
  return cx(
    'yp-badge',
    resolveBadgeDot(props) && 'yp-badge--dot',
    props.status && 'yp-badge--status',
    props.status && `yp-badge--status-${props.status}`,
    type && `yp-badge--${type}`,
    size === 'sm' && 'yp-badge--sm',
    shape === 'round' && 'yp-badge--round',
    processing && 'yp-badge--processing',
    extra,
  )
}

export function badgeContentStyle(
  props: Pick<BadgeBaseProps, 'offset' | 'color'>,
): Record<string, string> | undefined {
  const style: Record<string, string> = {}
  if (props.color) style.background = props.color
  if (props.offset) {
    const [x, y] = props.offset
    const xCss = typeof x === 'number' ? `${x}px` : String(x)
    const yCss = typeof y === 'number' ? `${y}px` : String(y)
    style.transform = `translate(calc(50% + ${xCss}), calc(-50% + ${yCss}))`
  }
  return Object.keys(style).length ? style : undefined
}

export function badgeRibbonClassName(
  props: BadgeRibbonBaseProps = {},
  extra?: string,
): string {
  return cx(
    'yp-badge-ribbon',
    `yp-badge-ribbon--${props.placement ?? 'end'}`,
    extra,
  )
}

export function badgeRibbonStyle(color?: string): Record<string, string> | undefined {
  if (!color) return undefined
  return { '--yp-badge-ribbon-color': color }
}
