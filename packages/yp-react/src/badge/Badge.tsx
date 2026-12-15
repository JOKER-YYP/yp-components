import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  badgeClassName,
  badgeContentStyle,
  badgeRibbonClassName,
  badgeRibbonStyle,
  formatBadgeCount,
  resolveBadgeDot,
  shouldShowBadgeIndicator,
  type BadgeBaseProps,
  type BadgeRibbonBaseProps,
} from 'yp-shared'

export interface BadgeProps
  extends BadgeBaseProps,
    Omit<HTMLAttributes<HTMLSpanElement>, 'title' | 'color'> {
  children?: ReactNode
  countNode?: ReactNode
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    count,
    value,
    max,
    overflowCount,
    maxCount,
    dot,
    isDot,
    showZero,
    show = true,
    hidden,
    offset,
    color,
    status,
    text,
    type,
    processing,
    size,
    shape,
    content,
    title,
    className,
    style,
    children,
    countNode,
    ...rest
  },
  ref,
) {
  const props: BadgeBaseProps = {
    count,
    value,
    max,
    overflowCount,
    maxCount,
    dot,
    isDot,
    showZero,
    show,
    hidden,
    offset,
    color,
    status,
    text,
    type,
    processing,
    size,
    shape,
    content,
    title,
  }
  const displayCount = formatBadgeCount(props)
  const showIndicator = shouldShowBadgeIndicator(props, Boolean(countNode))
  const contentStyle = badgeContentStyle(props) as CSSProperties | undefined
  const nativeTitle =
    title === false || title === null
      ? undefined
      : typeof title === 'string'
        ? title
        : resolveBadgeDot(props)
          ? undefined
          : (displayCount ?? undefined)

  if (status) {
    return (
      <span {...rest} ref={ref} className={badgeClassName(props, className)} style={style}>
        <span
          className="yp-badge__status-dot"
          style={color ? { background: color } : undefined}
        />
        {(children ?? text) != null ? (
          <span className="yp-badge__status-text">{children ?? text}</span>
        ) : null}
      </span>
    )
  }

  return (
    <span {...rest} ref={ref} className={badgeClassName(props, className)} style={style}>
      {children ?? content}
      {showIndicator ? (
        <span className="yp-badge__content" style={contentStyle} title={nativeTitle}>
          {countNode ?? displayCount}
        </span>
      ) : null}
    </span>
  )
})

Badge.displayName = 'YpBadge'

export interface BadgeRibbonProps
  extends BadgeRibbonBaseProps,
    Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  children?: ReactNode
  textNode?: ReactNode
}

export const BadgeRibbon = forwardRef<HTMLDivElement, BadgeRibbonProps>(function BadgeRibbon(
  { text, color, placement = 'end', className, style, children, textNode, ...rest },
  ref,
) {
  const props = { text, color, placement }
  return (
    <div
      {...rest}
      ref={ref}
      className={badgeRibbonClassName(props, className)}
      style={{ ...badgeRibbonStyle(color), ...style }}
    >
      {children}
      <div className="yp-badge-ribbon__wrapper">
        <span className="yp-badge-ribbon__text">{textNode ?? text}</span>
        <span className="yp-badge-ribbon__corner" />
      </div>
    </div>
  )
})

BadgeRibbon.displayName = 'YpBadgeRibbon'

export const BadgeWithRibbon = Object.assign(Badge, { Ribbon: BadgeRibbon })
export default BadgeWithRibbon
