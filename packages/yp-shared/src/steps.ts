import { cx } from './common'
import { isMenuSvgIcon } from './menu-icons'

/**
 * Steps 能力并集（视觉主对齐 TDesign）
 * - TD：current / layout / options / readonly / separator / sequence / theme / change
 * - Ant：current / direction / items / status / progressDot·type=dot / size / onChange / disabled
 * - EP：active / direction / process-status / finish-status / align-center / simple
 * - Naive：current / status / size / vertical / content-placement
 */

/** wait≈TD default；process / finish / error 四库共有 */
export type StepStatus = 'wait' | 'process' | 'finish' | 'error' | 'default'

export type StepsDirection = 'horizontal' | 'vertical'
/** TD separator */
export type StepsSeparator = 'line' | 'dashed' | 'arrow'
/** TD sequence */
export type StepsSequence = 'positive' | 'reverse'
/** TD theme / Ant type=dot / progressDot */
export type StepsTheme = 'default' | 'dot'
export type StepsSize = 'small' | 'medium'
/** 标题相对图标：horizontal=右侧(默认)；vertical=下方（Ant titlePlacement / EP align-center） */
export type StepsLabelPlacement = 'horizontal' | 'vertical'

export interface StepItemBase {
  key?: string
  title?: string
  /** Ant description；TD content */
  description?: string
  content?: string
  /** Ant subTitle */
  subTitle?: string
  /** TD extra */
  extra?: string
  status?: StepStatus
  /** TD value：自定义步骤标识 */
  value?: string | number
  /** 自定义图标：文本/内联 SVG；false 不显示图标区内容（仍保留圆点主题） */
  icon?: string | false
  disabled?: boolean
}

export interface StepsBaseProps {
  /** 当前步骤（从 0）；EP active；TD current */
  current?: number | string
  active?: number
  defaultCurrent?: number | string
  items?: StepItemBase[]
  /** TD options */
  options?: StepItemBase[]
  direction?: StepsDirection
  /** TD layout */
  layout?: StepsDirection
  /** Naive vertical */
  vertical?: boolean
  readonly?: boolean
  separator?: StepsSeparator
  sequence?: StepsSequence
  /** TD theme；Ant type=dot / progressDot */
  theme?: StepsTheme
  type?: 'default' | 'dot' | 'navigation' | 'inline' | 'panel'
  progressDot?: boolean
  /** 当前步骤状态；Ant·Naive status；EP process-status */
  status?: StepStatus
  processStatus?: StepStatus
  /** EP finish-status：已完成步骤的状态 */
  finishStatus?: StepStatus
  size?: StepsSize
  labelPlacement?: StepsLabelPlacement
  titlePlacement?: StepsLabelPlacement
  /** Naive content-placement≈labelPlacement */
  contentPlacement?: 'right' | 'bottom'
  /** EP align-center → labelPlacement=vertical */
  alignCenter?: boolean
  /** EP simple → 简化样式 */
  simple?: boolean
  /** EP space：固定步宽 */
  space?: number | string
}

export function resolveStepsItems(
  props: Pick<StepsBaseProps, 'items' | 'options'>,
): StepItemBase[] {
  if (props.items != null) return props.items
  if (props.options != null) return props.options
  return []
}

export function resolveStepsDirection(
  props: Pick<
    StepsBaseProps,
    'direction' | 'layout' | 'vertical'
  >,
): StepsDirection {
  if (props.vertical) return 'vertical'
  if (props.layout === 'vertical' || props.layout === 'horizontal') {
    return props.layout
  }
  if (props.direction === 'vertical' || props.direction === 'horizontal') {
    return props.direction
  }
  return 'horizontal'
}

export function resolveStepsTheme(
  props: Pick<StepsBaseProps, 'theme' | 'type' | 'progressDot'>,
): StepsTheme {
  if (props.progressDot) return 'dot'
  if (props.type === 'dot') return 'dot'
  if (props.theme === 'dot') return 'dot'
  return 'default'
}

export function resolveStepsLabelPlacement(
  props: Pick<
    StepsBaseProps,
    'labelPlacement' | 'titlePlacement' | 'contentPlacement' | 'alignCenter'
  >,
): StepsLabelPlacement {
  if (props.alignCenter) return 'vertical'
  if (props.contentPlacement === 'bottom') return 'vertical'
  if (props.contentPlacement === 'right') return 'horizontal'
  if (
    props.titlePlacement === 'vertical' ||
    props.titlePlacement === 'horizontal'
  ) {
    return props.titlePlacement
  }
  if (
    props.labelPlacement === 'vertical' ||
    props.labelPlacement === 'horizontal'
  ) {
    return props.labelPlacement
  }
  return 'horizontal'
}

export function resolveStepsCurrent(
  props: Pick<StepsBaseProps, 'current' | 'active' | 'defaultCurrent'>,
  items: StepItemBase[],
): number {
  const raw =
    props.current ?? props.active ?? props.defaultCurrent ?? 0
  if (typeof raw === 'string') {
    if (raw === 'FINISH') return items.length
    const byValue = items.findIndex(
      (it) => it.value != null && String(it.value) === raw,
    )
    if (byValue >= 0) return byValue
    const n = Number(raw)
    return Number.isFinite(n) ? n : 0
  }
  return Number(raw) || 0
}

export function normalizeStepStatus(
  status?: StepStatus | string,
): Exclude<StepStatus, 'default'> {
  if (status === 'default' || status === 'wait') return 'wait'
  if (status === 'process' || status === 'finish' || status === 'error') {
    return status
  }
  return 'wait'
}

export function resolveStepItemTitle(item: StepItemBase): string {
  return String(item.title ?? '')
}

export function resolveStepItemDescription(item: StepItemBase): string {
  return String(item.description ?? item.content ?? '')
}

export function stepItemStatus(
  item: StepItemBase,
  index: number,
  current = 0,
  currentStatus: StepStatus = 'process',
  finishStatus: StepStatus = 'finish',
): Exclude<StepStatus, 'default'> {
  if (item.status) return normalizeStepStatus(item.status)
  if (index < current) return normalizeStepStatus(finishStatus)
  if (index === current) return normalizeStepStatus(currentStatus)
  return 'wait'
}

export function resolveStepsDisplayItems(
  items: StepItemBase[],
  sequence: StepsSequence = 'positive',
): { item: StepItemBase; index: number }[] {
  const mapped = items.map((item, index) => ({ item, index }))
  if (sequence === 'reverse') return mapped.reverse()
  return mapped
}

export function isStepsSvgIcon(icon?: string | false): boolean {
  if (icon == null || icon === false) return false
  return isMenuSvgIcon(icon)
}

export function toStepsCssSize(
  value: string | number | undefined,
): string | undefined {
  if (value == null || value === '') return undefined
  if (typeof value === 'number') return `${value}px`
  return String(value)
}

export function stepsClassName(
  props?: {
    direction?: StepsDirection
    theme?: StepsTheme
    size?: StepsSize
    labelPlacement?: StepsLabelPlacement
    separator?: StepsSeparator
    simple?: boolean
    readonly?: boolean
  },
  extra?: string,
): string {
  return cx(
    'yp-steps',
    props?.direction === 'vertical'
      ? 'yp-steps--vertical'
      : 'yp-steps--horizontal',
    props?.theme === 'dot' && 'yp-steps--dot',
    props?.size === 'small' && 'yp-steps--small',
    props?.labelPlacement === 'vertical' && 'yp-steps--label-vertical',
    props?.separator === 'dashed' && 'yp-steps--dashed',
    props?.separator === 'arrow' && 'yp-steps--arrow',
    props?.simple && 'yp-steps--simple',
    props?.readonly && 'yp-steps--readonly',
    extra,
  )
}

export function stepItemClassName(
  status: Exclude<StepStatus, 'default'>,
  clickable?: boolean,
  disabled?: boolean,
): string {
  return cx(
    'yp-steps__item',
    `yp-steps__item--${status}`,
    clickable && 'yp-steps__item--clickable',
    disabled && 'yp-steps__item--disabled',
  )
}
