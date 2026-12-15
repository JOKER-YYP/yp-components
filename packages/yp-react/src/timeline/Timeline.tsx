import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import {
  resolveTimelineAlternateReverse,
  resolveTimelineItems,
  resolveTimelineLayout,
  resolveTimelineMode,
  resolveTimelinePendingText,
  timelineClassName,
  type TimelineBaseProps,
  type TimelineItemBase,
} from 'yp-shared'
import { TimelineContext } from './context'
import { TimelineItem } from './TimelineItem'

export interface TimelineProps
  extends TimelineBaseProps,
    Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
  children?: ReactNode
  pendingDot?: ReactNode
  pendingNode?: ReactNode
}

export const Timeline = forwardRef<HTMLUListElement, TimelineProps>(
  function Timeline(
    {
      items = [],
      pending,
      pendingDot,
      pendingNode,
      mode = 'left',
      labelAlign,
      itemPlacement,
      layout,
      orientation,
      horizontal,
      reverse,
      theme = 'default',
      size,
      className,
      children,
      ...rest
    },
    ref,
  ) {
    const layoutResolved = resolveTimelineLayout({
      layout,
      orientation,
      horizontal,
    })
    const modeResolved = resolveTimelineMode({ mode, labelAlign, itemPlacement })
    const alternateReverse = resolveTimelineAlternateReverse({ mode })
    const displayItems = resolveTimelineItems(items, reverse)
    const pendingText = resolveTimelinePendingText(pending)

    return (
      <TimelineContext.Provider
        value={{ mode: modeResolved, alternateReverse }}
      >
        <ul
          {...rest}
          ref={ref}
          className={timelineClassName(
            {
              mode: modeResolved,
              layout: layoutResolved,
              reverse,
              theme,
              size,
              horizontal,
            },
            className,
          )}
        >
          {children ??
            displayItems.map((item: TimelineItemBase, i) => (
              <TimelineItem
                key={item.key ?? i}
                index={i}
                content={item.content ?? item.children}
                label={item.label}
                title={item.title}
                time={item.time}
                timestamp={item.timestamp}
                color={item.color}
                dotColor={item.dotColor}
                type={item.type}
                icon={item.icon}
                dot={item.dot}
                loading={Boolean(item.loading)}
                lineType={item.lineType}
                hollow={Boolean(item.hollow)}
                hideTimestamp={Boolean(item.hideTimestamp)}
                center={Boolean(item.center)}
                size={item.size}
                labelAlign={item.labelAlign}
                placement={item.placement}
                position={item.position}
              />
            ))}

          {pendingText != null ? (
            <TimelineItem
              index={displayItems.length}
              pending
              content={pendingNode ?? pendingText}
              icon={typeof pendingDot === 'string' ? pendingDot : undefined}
              dot={pendingDot}
            />
          ) : null}
        </ul>
      </TimelineContext.Provider>
    )
  },
)

Timeline.displayName = 'YpTimeline'
export default Timeline
