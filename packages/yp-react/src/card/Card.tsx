import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  cardClassName,
  resolveCardBodyClass,
  resolveCardBodyStyle,
  resolveCardHeaderBordered,
  resolveCardHeaderStyle,
  resolveCardHoverable,
  resolveCardSegmented,
  resolveCardShadow,
  resolveCardSize,
  resolveCardTitle,
  type CardBaseProps,
  type CardSegmented,
  type CardStyleValue,
} from 'yp-shared'

function toReactStyle(style?: CardStyleValue): CSSProperties | undefined {
  if (style == null || typeof style === 'string') return undefined
  if (Array.isArray(style)) {
    return style.reduce<CSSProperties>((acc, item) => {
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        Object.assign(acc, item)
      }
      return acc
    }, {})
  }
  return style as CSSProperties
}

export interface CardProps
  extends Omit<
      CardBaseProps,
      'title' | 'header' | 'footer' | 'subtitle' | 'description' | 'cover'
    >,
    Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  children?: ReactNode
  title?: ReactNode
  /** EP header / 自定义头部 */
  header?: ReactNode
  /** Ant·Naive extra；Naive headerExtra */
  extra?: ReactNode
  headerExtra?: ReactNode
  cover?: ReactNode | string
  footer?: ReactNode
  actions?: ReactNode
  action?: ReactNode
  avatar?: ReactNode
  subtitle?: ReactNode
  description?: ReactNode
  segmented?: CardSegmented
  onClose?: () => void
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    title,
    header,
    subtitle,
    description,
    footer,
    bordered = true,
    hoverable,
    hoverShadow,
    shadow,
    size,
    loading = false,
    type,
    embedded = false,
    closable = false,
    headerBordered = true,
    segmented = false,
    bodyStyle,
    contentStyle,
    headerStyle,
    headStyle,
    footerStyle,
    headerClass,
    bodyClass,
    contentClass,
    footerClass,
    cover,
    className,
    customClass,
    style,
    children,
    extra,
    headerExtra,
    actions,
    action,
    avatar,
    onClose,
    ...rest
  },
  ref,
) {
  const propsBag = {
    title: typeof title === 'string' ? title : undefined,
    header: typeof header === 'string' ? header : undefined,
    hoverable,
    hoverShadow,
    shadow,
    bordered,
    size,
    loading,
    type,
    embedded,
    headerBordered,
    segmented,
    bodyStyle,
    contentStyle,
    headerStyle,
    headStyle,
    bodyClass,
    contentClass,
    className,
    customClass,
  }

  const titleText = resolveCardTitle(propsBag)
  const titleNode =
    title != null && typeof title !== 'string' ? title : null
  const headerNode =
    header != null && typeof header !== 'string' ? header : null
  const shadowResolved = resolveCardShadow(propsBag)
  const hoverableResolved = resolveCardHoverable(propsBag)
  const headerBorderedResolved = resolveCardHeaderBordered(propsBag)
  const segmentedResolved = resolveCardSegmented(segmented)
  const sizeToken = resolveCardSize(size)

  const headStyleResolved = toReactStyle(resolveCardHeaderStyle(propsBag))
  const bodyStyleResolved = toReactStyle(resolveCardBodyStyle(propsBag))
  const footerStyleResolved = toReactStyle(footerStyle)
  const bodyClassResolved = resolveCardBodyClass(propsBag)

  const coverNode =
    cover == null
      ? null
      : typeof cover === 'string'
        ? <img src={cover} alt="" draggable={false} />
        : cover

  const extraNode = extra ?? headerExtra
  const actionNode = actions ?? action

  const showHead = Boolean(
    titleText ||
      titleNode ||
      headerNode ||
      subtitle ||
      description ||
      closable ||
      avatar ||
      extraNode,
  )

  return (
    <div
      {...rest}
      ref={ref}
      className={cardClassName(
        {
          bordered,
          size: sizeToken,
          loading,
          type,
          embedded,
          className,
          customClass,
          shadowResolved,
          hoverableResolved,
          headerBorderedResolved,
          segmentedResolved,
        },
        undefined,
      )}
      style={style}
    >
      {showHead ? (
        <div className={['yp-card__head', headerClass].filter(Boolean).join(' ')} style={headStyleResolved}>
          <div className="yp-card__head-main">
            {avatar ? <div className="yp-card__avatar">{avatar}</div> : null}
            <div className="yp-card__head-content">
              {titleText || titleNode || headerNode ? (
                <div className="yp-card__title">
                  {headerNode ?? titleNode ?? titleText}
                </div>
              ) : null}
              {subtitle ? <div className="yp-card__subtitle">{subtitle}</div> : null}
              {description ? (
                <div className="yp-card__description">{description}</div>
              ) : null}
            </div>
          </div>
          {extraNode ? <div className="yp-card__extra">{extraNode}</div> : null}
          {closable ? (
            <button
              type="button"
              className="yp-card__close"
              aria-label="Close"
              onClick={onClose}
            >
              ×
            </button>
          ) : null}
        </div>
      ) : null}

      {coverNode ? <div className="yp-card__cover">{coverNode}</div> : null}

      <div
        className={[
          'yp-card__body',
          bodyClassResolved,
          loading ? 'yp-card__body--loading' : null,
        ]
          .filter(Boolean)
          .join(' ')}
        style={bodyStyleResolved}
      >
        <div
          className="yp-card__body-inner"
          aria-hidden={loading || undefined}
        >
          {children}
        </div>
        {loading ? (
          <div className="yp-card__skeleton" aria-busy aria-live="polite">
            <div className="yp-card__skeleton-line yp-card__skeleton-line--title" />
            <div className="yp-card__skeleton-line" />
            <div className="yp-card__skeleton-line" />
            <div className="yp-card__skeleton-line yp-card__skeleton-line--short" />
          </div>
        ) : null}
      </div>

      {footer != null ? (
        <div
          className={['yp-card__footer', footerClass].filter(Boolean).join(' ')}
          style={footerStyleResolved}
        >
          {footer}
        </div>
      ) : null}

      {actionNode ? <div className="yp-card__actions">{actionNode}</div> : null}
    </div>
  )
})

Card.displayName = 'YpCard'
export default Card
