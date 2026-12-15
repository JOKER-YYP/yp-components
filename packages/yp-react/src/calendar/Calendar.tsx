import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import {
  buildCalendarMonthCells,
  buildCalendarYearCells,
  calendarCellClassName,
  calendarClassName,
  getCalendarDayExtra,
  resolveControllerPart,
  resolveCalendarTheme,
  resolveShowController,
  resolveWeekLabels,
  shiftCalendarMonth,
  shiftCalendarYear,
  toCalendarDateList,
  type CalendarBaseProps,
  type CalendarCell,
  type CalendarDayExtra,
  type CalendarMode,
  type CalendarValue,
} from 'yp-shared'

export interface CalendarProps
  extends Omit<CalendarBaseProps, 'week'>,
    Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'onSelect' | 'defaultValue'> {
  week?: string[]
  head?: ReactNode
  header?: ReactNode | ((ctx: { year: number; month: number; date: Date }) => ReactNode)
  cellRender?: (cell: CalendarCell) => ReactNode
  cellAppendRender?: (cell: CalendarCell) => ReactNode
  onChange?: (value: Date | Date[]) => void
  onSelect?: (date: Date, info?: { source: string }) => void
  onPanelChange?: (date: Date, mode: CalendarMode) => void
  onMonthChange?: (payload: { month: string; year: string }) => void
  onCellClick?: (payload: { cell: CalendarCell; e: React.MouseEvent }) => void
}

function initialPanel(props: CalendarProps, selected: Date[]): Date {
  if (props.year != null) {
    const y = Number(props.year)
    const m = props.month != null ? Math.max(0, Number(props.month) - 1) : 0
    return new Date(y, m, 1)
  }
  if (selected[0]) {
    return new Date(selected[0].getFullYear(), selected[0].getMonth(), 1)
  }
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), 1)
}

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(function Calendar(
  {
    value,
    modelValue,
    defaultValue,
    mode = 'month',
    theme,
    fullscreen,
    firstDayOfWeek,
    fillWithZero = true,
    isShowWeekendDefault = true,
    showWeekend,
    showWeek,
    controllerConfig = true,
    year,
    month,
    range,
    validRange,
    multiple,
    week,
    format = 'YYYY-MM-DD',
    disabledDate,
    isDateDisabled,
    showLunar = false,
    showHoliday = false,
    head,
    header,
    cellRender,
    cellAppendRender,
    onChange,
    onSelect,
    onPanelChange,
    onMonthChange,
    onCellClick,
    className,
    ...rest
  },
  ref,
) {
  const selected = useMemo(
    () =>
      toCalendarDateList(
        (modelValue ?? value ?? defaultValue) as CalendarValue | CalendarValue[],
      ),
    [modelValue, value, defaultValue],
  )

  const [modeInner, setModeInner] = useState<CalendarMode>(mode)
  const [panelDate, setPanelDate] = useState(() =>
    initialPanel({ year, month }, selected),
  )
  const [showWeekendInner, setShowWeekendInner] = useState(
    showWeekend !== undefined ? Boolean(showWeekend) : isShowWeekendDefault !== false,
  )

  const themeResolved = resolveCalendarTheme({ theme, fullscreen })
  const showController = resolveShowController(controllerConfig)
  const controllerDisabled =
    typeof controllerConfig === 'object' &&
    controllerConfig != null &&
    controllerConfig.disabled === true

  const panelYear = panelDate.getFullYear()
  const panelMonth = panelDate.getMonth()
  const weekLabels = resolveWeekLabels(week, firstDayOfWeek)
  const colCount = showWeekendInner ? 7 : 5

  const monthCells = useMemo(
    () =>
      buildCalendarMonthCells(panelYear, panelMonth, {
        firstDayOfWeek,
        fillWithZero,
        format,
        selected,
        showWeekend: showWeekendInner,
        disabledDate,
        isDateDisabled,
        range,
        validRange,
      }),
    [
      panelYear,
      panelMonth,
      firstDayOfWeek,
      fillWithZero,
      format,
      selected,
      showWeekendInner,
      disabledDate,
      isDateDisabled,
      range,
      validRange,
    ],
  )

  const yearCells = useMemo(
    () =>
      buildCalendarYearCells(panelYear, {
        selected,
        disabledDate,
        isDateDisabled,
        range,
        validRange,
      }),
    [panelYear, selected, disabledDate, isDateDisabled, range, validRange],
  )

  const emitPanel = (next: Date, nextMode: CalendarMode) => {
    onPanelChange?.(next, nextMode)
    onMonthChange?.({
      month: String(next.getMonth() + 1).padStart(2, '0'),
      year: String(next.getFullYear()),
    })
  }

  const emitValue = (next: Date | Date[]) => onChange?.(next)

  const pickDate = (date: Date, source = 'date') => {
    if (multiple) {
      const list = selected.slice()
      const idx = list.findIndex((d) => d.toDateString() === date.toDateString())
      if (idx >= 0) list.splice(idx, 1)
      else list.push(date)
      emitValue(list)
      onSelect?.(date, { source })
    } else {
      emitValue(date)
      onSelect?.(date, { source })
    }
  }

  const shiftMonth = (delta: number) => {
    const next = shiftCalendarMonth(panelDate, delta)
    setPanelDate(next)
    emitPanel(next, modeInner)
  }

  const shiftYear = (delta: number) => {
    const next = shiftCalendarYear(panelDate, delta)
    setPanelDate(next)
    emitPanel(next, modeInner)
  }

  const goToday = () => {
    const now = new Date()
    const next = new Date(now.getFullYear(), now.getMonth(), 1)
    setPanelDate(next)
    if (modeInner === 'month') pickDate(now, 'date')
    emitPanel(next, modeInner)
  }

  const titleText =
    modeInner === 'year' ? `${panelYear}年` : `${panelYear}年${panelMonth + 1}月`

  const headerNode =
    typeof header === 'function'
      ? header({ year: panelYear, month: panelMonth + 1, date: panelDate })
      : (header ?? head)

  const dayExtraCache = useRef(new Map<string, CalendarDayExtra>())
  useEffect(() => {
    dayExtraCache.current.clear()
  }, [panelYear, panelMonth, showLunar, showHoliday])

  function dayExtra(cell: CalendarCell): CalendarDayExtra {
    const key = cell.formattedDate
    let extra = dayExtraCache.current.get(key)
    if (!extra) {
      extra = getCalendarDayExtra(cell.date)
      dayExtraCache.current.set(key, extra)
    }
    return extra
  }

  function dayHoliday(cell: CalendarCell): string {
    if (!showHoliday) return ''
    return dayExtra(cell).holiday?.name ?? ''
  }

  function dayLunarText(cell: CalendarCell): string {
    if (!showLunar) return ''
    return dayExtra(cell).lunar?.text ?? ''
  }

  function dayCaption(cell: CalendarCell): string {
    return dayHoliday(cell) || dayLunarText(cell) || ''
  }

  const renderCell = (cell: CalendarCell, eHandler: (cell: CalendarCell, e: React.MouseEvent) => void) => (
    <div
      key={cell.formattedDate + cell.type}
      className={calendarCellClassName(
        cell,
        dayHoliday(cell) ? 'yp-calendar__cell--holiday' : undefined,
      )}
      onClick={(e) => eHandler(cell, e)}
    >
      {cellRender ? (
        cellRender(cell)
      ) : (
        <>
          <span className="yp-calendar__date">
            <span className="yp-calendar__date-num">
              {modeInner === 'year'
                ? `${cell.date.getMonth() + 1}月`
                : fillWithZero === false
                  ? cell.date.getDate()
                  : String(cell.date.getDate()).padStart(2, '0')}
            </span>
          </span>
          {modeInner === 'month' && (showLunar || showHoliday) && dayCaption(cell) ? (
            <div className="yp-calendar__meta">
              <span
                className={
                  dayHoliday(cell) ? 'yp-calendar__holiday' : 'yp-calendar__lunar'
                }
              >
                {dayCaption(cell)}
              </span>
            </div>
          ) : null}
        </>
      )}
      {cellAppendRender ? (
        <div className="yp-calendar__cell-append">{cellAppendRender(cell)}</div>
      ) : null}
    </div>
  )

  return (
    <div
      {...rest}
      ref={ref}
      className={calendarClassName(
        {
          mode: modeInner,
          theme: themeResolved,
          showWeek,
          showLunar,
          showHoliday,
        },
        className,
      )}
    >
      {(showController || headerNode != null) && (
        <div className="yp-calendar__header">
          <div className="yp-calendar__header-left">{headerNode}</div>
          {showController ? (
            <div className="yp-calendar__controller">
              {resolveControllerPart(controllerConfig, 'year') ? (
                <button
                  type="button"
                  className="yp-calendar__btn"
                  disabled={controllerDisabled}
                  onClick={() => shiftYear(-1)}
                >
                  «
                </button>
              ) : null}
              {resolveControllerPart(controllerConfig, 'month') &&
              modeInner === 'month' ? (
                <button
                  type="button"
                  className="yp-calendar__btn"
                  disabled={controllerDisabled}
                  onClick={() => shiftMonth(-1)}
                >
                  ‹
                </button>
              ) : null}
              <span className="yp-calendar__title">{titleText}</span>
              {resolveControllerPart(controllerConfig, 'month') &&
              modeInner === 'month' ? (
                <button
                  type="button"
                  className="yp-calendar__btn"
                  disabled={controllerDisabled}
                  onClick={() => shiftMonth(1)}
                >
                  ›
                </button>
              ) : null}
              {resolveControllerPart(controllerConfig, 'year') ? (
                <button
                  type="button"
                  className="yp-calendar__btn"
                  disabled={controllerDisabled}
                  onClick={() => shiftYear(1)}
                >
                  »
                </button>
              ) : null}
              {resolveControllerPart(controllerConfig, 'mode') ? (
                <div className="yp-calendar__mode">
                  <button
                    type="button"
                    className={
                      'yp-calendar__mode-btn' +
                      (modeInner === 'month'
                        ? ' yp-calendar__mode-btn--active'
                        : '')
                    }
                    onClick={() => {
                      setModeInner('month')
                      emitPanel(panelDate, 'month')
                    }}
                  >
                    月
                  </button>
                  <button
                    type="button"
                    className={
                      'yp-calendar__mode-btn' +
                      (modeInner === 'year'
                        ? ' yp-calendar__mode-btn--active'
                        : '')
                    }
                    onClick={() => {
                      setModeInner('year')
                      emitPanel(panelDate, 'year')
                    }}
                  >
                    年
                  </button>
                </div>
              ) : null}
              {resolveControllerPart(controllerConfig, 'current') ? (
                <button
                  type="button"
                  className="yp-calendar__btn yp-calendar__btn--today"
                  onClick={goToday}
                >
                  {modeInner === 'year' ? '本月' : '今天'}
                </button>
              ) : null}
              {resolveControllerPart(controllerConfig, 'weekend', false) &&
              modeInner === 'month' ? (
                <button
                  type="button"
                  className="yp-calendar__btn"
                  onClick={() => setShowWeekendInner((v) => !v)}
                >
                  {showWeekendInner ? '隐藏周末' : '显示周末'}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      )}

      <div
        className={
          'yp-calendar__body' +
          (modeInner === 'month'
            ? ' yp-calendar__body--month'
            : ' yp-calendar__body--year') +
          (!showWeekendInner && modeInner === 'month'
            ? ' yp-calendar__body--no-weekend'
            : '')
        }
      >
        {modeInner === 'month' ? (
          <>
            {showWeek ? (
              <div className="yp-calendar__week-col yp-calendar__cell yp-calendar__cell--head">
                周
              </div>
            ) : null}
            {weekLabels.map((w, i) => (
              <div key={i} className="yp-calendar__cell yp-calendar__cell--head">
                {w}
              </div>
            ))}
            {monthCells.flatMap((cell, i) => {
              const nodes = []
              if (showWeek && i % colCount === 0) {
                nodes.push(
                  <div
                    key={'wk-' + i}
                    className="yp-calendar__week-col yp-calendar__cell yp-calendar__cell--muted"
                  >
                    {cell.weekOrder}
                  </div>,
                )
              }
              nodes.push(
                <div
                  key={cell.formattedDate + '-' + i}
                  className={calendarCellClassName(cell)}
                  onClick={(e) => {
                    onCellClick?.({ cell, e })
                    if (!cell.isDisabled) pickDate(cell.date, 'date')
                  }}
                >
                  {cellRender ? (
                    cellRender(cell)
                  ) : (
                    <span className="yp-calendar__date">
                      <span className="yp-calendar__date-num">
                        {fillWithZero === false
                          ? cell.date.getDate()
                          : String(cell.date.getDate()).padStart(2, '0')}
                      </span>
                    </span>
                  )}
                  {cellAppendRender ? (
                    <div className="yp-calendar__cell-append">
                      {cellAppendRender(cell)}
                    </div>
                  ) : null}
                </div>,
              )
              return nodes
            })}
          </>
        ) : (
          yearCells.map((cell) =>
            renderCell(cell, (c, e) => {
              onCellClick?.({ cell: c, e })
              if (c.isDisabled) return
              const next = new Date(c.date.getFullYear(), c.date.getMonth(), 1)
              setPanelDate(next)
              setModeInner('month')
              pickDate(c.date, 'month')
              emitPanel(next, 'month')
            }),
          )
        )}
      </div>
    </div>
  )
})

Calendar.displayName = 'YpCalendar'
export default Calendar
