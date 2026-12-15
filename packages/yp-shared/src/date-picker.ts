import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'

/** EP type / Ant picker / Naive type / TD mode 并集 */
export type DatePickerType =
  | 'date'
  | 'dates'
  | 'week'
  | 'weeks'
  | 'month'
  | 'months'
  | 'year'
  | 'years'
  | 'quarter'
  | 'quarters'
  | 'datetime'
  | 'datetimerange'
  | 'daterange'
  | 'monthrange'
  | 'yearrange'
  /** 兼容旧 API：等价 daterange */
  | 'range'

/** 范围值允许一端为空（allowEmpty）；空端用 '' | null */
export type DatePickerRangeValue = [string | null, string | null]
/** 多选为 string[]（dates / weeks / quarters / multiple） */
export type DatePickerValue = string | string[] | DatePickerRangeValue | null

/** 面板粒度（归一化后） */
export type DatePickerPanelKind = 'date' | 'week' | 'month' | 'year' | 'quarter'

export interface DatePickerShortcut {
  /** EP text / Ant label / Naive|TD */
  text?: string
  label?: string
  value: Date | [Date, Date] | (() => Date | [Date, Date])
}

export interface DatePickerBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  disabled?: boolean
  readonly?: boolean
  /** EP / Naive / TD；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  placeholder?: string
  /** EP start-placeholder / end-placeholder；Ant|Naive rangePlaceholder */
  startPlaceholder?: string
  endPlaceholder?: string
  rangePlaceholder?: [string, string]
  /** EP type；Ant picker；Naive type；TD mode；旧 mode=range */
  type?: DatePickerType
  mode?: DatePickerType
  picker?: 'date' | 'week' | 'month' | 'year' | 'quarter'
  /**
   * Ant multiple；亦可 EP type=dates|weeks|quarters|months|years
   * 多选值：string[]
   */
  multiple?: boolean
  /** 展示格式，默认按 type */
  format?: string
  /** 绑定值格式，默认 YYYY-MM-DD */
  valueFormat?: string
  /** EP range-separator；Ant separator；Naive separator（可用 →） */
  rangeSeparator?: string
  separator?: string
  /**
   * Ant / Naive：范围允许一端留空
   * - true → [true, true]
   * - [start, end] 分别控制起止是否可空
   */
  allowEmpty?: boolean | [boolean, boolean]
  /** EP disabled-date；TD disableDate */
  disabledDate?: (date: Date) => boolean
  disableDate?: (date: Date) => boolean
  /** EP shortcuts；Ant presets */
  shortcuts?: DatePickerShortcut[]
  presets?: DatePickerShortcut[]
  /** Ant showToday；默认 true（date） */
  showToday?: boolean
  showNow?: boolean
  /**
   * Ant showTime；EP/Naive type=datetime
   * true 或对象时可配时间 format
   */
  showTime?: boolean | { format?: string }
  /** 时间列步长（datetime） */
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  defaultValue?: DatePickerValue
  defaultPickerValue?: string | Date | [string, string] | [Date, Date]
  open?: boolean
  defaultOpen?: boolean
  status?: ComponentStatus
  bordered?: boolean
  borderless?: boolean
  block?: boolean
  popupClassName?: string
  popperClass?: string
  overlayClassName?: string
  id?: string
  name?: string
}

export interface DateCell {
  date: Date
  day: number
  inCurrentMonth: boolean
  isToday: boolean
  disabled: boolean
}

export function resolveDatePickerClearable(
  props: Pick<DatePickerBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveDatePickerType(
  props: Pick<DatePickerBaseProps, 'type' | 'mode' | 'picker'>,
): DatePickerType {
  const raw = props.type ?? props.mode ?? props.picker ?? 'date'
  if (raw === 'range') return 'daterange'
  return raw
}

export function resolveDatePickerIsRange(type: DatePickerType): boolean {
  return (
    type === 'daterange' ||
    type === 'datetimerange' ||
    type === 'monthrange' ||
    type === 'yearrange' ||
    type === 'range'
  )
}

/** Ant showTime / EP|Naive datetime */
export function resolveDatePickerShowTime(
  props: Pick<DatePickerBaseProps, 'showTime' | 'type' | 'mode' | 'picker'>,
): boolean {
  const t = resolveDatePickerType(props)
  if (t === 'datetime' || t === 'datetimerange') return true
  return Boolean(props.showTime)
}

export function resolveDatePickerTimeFormat(
  props: Pick<DatePickerBaseProps, 'showTime' | 'format'>,
): string {
  if (typeof props.showTime === 'object' && props.showTime?.format) return props.showTime.format
  if (props.format && /H|h|m|s/.test(props.format)) {
    // 从完整 format 抽时间段不强制；默认时分秒
  }
  return 'HH:mm:ss'
}

/** EP dates/weeks/... 或 Ant multiple */
export function resolveDatePickerMultiple(
  props: Pick<DatePickerBaseProps, 'multiple' | 'type' | 'mode' | 'picker'>,
): boolean {
  if (props.multiple) return true
  const t = resolveDatePickerType(props)
  return (
    t === 'dates' ||
    t === 'weeks' ||
    t === 'months' ||
    t === 'years' ||
    t === 'quarters'
  )
}

/** 归一化为面板粒度 */
export function resolveDatePickerPanelKind(
  props: Pick<DatePickerBaseProps, 'type' | 'mode' | 'picker'>,
): DatePickerPanelKind {
  const t = resolveDatePickerType(props)
  if (t === 'week' || t === 'weeks') return 'week'
  if (t === 'month' || t === 'months' || t === 'monthrange') return 'month'
  if (t === 'year' || t === 'years' || t === 'yearrange') return 'year'
  if (t === 'quarter' || t === 'quarters') return 'quarter'
  return 'date'
}

export function resolveDatePickerFormat(
  props: Pick<DatePickerBaseProps, 'format' | 'valueFormat' | 'type' | 'mode' | 'picker' | 'showTime'>,
): string {
  if (props.format) return props.format
  if (resolveDatePickerShowTime(props)) return 'YYYY-MM-DD HH:mm:ss'
  const kind = resolveDatePickerPanelKind(props)
  if (kind === 'year') return 'YYYY'
  if (kind === 'month') return 'YYYY-MM'
  if (kind === 'week') return 'YYYY-wo周'
  if (kind === 'quarter') return 'YYYY-Qn'
  return 'YYYY-MM-DD'
}

export function resolveDatePickerValueFormat(
  props: Pick<DatePickerBaseProps, 'valueFormat' | 'format' | 'type' | 'mode' | 'picker' | 'showTime'>,
): string {
  if (props.valueFormat) return props.valueFormat
  if (resolveDatePickerShowTime(props)) return 'YYYY-MM-DD HH:mm:ss'
  const kind = resolveDatePickerPanelKind(props)
  if (kind === 'year') return 'YYYY'
  if (kind === 'month') return 'YYYY-MM'
  if (kind === 'week') return 'YYYY-wo周'
  if (kind === 'quarter') return 'YYYY-Qn'
  return 'YYYY-MM-DD'
}

/** 仅在 multiple 模式下使用 */
export function normalizeDatePickerMultipleValue(value: DatePickerValue): string[] {
  if (!Array.isArray(value)) return []
  const list = value as Array<string | null | undefined>
  return list.filter((x): x is string => typeof x === 'string' && x !== '')
}

export function toggleDatePickerMultipleValue(list: string[], token: string): string[] {
  const i = list.indexOf(token)
  if (i >= 0) return list.filter((_, idx) => idx !== i)
  return [...list, token]
}

export function getQuarter(d: Date): number {
  return Math.floor(d.getMonth() / 3) + 1
}

export function dateFromQuarter(year: number, quarter: number): Date {
  return new Date(year, (quarter - 1) * 3, 1)
}

export function resolveDatePickerSeparator(
  props: Pick<DatePickerBaseProps, 'rangeSeparator' | 'separator'>,
): string {
  return props.rangeSeparator ?? props.separator ?? ' ~ '
}

/** Ant allowEmpty / Naive allow-empty → [start可空, end可空] */
export function resolveDatePickerAllowEmpty(
  props: Pick<DatePickerBaseProps, 'allowEmpty'>,
): [boolean, boolean] {
  const v = props.allowEmpty
  if (v == null || v === false) return [false, false]
  if (v === true) return [true, true]
  return [Boolean(v[0]), Boolean(v[1])]
}

export function isDatePickerRangePartEmpty(part: string | null | undefined): boolean {
  return part == null || part === ''
}

export function resolveDatePickerDisabledDate(
  props: Pick<DatePickerBaseProps, 'disabledDate' | 'disableDate'>,
): ((date: Date) => boolean) | undefined {
  return props.disabledDate ?? props.disableDate
}

export function resolveDatePickerShortcuts(
  props: Pick<DatePickerBaseProps, 'shortcuts' | 'presets'>,
): DatePickerShortcut[] {
  return props.shortcuts ?? props.presets ?? []
}

export function resolveDatePickerShowToday(
  props: Pick<
    DatePickerBaseProps,
    'showToday' | 'showNow' | 'type' | 'mode' | 'picker' | 'showTime' | 'multiple'
  >,
): boolean {
  if (props.showToday != null) return props.showToday
  if (props.showNow != null) return props.showNow
  if (resolveDatePickerShowTime(props)) return false
  const kind = resolveDatePickerPanelKind(props)
  const multiple = resolveDatePickerMultiple(props)
  return kind === 'date' && !multiple
}

export function resolveDatePickerBorderless(
  props: Pick<DatePickerBaseProps, 'borderless' | 'bordered'>,
): boolean {
  if (props.borderless != null) return props.borderless
  if (props.bordered != null) return !props.bordered
  return false
}

export function resolveDatePickerPopupClass(
  props: Pick<DatePickerBaseProps, 'popupClassName' | 'popperClass' | 'overlayClassName'>,
): string | undefined {
  return props.popupClassName ?? props.popperClass ?? props.overlayClassName
}

export function resolveDatePickerPlaceholders(
  props: Pick<
    DatePickerBaseProps,
    'placeholder' | 'startPlaceholder' | 'endPlaceholder' | 'rangePlaceholder'
  >,
  locale?: { placeholder?: string; rangePlaceholder?: [string, string] },
): { single: string; start: string; end: string } {
  const range =
    props.rangePlaceholder ??
    (props.startPlaceholder || props.endPlaceholder
      ? ([props.startPlaceholder ?? '', props.endPlaceholder ?? ''] as [string, string])
      : undefined) ??
    locale?.rangePlaceholder ??
    (['开始日期', '结束日期'] as [string, string])
  return {
    single: props.placeholder ?? locale?.placeholder ?? '选择日期',
    start: range[0] || '开始日期',
    end: range[1] || '结束日期',
  }
}

/* ── date helpers ───────────────────────────────── */

export function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n)
}

export function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function isSameMonth(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

export function isSameYear(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear()
}

export function isSameWeek(a: Date, b: Date): boolean {
  return isSameDay(startOfWeek(a, 1), startOfWeek(b, 1))
}

export function isSameQuarter(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && getQuarter(a) === getQuarter(b)
}

export function addMonths(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth() + n, 1)
}

export function addYears(d: Date, n: number): Date {
  return new Date(d.getFullYear() + n, d.getMonth(), 1)
}

export function startOfWeek(d: Date, weekStartsOn = 1): Date {
  const day = d.getDay()
  const diff = (day - weekStartsOn + 7) % 7
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - diff)
}

export function getWeekNumber(d: Date): number {
  const target = startOfDay(d)
  const dayNr = (target.getDay() + 6) % 7
  target.setDate(target.getDate() - dayNr + 3)
  const firstThursday = new Date(target.getFullYear(), 0, 4)
  const diff = target.getTime() - startOfWeek(firstThursday, 1).getTime()
  return 1 + Math.round(diff / 604800000)
}

/** 简易 format：YYYY MM DD HH mm ss wo Qn 周 */
export function formatDate(date: Date, pattern: string): string {
  const y = date.getFullYear()
  const m = pad2(date.getMonth() + 1)
  const d = pad2(date.getDate())
  const hh = pad2(date.getHours())
  const mi = pad2(date.getMinutes())
  const ss = pad2(date.getSeconds())
  const week = getWeekNumber(date)
  const wo = pad2(week)
  const q = getQuarter(date)
  return pattern
    .replace(/YYYY/g, String(y))
    .replace(/MM/g, m)
    .replace(/DD/g, d)
    .replace(/HH/g, hh)
    .replace(/mm/g, mi)
    .replace(/ss/g, ss)
    .replace(/Qn/g, `Q${q}`)
    .replace(/wo/g, String(week))
    .replace(/WW/g, wo)
}

/** 某年某周（ISO）→ 该周周一 */
export function dateFromWeek(year: number, week: number): Date {
  const simple = new Date(year, 0, 1 + (week - 1) * 7)
  const dow = simple.getDay()
  const ISOweekStart = simple
  if (dow <= 4) ISOweekStart.setDate(simple.getDate() - simple.getDay() + 1)
  else ISOweekStart.setDate(simple.getDate() + 8 - simple.getDay())
  return startOfDay(ISOweekStart)
}

/** 解析带时分秒的日期时间 */
export function parseDateTime(input: string | Date | null | undefined): Date | null {
  if (input == null || input === '') return null
  if (input instanceof Date) {
    return Number.isNaN(input.getTime()) ? null : new Date(input.getTime())
  }
  const s = String(input).trim()
  const m =
    /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/.exec(s)
  if (m) {
    const d = new Date(
      Number(m[1]),
      Number(m[2]) - 1,
      Number(m[3]),
      m[4] != null ? Number(m[4]) : 0,
      m[5] != null ? Number(m[5]) : 0,
      m[6] != null ? Number(m[6]) : 0,
    )
    return Number.isNaN(d.getTime()) ? null : d
  }
  return parseDate(s)
}

export function combineDateAndTime(
  date: Date,
  hour: number,
  minute: number,
  second: number,
): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute, second)
}

/** 解析 YYYY / YYYY-MM / YYYY-MM-DD / YYYY-Qn / YYYY-w周（日期部分，时分清零） */
export function parseDate(input: string | Date | null | undefined): Date | null {
  if (input == null || input === '') return null
  if (input instanceof Date) {
    return Number.isNaN(input.getTime()) ? null : startOfDay(input)
  }
  const s = String(input).trim()
  const q = /^(\d{4})-Q([1-4])$/i.exec(s)
  if (q) return dateFromQuarter(Number(q[1]), Number(q[2]))
  const w = /^(\d{4})-(\d{1,2})周?$/.exec(s)
  if (w && !/^\d{4}-\d{1,2}-\d{1,2}/.test(s)) {
    // 避免把 YYYY-MM 误当成周；仅当带「周」或 week 格式明确时
    if (s.includes('周') || Number(w[2]) > 12) {
      return dateFromWeek(Number(w[1]), Number(w[2]))
    }
  }
  if (s.includes('周')) {
    const w2 = /^(\d{4})-(\d{1,2})/.exec(s)
    if (w2) return dateFromWeek(Number(w2[1]), Number(w2[2]))
  }
  const m = /^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?/.exec(s)
  if (!m) return null
  const year = Number(m[1])
  const month = m[2] != null ? Number(m[2]) - 1 : 0
  const day = m[3] != null ? Number(m[3]) : 1
  const d = new Date(year, month, day)
  if (Number.isNaN(d.getTime())) return null
  return startOfDay(d)
}

export function dateToValue(date: Date, valueFormat: string): string {
  return formatDate(date, valueFormat)
}

export function resolveShortcutValue(
  shortcut: DatePickerShortcut,
): Date | [Date, Date] | null {
  const raw = typeof shortcut.value === 'function' ? shortcut.value() : shortcut.value
  if (Array.isArray(raw)) {
    const a = parseDate(raw[0])
    const b = parseDate(raw[1])
    if (!a || !b) return null
    return [a, b]
  }
  return parseDate(raw)
}

export function shortcutLabel(shortcut: DatePickerShortcut): string {
  return shortcut.text ?? shortcut.label ?? ''
}

/** 6×7 月历格子（周一起） */
export function buildMonthCells(
  view: Date,
  options: {
    today?: Date
    disabledDate?: (date: Date) => boolean
    weekStartsOn?: number
  } = {},
): DateCell[] {
  const today = options.today ?? startOfDay(new Date())
  const weekStartsOn = options.weekStartsOn ?? 1
  const year = view.getFullYear()
  const month = view.getMonth()
  const first = new Date(year, month, 1)
  const start = startOfWeek(first, weekStartsOn)
  const cells: DateCell[] = []
  for (let i = 0; i < 42; i++) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    cells.push({
      date,
      day: date.getDate(),
      inCurrentMonth: date.getMonth() === month,
      isToday: isSameDay(date, today),
      disabled: options.disabledDate?.(date) ?? false,
    })
  }
  return cells
}

export function buildYearCells(viewYear: number): number[] {
  const start = Math.floor(viewYear / 10) * 10 - 1
  return Array.from({ length: 12 }, (_, i) => start + i)
}

export const WEEKDAY_LABELS_ZH = ['一', '二', '三', '四', '五', '六', '日']
export const WEEKDAY_LABELS_EN = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
export const MONTH_LABELS_ZH = [
  '一月',
  '二月',
  '三月',
  '四月',
  '五月',
  '六月',
  '七月',
  '八月',
  '九月',
  '十月',
  '十一月',
  '十二月',
]
export const MONTH_LABELS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

export function datePickerClassName(
  props: DatePickerBaseProps & {
    open?: boolean
    status?: ComponentStatus
  } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size)
  const type = resolveDatePickerType(props)
  const isRange = resolveDatePickerIsRange(type)
  const isMultiple = resolveDatePickerMultiple(props)
  const borderless = resolveDatePickerBorderless(props)
  return cx(
    'yp-date-picker',
    `yp-date-picker--${isRange ? 'range' : isMultiple ? 'multiple' : type}`,
    size !== 'md' && `yp-date-picker--${size}`,
    props.disabled && 'yp-date-picker--disabled',
    props.readonly && 'yp-date-picker--readonly',
    props.block && 'yp-date-picker--block',
    isMultiple && 'yp-date-picker--multiple',
    borderless && 'yp-date-picker--borderless',
    props.status && `yp-date-picker--${props.status}`,
    props.open && 'yp-date-picker--open',
    extra,
  )
}

export function datePickerDropdownClassName(open: boolean, extra?: string): string {
  return cx('yp-date-picker-dropdown', 'yp-dropdown__menu', open && 'yp-date-picker-dropdown--open', extra)
}

export function isDateInRange(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false
  const t = startOfDay(date).getTime()
  const a = Math.min(start.getTime(), end.getTime())
  const b = Math.max(start.getTime(), end.getTime())
  return t > a && t < b
}

export function isRangeEdge(date: Date, start: Date | null, end: Date | null): 'start' | 'end' | false {
  if (start && isSameDay(date, start)) return 'start'
  if (end && isSameDay(date, end)) return 'end'
  return false
}
