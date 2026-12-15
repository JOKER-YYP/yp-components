import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'

export type TimePickerRangeValue = [string | null, string | null]
export type TimePickerValue = string | TimePickerRangeValue | null

export interface TimeParts {
  hour: number
  minute: number
  second: number
}

export interface TimePickerBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  disabled?: boolean
  readonly?: boolean
  /** EP / Naive / TD；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  placeholder?: string
  startPlaceholder?: string
  endPlaceholder?: string
  rangePlaceholder?: [string, string]
  /** 展示格式，默认 HH:mm:ss 或按是否含秒 */
  format?: string
  /** 绑定值格式，默认与 format 相同 */
  valueFormat?: string
  /** EP is-range；Ant RangePicker；TD/Naive range */
  isRange?: boolean
  range?: boolean
  rangeSeparator?: string
  separator?: string
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  /** EP disabled-hours；Ant disabledTime.disabledHours */
  disabledHours?: () => number[]
  disabledMinutes?: (hour: number) => number[]
  disabledSeconds?: (hour: number, minute: number) => number[]
  hideDisabledOptions?: boolean
  /** Ant showNow；Naive actions now */
  showNow?: boolean
  /** Ant needConfirm；显示确定按钮 */
  needConfirm?: boolean
  showConfirm?: boolean
  use12Hours?: boolean
  status?: ComponentStatus
  bordered?: boolean
  borderless?: boolean
  block?: boolean
  open?: boolean
  defaultOpen?: boolean
  popupClassName?: string
  popperClass?: string
  overlayClassName?: string
  id?: string
  name?: string
}

export function resolveTimePickerClearable(
  props: Pick<TimePickerBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveTimePickerIsRange(
  props: Pick<TimePickerBaseProps, 'isRange' | 'range'>,
): boolean {
  return Boolean(props.isRange ?? props.range)
}

export function resolveTimePickerFormat(
  props: Pick<TimePickerBaseProps, 'format' | 'valueFormat' | 'use12Hours'>,
): string {
  if (props.format) return props.format
  if (props.use12Hours) return 'hh:mm:ss a'
  return 'HH:mm:ss'
}

export function resolveTimePickerValueFormat(
  props: Pick<TimePickerBaseProps, 'valueFormat' | 'format' | 'use12Hours'>,
): string {
  if (props.valueFormat) return props.valueFormat
  return resolveTimePickerFormat(props)
}

export function resolveTimePickerSeparator(
  props: Pick<TimePickerBaseProps, 'rangeSeparator' | 'separator'>,
): string {
  return props.rangeSeparator ?? props.separator ?? ' ~ '
}

export function resolveTimePickerBorderless(
  props: Pick<TimePickerBaseProps, 'borderless' | 'bordered'>,
): boolean {
  if (props.borderless != null) return props.borderless
  if (props.bordered != null) return !props.bordered
  return false
}

export function resolveTimePickerPopupClass(
  props: Pick<TimePickerBaseProps, 'popupClassName' | 'popperClass' | 'overlayClassName'>,
): string | undefined {
  return props.popupClassName ?? props.popperClass ?? props.overlayClassName
}

export function resolveTimePickerShowNow(
  props: Pick<TimePickerBaseProps, 'showNow'>,
): boolean {
  return props.showNow !== false
}

export function resolveTimePickerNeedConfirm(
  props: Pick<TimePickerBaseProps, 'needConfirm' | 'showConfirm'>,
): boolean {
  // 默认需要确定（对齐常见面板：左侧此刻 + 右侧确定）
  if (props.needConfirm != null) return props.needConfirm
  if (props.showConfirm != null) return props.showConfirm
  return true
}

export function resolveTimePickerPlaceholders(
  props: Pick<
    TimePickerBaseProps,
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
    (['开始时间', '结束时间'] as [string, string])
  return {
    single: props.placeholder ?? locale?.placeholder ?? '选择时间',
    start: range[0] || '开始时间',
    end: range[1] || '结束时间',
  }
}

export function timeFormatHasSeconds(format: string): boolean {
  return /s/i.test(format)
}

export function timeFormatHasMinutes(format: string): boolean {
  return /m/i.test(format)
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n)
}

export function parseTime(input: string | null | undefined): TimeParts | null {
  if (input == null || input === '') return null
  const s = String(input).trim()
  const m = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?\s*(am|pm)?$/i.exec(s)
  if (!m) return null
  let hour = Number(m[1])
  const minute = Number(m[2])
  const second = m[3] != null ? Number(m[3]) : 0
  const ap = m[4]?.toLowerCase()
  if (ap === 'pm' && hour < 12) hour += 12
  if (ap === 'am' && hour === 12) hour = 0
  if (hour > 23 || minute > 59 || second > 59) return null
  return { hour, minute, second }
}

export function formatTime(parts: TimeParts, pattern: string): string {
  const h24 = parts.hour
  const h12 = h24 % 12 || 12
  const ap = h24 >= 12 ? 'pm' : 'am'
  const AP = h24 >= 12 ? 'PM' : 'AM'
  return pattern
    .replace(/HH/g, pad2(h24))
    .replace(/hh/g, pad2(h12))
    .replace(/mm/g, pad2(parts.minute))
    .replace(/ss/g, pad2(parts.second))
    .replace(/\bA\b/g, AP)
    .replace(/\ba\b/g, ap)
}

export function timeToValue(parts: TimeParts, valueFormat: string): string {
  return formatTime(parts, valueFormat)
}

export function nowTimeParts(): TimeParts {
  const d = new Date()
  return { hour: d.getHours(), minute: d.getMinutes(), second: d.getSeconds() }
}

export function buildTimeOptions(
  max: number,
  step = 1,
  disabledList: number[] = [],
  hideDisabled = false,
): Array<{ value: number; disabled: boolean }> {
  const out: Array<{ value: number; disabled: boolean }> = []
  const stepSafe = Math.max(1, step)
  for (let i = 0; i < max; i += stepSafe) {
    const disabled = disabledList.includes(i)
    if (hideDisabled && disabled) continue
    out.push({ value: i, disabled })
  }
  return out
}

export function buildHourOptions(
  props: Pick<TimePickerBaseProps, 'hourStep' | 'disabledHours' | 'hideDisabledOptions' | 'use12Hours'>,
): Array<{ value: number; disabled: boolean; label: string }> {
  const disabled = props.disabledHours?.() ?? []
  const max = props.use12Hours ? 12 : 24
  return buildTimeOptions(max, props.hourStep ?? 1, disabled, props.hideDisabledOptions).map(
    (o) => ({
      ...o,
      label: pad2(o.value),
    }),
  )
}

export function buildMinuteOptions(
  hour: number,
  props: Pick<TimePickerBaseProps, 'minuteStep' | 'disabledMinutes' | 'hideDisabledOptions'>,
): Array<{ value: number; disabled: boolean; label: string }> {
  const disabled = props.disabledMinutes?.(hour) ?? []
  return buildTimeOptions(60, props.minuteStep ?? 1, disabled, props.hideDisabledOptions).map(
    (o) => ({ ...o, label: pad2(o.value) }),
  )
}

export function buildSecondOptions(
  hour: number,
  minute: number,
  props: Pick<TimePickerBaseProps, 'secondStep' | 'disabledSeconds' | 'hideDisabledOptions'>,
): Array<{ value: number; disabled: boolean; label: string }> {
  const disabled = props.disabledSeconds?.(hour, minute) ?? []
  return buildTimeOptions(60, props.secondStep ?? 1, disabled, props.hideDisabledOptions).map(
    (o) => ({ ...o, label: pad2(o.value) }),
  )
}

export function timePickerClassName(
  props: TimePickerBaseProps & { open?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size)
  const isRange = resolveTimePickerIsRange(props)
  const borderless = resolveTimePickerBorderless(props)
  return cx(
    'yp-time-picker',
    isRange && 'yp-time-picker--range',
    size !== 'md' && `yp-time-picker--${size}`,
    props.disabled && 'yp-time-picker--disabled',
    props.readonly && 'yp-time-picker--readonly',
    props.block && 'yp-time-picker--block',
    borderless && 'yp-time-picker--borderless',
    props.status && `yp-time-picker--${props.status}`,
    props.open && 'yp-time-picker--open',
    extra,
  )
}

export function timePickerDropdownClassName(open: boolean, extra?: string): string {
  return cx('yp-time-picker-dropdown', 'yp-dropdown__menu', open && 'yp-time-picker-dropdown--open', extra)
}
