import { cx, type ComponentSize } from './common'

export type DividerDirection = 'horizontal' | 'vertical'
/** left/right/center 与 Ant start/end 同义 */
export type DividerContentPosition = 'left' | 'center' | 'right' | 'start' | 'end'
/** Element border-style / Ant variant */
export type DividerBorderStyle = 'solid' | 'dashed' | 'dotted' | 'double'
export type DividerSize = ComponentSize | 'small' | 'medium' | 'large' | number | string

export interface DividerBaseProps {
  /** Element direction */
  direction?: DividerDirection
  /** Ant type */
  type?: DividerDirection
  /** TDesign layout */
  layout?: DividerDirection
  /** Ant orientation */
  orientation?: DividerDirection
  /** Naive / Ant vertical 语法糖 */
  vertical?: boolean
  /** Element content-position */
  contentPosition?: DividerContentPosition
  /** Naive title-placement / Ant titlePlacement */
  titlePlacement?: DividerContentPosition
  /** TDesign align */
  align?: DividerContentPosition
  /** 虚线语法糖（Naive / Ant / TD） */
  dashed?: boolean
  /** Element border-style */
  borderStyle?: DividerBorderStyle
  /** Ant variant */
  variant?: DividerBorderStyle
  /** Ant plain：文字用正文弱样式 */
  plain?: boolean
  /** Ant/TD：水平分割线上下间距（vertical 时为左右间距） */
  size?: DividerSize
  /** Ant：标题相对端点的边距（仅 left/right，不可为 center） */
  orientationMargin?: number | string
  /** TDesign content 字符串（与默认插槽二选一，插槽优先） */
  content?: string
}

export interface ResolvedDividerProps {
  direction: DividerDirection
  contentPosition: 'left' | 'center' | 'right'
  borderStyle: DividerBorderStyle
  plain: boolean
  size?: string
  orientationMargin?: string
  content?: string
}

function resolveDirection(props: DividerBaseProps): DividerDirection {
  if (props.direction) return props.direction
  if (props.type) return props.type
  if (props.layout) return props.layout
  if (props.orientation) return props.orientation
  if (props.vertical) return 'vertical'
  return 'horizontal'
}

function resolveContentPosition(props: DividerBaseProps): 'left' | 'center' | 'right' {
  const raw = props.contentPosition ?? props.titlePlacement ?? props.align ?? 'center'
  if (raw === 'start' || raw === 'left') return 'left'
  if (raw === 'end' || raw === 'right') return 'right'
  return 'center'
}

function resolveBorderStyle(props: DividerBaseProps): DividerBorderStyle {
  if (props.borderStyle) return props.borderStyle
  if (props.variant) return props.variant
  if (props.dashed) return 'dashed'
  return 'solid'
}

function resolveMarginSize(size?: DividerSize): string | undefined {
  if (size == null || size === '') return undefined
  if (typeof size === 'number') return `${size}px`
  const raw = String(size).trim()
  if (raw === 'small' || raw === 'sm') return 'var(--yp-space-2)'
  if (raw === 'medium' || raw === 'md') return 'var(--yp-space-4)'
  if (raw === 'large' || raw === 'lg') return 'var(--yp-space-6)'
  if (/^\d+(\.\d+)?$/.test(raw)) return `${raw}px`
  return raw
}

function resolveOrientationMargin(value?: number | string): string | undefined {
  if (value == null || value === '') return undefined
  if (typeof value === 'number') return `${value}px`
  const raw = String(value).trim()
  if (/^\d+(\.\d+)?$/.test(raw)) return `${raw}px`
  return raw
}

export function resolveDividerProps(props: DividerBaseProps = {}): ResolvedDividerProps {
  return {
    direction: resolveDirection(props),
    contentPosition: resolveContentPosition(props),
    borderStyle: resolveBorderStyle(props),
    plain: Boolean(props.plain),
    size: resolveMarginSize(props.size),
    orientationMargin: resolveOrientationMargin(props.orientationMargin),
    content: props.content,
  }
}

export function dividerClassName(
  props: DividerBaseProps = {},
  options?: { hasContent?: boolean; extra?: string },
): string {
  const r = resolveDividerProps(props)
  const hasContent = Boolean(options?.hasContent) && r.direction === 'horizontal'
  return cx(
    'yp-divider',
    `yp-divider--${r.direction}`,
    `yp-divider--${r.borderStyle}`,
    hasContent && 'yp-divider--with-text',
    hasContent && `yp-divider--content-${r.contentPosition}`,
    r.plain && 'yp-divider--plain',
    r.size && 'yp-divider--custom-size',
    options?.extra,
  )
}

export function dividerInlineStyle(props: DividerBaseProps = {}): Record<string, string> {
  const r = resolveDividerProps(props)
  const style: Record<string, string> = {}
  if (r.size) {
    if (r.direction === 'vertical') {
      style.marginLeft = r.size
      style.marginRight = r.size
    } else {
      style.marginTop = r.size
      style.marginBottom = r.size
    }
  }
  if (r.orientationMargin && r.contentPosition !== 'center') {
    style['--yp-divider-orientation-margin'] = r.orientationMargin
  }
  return style
}
