import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Card 配置并集：
 * Element Plus Card / Ant Design Card / TDesign Card / Naive UI Card
 */

export type CardSizeInput =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'huge'
  | 'default'

/** EP shadow；TD shadow boolean；Ant/Naive 用 hoverable */
export type CardShadowInput = 'always' | 'hover' | 'never' | boolean

/** Ant type="inner" */
export type CardType = 'inner'

/** Naive segmented */
export type CardSegmentPart = boolean | 'soft'
export type CardSegmented =
  | boolean
  | {
      content?: CardSegmentPart
      footer?: CardSegmentPart
      action?: CardSegmentPart
    }

export type CardStyleValue =
  | string
  | Record<string, string | number | undefined | null>
  | Array<string | Record<string, string | number | undefined | null>>

export interface CardBaseProps {
  /**
   * 标题：
   * Ant·TD·Naive title；EP 亦可用 header
   */
  title?: string
  /** EP header：等同 title（无 header 插槽时） */
  header?: string
  /** TD subtitle */
  subtitle?: string
  /**
   * 描述：
   * TD description；Ant Card.Meta description
   */
  description?: string
  /** EP footer 文案；亦可用 footer 插槽 */
  footer?: string
  /**
   * 边框：
   * Ant bordered / variant；EP 默认有边框；TD bordered；Naive bordered
   * @default true
   */
  bordered?: boolean
  /**
   * 悬浮抬起：
   * Ant·Naive hoverable；TD hoverShadow
   */
  hoverable?: boolean
  /** TD hoverShadow → hoverable */
  hoverShadow?: boolean
  /**
   * 阴影时机：
   * EP shadow always|hover|never；TD shadow boolean
   */
  shadow?: CardShadowInput
  /** 尺寸：Ant·TD small/medium；Naive small|medium|large|huge；EP 无独立 size */
  size?: CardSizeInput
  /**
   * 加载占位：
   * Ant·TD loading（骨架）；本库用内置骨架条
   */
  loading?: boolean
  /** Ant type="inner" 内嵌卡片 */
  type?: CardType | string
  /** Naive embedded 更深底色 */
  embedded?: boolean
  /** Naive closable */
  closable?: boolean
  /**
   * 头部底部分割线：
   * TD headerBordered；默认有头时显示（对齐 Ant/EP）
   * @default true
   */
  headerBordered?: boolean
  /**
   * 分段分割：
   * Naive segmented
   */
  segmented?: CardSegmented
  /** EP·Ant·TD bodyStyle；Naive contentStyle */
  bodyStyle?: CardStyleValue
  contentStyle?: CardStyleValue
  /** Ant headStyle；Naive·TD headerStyle */
  headerStyle?: CardStyleValue
  headStyle?: CardStyleValue
  /** Naive·TD footerStyle */
  footerStyle?: CardStyleValue
  /** EP·TD headerClass；Naive headerClass */
  headerClass?: string
  /** EP·TD bodyClass；Naive contentClass */
  bodyClass?: string
  contentClass?: string
  /** EP·TD·Naive footerClass */
  footerClass?: string
  /**
   * 封面：
   * Ant·Naive cover 节点；TD cover 可为图片 URL
   */
  cover?: string
  className?: string
  customClass?: string
}

export type CardShadow = 'always' | 'hover' | 'never'

export interface CardSegmentFlags {
  content: CardSegmentPart
  footer: CardSegmentPart
  action: CardSegmentPart
}

export function resolveCardSize(size?: CardSizeInput): ComponentSize {
  if (size === 'huge') return 'lg'
  return normalizeSize(size)
}

export function resolveCardTitle(
  props: Pick<CardBaseProps, 'title' | 'header'>,
): string | undefined {
  if (props.title != null && props.title !== '') return props.title
  if (props.header != null && props.header !== '') return props.header
  return undefined
}

export function resolveCardHoverable(
  props: Pick<CardBaseProps, 'hoverable' | 'hoverShadow' | 'shadow'>,
): boolean {
  if (props.hoverable != null) return Boolean(props.hoverable)
  if (props.hoverShadow != null) return Boolean(props.hoverShadow)
  if (props.shadow === 'hover') return true
  return false
}

/**
 * 阴影策略（默认 never，保持现有视觉基线）：
 * - EP shadow 优先
 * - TD shadow=true → always；false 不强制
 * - hoverable / hoverShadow → hover（若未显式 never）
 */
export function resolveCardShadow(
  props: Pick<CardBaseProps, 'shadow' | 'hoverable' | 'hoverShadow'>,
): CardShadow {
  const raw = props.shadow
  if (raw === true || raw === 'always') return 'always'
  if (raw === false || raw === 'never') return 'never'
  if (raw === 'hover') return 'hover'
  if (props.hoverable || props.hoverShadow) return 'hover'
  return 'never'
}

export function resolveCardHeaderBordered(
  props: Pick<CardBaseProps, 'headerBordered'>,
): boolean {
  return props.headerBordered !== false
}

export function resolveCardSegmented(
  segmented?: CardSegmented,
): CardSegmentFlags {
  if (segmented == null || segmented === false) {
    return { content: false, footer: false, action: false }
  }
  if (segmented === true) {
    return { content: true, footer: true, action: true }
  }
  return {
    content: segmented.content ?? false,
    footer: segmented.footer ?? false,
    action: segmented.action ?? false,
  }
}

export function resolveCardBodyStyle(
  props: Pick<CardBaseProps, 'bodyStyle' | 'contentStyle'>,
): CardStyleValue | undefined {
  return props.bodyStyle ?? props.contentStyle
}

export function resolveCardHeaderStyle(
  props: Pick<CardBaseProps, 'headerStyle' | 'headStyle'>,
): CardStyleValue | undefined {
  return props.headerStyle ?? props.headStyle
}

export function resolveCardBodyClass(
  props: Pick<CardBaseProps, 'bodyClass' | 'contentClass'>,
): string | undefined {
  return props.bodyClass || props.contentClass || undefined
}

export function resolveCardClassName(
  props: Pick<CardBaseProps, 'className' | 'customClass'>,
): string | undefined {
  return props.className || props.customClass || undefined
}

export function cardClassName(
  props?: Partial<CardBaseProps> & {
    shadowResolved?: CardShadow
    hoverableResolved?: boolean
    headerBorderedResolved?: boolean
    segmentedResolved?: CardSegmentFlags
  },
  extra?: string,
): string {
  const size = resolveCardSize(props?.size)
  const shadow = props?.shadowResolved ?? resolveCardShadow(props ?? {})
  const hoverable =
    props?.hoverableResolved ?? resolveCardHoverable(props ?? {})
  const segmented =
    props?.segmentedResolved ?? resolveCardSegmented(props?.segmented)
  const isInner = props?.type === 'inner'

  return cx(
    'yp-card',
    props?.bordered !== false && 'yp-card--bordered',
    hoverable && 'yp-card--hoverable',
    shadow === 'always' && 'yp-card--shadow',
    shadow === 'hover' && 'yp-card--shadow-hover',
    size === 'sm' && 'yp-card--sm',
    size === 'lg' && 'yp-card--lg',
    props?.loading && 'yp-card--loading',
    isInner && 'yp-card--inner',
    props?.embedded && 'yp-card--embedded',
    props?.headerBorderedResolved === false && 'yp-card--header-borderless',
    props?.headerBorderedResolved == null &&
      props?.headerBordered === false &&
      'yp-card--header-borderless',
    segmented.content === true && 'yp-card--seg-content',
    segmented.content === 'soft' && 'yp-card--seg-content-soft',
    segmented.footer === true && 'yp-card--seg-footer',
    segmented.footer === 'soft' && 'yp-card--seg-footer-soft',
    segmented.action === true && 'yp-card--seg-action',
    segmented.action === 'soft' && 'yp-card--seg-action-soft',
    resolveCardClassName(props ?? {}),
    extra,
  )
}
