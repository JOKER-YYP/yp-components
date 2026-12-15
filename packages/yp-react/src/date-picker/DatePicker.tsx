import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import { createPortal } from 'react-dom'
import {
  addMonths,
  addYears,
  buildHourOptions,
  buildMinuteOptions,
  buildMonthCells,
  buildSecondOptions,
  buildYearCells,
  combineDateAndTime,
  dateFromQuarter,
  datePickerClassName,
  datePickerDropdownClassName,
  dateToValue,
  formatDate,
  isDateInRange,
  isDatePickerRangePartEmpty,
  isRangeEdge,
  isSameDay,
  isSameMonth,
  isSameQuarter,
  isSameWeek,
  isSameYear,
  MONTH_LABELS_ZH,
  normalizeDatePickerMultipleValue,
  parseDate,
  parseDateTime,
  resolveConfigSize,
  resolveDatePickerAllowEmpty,
  resolveDatePickerClearable,
  resolveDatePickerDisabledDate,
  resolveDatePickerFormat,
  resolveDatePickerIsRange,
  resolveDatePickerMultiple,
  resolveDatePickerPanelKind,
  resolveDatePickerPlaceholders,
  resolveDatePickerPopupClass,
  resolveDatePickerSeparator,
  resolveDatePickerShowTime,
  resolveDatePickerShowToday,
  resolveDatePickerShortcuts,
  resolveDatePickerTimeFormat,
  resolveDatePickerType,
  resolveDatePickerValueFormat,
  resolveLocale,
  resolveShortcutValue,
  shortcutLabel,
  startOfDay,
  startOfWeek,
  timeFormatHasSeconds,
  toggleDatePickerMultipleValue,
  WEEKDAY_LABELS_ZH,
  type DateCell,
  type DatePickerBaseProps,
  type DatePickerPanelKind,
  type DatePickerValue,
} from 'yp-shared'
import { useClickOutside } from '../hooks/useClickOutside'
import { useConfig } from '../config-provider/useConfig'

export interface DatePickerProps extends DatePickerBaseProps {
  value?: DatePickerValue
  defaultValue?: DatePickerValue
  onChange?: (value: DatePickerValue) => void
  onClear?: () => void
  onFocus?: (e: FocusEvent) => void
  onBlur?: (e: FocusEvent) => void
  onVisibleChange?: (visible: boolean) => void
  onOpenChange?: (visible: boolean) => void
  className?: string
}

export interface DatePickerRef {
  focus: () => void
  blur: () => void
  open: () => void
  close: () => void
}

function DatePickerInner(
  props: DatePickerProps & { forceRange?: boolean },
  ref: React.ForwardedRef<DatePickerRef>,
) {
  const {
    size,
    disabled,
    readonly,
    clearable,
    allowClear,
    placeholder,
    startPlaceholder,
    endPlaceholder,
    rangePlaceholder,
    type,
    mode,
    picker,
    multiple,
    format,
    valueFormat,
    rangeSeparator,
    separator,
    allowEmpty,
    disabledDate,
    disableDate,
    shortcuts,
    presets,
    showToday,
    showNow,
    showTime,
    hourStep,
    minuteStep,
    secondStep,
    defaultPickerValue,
    open: openProp,
    status,
    bordered,
    borderless,
    block,
    popupClassName,
    popperClass,
    overlayClassName,
    id,
    value,
    defaultValue,
    onChange,
    onClear,
    onFocus,
    onBlur,
    onVisibleChange,
    onOpenChange,
    className,
    forceRange,
  } = props

  const config = useConfig()
  const mergedSize = size ?? resolveConfigSize(config)
  const mergedDisabled = Boolean(disabled || config.componentDisabled)
  const rootRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const selectorRef = useRef<HTMLDivElement>(null)

  const typeProps = {
    type: forceRange ? ('daterange' as const) : type,
    mode: forceRange ? ('daterange' as const) : mode,
    picker,
    multiple,
  }
  const resolvedType = resolveDatePickerType(typeProps)
  const panelKind = resolveDatePickerPanelKind(typeProps)
  const isRange = resolveDatePickerIsRange(resolvedType)
  const isMultiple = resolveDatePickerMultiple(typeProps)
  const showTimePanel = resolveDatePickerShowTime({ showTime, ...typeProps }) && !isMultiple
  const displayFormat = resolveDatePickerFormat({ format, valueFormat, showTime, ...typeProps })
  const vFormat = resolveDatePickerValueFormat({ valueFormat, format, showTime, ...typeProps })
  const timeFormat = resolveDatePickerTimeFormat({ showTime, format })
  const timeHasSeconds = timeFormatHasSeconds(timeFormat)
  const sep = resolveDatePickerSeparator({ rangeSeparator, separator })
  const isClearable = resolveDatePickerClearable({ clearable, allowClear })
  const allowEmptyPair = resolveDatePickerAllowEmpty({ allowEmpty })
  const disabledDateFn = resolveDatePickerDisabledDate({ disabledDate, disableDate })
  const shortcutList = resolveDatePickerShortcuts({ shortcuts, presets })
  const showTodayBtn =
    resolveDatePickerShowToday({ showToday, showNow, showTime, ...typeProps }) &&
    !isRange &&
    !isMultiple &&
    !showTimePanel

  const localeDp = resolveLocale(config.locale).DatePicker
  const placeholders = resolveDatePickerPlaceholders(
    { placeholder, startPlaceholder, endPlaceholder, rangePlaceholder },
    localeDp,
  )
  const weekdays = localeDp?.weekdays ?? WEEKDAY_LABELS_ZH
  const monthLabels = localeDp?.months ?? MONTH_LABELS_ZH
  const todayText = localeDp?.today ?? '今天'
  const nowText = localeDp?.now ?? '此刻'
  const confirmText = localeDp?.confirm ?? '确定'

  const [uncontrolled, setUncontrolled] = useState<DatePickerValue>(defaultValue ?? null)
  const current = value !== undefined ? value : uncontrolled

  const [open, setOpenState] = useState(!!openProp)
  const [viewDates, setViewDates] = useState<[Date, Date]>(() => {
    const base = startOfDay(new Date())
    return [base, addMonths(base, 1)]
  })
  const [innerMode, setInnerMode] = useState<DatePickerPanelKind | null>(null)
  const [rangePicking, setRangePicking] = useState<Date | null>(null)
  const [rangeHover, setRangeHover] = useState<Date | null>(null)
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0 })
  const [draftSelectedDate, setDraftSelectedDate] = useState<Date | null>(null)
  const [draftTime, setDraftTime] = useState({ hour: 0, minute: 0, second: 0 })
  const rangePickingRef = useRef<Date | null>(null)
  rangePickingRef.current = rangePicking

  const panelViewMode: DatePickerPanelKind = useMemo(() => {
    if (innerMode) return innerMode
    return panelKind
  }, [innerMode, panelKind])

  const yearStep = panelViewMode === 'year' ? 10 : 1

  const hourOptions = buildHourOptions({ hourStep: hourStep ?? 1 })
  const minuteOptions = buildMinuteOptions(draftTime.hour, { minuteStep: minuteStep ?? 1 })
  const secondOptions = buildSecondOptions(draftTime.hour, draftTime.minute, {
    secondStep: secondStep ?? 1,
  })
  const timeHeaderText = (() => {
    const h = String(draftTime.hour).padStart(2, '0')
    const m = String(draftTime.minute).padStart(2, '0')
    const s = String(draftTime.second).padStart(2, '0')
    return timeHasSeconds ? `${h}:${m}:${s}` : `${h}:${m}`
  })()

  const multipleTags = isMultiple ? normalizeDatePickerMultipleValue(current ?? null) : []
  const multipleDates = multipleTags.map((t) => parseDate(t)).filter((d): d is Date => !!d)

  const singleDate = !isRange && !isMultiple
    ? (() => {
        const raw = typeof current === 'string' ? current : null
        return showTimePanel ? parseDateTime(raw) : parseDate(raw)
      })()
    : null
  const highlightDate =
    showTimePanel && draftSelectedDate ? draftSelectedDate : singleDate
  const rangeRaw: [string | null, string | null] = isRange
    ? Array.isArray(current)
      ? [current[0] ?? null, current[1] ?? null]
      : [null, null]
    : [null, null]
  const rangeDates: [Date | null, Date | null] = [
    parseDate(rangeRaw[0]),
    parseDate(rangeRaw[1]),
  ]

  const displaySingle = singleDate ? formatDate(singleDate, displayFormat) : ''
  const displayStart = rangeDates[0] ? formatDate(rangeDates[0], displayFormat) : ''
  const displayEnd = rangeDates[1] ? formatDate(rangeDates[1], displayFormat) : ''

  const showClear =
    isClearable &&
    !mergedDisabled &&
    !readonly &&
    (isMultiple
      ? multipleTags.length > 0
      : isRange
        ? !isDatePickerRangePartEmpty(rangeRaw[0]) || !isDatePickerRangePartEmpty(rangeRaw[1])
        : !!displaySingle)

  const setValue = (v: DatePickerValue) => {
    if (value === undefined) setUncontrolled(v)
    onChange?.(v)
  }

  const tokenFromDate = (date: Date): string => {
    let d = date
    if (panelKind === 'week') d = startOfWeek(date, 1)
    if (panelKind === 'quarter') d = dateFromQuarter(date.getFullYear(), Math.floor(date.getMonth() / 3) + 1)
    if (panelKind === 'month') d = new Date(date.getFullYear(), date.getMonth(), 1)
    if (panelKind === 'year') d = new Date(date.getFullYear(), 0, 1)
    return dateToValue(d, vFormat)
  }

  const isMultipleSelected = (date: Date): boolean =>
    multipleDates.some((d) => {
      if (panelKind === 'week') return isSameWeek(d, date)
      if (panelKind === 'quarter') return isSameQuarter(d, date)
      if (panelKind === 'month') return isSameMonth(d, date)
      if (panelKind === 'year') return isSameYear(d, date)
      return isSameDay(d, date)
    })

  const toggleMultiple = (date: Date) => {
    if (disabledDateFn?.(date)) return
    const token = tokenFromDate(date)
    setValue(toggleDatePickerMultipleValue(multipleTags, token))
  }

  const removeMultipleTag = (tag: string) => {
    setValue(multipleTags.filter((t) => t !== tag))
  }

  const syncDateTimeDraft = () => {
    const base = singleDate ?? startOfDay(new Date())
    setDraftSelectedDate(startOfDay(base))
    setDraftTime({
      hour: base.getHours(),
      minute: base.getMinutes(),
      second: base.getSeconds(),
    })
  }

  const setOpen = (next: boolean) => {
    if (open === next) return
    if (!next && isRange && rangePickingRef.current) {
      const [allowStart, allowEnd] = allowEmptyPair
      const token = dateToValue(rangePickingRef.current, vFormat)
      if (allowEnd) setValue([token, ''])
      else if (allowStart) setValue(['', token])
    }
    setOpenState(next)
    onVisibleChange?.(next)
    onOpenChange?.(next)
    if (next) {
      const base =
        singleDate ??
        rangeDates[0] ??
        parseDate(defaultPickerValue as string) ??
        startOfDay(new Date())
      setViewDates([base, addMonths(base, 1)])
      setInnerMode(null)
      setRangePicking(null)
      setRangeHover(null)
      if (showTimePanel) syncDateTimeDraft()
    } else {
      setRangePicking(null)
      setRangeHover(null)
      setInnerMode(null)
    }
  }

  useEffect(() => {
    if (openProp != null) setOpenState(!!openProp)
  }, [openProp])

  const updatePanelPos = () => {
    const el = rootRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPanelPos({ top: rect.bottom + 4, left: rect.left })
  }

  useEffect(() => {
    if (!open) return
    updatePanelPos()
    const raf = requestAnimationFrame(() => {
      if (!showTimePanel) return
      dropdownRef.current
        ?.querySelectorAll<HTMLElement>('.yp-time-picker-panel__cell--selected')
        .forEach((el) => el.scrollIntoView({ block: 'nearest' }))
    })
    const onScroll = () => updatePanelPos()
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', updatePanelPos)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', updatePanelPos)
    }
  }, [open, showTimePanel, draftTime])

  useClickOutside([rootRef, dropdownRef], () => setOpen(false), open)

  useImperativeHandle(ref, () => ({
    focus: () => selectorRef.current?.focus(),
    blur: () => selectorRef.current?.blur(),
    open: () => {
      if (!mergedDisabled && !readonly) setOpen(true)
    },
    close: () => setOpen(false),
  }))

  const panels = isRange ? viewDates : [viewDates[0]]

  const commitSingle = (date: Date) => {
    if (disabledDateFn?.(date)) return
    setValue(dateToValue(date, vFormat))
    setOpen(false)
  }

  const commitRange = (start: Date, end: Date) => {
    const a = start.getTime() <= end.getTime() ? start : end
    const b = start.getTime() <= end.getTime() ? end : start
    setValue([dateToValue(a, vFormat), dateToValue(b, vFormat)])
    setRangePicking(null)
    setRangeHover(null)
    setOpen(false)
  }

  const onNowDateTime = () => {
    const now = new Date()
    setDraftSelectedDate(startOfDay(now))
    setDraftTime({
      hour: now.getHours(),
      minute: now.getMinutes(),
      second: now.getSeconds(),
    })
    setValue(dateToValue(now, vFormat))
    setOpen(false)
  }

  const onConfirmDateTime = () => {
    const day = draftSelectedDate ?? startOfDay(new Date())
    const { hour, minute, second } = draftTime
    const full = combineDateAndTime(day, hour, minute, second)
    setValue(dateToValue(full, vFormat))
    setOpen(false)
  }

  const onPickDay = (cell: DateCell) => {
    if (cell.disabled) return
    if (isMultiple) {
      toggleMultiple(panelKind === 'week' ? startOfWeek(cell.date, 1) : cell.date)
      return
    }
    if (showTimePanel && !isRange) {
      setDraftSelectedDate(startOfDay(cell.date))
      return
    }
    if (resolvedType === 'week') {
      commitSingle(startOfWeek(cell.date, 1))
      return
    }
    if (!isRange) {
      commitSingle(cell.date)
      return
    }
    const [allowStart, allowEnd] = allowEmptyPair
    if (!rangePicking && rangeDates[0] && !rangeDates[1] && allowEnd) {
      commitRange(rangeDates[0], cell.date)
      return
    }
    if (!rangePicking && !rangeDates[0] && rangeDates[1] && allowStart) {
      commitRange(cell.date, rangeDates[1])
      return
    }
    if (!rangePicking) {
      setRangePicking(cell.date)
      setRangeHover(cell.date)
      if (allowEnd) setValue([dateToValue(cell.date, vFormat), ''])
      else if (allowStart) setValue(['', dateToValue(cell.date, vFormat)])
      return
    }
    commitRange(rangePicking, cell.date)
  }

  const onPickMonth = (panel: Date, pIdx: number, monthIdx: number) => {
    const drilling =
      panelViewMode === 'month' &&
      (panelKind === 'date' || panelKind === 'week' || panelKind === 'quarter' || isRange)
    if (drilling && !isMultiple && panelKind !== 'month') {
      setViewDates((prev) => {
        const next: [Date, Date] = [prev[0], prev[1]]
        next[pIdx] = new Date(panel.getFullYear(), monthIdx, 1)
        return next
      })
      setInnerMode(panelKind === 'week' ? 'week' : panelKind === 'quarter' ? 'quarter' : 'date')
      return
    }
    const date = new Date(panel.getFullYear(), monthIdx, 1)
    if (isMultiple) {
      toggleMultiple(date)
      return
    }
    if (!isRange) {
      commitSingle(date)
      return
    }
    if (!rangePicking) {
      setRangePicking(date)
      return
    }
    commitRange(rangePicking, date)
  }

  const onPickQuarter = (panel: Date, quarter: number) => {
    const date = dateFromQuarter(panel.getFullYear(), quarter)
    if (isMultiple) {
      toggleMultiple(date)
      return
    }
    commitSingle(date)
  }

  const onPickYear = (panel: Date, pIdx: number, year: number) => {
    if (panelKind !== 'year' || isRange) {
      setViewDates((prev) => {
        const next: [Date, Date] = [prev[0], prev[1]]
        next[pIdx] = new Date(year, panel.getMonth(), 1)
        return next
      })
      if (panelKind === 'year' && isMultiple) {
        toggleMultiple(new Date(year, 0, 1))
        return
      }
      if (panelKind !== 'year') {
        setInnerMode(
          panelKind === 'month'
            ? 'month'
            : panelKind === 'quarter'
              ? 'quarter'
              : panelKind === 'week'
                ? 'week'
                : 'date',
        )
        return
      }
    }
    const date = new Date(year, 0, 1)
    if (isMultiple) {
      toggleMultiple(date)
      return
    }
    if (!isRange) {
      commitSingle(date)
      return
    }
    if (!rangePicking) {
      setRangePicking(date)
      return
    }
    commitRange(rangePicking, date)
  }

  const shiftPanel = (panelIdx: number, delta: number, unit: 'month' | 'year' = 'year') => {
    setViewDates((prev) => {
      const next: [Date, Date] = [prev[0], prev[1]]
      if (unit === 'month' || panelViewMode === 'date' || panelViewMode === 'week') {
        next[panelIdx] = unit === 'month' ? addMonths(next[panelIdx], delta) : addYears(next[panelIdx], delta)
      } else {
        // month / quarter / year：delta 已含 yearStep（年面板为 10）
        next[panelIdx] = addYears(next[panelIdx], delta)
      }
      if (isRange && panelIdx === 0 && next[0] >= next[1]) next[1] = addMonths(next[0], 1)
      if (isRange && panelIdx === 1 && next[1] <= next[0]) next[0] = addMonths(next[1], -1)
      return next
    })
  }

  const dayCellClass = (cell: DateCell) => {
    const [rs, re] = rangeDates
    const hoverEnd = rangePicking && rangeHover ? rangeHover : re
    const hoverStart = rangePicking ?? rs
    const edge = isRangeEdge(cell.date, hoverStart, hoverEnd)
    const selected = isMultiple
      ? isMultipleSelected(cell.date)
      : (!isRange && highlightDate && isSameDay(cell.date, highlightDate)) || !!edge
    return [
      'yp-date-picker-panel__cell',
      'yp-date-picker-panel__day',
      !cell.inCurrentMonth && 'yp-date-picker-panel__cell--other',
      cell.isToday && 'yp-date-picker-panel__cell--today',
      cell.disabled && 'yp-date-picker-panel__cell--disabled',
      selected && 'yp-date-picker-panel__cell--selected',
      edge === 'start' && 'yp-date-picker-panel__cell--range-start',
      edge === 'end' && 'yp-date-picker-panel__cell--range-end',
      !isMultiple && isDateInRange(cell.date, hoverStart, hoverEnd) && 'yp-date-picker-panel__cell--in-range',
    ]
      .filter(Boolean)
      .join(' ')
  }

  const monthCellClass = (panel: Date, monthIdx: number) => {
    const d = new Date(panel.getFullYear(), monthIdx, 1)
    const selected = isMultiple
      ? isMultipleSelected(d)
      : (!isRange && singleDate && isSameMonth(d, singleDate)) ||
        (isRange &&
          ((rangeDates[0] && isSameMonth(d, rangeDates[0])) ||
            (rangeDates[1] && isSameMonth(d, rangeDates[1]))))
    return [
      'yp-date-picker-panel__cell',
      'yp-date-picker-panel__month',
      selected && 'yp-date-picker-panel__cell--selected',
    ]
      .filter(Boolean)
      .join(' ')
  }

  const yearCellClass = (panel: Date, year: number) => {
    const decadeStart = Math.floor(panel.getFullYear() / 10) * 10
    const other = year < decadeStart || year > decadeStart + 9
    const d = new Date(year, 0, 1)
    const selected = isMultiple
      ? isMultipleSelected(d)
      : (!isRange && singleDate && isSameYear(d, singleDate)) ||
        (isRange &&
          ((rangeDates[0] && isSameYear(d, rangeDates[0])) ||
            (rangeDates[1] && isSameYear(d, rangeDates[1]))))
    return [
      'yp-date-picker-panel__cell',
      'yp-date-picker-panel__year',
      other && 'yp-date-picker-panel__cell--other',
      selected && 'yp-date-picker-panel__cell--selected',
    ]
      .filter(Boolean)
      .join(' ')
  }

  const quarterCellClass = (panel: Date, quarter: number) => {
    const d = dateFromQuarter(panel.getFullYear(), quarter)
    const selected = isMultiple
      ? isMultipleSelected(d)
      : !!(singleDate && isSameQuarter(d, singleDate))
    return [
      'yp-date-picker-panel__cell',
      'yp-date-picker-panel__quarter',
      selected && 'yp-date-picker-panel__cell--selected',
    ]
      .filter(Boolean)
      .join(' ')
  }

  const panelTitle = (panel: Date) => {
    const y = panel.getFullYear()
    const m = panel.getMonth() + 1
    if (panelViewMode === 'year') {
      const start = Math.floor(y / 10) * 10
      return `${start} - ${start + 9}`
    }
    if (panelViewMode === 'month' || panelViewMode === 'quarter') return `${y}`
    return `${y}年${m}月`
  }

  const dropdown = open
    ? createPortal(
        <div
          ref={dropdownRef}
          className={[
            datePickerDropdownClassName(
              true,
              resolveDatePickerPopupClass({ popupClassName, popperClass, overlayClassName }),
            ),
            'yp-date-picker-dropdown--portal',
            showTimePanel ? 'yp-date-picker-dropdown--datetime' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ position: 'fixed', top: panelPos.top, left: panelPos.left, zIndex: 3100 }}
        >
          <div className="yp-date-picker-dropdown__body">
            {panels.map((panel, pIdx) => (
              <div key={pIdx} className="yp-date-picker-panel">
                <div className="yp-date-picker-panel__header">
                  <button
                    type="button"
                    className="yp-date-picker-panel__nav"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => shiftPanel(pIdx, -yearStep)}
                  >
                    «
                  </button>
                  {(panelViewMode === 'date' || panelViewMode === 'week') && (
                    <button
                      type="button"
                      className="yp-date-picker-panel__nav"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => shiftPanel(pIdx, -1, 'month')}
                    >
                      ‹
                    </button>
                  )}
                  <button
                    type="button"
                    className="yp-date-picker-panel__title"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      if (panelViewMode === 'date' || panelViewMode === 'week') setInnerMode('month')
                      else if (panelViewMode === 'month' || panelViewMode === 'quarter') setInnerMode('year')
                    }}
                  >
                    {panelTitle(panel)}
                  </button>
                  {(panelViewMode === 'date' || panelViewMode === 'week') && (
                    <button
                      type="button"
                      className="yp-date-picker-panel__nav"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => shiftPanel(pIdx, 1, 'month')}
                    >
                      ›
                    </button>
                  )}
                  <button
                    type="button"
                    className="yp-date-picker-panel__nav"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => shiftPanel(pIdx, yearStep)}
                  >
                    »
                  </button>
                </div>

                {panelViewMode === 'date' || panelViewMode === 'week' ? (
                  <>
                    <div className="yp-date-picker-panel__weekdays">
                      {weekdays.map((w) => (
                        <span key={w} className="yp-date-picker-panel__weekday">
                          {w}
                        </span>
                      ))}
                    </div>
                    <div className="yp-date-picker-panel__days">
                      {buildMonthCells(panel, { disabledDate: disabledDateFn }).map((cell, cIdx) => (
                        <button
                          key={cIdx}
                          type="button"
                          className={dayCellClass(cell)}
                          disabled={cell.disabled}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => onPickDay(cell)}
                          onMouseEnter={() => {
                            if (rangePicking && !cell.disabled) setRangeHover(cell.date)
                          }}
                        >
                          {cell.day}
                        </button>
                      ))}
                    </div>
                  </>
                ) : null}

                {panelViewMode === 'month' ? (
                  <div className="yp-date-picker-panel__months">
                    {monthLabels.map((mLabel, mIdx) => (
                      <button
                        key={mIdx}
                        type="button"
                        className={monthCellClass(panel, mIdx)}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => onPickMonth(panel, pIdx, mIdx)}
                      >
                        {mLabel}
                      </button>
                    ))}
                  </div>
                ) : null}

                {panelViewMode === 'quarter' ? (
                  <div className="yp-date-picker-panel__quarters">
                    {[1, 2, 3, 4].map((q) => (
                      <button
                        key={q}
                        type="button"
                        className={quarterCellClass(panel, q)}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => onPickQuarter(panel, q)}
                      >
                        Q{q}
                      </button>
                    ))}
                  </div>
                ) : null}

                {panelViewMode === 'year' ? (
                  <div className="yp-date-picker-panel__years">
                    {buildYearCells(panel.getFullYear()).map((y) => (
                      <button
                        key={y}
                        type="button"
                        className={yearCellClass(panel, y)}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => onPickYear(panel, pIdx, y)}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            {showTimePanel ? (
              <div className="yp-date-picker-dropdown__time">
                <div className="yp-date-picker-dropdown__time-header">{timeHeaderText}</div>
                <div className="yp-time-picker-panel__columns">
                  <div className="yp-time-picker-panel__column">
                    {hourOptions.map((opt) => (
                      <button
                        key={`h${opt.value}`}
                        type="button"
                        className={[
                          'yp-time-picker-panel__cell',
                          draftTime.hour === opt.value && 'yp-time-picker-panel__cell--selected',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setDraftTime((prev) => ({ ...prev, hour: opt.value }))}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <div className="yp-time-picker-panel__column">
                    {minuteOptions.map((opt) => (
                      <button
                        key={`m${opt.value}`}
                        type="button"
                        className={[
                          'yp-time-picker-panel__cell',
                          draftTime.minute === opt.value && 'yp-time-picker-panel__cell--selected',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setDraftTime((prev) => ({ ...prev, minute: opt.value }))}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {timeHasSeconds ? (
                    <div className="yp-time-picker-panel__column">
                      {secondOptions.map((opt) => (
                        <button
                          key={`s${opt.value}`}
                          type="button"
                          className={[
                            'yp-time-picker-panel__cell',
                            draftTime.second === opt.value && 'yp-time-picker-panel__cell--selected',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => setDraftTime((prev) => ({ ...prev, second: opt.value }))}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>

          {shortcutList.length || showTodayBtn || showTimePanel ? (
            <div
              className={[
                'yp-date-picker-dropdown__footer',
                shortcutList.length ? 'yp-date-picker-dropdown__footer--with-shortcuts' : '',
                showTimePanel ? 'yp-date-picker-dropdown__footer--confirm' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {shortcutList.length ? (
                <div className="yp-date-picker-dropdown__shortcuts">
                  {shortcutList.map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      className="yp-date-picker-dropdown__shortcut"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        const v = resolveShortcutValue(s)
                        if (!v) return
                        if (Array.isArray(v)) {
                          setValue([dateToValue(v[0], vFormat), dateToValue(v[1], vFormat)])
                        } else {
                          setValue(dateToValue(v, vFormat))
                        }
                        setOpen(false)
                      }}
                    >
                      {shortcutLabel(s)}
                    </button>
                  ))}
                </div>
              ) : null}
              {showTodayBtn ? (
                <button
                  type="button"
                  className="yp-date-picker-dropdown__today"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => commitSingle(startOfDay(new Date()))}
                >
                  {todayText}
                </button>
              ) : null}
              {showTimePanel ? (
                <button
                  type="button"
                  className="yp-date-picker-dropdown__now"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={onNowDateTime}
                >
                  {nowText}
                </button>
              ) : null}
              {showTimePanel ? <span className="yp-date-picker-dropdown__footer-spacer" /> : null}
              {showTimePanel ? (
                <button
                  type="button"
                  className="yp-date-picker-dropdown__confirm"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={onConfirmDateTime}
                >
                  {confirmText}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>,
        document.body,
      )
    : null

  return (
    <div
      ref={rootRef}
      id={id}
      className={[
        datePickerClassName({
          size: mergedSize,
          disabled: mergedDisabled,
          readonly,
          type: resolvedType,
          mode: resolvedType,
          picker,
          multiple: isMultiple,
          status,
          bordered,
          borderless,
          block,
          open,
        }),
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div
        ref={selectorRef}
        className="yp-date-picker__selector"
        role="combobox"
        aria-expanded={open}
        tabIndex={mergedDisabled || readonly ? -1 : 0}
        onMouseDown={(e: ReactMouseEvent) => {
          if (mergedDisabled || readonly) return
          if ((e.target as HTMLElement).closest('.yp-date-picker__clear')) return
          e.preventDefault()
        }}
        onClick={() => {
          if (mergedDisabled || readonly) return
          setOpen(!open)
        }}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        {isMultiple ? (
          <div className="yp-date-picker__selection yp-date-picker__selection--multiple">
            {multipleTags.map((tag) => (
              <span key={tag} className="yp-input-tag__tag">
                {tag}
                {!mergedDisabled && !readonly ? (
                  <button
                    type="button"
                    className="yp-input-tag__tag-close"
                    aria-label="移除"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeMultipleTag(tag)
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    ×
                  </button>
                ) : null}
              </span>
            ))}
            {!multipleTags.length ? (
              <span className="yp-date-picker__placeholder">{placeholders.single}</span>
            ) : null}
          </div>
        ) : isRange ? (
          <>
            {displayStart ? (
              <span className="yp-date-picker__value">{displayStart}</span>
            ) : (
              <span className="yp-date-picker__placeholder">{placeholders.start}</span>
            )}
            <span className="yp-date-picker__separator">{sep}</span>
            {displayEnd ? (
              <span className="yp-date-picker__value">{displayEnd}</span>
            ) : (
              <span className="yp-date-picker__placeholder">{placeholders.end}</span>
            )}
          </>
        ) : displaySingle ? (
          <span className="yp-date-picker__value">{displaySingle}</span>
        ) : (
          <span className="yp-date-picker__placeholder">{placeholders.single}</span>
        )}

        {showClear ? (
          <button
            type="button"
            className="yp-date-picker__clear"
            aria-label="Clear"
            onClick={(e) => {
              e.stopPropagation()
              setValue(isMultiple ? [] : null)
              onClear?.()
              setOpen(false)
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            ×
          </button>
        ) : (
          <span className="yp-date-picker__suffix" aria-hidden />
        )}
      </div>
      {dropdown}
    </div>
  )
}

const DatePickerBase = forwardRef(DatePickerInner)
DatePickerBase.displayName = 'YpDatePicker'

type DatePickerComponent = typeof DatePickerBase & {
  RangePicker: typeof RangePicker
}

const RangePicker = forwardRef<DatePickerRef, Omit<DatePickerProps, 'type' | 'mode'>>(
  function RangePicker(props, ref) {
    return <DatePickerBase {...props} forceRange ref={ref} />
  },
)
RangePicker.displayName = 'YpDatePickerRangePicker'

export const DatePicker = DatePickerBase as DatePickerComponent
DatePicker.RangePicker = RangePicker
