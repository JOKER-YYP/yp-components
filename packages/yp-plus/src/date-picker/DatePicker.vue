<template>
  <div
    ref="rootRef"
    :id="id"
    :class="wrapperClass"
    @keydown.escape.prevent="close"
  >
    <div
      class="yp-date-picker__selector"
      role="combobox"
      :aria-expanded="open"
      :aria-disabled="mergedDisabled || undefined"
      :tabindex="mergedDisabled || mergedReadonly ? -1 : 0"
      @mousedown="onSelectorMouseDown"
      @click="onSelectorClick"
      @focus="onFocus"
      @blur="onBlur"
    >
      <template v-if="isMultiple">
        <div class="yp-date-picker__selection yp-date-picker__selection--multiple">
          <span v-for="tag in multipleTags" :key="tag" class="yp-input-tag__tag">
            {{ tag }}
            <button
              v-if="!mergedDisabled && !mergedReadonly"
              type="button"
              class="yp-input-tag__tag-close"
              aria-label="移除"
              @click.stop="removeMultipleTag(tag)"
              @mousedown.stop
            >×</button>
          </span>
          <span v-if="!multipleTags.length" class="yp-date-picker__placeholder">{{ placeholders.single }}</span>
        </div>
      </template>
      <template v-else-if="isRange">
        <span v-if="displayStart" class="yp-date-picker__value">{{ displayStart }}</span>
        <span v-else class="yp-date-picker__placeholder">{{ placeholders.start }}</span>
        <span class="yp-date-picker__separator">{{ separator }}</span>
        <span v-if="displayEnd" class="yp-date-picker__value">{{ displayEnd }}</span>
        <span v-else class="yp-date-picker__placeholder">{{ placeholders.end }}</span>
      </template>
      <template v-else>
        <span v-if="displaySingle" class="yp-date-picker__value">{{ displaySingle }}</span>
        <span v-else class="yp-date-picker__placeholder">{{ placeholders.single }}</span>
      </template>

      <button
        v-if="showClear"
        type="button"
        class="yp-date-picker__clear"
        aria-label="Clear"
        @click.stop="onClear"
        @mousedown.stop
      >
        ×
      </button>
      <span v-else class="yp-date-picker__suffix" aria-hidden="true" />
    </div>

    <Teleport to="body">
      <div
        v-show="open"
        ref="dropdownRef"
        :class="[dropdownClass, 'yp-date-picker-dropdown--portal', showTimePanel && 'yp-date-picker-dropdown--datetime']"
        :style="dropdownStyle"
      >
        <div class="yp-date-picker-dropdown__body">
          <div
            v-for="(panel, pIdx) in panels"
            :key="pIdx"
            class="yp-date-picker-panel"
          >
            <div class="yp-date-picker-panel__header">
              <button type="button" class="yp-date-picker-panel__nav" @mousedown.prevent @click="shiftPanel(pIdx, -yearStep)">«</button>
              <button
                v-if="panelViewMode === 'date' || panelViewMode === 'week'"
                type="button"
                class="yp-date-picker-panel__nav"
                @mousedown.prevent
                @click="shiftPanel(pIdx, -1, 'month')"
              >‹</button>
              <button type="button" class="yp-date-picker-panel__title" @mousedown.prevent @click="onTitleClick(pIdx)">
                {{ panelTitle(panel) }}
              </button>
              <button
                v-if="panelViewMode === 'date' || panelViewMode === 'week'"
                type="button"
                class="yp-date-picker-panel__nav"
                @mousedown.prevent
                @click="shiftPanel(pIdx, 1, 'month')"
              >›</button>
              <button type="button" class="yp-date-picker-panel__nav" @mousedown.prevent @click="shiftPanel(pIdx, yearStep)">»</button>
            </div>

            <!-- date / week -->
            <template v-if="panelViewMode === 'date' || panelViewMode === 'week'">
              <div class="yp-date-picker-panel__weekdays">
                <span v-for="w in weekdays" :key="w" class="yp-date-picker-panel__weekday">{{ w }}</span>
              </div>
              <div class="yp-date-picker-panel__days">
                <button
                  v-for="(cell, cIdx) in monthCells(panel)"
                  :key="cIdx"
                  type="button"
                  :class="dayCellClass(cell)"
                  :disabled="cell.disabled"
                  @mousedown.prevent
                  @click="onPickDay(cell)"
                  @mouseenter="onHoverDay(cell)"
                >
                  {{ cell.day }}
                </button>
              </div>
            </template>

            <!-- month -->
            <div v-else-if="panelViewMode === 'month'" class="yp-date-picker-panel__months">
              <button
                v-for="(mLabel, mIdx) in monthLabels"
                :key="mIdx"
                type="button"
                :class="monthCellClass(panel, mIdx)"
                @mousedown.prevent
                @click="onPickMonth(panel, mIdx)"
              >
                {{ mLabel }}
              </button>
            </div>

            <!-- quarter -->
            <div v-else-if="panelViewMode === 'quarter'" class="yp-date-picker-panel__quarters">
              <button
                v-for="q in 4"
                :key="q"
                type="button"
                :class="quarterCellClass(panel, q)"
                @mousedown.prevent
                @click="onPickQuarter(panel, q)"
              >
                Q{{ q }}
              </button>
            </div>

            <!-- year -->
            <div v-else class="yp-date-picker-panel__years">
              <button
                v-for="y in yearCells(panel)"
                :key="y"
                type="button"
                :class="yearCellClass(panel, y)"
                @mousedown.prevent
                @click="onPickYear(panel, y)"
              >
                {{ y }}
              </button>
            </div>
          </div>

          <!-- datetime 右侧时间列 -->
          <div v-if="showTimePanel" class="yp-date-picker-dropdown__time">
            <div class="yp-date-picker-dropdown__time-header">{{ timeHeaderText }}</div>
            <div class="yp-time-picker-panel__columns">
              <div class="yp-time-picker-panel__column">
                <button
                  v-for="opt in hourOptions"
                  :key="'h' + opt.value"
                  type="button"
                  :class="[
                    'yp-time-picker-panel__cell',
                    draftTime.hour === opt.value && 'yp-time-picker-panel__cell--selected',
                  ]"
                  @mousedown.prevent
                  @click="draftTime.hour = opt.value"
                >{{ opt.label }}</button>
              </div>
              <div class="yp-time-picker-panel__column">
                <button
                  v-for="opt in minuteOptions"
                  :key="'m' + opt.value"
                  type="button"
                  :class="[
                    'yp-time-picker-panel__cell',
                    draftTime.minute === opt.value && 'yp-time-picker-panel__cell--selected',
                  ]"
                  @mousedown.prevent
                  @click="draftTime.minute = opt.value"
                >{{ opt.label }}</button>
              </div>
              <div v-if="timeHasSeconds" class="yp-time-picker-panel__column">
                <button
                  v-for="opt in secondOptions"
                  :key="'s' + opt.value"
                  type="button"
                  :class="[
                    'yp-time-picker-panel__cell',
                    draftTime.second === opt.value && 'yp-time-picker-panel__cell--selected',
                  ]"
                  @mousedown.prevent
                  @click="draftTime.second = opt.value"
                >{{ opt.label }}</button>
              </div>
            </div>
          </div>
        </div>

        <div
          v-if="shortcutList.length || showTodayBtn || showTimePanel"
          class="yp-date-picker-dropdown__footer"
          :class="{
            'yp-date-picker-dropdown__footer--with-shortcuts': shortcutList.length,
            'yp-date-picker-dropdown__footer--confirm': showTimePanel,
          }"
        >
          <div v-if="shortcutList.length" class="yp-date-picker-dropdown__shortcuts">
            <button
              v-for="(s, i) in shortcutList"
              :key="i"
              type="button"
              class="yp-date-picker-dropdown__shortcut"
              @mousedown.prevent
              @click="onShortcut(s)"
            >
              {{ shortcutLabel(s) }}
            </button>
          </div>
          <button
            v-if="showTodayBtn"
            type="button"
            class="yp-date-picker-dropdown__today"
            @mousedown.prevent
            @click="onToday"
          >
            {{ todayText }}
          </button>
          <button
            v-if="showTimePanel"
            type="button"
            class="yp-date-picker-dropdown__now"
            @mousedown.prevent
            @click="onNowDateTime"
          >
            {{ nowText }}
          </button>
          <span v-if="showTimePanel" class="yp-date-picker-dropdown__footer-spacer" />
          <button
            v-if="showTimePanel"
            type="button"
            class="yp-date-picker-dropdown__confirm"
            @mousedown.prevent
            @click="onConfirmDateTime"
          >
            {{ confirmText }}
          </button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import {
  addMonths,
  addYears,
  buildHourOptions,
  buildMinuteOptions,
  buildMonthCells,
  buildSecondOptions,
  buildYearCells,
  combineDateAndTime,
  datePickerClassName,
  datePickerDropdownClassName,
  dateFromQuarter,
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
  type DatePickerShortcut,
  type DatePickerValue,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'
import { useConfig } from '../config-provider/useConfig'
import { useClickOutside } from '../utils/useClickOutside'

defineOptions({ name: 'YpDatePicker' })

const props = withDefaults(
  defineProps<
    DatePickerBaseProps & {
      modelValue?: DatePickerValue
    }
  >(),
  {
    clearable: false,
    showToday: undefined,
    showNow: undefined,
    showTime: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: DatePickerValue]
  change: [value: DatePickerValue]
  clear: []
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
  'visible-change': [visible: boolean]
  visibleChange: [visible: boolean]
  'update:open': [visible: boolean]
}>()

const form = useFormContext()
const formItem = useFormItemContext()
const config = useConfig()

const rootRef = ref<HTMLElement | null>(null)
const dropdownRef = ref<HTMLElement | null>(null)
const open = ref(false)
const panelPos = ref({ top: 0, left: 0 })
const viewDates = ref<[Date, Date]>([startOfDay(new Date()), addMonths(startOfDay(new Date()), 1)])
/** 面板内钻取 */
const innerMode = ref<'date' | 'week' | 'month' | 'year' | 'quarter' | null>(null)
const rangeHover = ref<Date | null>(null)
const rangePicking = ref<Date | null>(null)
/** datetime 草稿：已选日期 + 时分秒 */
const draftSelectedDate = ref<Date | null>(null)
const draftTime = ref({ hour: 0, minute: 0, second: 0 })

const mergedSize = computed(() =>
  resolveConfigSize({
    size: (props.size ??
      formItem?.size.value ??
      form?.size.value ??
      config.value.size) as DatePickerBaseProps['size'],
  }),
)
const mergedDisabled = computed(() =>
  Boolean(
    props.disabled || form?.disabled.value || config.value.componentDisabled,
  ),
)
const mergedReadonly = computed(() => Boolean(props.readonly || form?.readonly.value))

const pickerType = computed(() => resolveDatePickerType(props))
const panelKind = computed(() => resolveDatePickerPanelKind(props))
const isRange = computed(() => resolveDatePickerIsRange(pickerType.value))
const isMultiple = computed(() => resolveDatePickerMultiple(props))
const showTimePanel = computed(() => resolveDatePickerShowTime(props) && !isMultiple.value)
const displayFormat = computed(() => resolveDatePickerFormat(props))
const valueFormat = computed(() => resolveDatePickerValueFormat(props))
const timeFormat = computed(() => resolveDatePickerTimeFormat(props))
const timeHasSeconds = computed(() => timeFormatHasSeconds(timeFormat.value))
const separator = computed(() => resolveDatePickerSeparator(props))
const isClearable = computed(() => resolveDatePickerClearable(props))
const allowEmptyPair = computed(() => resolveDatePickerAllowEmpty(props))
const disabledDateFn = computed(() => resolveDatePickerDisabledDate(props))
const shortcutList = computed(() => resolveDatePickerShortcuts(props))
const showTodayBtn = computed(
  () => resolveDatePickerShowToday(props) && !isRange.value && !isMultiple.value && !showTimePanel.value,
)

const localeDp = computed(() => resolveLocale(config.value.locale).DatePicker)
const placeholders = computed(() => resolveDatePickerPlaceholders(props, localeDp.value))
const weekdays = computed(() => localeDp.value?.weekdays ?? WEEKDAY_LABELS_ZH)
const monthLabels = computed(() => localeDp.value?.months ?? MONTH_LABELS_ZH)
const todayText = computed(() => localeDp.value?.today ?? '今天')
const nowText = computed(() => localeDp.value?.now ?? '此刻')
const confirmText = computed(() => localeDp.value?.confirm ?? '确定')

const hourOptions = computed(() =>
  buildHourOptions({ hourStep: props.hourStep ?? 1 }),
)
const minuteOptions = computed(() =>
  buildMinuteOptions(draftTime.value.hour, { minuteStep: props.minuteStep ?? 1 }),
)
const secondOptions = computed(() =>
  buildSecondOptions(draftTime.value.hour, draftTime.value.minute, {
    secondStep: props.secondStep ?? 1,
  }),
)
const timeHeaderText = computed(() => {
  const { hour, minute, second } = draftTime.value
  const h = String(hour).padStart(2, '0')
  const m = String(minute).padStart(2, '0')
  const s = String(second).padStart(2, '0')
  return timeHasSeconds.value ? `${h}:${m}:${s}` : `${h}:${m}`
})

const panelViewMode = computed<'date' | 'week' | 'month' | 'year' | 'quarter'>(() => {
  if (innerMode.value) return innerMode.value
  return panelKind.value
})

const yearStep = computed(() => (panelViewMode.value === 'year' ? 10 : 1))

const panels = computed(() => {
  if (isRange.value) return [viewDates.value[0], viewDates.value[1]]
  return [viewDates.value[0]]
})

const singleDate = computed(() => {
  if (isRange.value || isMultiple.value) return null
  const raw = typeof props.modelValue === 'string' ? props.modelValue : null
  return showTimePanel.value ? parseDateTime(raw) : parseDate(raw)
})

/** 日历高亮：datetime 用草稿日期 */
const highlightDate = computed(() => {
  if (showTimePanel.value && draftSelectedDate.value) return draftSelectedDate.value
  return singleDate.value
})

const multipleTags = computed(() =>
  isMultiple.value ? normalizeDatePickerMultipleValue(props.modelValue ?? null) : [],
)

const multipleDates = computed(() =>
  multipleTags.value.map((t) => parseDate(t)).filter((d): d is Date => !!d),
)

const rangeRaw = computed((): [string | null, string | null] => {
  if (!isRange.value) return [null, null]
  const v = props.modelValue
  if (!Array.isArray(v)) return [null, null]
  return [v[0] ?? null, v[1] ?? null]
})

const rangeDates = computed((): [Date | null, Date | null] => {
  return [parseDate(rangeRaw.value[0]), parseDate(rangeRaw.value[1])]
})

const displaySingle = computed(() => {
  const d = singleDate.value
  return d ? formatDate(d, displayFormat.value) : ''
})

const displayStart = computed(() => {
  const d = rangeDates.value[0]
  return d ? formatDate(d, displayFormat.value) : ''
})

const displayEnd = computed(() => {
  const d = rangeDates.value[1]
  return d ? formatDate(d, displayFormat.value) : ''
})

const showClear = computed(() => {
  if (!isClearable.value || mergedDisabled.value || mergedReadonly.value) return false
  if (isMultiple.value) return multipleTags.value.length > 0
  if (isRange.value) {
    return !isDatePickerRangePartEmpty(rangeRaw.value[0]) || !isDatePickerRangePartEmpty(rangeRaw.value[1])
  }
  return !!displaySingle.value
})

const wrapperClass = computed(() =>
  datePickerClassName({
    ...props,
    size: mergedSize.value,
    disabled: mergedDisabled.value,
    readonly: mergedReadonly.value,
    open: open.value,
    multiple: isMultiple.value,
  }),
)

const dropdownClass = computed(() =>
  datePickerDropdownClassName(open.value, resolveDatePickerPopupClass(props)),
)

const dropdownStyle = computed(() => ({
  position: 'fixed' as const,
  top: `${panelPos.value.top}px`,
  left: `${panelPos.value.left}px`,
  zIndex: '3100',
}))

function panelTitle(panel: Date): string {
  const y = panel.getFullYear()
  const m = panel.getMonth() + 1
  if (panelViewMode.value === 'year') {
    const start = Math.floor(y / 10) * 10
    return `${start} - ${start + 9}`
  }
  if (panelViewMode.value === 'month' || panelViewMode.value === 'quarter') return `${y}`
  return `${y}年${m}月`
}

function tokenFromDate(date: Date): string {
  let d = date
  if (panelKind.value === 'week') d = startOfWeek(date, 1)
  if (panelKind.value === 'quarter') d = dateFromQuarter(date.getFullYear(), Math.floor(date.getMonth() / 3) + 1)
  if (panelKind.value === 'month') d = new Date(date.getFullYear(), date.getMonth(), 1)
  if (panelKind.value === 'year') d = new Date(date.getFullYear(), 0, 1)
  return dateToValue(d, valueFormat.value)
}

function isMultipleSelected(date: Date): boolean {
  return multipleDates.value.some((d) => {
    if (panelKind.value === 'week') return isSameWeek(d, date)
    if (panelKind.value === 'quarter') return isSameQuarter(d, date)
    if (panelKind.value === 'month') return isSameMonth(d, date)
    if (panelKind.value === 'year') return isSameYear(d, date)
    return isSameDay(d, date)
  })
}

function toggleMultiple(date: Date) {
  if (disabledDateFn.value?.(date)) return
  const token = tokenFromDate(date)
  emitValue(toggleDatePickerMultipleValue(multipleTags.value, token))
}

function removeMultipleTag(tag: string) {
  emitValue(multipleTags.value.filter((t) => t !== tag))
}

function monthCells(panel: Date) {
  return buildMonthCells(panel, { disabledDate: disabledDateFn.value })
}

function yearCells(panel: Date) {
  return buildYearCells(panel.getFullYear())
}

function dayCellClass(cell: DateCell) {
  const [rs, re] = rangeDates.value
  const hoverEnd = rangePicking.value && rangeHover.value ? rangeHover.value : re
  const hoverStart = rangePicking.value ?? rs
  const edge = isRangeEdge(cell.date, hoverStart, hoverEnd)
  const selected = isMultiple.value
    ? isMultipleSelected(cell.date)
    : (!isRange.value && highlightDate.value && isSameDay(cell.date, highlightDate.value)) || !!edge
  return [
    'yp-date-picker-panel__cell',
    'yp-date-picker-panel__day',
    !cell.inCurrentMonth && 'yp-date-picker-panel__cell--other',
    cell.isToday && 'yp-date-picker-panel__cell--today',
    cell.disabled && 'yp-date-picker-panel__cell--disabled',
    selected && 'yp-date-picker-panel__cell--selected',
    edge === 'start' && 'yp-date-picker-panel__cell--range-start',
    edge === 'end' && 'yp-date-picker-panel__cell--range-end',
    !isMultiple.value && isDateInRange(cell.date, hoverStart, hoverEnd) && 'yp-date-picker-panel__cell--in-range',
  ]
}

function monthCellClass(panel: Date, monthIdx: number) {
  const d = new Date(panel.getFullYear(), monthIdx, 1)
  const selected = isMultiple.value
    ? isMultipleSelected(d)
    : (!isRange.value && singleDate.value && isSameMonth(d, singleDate.value)) ||
      (isRange.value &&
        ((rangeDates.value[0] && isSameMonth(d, rangeDates.value[0])) ||
          (rangeDates.value[1] && isSameMonth(d, rangeDates.value[1]))))
  return [
    'yp-date-picker-panel__cell',
    'yp-date-picker-panel__month',
    selected && 'yp-date-picker-panel__cell--selected',
  ]
}

function yearCellClass(panel: Date, year: number) {
  const decadeStart = Math.floor(panel.getFullYear() / 10) * 10
  const other = year < decadeStart || year > decadeStart + 9
  const d = new Date(year, 0, 1)
  const selected = isMultiple.value
    ? isMultipleSelected(d)
    : (!isRange.value && singleDate.value && isSameYear(d, singleDate.value)) ||
      (isRange.value &&
        ((rangeDates.value[0] && isSameYear(d, rangeDates.value[0])) ||
          (rangeDates.value[1] && isSameYear(d, rangeDates.value[1]))))
  return [
    'yp-date-picker-panel__cell',
    'yp-date-picker-panel__year',
    other && 'yp-date-picker-panel__cell--other',
    selected && 'yp-date-picker-panel__cell--selected',
  ]
}

function quarterCellClass(panel: Date, quarter: number) {
  const d = dateFromQuarter(panel.getFullYear(), quarter)
  const selected = isMultiple.value
    ? isMultipleSelected(d)
    : !!(singleDate.value && isSameQuarter(d, singleDate.value))
  return [
    'yp-date-picker-panel__cell',
    'yp-date-picker-panel__quarter',
    selected && 'yp-date-picker-panel__cell--selected',
  ]
}

function emitValue(v: DatePickerValue) {
  emit('update:modelValue', v)
  emit('change', v)
}

function syncDateTimeDraft() {
  const base = singleDate.value ?? startOfDay(new Date())
  draftSelectedDate.value = startOfDay(base)
  draftTime.value = {
    hour: base.getHours(),
    minute: base.getMinutes(),
    second: base.getSeconds(),
  }
}

function setOpen(v: boolean) {
  if (open.value === v) return
  if (!v) commitPartialOnClose()
  open.value = v
  emit('update:open', v)
  emit('visible-change', v)
  emit('visibleChange', v)
  if (v) {
    syncViewFromValue()
    if (showTimePanel.value) syncDateTimeDraft()
    nextTick(() => {
      updatePanelPos()
      if (showTimePanel.value) {
        dropdownRef.value
          ?.querySelectorAll<HTMLElement>('.yp-time-picker-panel__cell--selected')
          .forEach((el) => el.scrollIntoView({ block: 'nearest' }))
      }
    })
  } else {
    rangePicking.value = null
    rangeHover.value = null
    innerMode.value = null
  }
}

function openPanel() {
  if (mergedDisabled.value || mergedReadonly.value) return
  setOpen(true)
}

function close() {
  setOpen(false)
}

function syncViewFromValue() {
  const base =
    singleDate.value ??
    rangeDates.value[0] ??
    parseDate(props.defaultPickerValue as string) ??
    startOfDay(new Date())
  viewDates.value = [base, addMonths(base, 1)]
  const t = pickerType.value
  if (t === 'month' || t === 'monthrange') innerMode.value = null
  else if (t === 'year' || t === 'yearrange') innerMode.value = null
  else innerMode.value = null
}

function updatePanelPos() {
  const el = rootRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  panelPos.value = { top: rect.bottom + 4, left: rect.left }
}

function bindPanelListeners(bind: boolean) {
  const method = bind ? 'addEventListener' : 'removeEventListener'
  window[method]('scroll', updatePanelPos, true)
  window[method]('resize', updatePanelPos)
}

function onSelectorMouseDown(e: MouseEvent) {
  if (mergedDisabled.value || mergedReadonly.value) return
  if ((e.target as HTMLElement).closest('.yp-date-picker__clear')) return
  e.preventDefault()
}

function onSelectorClick() {
  if (mergedDisabled.value || mergedReadonly.value) return
  setOpen(!open.value)
}

function onFocus(e: FocusEvent) {
  emit('focus', e)
}

function onBlur(e: FocusEvent) {
  emit('blur', e)
}

function onClear() {
  emitValue(isMultiple.value ? [] : null)
  emit('clear')
  close()
}

function shiftPanel(panelIdx: number, delta: number, unit: 'month' | 'year' = 'year') {
  const next = [...viewDates.value] as [Date, Date]
  if (unit === 'month' || panelViewMode.value === 'date' || panelViewMode.value === 'week') {
    if (unit === 'month') next[panelIdx] = addMonths(next[panelIdx], delta)
    else next[panelIdx] = addYears(next[panelIdx], delta)
  } else if (panelViewMode.value === 'month') {
    next[panelIdx] = addYears(next[panelIdx], delta)
  } else {
    next[panelIdx] = addYears(next[panelIdx], delta * 10)
  }
  if (isRange.value && panelIdx === 0 && next[0] >= next[1]) {
    next[1] = addMonths(next[0], 1)
  }
  if (isRange.value && panelIdx === 1 && next[1] <= next[0]) {
    next[0] = addMonths(next[1], -1)
  }
  viewDates.value = next
}

function onTitleClick(panelIdx: number) {
  if (panelViewMode.value === 'date' || panelViewMode.value === 'week') {
    innerMode.value = 'month'
  } else if (panelViewMode.value === 'month' || panelViewMode.value === 'quarter') {
    innerMode.value = 'year'
  }
  void panelIdx
}

function commitSingle(date: Date) {
  if (disabledDateFn.value?.(date)) return
  emitValue(dateToValue(date, valueFormat.value))
  close()
}

function commitRange(start: Date, end: Date) {
  const a = start.getTime() <= end.getTime() ? start : end
  const b = start.getTime() <= end.getTime() ? end : start
  emitValue([dateToValue(a, valueFormat.value), dateToValue(b, valueFormat.value)])
  rangePicking.value = null
  rangeHover.value = null
  close()
}

function commitPartialRange(date: Date, asStart: boolean) {
  const [allowStart, allowEnd] = allowEmptyPair.value
  const token = dateToValue(date, valueFormat.value)
  if (asStart && allowEnd) {
    emitValue([token, ''])
    return true
  }
  if (!asStart && allowStart) {
    emitValue(['', token])
    return true
  }
  return false
}

/** 关面板时：仅选了一端且允许留空 → 提交半开区间 */
function commitPartialOnClose() {
  if (!isRange.value || !rangePicking.value) return
  const [allowStart, allowEnd] = allowEmptyPair.value
  if (!allowStart && !allowEnd) return
  const token = dateToValue(rangePicking.value, valueFormat.value)
  if (allowEnd) emitValue([token, ''])
  else if (allowStart) emitValue(['', token])
}

function onNowDateTime() {
  const now = new Date()
  draftSelectedDate.value = startOfDay(now)
  draftTime.value = {
    hour: now.getHours(),
    minute: now.getMinutes(),
    second: now.getSeconds(),
  }
  emitValue(dateToValue(now, valueFormat.value))
  close()
}

function onConfirmDateTime() {
  const day = draftSelectedDate.value ?? startOfDay(new Date())
  const { hour, minute, second } = draftTime.value
  const full = combineDateAndTime(day, hour, minute, second)
  emitValue(dateToValue(full, valueFormat.value))
  close()
}

function onPickDay(cell: DateCell) {
  if (cell.disabled) return
  if (isMultiple.value) {
    toggleMultiple(panelKind.value === 'week' ? startOfWeek(cell.date, 1) : cell.date)
    return
  }
  if (showTimePanel.value && !isRange.value) {
    draftSelectedDate.value = startOfDay(cell.date)
    return
  }
  const t = pickerType.value
  if (t === 'week') {
    const monday = startOfWeek(cell.date, 1)
    commitSingle(monday)
    return
  }
  if (!isRange.value) {
    commitSingle(cell.date)
    return
  }
  const [allowStart, allowEnd] = allowEmptyPair.value
  // 已有起点、终点为空且允许终点空：本次点击补终点
  if (
    !rangePicking.value &&
    rangeDates.value[0] &&
    !rangeDates.value[1] &&
    allowEnd
  ) {
    commitRange(rangeDates.value[0], cell.date)
    return
  }
  // 已有终点、起点为空且允许起点空：本次点击补起点
  if (
    !rangePicking.value &&
    !rangeDates.value[0] &&
    rangeDates.value[1] &&
    allowStart
  ) {
    commitRange(cell.date, rangeDates.value[1])
    return
  }
  if (!rangePicking.value) {
    rangePicking.value = cell.date
    rangeHover.value = cell.date
    commitPartialRange(cell.date, true)
    return
  }
  commitRange(rangePicking.value, cell.date)
}

function onHoverDay(cell: DateCell) {
  if (rangePicking.value && !cell.disabled) rangeHover.value = cell.date
}

function onPickMonth(panel: Date, monthIdx: number) {
  const kind = panelKind.value
  const drilling =
    panelViewMode.value === 'month' &&
    (kind === 'date' || kind === 'week' || kind === 'quarter' || isRange.value)
  if (drilling && !isMultiple.value && kind !== 'month') {
    const next = [...viewDates.value] as [Date, Date]
    const idx = panels.value.indexOf(panel)
    next[idx < 0 ? 0 : idx] = new Date(panel.getFullYear(), monthIdx, 1)
    viewDates.value = next
    innerMode.value = kind === 'week' ? 'week' : kind === 'quarter' ? 'quarter' : 'date'
    return
  }
  const date = new Date(panel.getFullYear(), monthIdx, 1)
  if (isMultiple.value) {
    toggleMultiple(date)
    return
  }
  if (!isRange.value) {
    commitSingle(date)
    return
  }
  if (!rangePicking.value) {
    rangePicking.value = date
    return
  }
  commitRange(rangePicking.value, date)
}

function onPickQuarter(panel: Date, quarter: number) {
  const date = dateFromQuarter(panel.getFullYear(), quarter)
  if (isMultiple.value) {
    toggleMultiple(date)
    return
  }
  commitSingle(date)
}

function onPickYear(panel: Date, year: number) {
  const kind = panelKind.value
  if (kind !== 'year' || isRange.value) {
    const next = [...viewDates.value] as [Date, Date]
    const idx = Math.max(0, panels.value.findIndex((p) => p === panel))
    next[idx] = new Date(year, panel.getMonth(), 1)
    viewDates.value = next
    if (kind === 'year' && isMultiple.value) {
      toggleMultiple(new Date(year, 0, 1))
      return
    }
    if (kind !== 'year') {
      innerMode.value =
        kind === 'month' ? 'month' : kind === 'quarter' ? 'quarter' : kind === 'week' ? 'week' : 'date'
      return
    }
  }
  const date = new Date(year, 0, 1)
  if (isMultiple.value) {
    toggleMultiple(date)
    return
  }
  if (!isRange.value) {
    commitSingle(date)
    return
  }
  if (!rangePicking.value) {
    rangePicking.value = date
    return
  }
  commitRange(rangePicking.value, date)
}

function onToday() {
  const today = startOfDay(new Date())
  if (disabledDateFn.value?.(today)) return
  commitSingle(today)
}

function onShortcut(s: DatePickerShortcut) {
  const v = resolveShortcutValue(s)
  if (!v) return
  if (Array.isArray(v)) {
    emitValue([dateToValue(v[0], valueFormat.value), dateToValue(v[1], valueFormat.value)])
  } else {
    emitValue(dateToValue(v, valueFormat.value))
  }
  close()
}

watch(
  () => props.open,
  (v) => {
    if (v == null) return
    setOpen(!!v)
  },
)

watch(open, (v) => {
  bindPanelListeners(v)
  if (v) updatePanelPos()
})

useClickOutside([rootRef, dropdownRef], () => {
  if (open.value) close()
})

onBeforeUnmount(() => bindPanelListeners(false))

defineExpose({
  focus: () => rootRef.value?.querySelector<HTMLElement>('.yp-date-picker__selector')?.focus(),
  blur: () => rootRef.value?.querySelector<HTMLElement>('.yp-date-picker__selector')?.blur(),
  open: openPanel,
  close,
})
</script>
