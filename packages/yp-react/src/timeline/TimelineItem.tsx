import {
  forwardRef,
  useContext,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  resolveTimelineItemColor,
  resolveTimelineItemSide,
  timelineItemClassName,
  type TimelineItemType,
  type TimelineItemDotSize,
  type TimelineLabelAlign,
  type TimelineLineType,
} from 'yp-shared'
import { TimelineContext } from './context'

export interface TimelineItemProps extends HTMLAttributes<HTMLLIElement> {
  content?: ReactNode
  label?: ReactNode
  title?: ReactNode
  time?: ReactNode
  timestamp?: ReactNode
  color?: string
  dotColor?: string
  type?: TimelineItemType
  icon?: ReactNode
  dot?: ReactNode
  footer?: ReactNode
  loading?: boolean
  lineType?: TimelineLineType
  hollow?: boolean
  hideTimestamp?: boolean
  center?: boolean
  size?: TimelineItemDotSize
  labelAlign?: TimelineLabelAlign
  placement?: 'start' | 'end' | 'left' | 'right' | 'top' | 'bottom'
  position?: 'start' | 'end' | 'left' | 'right'
  index?: number
  pending?: boolean
}

export const TimelineItem = forwardRef<HTMLLIElement, TimelineItemProps>(
  function TimelineItem(
    {
      content,
      children,
      label,
      title,
      time,
      timestamp,
      color,
      dotColor,
      type,
      icon,
      dot,
      loading,
      lineType,
      hollow,
      hideTimestamp,
      center,
      size,
      labelAlign,
      placement,
      position,
      index = 0,
      pending,
      footer,
      className,
      style,
      ...rest
    },
    ref,
  ) {
    const ctx = useContext(TimelineContext)
    const side = resolveTimelineItemSide(
      index,
      ctx.mode,
      ctx.alternateReverse,
      { labelAlign, placement, position },
    )

    const colorResolved = resolveTimelineItemColor({ color, dotColor, type })
    const labelNode = hideTimestamp
      ? null
      : (label ?? title ?? timestamp ?? time ?? null)
    const body = children ?? content
    const customDot = icon ?? dot

    const dotStyle: CSSProperties | undefined = colorResolved
      ? hollow
        ? {
            borderColor: colorResolved,
            color: colorResolved,
            background: 'transparent',
          }
        : { background: colorResolved, borderColor: colorResolved }
      : undefined

    return (
      <li
        {...rest}
        ref={ref}
        className={timelineItemClassName(
          {
            side,
            loading,
            pending,
            hollow,
            center,
            lineType,
            size,
            type,
          },
          className,
        )}
        style={style}
      >
        <div className="yp-timeline__tail" aria-hidden />
        <div className="yp-timeline__node">
          {customDot != null ? (
            customDot
          ) : (
            <span
              className={
                loading
                  ? 'yp-timeline__dot yp-timeline__dot--loading'
                  : 'yp-timeline__dot'
              }
              style={dotStyle}
            />
          )}
        </div>
        <div className="yp-timeline__wrapper">
          {labelNode != null ? (
            <div className="yp-timeline__label">{labelNode}</div>
          ) : null}
          {body != null ? <div className="yp-timeline__content">{body}</div> : null}
          {footer != null ? (
            <div className="yp-timeline__footer">{footer}</div>
          ) : null}
        </div>
      </li>
    )
  },
)

TimelineItem.displayName = 'YpTimelineItem'
export default TimelineItem
