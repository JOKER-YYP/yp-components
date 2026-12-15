import {
  forwardRef,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
} from 'react'
import {
  isStepsSvgIcon,
  normalizeStepStatus,
  resolveStepItemDescription,
  resolveStepItemTitle,
  resolveStepsCurrent,
  resolveStepsDirection,
  resolveStepsDisplayItems,
  resolveStepsItems,
  resolveStepsLabelPlacement,
  resolveStepsTheme,
  stepItemClassName,
  stepItemStatus,
  stepsClassName,
  toStepsCssSize,
  type StepItemBase,
  type StepsBaseProps,
} from 'yp-shared'

export interface StepsProps
  extends StepsBaseProps,
    Omit<HTMLAttributes<HTMLOListElement>, 'onChange'> {
  onChange?: (
    current: number | string,
    previous: number | string,
    context?: { e?: MouseEvent; item?: StepItemBase },
  ) => void
  onCurrentChange?: (current: number | string) => void
}

function StepIcon({
  item,
  status,
  theme,
  index,
}: {
  item: StepItemBase
  status: string
  theme: string
  index: number
}) {
  if (theme === 'dot') return <span className="yp-steps__dot" />
  if (item.icon === false) return null
  if (item.icon && isStepsSvgIcon(item.icon)) {
    return (
      <span
        className="yp-steps__icon-custom"
        dangerouslySetInnerHTML={{ __html: item.icon }}
      />
    )
  }
  if (item.icon) {
    return <span className="yp-steps__icon-custom">{item.icon}</span>
  }
  if (status === 'finish') {
    return (
      <svg
        className="yp-steps__status-icon"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.5 8.2L6.6 11.3 12.5 4.7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (status === 'error') {
    return (
      <svg
        className="yp-steps__status-icon"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5 5l6 6M11 5l-6 6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }
  return <span className="yp-steps__index">{index + 1}</span>
}

export const Steps = forwardRef<HTMLOListElement, StepsProps>(function Steps(
  {
    current,
    active,
    defaultCurrent = 0,
    items,
    options,
    direction,
    layout,
    vertical,
    readonly = false,
    separator = 'line',
    sequence = 'positive',
    theme,
    type,
    progressDot,
    status,
    processStatus,
    finishStatus = 'finish',
    size = 'medium',
    labelPlacement,
    titlePlacement,
    contentPlacement,
    alignCenter,
    simple,
    space,
    className,
    style,
    onChange,
    onCurrentChange,
    ...rest
  },
  ref,
) {
  const propsBag = {
    current,
    active,
    defaultCurrent,
    items,
    options,
    direction,
    layout,
    vertical,
    theme,
    type,
    progressDot,
    labelPlacement,
    titlePlacement,
    contentPlacement,
    alignCenter,
  }

  const resolvedItems = useMemo(
    () => resolveStepsItems(propsBag),
    [items, options],
  )
  const directionResolved = resolveStepsDirection(propsBag)
  const themeResolved = resolveStepsTheme(propsBag)
  const labelPlacementResolved = resolveStepsLabelPlacement(propsBag)
  const processStatusResolved = normalizeStepStatus(
    status ?? processStatus ?? 'process',
  )
  const finishStatusResolved = normalizeStepStatus(finishStatus)

  const controlled =
    current != null || active != null
  const [innerCurrent, setInnerCurrent] = useState(() =>
    resolveStepsCurrent(propsBag, resolvedItems),
  )
  const currentResolved = controlled
    ? resolveStepsCurrent(propsBag, resolvedItems)
    : innerCurrent

  const displayItems = useMemo(
    () => resolveStepsDisplayItems(resolvedItems, sequence),
    [resolvedItems, sequence],
  )

  const rootStyle: CSSProperties = {
    ...style,
    ...(space != null
      ? { ['--yp-steps-item-width' as string]: toStepsCssSize(space) }
      : null),
  }

  const handleClick = (
    entry: { item: StepItemBase; index: number },
    e: MouseEvent,
  ) => {
    if (readonly || entry.item.disabled) return
    if (entry.index === currentResolved) return
    const nextValue = entry.item.value ?? entry.index
    const prevItem = resolvedItems[currentResolved]
    const previousValue = prevItem?.value ?? currentResolved
    if (!controlled) setInnerCurrent(entry.index)
    onCurrentChange?.(nextValue)
    onChange?.(nextValue, previousValue, { e, item: entry.item })
  }

  return (
    <ol
      {...rest}
      ref={ref}
      className={stepsClassName(
        {
          direction: directionResolved,
          theme: themeResolved,
          size,
          labelPlacement: labelPlacementResolved,
          separator,
          simple,
          readonly,
        },
        className,
      )}
      style={rootStyle}
    >
      {displayItems.map((entry, visualIndex) => {
        const st = stepItemStatus(
          entry.item,
          entry.index,
          currentResolved,
          processStatusResolved,
          finishStatusResolved,
        )
        const clickable = !readonly && !entry.item.disabled
        return (
          <li
            key={String(entry.item.key ?? entry.item.value ?? entry.index)}
            className={stepItemClassName(
              st,
              clickable,
              entry.item.disabled,
            )}
            style={
              space != null
                ? { flex: `0 0 ${toStepsCssSize(space)}` }
                : undefined
            }
            onClick={(e) => handleClick(entry, e)}
          >
            <div className="yp-steps__head">
              <div className="yp-steps__icon" aria-hidden="true">
                <StepIcon
                  item={entry.item}
                  status={st}
                  theme={themeResolved}
                  index={entry.index}
                />
              </div>
              {directionResolved === 'vertical' &&
              visualIndex < displayItems.length - 1 ? (
                <div className="yp-steps__rail" aria-hidden="true" />
              ) : null}
            </div>
            <div className="yp-steps__content">
              <div className="yp-steps__title-row">
                <div className="yp-steps__title">
                  {resolveStepItemTitle(entry.item)}
                </div>
                {entry.item.subTitle ? (
                  <div className="yp-steps__subtitle">
                    {entry.item.subTitle}
                  </div>
                ) : null}
              </div>
              {resolveStepItemDescription(entry.item) ? (
                <div className="yp-steps__description">
                  {resolveStepItemDescription(entry.item)}
                </div>
              ) : null}
              {entry.item.extra ? (
                <div className="yp-steps__extra">{entry.item.extra}</div>
              ) : null}
            </div>
            {directionResolved === 'horizontal' &&
            separator !== 'arrow' &&
            visualIndex < displayItems.length - 1 ? (
              <div className="yp-steps__rail" aria-hidden="true" />
            ) : null}
            {separator === 'arrow' &&
            directionResolved === 'horizontal' &&
            visualIndex < displayItems.length - 1 ? (
              <div className="yp-steps__arrow" aria-hidden="true">
                ›
              </div>
            ) : null}
          </li>
        )
      })}
    </ol>
  )
})

Steps.displayName = 'YpSteps'
export default Steps
