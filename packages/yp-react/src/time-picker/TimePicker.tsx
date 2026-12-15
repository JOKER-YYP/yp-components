import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import { createPortal } from 'react-dom'
import {
  buildHourOptions,
  buildMinuteOptions,
  buildSecondOptions,
  formatTime,
  nowTimeParts,
  parseTime,
  resolveConfigSize,
  resolveLocale,
  resolveTimePickerClearable,
  resolveTimePickerFormat,
  resolveTimePickerIsRange,
  resolveTimePickerNeedConfirm,
  resolveTimePickerPlaceholders,
  resolveTimePickerPopupClass,
  resolveTimePickerSeparator,
  resolveTimePickerShowNow,
  resolveTimePickerValueFormat,
  timeFormatHasMinutes,
  timeFormatHasSeconds,
  timePickerClassName,
  timePickerDropdownClassName,
  timeToValue,
  type TimeParts,
  type TimePickerBaseProps,
  type TimePickerValue,
} from 'yp-shared'
import { useClickOutside } from '../hooks/useClickOutside'
import { useConfig } from '../config-provider/useConfig'

export interface TimePickerProps extends TimePickerBaseProps {
  value?: TimePickerValue
  defaultValue?: TimePickerValue
  onChange?: (value: TimePickerValue) => void
  onClear?: () => void
  onFocus?: (e: FocusEvent) => void
  onBlur?: (e: FocusEvent) => void
  onVisibleChange?: (visible: boolean) => void
  onOpenChange?: (visible: boolean) => void
  className?: string
}

export interface TimePickerRef {
  focus: () => void
  blur: () => void
  open: () => void
  close: () => void
}

const EMPTY_PARTS: TimeParts = { hour: 0, minute: 0, second: 0 }

function TimePickerInner(
  props: TimePickerProps & { forceRange?: boolean },
  ref: React.ForwardedRef<TimePickerRef>,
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
    format,
    valueFormat,
    isRange: isRangeProp,
    range,
    rangeSeparator,
    separator,
    hourStep = 1,
    minuteStep = 1,
    secondStep = 1,
    disabledHours,
    disabledMinutes,
    disabledSeconds,
    hideDisabledOptions,
    showNow,
    needConfirm: needConfirmProp,
    showConfirm,
    use12Hours,
    status,
    bordered,
    borderless,
    block,
    open: openProp,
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

  const baseProps = {
    clearable,
    allowClear,
    placeholder,
    startPlaceholder,
    endPlaceholder,
    rangePlaceholder,
    format,
    valueFormat,
    isRange: forceRange || isRangeProp,
    range: forceRange || range,
    rangeSeparator,
    separator,
    hourStep,
    minuteStep,
    secondStep,
    disabledHours,
    disabledMinutes,
    disabledSeconds,
    hideDisabledOptions,
    showNow,
    needConfirm: needConfirmProp,
    showConfirm,
    use12Hours,
    popupClassName,
    popperClass,
    overlayClassName,
  }

  const isRange = resolveTimePickerIsRange(baseProps)
  const isClearable = resolveTimePickerClearable(baseProps)
  const displayFormat = resolveTimePickerFormat(baseProps)
  const vFormat = resolveTimePickerValueFormat(baseProps)
  const sep = resolveTimePickerSeparator(baseProps)
  const needConfirm = resolveTimePickerNeedConfirm(baseProps)
  const showNowBtn = resolveTimePickerShowNow(baseProps) && !isRange
  const hasMinutes = timeFormatHasMinutes(displayFormat)
  const hasSeconds = timeFormatHasSeconds(displayFormat)
  const panelSides = isRange ? [0, 1] : [0]

  const localeTp = resolveLocale(config.locale).TimePicker
  const placeholders = resolveTimePickerPlaceholders(baseProps, localeTp)
  const nowText = localeTp?.now ?? '此刻'
  const confirmText = localeTp?.confirm ?? '确定'
  const showFooter = showNowBtn || needConfirm

  const [uncontrolled, setUncontrolled] = useState<TimePickerValue>(defaultValue ?? null)
  const current = value !== undefined ? value : uncontrolled

  const [open, setOpenState] = useState(!!openProp)
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0 })
  const [draftParts, setDraftParts] = useState<[TimeParts, TimeParts]>([EMPTY_PARTS, EMPTY_PARTS])
  const draftPartsRef = useRef(draftParts)
  draftPartsRef.current = draftParts
  const needConfirmRef = useRef(needConfirm)
  needConfirmRef.current = needConfirm

  const singleParts =
    !isRange && typeof current === 'string' ? parseTime(current) : null
  const rangeRaw: [string | null, string | null] = isRange
    ? Array.isArray(current)
      ? [current[0] ?? null, current[1] ?? null]
      : [null, null]
    : [null, null]

  const displaySingle = singleParts ? formatTime(singleParts, displayFormat) : ''
  const displayStart = (() => {
    const p = parseTime(rangeRaw[0])
    return p ? formatTime(p, displayFormat) : ''
  })()
  const displayEnd = (() => {
    const p = parseTime(rangeRaw[1])
    return p ? formatTime(p, displayFormat) : ''
  })()

  const showClear =
    isClearable &&
    !mergedDisabled &&
    !readonly &&
    (isRange ? !!(displayStart || displayEnd) : !!displaySingle)

  const hourOptions = buildHourOptions(baseProps)

  const setValue = (v: TimePickerValue) => {
    if (value === undefined) setUncontrolled(v)
    onChange?.(v)
  }

  const syncDraftFromValue = () => {
    if (isRange) {
      setDraftParts([
        parseTime(rangeRaw[0]) ?? { ...EMPTY_PARTS },
        parseTime(rangeRaw[1]) ?? { ...EMPTY_PARTS },
      ])
    } else {
      const p = singleParts ?? { ...EMPTY_PARTS }
      setDraftParts([p, { ...EMPTY_PARTS }])
    }
  }

  const scrollSelectedIntoView = () => {
    const root = dropdownRef.current
    if (!root) return
    root.querySelectorAll<HTMLElement>('.yp-time-picker-panel__cell--selected').forEach((el) => {
      el.scrollIntoView({ block: 'nearest' })
    })
  }

  const commitDraft = (parts: [TimeParts, TimeParts], closeAfter = true) => {
    if (isRange) {
      setValue([timeToValue(parts[0], vFormat), timeToValue(parts[1], vFormat)])
    } else {
      setValue(timeToValue(parts[0], vFormat))
    }
    if (closeAfter && !needConfirm) setOpen(false)
  }

  const setOpen = (next: boolean) => {
    if (open === next) return
    setOpenState(next)
    onVisibleChange?.(next)
    onOpenChange?.(next)
    if (next) syncDraftFromValue()
  }

  useEffect(() => {
    if (openProp == null) return
    const next = !!openProp
    setOpenState(next)
    if (next) syncDraftFromValue()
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
    const raf = requestAnimationFrame(scrollSelectedIntoView)
    const onScroll = () => updatePanelPos()
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', updatePanelPos)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', updatePanelPos)
    }
  }, [open, draftParts])

  useClickOutside(
    [rootRef, dropdownRef],
    () => {
      if (!open) return
      if (needConfirmRef.current) commitDraft(draftPartsRef.current, false)
      setOpen(false)
    },
    open,
  )

  useImperativeHandle(ref, () => ({
    focus: () => selectorRef.current?.focus(),
    blur: () => selectorRef.current?.blur(),
    open: () => {
      if (!mergedDisabled && !readonly) setOpen(true)
    },
    close: () => setOpen(false),
  }))

  const patchDraft = (side: number, patch: Partial<TimeParts>) => {
    const next: [TimeParts, TimeParts] = [
      { ...draftParts[0] },
      { ...draftParts[1] },
    ]
    next[side] = { ...next[side], ...patch }
    setDraftParts(next)
    if (!needConfirm) commitDraft(next, false)
  }

  const onPickHour = (side: number, hour: number) => {
    patchDraft(side, { hour })
  }
  const onPickMinute = (side: number, minute: number) => {
    patchDraft(side, { minute })
    if (!needConfirm && !hasSeconds && !isRange) setOpen(false)
  }
  const onPickSecond = (side: number, second: number) => {
    patchDraft(side, { second })
    if (!needConfirm && !isRange) setOpen(false)
  }

  const onNow = () => {
    const n = nowTimeParts()
    const next: [TimeParts, TimeParts] = [n, draftParts[1]]
    setDraftParts(next)
    commitDraft(next, true)
    setOpen(false)
  }
  const onConfirm = () => {
    commitDraft(draftParts, true)
    setOpen(false)
  }

  const dropdown = open
    ? createPortal(
        <div
          ref={dropdownRef}
          className={`${timePickerDropdownClassName(
            true,
            resolveTimePickerPopupClass(baseProps),
          )} yp-time-picker-dropdown--portal`}
          style={{ position: 'fixed', top: panelPos.top, left: panelPos.left, zIndex: 3100 }}
        >
          <div className="yp-time-picker-dropdown__body">
            {panelSides.map((sIdx) => (
              <div key={sIdx} className="yp-time-picker-panel">
                <div className="yp-time-picker-panel__columns">
                  <div className="yp-time-picker-panel__column">
                    {hourOptions.map((opt) => (
                      <button
                        key={`h${sIdx}${opt.value}`}
                        type="button"
                        className={[
                          'yp-time-picker-panel__cell',
                          draftParts[sIdx].hour === opt.value &&
                            'yp-time-picker-panel__cell--selected',
                          opt.disabled && 'yp-time-picker-panel__cell--disabled',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        disabled={opt.disabled}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => onPickHour(sIdx, opt.value)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {hasMinutes ? (
                    <div className="yp-time-picker-panel__column">
                      {buildMinuteOptions(draftParts[sIdx].hour, baseProps).map((opt) => (
                        <button
                          key={`m${sIdx}${opt.value}`}
                          type="button"
                          className={[
                            'yp-time-picker-panel__cell',
                            draftParts[sIdx].minute === opt.value &&
                              'yp-time-picker-panel__cell--selected',
                            opt.disabled && 'yp-time-picker-panel__cell--disabled',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          disabled={opt.disabled}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => onPickMinute(sIdx, opt.value)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                  {hasSeconds ? (
                    <div className="yp-time-picker-panel__column">
                      {buildSecondOptions(
                        draftParts[sIdx].hour,
                        draftParts[sIdx].minute,
                        baseProps,
                      ).map((opt) => (
                        <button
                          key={`s${sIdx}${opt.value}`}
                          type="button"
                          className={[
                            'yp-time-picker-panel__cell',
                            draftParts[sIdx].second === opt.value &&
                              'yp-time-picker-panel__cell--selected',
                            opt.disabled && 'yp-time-picker-panel__cell--disabled',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          disabled={opt.disabled}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => onPickSecond(sIdx, opt.value)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          {showFooter ? (
            <div className="yp-time-picker-dropdown__footer">
              {showNowBtn ? (
                <button
                  type="button"
                  className="yp-time-picker-dropdown__now"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={onNow}
                >
                  {nowText}
                </button>
              ) : null}
              <span className="yp-time-picker-dropdown__footer-spacer" />
              {needConfirm ? (
                <button
                  type="button"
                  className="yp-time-picker-dropdown__confirm"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={onConfirm}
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
        timePickerClassName({
          size: mergedSize,
          disabled: mergedDisabled,
          readonly,
          isRange,
          range: isRange,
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
        className="yp-time-picker__selector"
        role="combobox"
        aria-expanded={open}
        tabIndex={mergedDisabled || readonly ? -1 : 0}
        onMouseDown={(e: ReactMouseEvent) => {
          if (mergedDisabled || readonly) return
          if ((e.target as HTMLElement).closest('.yp-time-picker__clear')) return
          e.preventDefault()
        }}
        onClick={() => {
          if (mergedDisabled || readonly) return
          setOpen(!open)
        }}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        {isRange ? (
          <>
            {displayStart ? (
              <span className="yp-time-picker__value">{displayStart}</span>
            ) : (
              <span className="yp-time-picker__placeholder">{placeholders.start}</span>
            )}
            <span className="yp-time-picker__separator">{sep}</span>
            {displayEnd ? (
              <span className="yp-time-picker__value">{displayEnd}</span>
            ) : (
              <span className="yp-time-picker__placeholder">{placeholders.end}</span>
            )}
          </>
        ) : displaySingle ? (
          <span className="yp-time-picker__value">{displaySingle}</span>
        ) : (
          <span className="yp-time-picker__placeholder">{placeholders.single}</span>
        )}

        {showClear ? (
          <button
            type="button"
            className="yp-time-picker__clear"
            aria-label="Clear"
            onClick={(e) => {
              e.stopPropagation()
              setValue(null)
              onClear?.()
              setOpen(false)
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            ×
          </button>
        ) : (
          <span className="yp-time-picker__suffix" aria-hidden />
        )}
      </div>
      {dropdown}
    </div>
  )
}

const TimePickerBase = forwardRef(TimePickerInner)
TimePickerBase.displayName = 'YpTimePicker'

type TimePickerComponent = typeof TimePickerBase & {
  RangePicker: typeof RangePicker
}

const RangePicker = forwardRef<TimePickerRef, Omit<TimePickerProps, 'isRange' | 'range'>>(
  function RangePicker(props, ref) {
    return <TimePickerBase {...props} forceRange ref={ref} />
  },
)
RangePicker.displayName = 'YpTimePickerRangePicker'

export const TimePicker = TimePickerBase as TimePickerComponent
TimePicker.RangePicker = RangePicker
