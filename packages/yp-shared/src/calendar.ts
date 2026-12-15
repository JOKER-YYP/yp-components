import { cx } from './common'

/**
 * Calendar 能力并集（视觉主对齐 TDesign）
 * - TD：mode(month|year) / theme(full|card) / firstDayOfWeek / fillWithZero /
 *       controllerConfig / year·month / range / multiple / week / cell·cellAppend /
 *       isShowWeekendDefault / value / cellClick…
 * - Ant：mode / fullscreen / value / disabledDate / validRange / headerRender /
 *        cellRender / onSelect·onPanelChange·onChange / showWeek
 * - EP：v-model / range / date-cell / header / controller-type
 * - Naive：value(timestamp) / default-value / is-date-disabled / on-panel-change /
 *          default·header slot
 */

export type CalendarMode = 'month' | 'year'
export type CalendarTheme = 'full' | 'card'
/** 0=周日 … 6=周六；TD 亦支持 1–7（1=周一…7=周日） */
export type CalendarWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7

export type CalendarValue = Date | string | number | null

export interface CalendarControllerConfig {
  visible?: boolean
  disabled?: boolean
  /** 显示「今天」按钮，默认 true */
  current?: boolean | { visible?: boolean }
  mode?: boolean | { visible?: boolean }
  year?: boolean | { visible?: boolean }
  month?: boolean | { visible?: boolean }
  weekend?: boolean | { visible?: boolean }
}

export interface CalendarCell {
  date: Date
  /** -1 上月 / 0 当月 / 1 下月；年视图恒为 0 */
  belongTo: -1 | 0 | 1
  day: number
  formattedDate: string
  isCurrent: boolean
  isToday: boolean
  isSelected: boolean
  isDisabled: boolean
  weekOrder: number
  /** EP date-cell type */
  type: 'prev-month' | 'current-month' | 'next-month' | 'current-year'
}

export interface CalendarBaseProps {
  value?: CalendarValue | CalendarValue[]
  modelValue?: CalendarValue | CalendarValue[]
  defaultValue?: CalendarValue
  mode?: CalendarMode
  /** TD theme；Ant fullscreen=true → full */
  theme?: CalendarTheme
  fullscreen?: boolean
  firstDayOfWeek?: CalendarWeekStart
  fillWithZero?: boolean
  /** TD isShowWeekendDefault；false 时隐藏六日列（仅月视图） */
  isShowWeekendDefault?: boolean
  showWeekend?: boolean
  /** Ant showWeek */
  showWeek?: boolean
  /** false 隐藏控制器；true/对象显示 */
  controllerConfig?: boolean | CalendarControllerConfig
  /** EP controller-type */
  controllerType?: 'button' | 'select'
  year?: number | string
  month?: number | string
  /** TD range / Ant validRange / EP range */
  range?: [CalendarValue, CalendarValue]
  validRange?: [CalendarValue, CalendarValue]
  multiple?: boolean
  /** 自定义星期文案，长度 7，从周日开始 */
  week?: string[]
  format?: string
  disabledDate?: (date: Date) => boolean
  /** Naive */
  isDateDisabled?: (timestamp: number) => boolean | undefined
  /** 自动标注农历（本地计算） */
  showLunar?: boolean
  /** 自动标注节假日与二十四节气（本地计算：公历/农历节日优先，其次节气） */
  showHoliday?: boolean
}

export function parseCalendarDate(value?: CalendarValue): Date | null {
  if (value == null || value === '') return null
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : new Date(value.getTime())
  }
  if (typeof value === 'number') {
    const d = new Date(value)
    return Number.isNaN(d.getTime()) ? null : d
  }
  const s = String(value).trim()
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
    const [y, m, d] = s.slice(0, 10).split('-').map(Number)
    return new Date(y, m - 1, d)
  }
  const d = new Date(s)
  return Number.isNaN(d.getTime()) ? null : d
}

export function toCalendarDateList(
  value?: CalendarValue | CalendarValue[],
): Date[] {
  if (value == null) return []
  const arr = Array.isArray(value) ? value : [value]
  return arr
    .map((v) => parseCalendarDate(v))
    .filter((d): d is Date => d != null)
}

export function sameCalendarDay(a?: Date | null, b?: Date | null): boolean {
  if (!a || !b) return false
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function sameCalendarMonth(a?: Date | null, b?: Date | null): boolean {
  if (!a || !b) return false
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

export function formatCalendarDate(
  date: Date,
  format = 'YYYY-MM-DD',
  fillWithZero = true,
): string {
  const y = date.getFullYear()
  const m = date.getMonth() + 1
  const d = date.getDate()
  const pad = (n: number) =>
    fillWithZero ? String(n).padStart(2, '0') : String(n)
  return format
    .replace(/YYYY/g, String(y))
    .replace(/MM/g, pad(m))
    .replace(/DD/g, pad(d))
    .replace(/M/g, String(m))
    .replace(/D/g, String(d))
}

/** 归一化周起始：返回 0–6（0=周日） */
export function resolveFirstDayOfWeek(
  firstDayOfWeek?: CalendarWeekStart,
): number {
  if (firstDayOfWeek == null) return 1 // TD 默认周一
  if (firstDayOfWeek === 7) return 0
  if (firstDayOfWeek >= 0 && firstDayOfWeek <= 6) return firstDayOfWeek
  return 1
}

export function resolveCalendarTheme(
  props: Pick<CalendarBaseProps, 'theme' | 'fullscreen'>,
): CalendarTheme {
  if (props.theme === 'card' || props.theme === 'full') return props.theme
  if (props.fullscreen === false) return 'card'
  return 'full'
}

export function resolveShowController(
  config?: boolean | CalendarControllerConfig,
): boolean {
  if (config === false) return false
  if (config == null || config === true) return true
  return config.visible !== false
}

export function resolveControllerPart(
  config: boolean | CalendarControllerConfig | undefined,
  key: keyof Omit<CalendarControllerConfig, 'visible' | 'disabled'>,
  defaultVisible = true,
): boolean {
  if (config === false) return false
  if (config == null || config === true) return defaultVisible
  const part = config[key]
  if (part === false) return false
  if (part === true || part == null) return defaultVisible
  return part.visible !== false
}

export function resolveCalendarDisabled(
  date: Date,
  props: Pick<
    CalendarBaseProps,
    'disabledDate' | 'isDateDisabled' | 'range' | 'validRange'
  >,
): boolean {
  if (props.disabledDate?.(date)) return true
  if (props.isDateDisabled?.(date.getTime())) return true
  const range = props.validRange ?? props.range
  if (range && range.length === 2) {
    const start = parseCalendarDate(range[0])
    const end = parseCalendarDate(range[1])
    if (start && date < calendarStartOfDay(start)) return true
    if (end && date > calendarEndOfDay(end)) return true
  }
  return false
}

function calendarStartOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

function calendarEndOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999)
}

const DEFAULT_WEEK_CN = ['日', '一', '二', '三', '四', '五', '六']

export function resolveWeekLabels(
  week?: string[],
  firstDayOfWeek?: CalendarWeekStart,
): string[] {
  const base =
    week && week.length === 7 ? week.slice() : DEFAULT_WEEK_CN.slice()
  const start = resolveFirstDayOfWeek(firstDayOfWeek)
  if (start === 0) return base
  return base.slice(start).concat(base.slice(0, start))
}

export interface CalendarWeekHead {
  label: string
  /** 对应公历星期：0=日 … 6=六 */
  weekDay: number
  weekend: boolean
}

/** 带周末标记的表头（顺序已按 firstDayOfWeek 旋转） */
export function resolveWeekHeads(
  week?: string[],
  firstDayOfWeek?: CalendarWeekStart,
): CalendarWeekHead[] {
  const labels = resolveWeekLabels(week, firstDayOfWeek)
  const start = resolveFirstDayOfWeek(firstDayOfWeek)
  return labels.map((label, i) => {
    const weekDay = (start + i) % 7
    return {
      label,
      weekDay,
      weekend: weekDay === 0 || weekDay === 6,
    }
  })
}

export function isWeekendDate(date: Date): boolean {
  const day = date.getDay()
  return day === 0 || day === 6
}

/**
 * 构建月视图矩阵（含上下月填充）
 */
export function buildCalendarMonthCells(
  year: number,
  month: number, // 0-11
  options: {
    firstDayOfWeek?: CalendarWeekStart
    fillWithZero?: boolean
    format?: string
    selected?: Date[]
    showWeekend?: boolean
    disabledDate?: CalendarBaseProps['disabledDate']
    isDateDisabled?: CalendarBaseProps['isDateDisabled']
    range?: CalendarBaseProps['range']
    validRange?: CalendarBaseProps['validRange']
  } = {},
): CalendarCell[] {
  const startWeek = resolveFirstDayOfWeek(options.firstDayOfWeek)
  const fillWithZero = options.fillWithZero !== false
  const format = options.format ?? 'YYYY-MM-DD'
  const selected = options.selected ?? []
  const today = calendarStartOfDay(new Date())

  const first = new Date(year, month, 1)
  const firstWeekday = first.getDay()
  const lead = (firstWeekday - startWeek + 7) % 7
  const start = new Date(year, month, 1 - lead)

  const cells: CalendarCell[] = []
  for (let i = 0; i < 42; i++) {
    const date = new Date(
      start.getFullYear(),
      start.getMonth(),
      start.getDate() + i,
    )
    const belong: -1 | 0 | 1 =
      date.getFullYear() === year && date.getMonth() === month
        ? 0
        : date < first
          ? -1
          : 1

    const weekOrder = Math.floor(i / 7) + 1
    const isSelected = selected.some((s) => sameCalendarDay(s, date))
    cells.push({
      date,
      belongTo: belong,
      day: ((date.getDay() + 6) % 7) + 1, // 1=周一…7=周日
      formattedDate: formatCalendarDate(date, format, fillWithZero),
      isCurrent: isSelected,
      isToday: sameCalendarDay(date, today),
      isSelected,
      isDisabled: resolveCalendarDisabled(date, options),
      weekOrder,
      type:
        belong === 0
          ? 'current-month'
          : belong === -1
            ? 'prev-month'
            : 'next-month',
    })
  }

  // 去掉整行都是上/下月的周，避免「多出一行下个月」
  let weeks: CalendarCell[][] = []
  for (let w = 0; w < 6; w++) {
    weeks.push(cells.slice(w * 7, w * 7 + 7))
  }
  while (
    weeks.length > 1 &&
    weeks[weeks.length - 1].every((c) => c.belongTo === 1)
  ) {
    weeks.pop()
  }
  while (weeks.length > 1 && weeks[0].every((c) => c.belongTo === -1)) {
    weeks.shift()
  }

  let trimmed = weeks.flat()
  // 重算 weekOrder
  trimmed = trimmed.map((c, i) => ({
    ...c,
    weekOrder: Math.floor(i / 7) + 1,
  }))

  if (options.showWeekend === false) {
    return trimmed.filter((c) => !isWeekendDate(c.date))
  }
  return trimmed
}

/** 兼容旧 API：仍返回 Date|null 周矩阵（不填上下月） */
export function calendarMonthMatrix(
  year: number,
  month: number,
  firstDayOfWeek?: CalendarWeekStart,
): Array<Array<Date | null>> {
  const cells = buildCalendarMonthCells(year, month, { firstDayOfWeek })
  const weekCount = Math.ceil(cells.length / 7)
  const weeks: Array<Array<Date | null>> = []
  for (let w = 0; w < weekCount; w++) {
    const row: Array<Date | null> = []
    for (let d = 0; d < 7; d++) {
      const cell = cells[w * 7 + d]
      if (!cell) continue
      row.push(cell.belongTo === 0 ? cell.date : null)
    }
    if (row.some((x) => x != null)) weeks.push(row)
  }
  return weeks
}

export function buildCalendarYearCells(
  year: number,
  options: {
    selected?: Date[]
    disabledDate?: CalendarBaseProps['disabledDate']
    isDateDisabled?: CalendarBaseProps['isDateDisabled']
    range?: CalendarBaseProps['range']
    validRange?: CalendarBaseProps['validRange']
  } = {},
): CalendarCell[] {
  const selected = options.selected ?? []
  const today = new Date()
  return Array.from({ length: 12 }, (_, month) => {
    const date = new Date(year, month, 1)
    const isSelected = selected.some((s) => sameCalendarMonth(s, date))
    return {
      date,
      belongTo: 0 as const,
      day: 1,
      formattedDate: `${year}-${String(month + 1).padStart(2, '0')}`,
      isCurrent: isSelected,
      isToday:
        today.getFullYear() === year && today.getMonth() === month,
      isSelected,
      isDisabled: resolveCalendarDisabled(date, options),
      weekOrder: 0,
      type: 'current-year' as const,
    }
  })
}

export function shiftCalendarMonth(base: Date, delta: number): Date {
  return new Date(base.getFullYear(), base.getMonth() + delta, 1)
}

export function shiftCalendarYear(base: Date, delta: number): Date {
  return new Date(base.getFullYear() + delta, base.getMonth(), 1)
}

export function calendarClassName(
  props?: Partial<CalendarBaseProps> & {
    mode?: CalendarMode
    theme?: CalendarTheme
    showMeta?: boolean
  },
  extra?: string,
): string {
  const theme = resolveCalendarTheme(props ?? {})
  const mode = props?.mode ?? 'month'
  const showMeta =
    props?.showMeta === true ||
    props?.showLunar === true ||
    props?.showHoliday === true
  return cx(
    'yp-calendar',
    `yp-calendar--${theme}`,
    `yp-calendar--${mode}`,
    props?.showWeek && 'yp-calendar--show-week',
    showMeta && 'yp-calendar--meta',
    extra,
  )
}

export function calendarCellClassName(
  cell: Pick<
    CalendarCell,
    'belongTo' | 'isSelected' | 'isToday' | 'isDisabled' | 'type' | 'date'
  >,
  extra?: string,
): string {
  const weekend =
    cell.date != null && isWeekendDate(cell.date)
      ? 'yp-calendar__cell--weekend'
      : undefined
  return cx(
    'yp-calendar__cell',
    cell.belongTo !== 0 && 'yp-calendar__cell--muted',
    cell.type === 'prev-month' && 'yp-calendar__cell--prev',
    cell.type === 'next-month' && 'yp-calendar__cell--next',
    cell.isToday && 'yp-calendar__cell--today',
    cell.isSelected && 'yp-calendar__cell--selected',
    cell.isDisabled && 'yp-calendar__cell--disabled',
    weekend,
    extra,
  )
}
