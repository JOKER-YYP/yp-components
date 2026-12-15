<template>
  <div :class="rootClass">
    <div v-if="showController || $slots.header || $slots.head" class="yp-calendar__header">
      <div class="yp-calendar__header-left">
        <slot name="header" :year="panelYear" :month="panelMonth + 1" :date="panelDate">
          <slot name="head">{{ headText }}</slot>
        </slot>
      </div>

      <div v-if="showController" class="yp-calendar__controller">
        <div class="yp-calendar__nav">
          <template v-if="useSelectController">
            <Select
              v-if="showYearCtrl"
              class="yp-calendar__select yp-calendar__select--year"
              :model-value="panelYear"
              :options="yearSelectOptions"
              :disabled="controllerDisabled"
              :clearable="false"
              size="sm"
              placeholder="年份"
              aria-label="选择年份"
              @update:model-value="onYearSelect"
            />
            <Select
              v-if="showMonthCtrl && modeResolved === 'month'"
              class="yp-calendar__select yp-calendar__select--month"
              :model-value="panelMonth + 1"
              :options="monthSelectOptions"
              :disabled="controllerDisabled"
              :clearable="false"
              size="sm"
              placeholder="月份"
              aria-label="选择月份"
              @update:model-value="onMonthSelect"
            />
          </template>
          <template v-else>
            <button
              v-if="showYearCtrl"
              type="button"
              class="yp-calendar__btn"
              :disabled="controllerDisabled"
              aria-label="上一年"
              @click="onShiftYear(-1)"
            >
              «
            </button>
            <button
              v-if="showMonthCtrl && modeResolved === 'month'"
              type="button"
              class="yp-calendar__btn"
              :disabled="controllerDisabled"
              aria-label="上一月"
              @click="onShiftMonth(-1)"
            >
              ‹
            </button>
            <span class="yp-calendar__title">{{ titleText }}</span>
            <button
              v-if="showMonthCtrl && modeResolved === 'month'"
              type="button"
              class="yp-calendar__btn"
              :disabled="controllerDisabled"
              aria-label="下一月"
              @click="onShiftMonth(1)"
            >
              ›
            </button>
            <button
              v-if="showYearCtrl"
              type="button"
              class="yp-calendar__btn"
              :disabled="controllerDisabled"
              aria-label="下一年"
              @click="onShiftYear(1)"
            >
              »
            </button>
          </template>
        </div>

        <div class="yp-calendar__actions">
          <div v-if="showModeCtrl" class="yp-calendar__mode">
            <button
              type="button"
              class="yp-calendar__mode-btn"
              :class="{ 'yp-calendar__mode-btn--active': modeResolved === 'month' }"
              :disabled="controllerDisabled"
              @click="setMode('month')"
            >
              月
            </button>
            <button
              type="button"
              class="yp-calendar__mode-btn"
              :class="{ 'yp-calendar__mode-btn--active': modeResolved === 'year' }"
              :disabled="controllerDisabled"
              @click="setMode('year')"
            >
              年
            </button>
          </div>

          <button
            v-if="showCurrentCtrl && !useSelectController"
            type="button"
            class="yp-calendar__btn yp-calendar__btn--today"
            :disabled="controllerDisabled"
            @click="goToday"
          >
            {{ modeResolved === 'year' ? '本月' : '今天' }}
          </button>

          <button
            v-if="showWeekendCtrl && modeResolved === 'month'"
            type="button"
            class="yp-calendar__btn"
            :disabled="controllerDisabled"
            @click="toggleWeekend"
          >
            {{ showWeekendInner ? '隐藏周末' : '显示周末' }}
          </button>
        </div>
      </div>
    </div>

    <div
      class="yp-calendar__body"
      :class="{
        'yp-calendar__body--month': modeResolved === 'month',
        'yp-calendar__body--year': modeResolved === 'year',
        'yp-calendar__body--no-weekend': !showWeekendInner && modeResolved === 'month',
      }"
    >
      <template v-if="modeResolved === 'month'">
        <div v-if="showWeek" class="yp-calendar__week-col yp-calendar__cell yp-calendar__cell--head">
          周
        </div>
        <div
          v-for="(w, wi) in weekHeads"
          :key="'h-' + wi"
          class="yp-calendar__cell yp-calendar__cell--head"
          :class="{ 'yp-calendar__cell--weekend': w.weekend }"
        >
          {{ w.label }}
        </div>

        <template v-for="(cell, i) in monthCells" :key="cell.formattedDate + '-' + i">
          <div
            v-if="showWeek && i % colCount === 0"
            class="yp-calendar__week-col yp-calendar__cell yp-calendar__cell--muted"
          >
            {{ cell.weekOrder }}
          </div>
          <div
            :class="cellClass(cell)"
            @click="onCellClick(cell, $event)"
            @dblclick="onCellDblClick(cell, $event)"
            @contextmenu="onCellContextMenu(cell, $event)"
          >
            <slot
              name="cell"
              :cell="cell"
              :date="cell.date"
              :data="toDateCellData(cell)"
            >
              <slot
                name="date-cell"
                :date="cell.date"
                :data="toDateCellData(cell)"
              >
                <slot
                  name="default"
                  :year="cell.date.getFullYear()"
                  :month="cell.date.getMonth() + 1"
                  :date="cell.date.getDate()"
                >
                  <span class="yp-calendar__date">
                    <span class="yp-calendar__date-num">{{ dateText(cell) }}</span>
                  </span>
                  <div
                    v-if="showLunar || showHoliday"
                    class="yp-calendar__meta"
                  >
                    <span
                      v-if="dayCaption(cell)"
                      :class="
                        dayHoliday(cell)
                          ? 'yp-calendar__holiday'
                          : 'yp-calendar__lunar'
                      "
                      >{{ dayCaption(cell) }}</span
                    >
                  </div>
                </slot>
              </slot>
            </slot>
            <div v-if="$slots.cellAppend" class="yp-calendar__cell-append">
              <slot
                name="cellAppend"
                :cell="cell"
                :date="cell.date"
                :extra="dayExtra(cell)"
              />
            </div>
          </div>
        </template>
      </template>

      <template v-else>
        <div
          v-for="cell in yearCells"
          :key="cell.formattedDate"
          :class="cellClass(cell)"
          @click="onYearCellClick(cell, $event)"
        >
          <span class="yp-calendar__date">
            <span class="yp-calendar__date-num">{{ cell.date.getMonth() + 1 }}月</span>
          </span>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import {
  buildCalendarMonthCells,
  buildCalendarYearCells,
  calendarCellClassName,
  calendarClassName,
  formatCalendarDate,
  getCalendarDayExtra,
  parseCalendarDate,
  resolveControllerPart,
  resolveCalendarTheme,
  resolveShowController,
  resolveWeekHeads,
  shiftCalendarMonth,
  shiftCalendarYear,
  toCalendarDateList,
  type CalendarCell,
  type CalendarControllerConfig,
  type CalendarDayExtra,
  type CalendarMode,
  type CalendarValue,
} from 'yp-shared'
import { Select } from '../select'

defineOptions({ name: 'YpCalendar' })

const props = withDefaults(
  defineProps<{
    value?: CalendarValue | CalendarValue[]
    modelValue?: CalendarValue | CalendarValue[]
    defaultValue?: CalendarValue
    mode?: CalendarMode
    theme?: 'full' | 'card'
    fullscreen?: boolean
    firstDayOfWeek?: number
    fillWithZero?: boolean
    isShowWeekendDefault?: boolean
    showWeekend?: boolean
    showWeek?: boolean
    controllerConfig?: boolean | CalendarControllerConfig
    controllerType?: 'button' | 'select'
    year?: number | string
    month?: number | string
    range?: [CalendarValue, CalendarValue]
    validRange?: [CalendarValue, CalendarValue]
    multiple?: boolean
    week?: string[]
    format?: string
    disabledDate?: (date: Date) => boolean
    isDateDisabled?: (timestamp: number) => boolean | undefined
    preventCellContextmenu?: boolean
    head?: string
    /** 自动标注农历 */
    showLunar?: boolean
    /** 自动标注节假日 */
    showHoliday?: boolean
  }>(),
  {
    mode: 'month',
    fillWithZero: true,
    // Boolean 未传时运行时会变成 false；显式 undefined 才能区分「未传」与 false
    showWeekend: undefined,
    isShowWeekendDefault: true,
    showWeek: false,
    showLunar: false,
    showHoliday: false,
    multiple: false,
    format: 'YYYY-MM-DD',
    preventCellContextmenu: false,
    controllerConfig: true,
    controllerType: 'select',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: Date | Date[]]
  'update:value': [value: Date | Date[]]
  change: [value: Date | Date[]]
  select: [date: Date, info?: { source: string }]
  'panel-change': [date: Date, mode: CalendarMode]
  'month-change': [payload: { month: string; year: string }]
  'cell-click': [payload: { cell: CalendarCell; e: MouseEvent }]
  'cell-double-click': [payload: { cell: CalendarCell; e: MouseEvent }]
  'cell-right-click': [payload: { cell: CalendarCell; e: MouseEvent }]
  'controller-change': [
    payload: {
      filterDate: Date
      formattedFilterDate: string
      mode: string
      isShowWeekend: boolean
    },
  ]
}>()

const modeInner = ref<CalendarMode>(props.mode ?? 'month')
watch(
  () => props.mode,
  (m) => {
    if (m) modeInner.value = m
  },
)

const selectedDates = computed(() => {
  const raw = props.modelValue ?? props.value ?? props.defaultValue
  return toCalendarDateList(raw as CalendarValue | CalendarValue[])
})

function initialPanel(): Date {
  if (props.year != null) {
    const y = Number(props.year)
    const m =
      props.month != null ? Math.max(0, Number(props.month) - 1) : 0
    return new Date(y, m, 1)
  }
  const fromVal = selectedDates.value[0]
  if (fromVal) return new Date(fromVal.getFullYear(), fromVal.getMonth(), 1)
  return new Date(new Date().getFullYear(), new Date().getMonth(), 1)
}

const panelDate = ref(initialPanel())

watch(
  () => [props.year, props.month] as const,
  ([y, m]) => {
    if (y != null) {
      const month =
        m != null ? Math.max(0, Number(m) - 1) : panelDate.value.getMonth()
      panelDate.value = new Date(Number(y), month, 1)
    }
  },
)

function resolveShowWeekendFlag(): boolean {
  // showWeekend 优先；未传时走 isShowWeekendDefault（默认 true → 一周七天）
  if (props.showWeekend !== undefined) return Boolean(props.showWeekend)
  if (props.isShowWeekendDefault !== undefined) {
    return Boolean(props.isShowWeekendDefault)
  }
  return true
}

const showWeekendInner = ref(resolveShowWeekendFlag())
watch(
  () => [props.showWeekend, props.isShowWeekendDefault] as const,
  () => {
    showWeekendInner.value = resolveShowWeekendFlag()
  },
)

const modeResolved = computed(() => modeInner.value)
const themeResolved = computed(() => resolveCalendarTheme(props))
const showController = computed(() =>
  resolveShowController(props.controllerConfig),
)
const controllerDisabled = computed(() => {
  const c = props.controllerConfig
  return typeof c === 'object' && c != null && c.disabled === true
})
const useSelectController = computed(
  () => (props.controllerType ?? 'select') === 'select',
)
const showYearCtrl = computed(() =>
  resolveControllerPart(props.controllerConfig, 'year'),
)
const showMonthCtrl = computed(() =>
  resolveControllerPart(props.controllerConfig, 'month'),
)
const showModeCtrl = computed(() =>
  resolveControllerPart(props.controllerConfig, 'mode'),
)
const showCurrentCtrl = computed(() =>
  resolveControllerPart(props.controllerConfig, 'current'),
)
const showWeekendCtrl = computed(() =>
  resolveControllerPart(props.controllerConfig, 'weekend', false),
)

const yearOptions = computed(() => {
  const center = panelYear.value
  const range = props.validRange ?? props.range
  let min = center - 50
  let max = center + 50
  if (range && range.length === 2) {
    const start = parseCalendarDate(range[0])
    const end = parseCalendarDate(range[1])
    if (start) min = start.getFullYear()
    if (end) max = end.getFullYear()
  }
  const list: number[] = []
  for (let y = min; y <= max; y++) list.push(y)
  if (!list.includes(center)) list.push(center)
  return list.sort((a, b) => a - b)
})

const yearSelectOptions = computed(() =>
  yearOptions.value.map((y) => ({ label: `${y}年`, value: y })),
)
const monthSelectOptions = computed(() =>
  Array.from({ length: 12 }, (_, i) => ({
    label: `${i + 1}月`,
    value: i + 1,
  })),
)

const panelYear = computed(() => panelDate.value.getFullYear())
const panelMonth = computed(() => panelDate.value.getMonth())

const weekHeads = computed(() => {
  const heads = resolveWeekHeads(props.week, props.firstDayOfWeek as any)
  if (showWeekendInner.value) return heads
  return heads.filter((h) => !h.weekend)
})

const colCount = computed(() => (showWeekendInner.value ? 7 : 5))

const monthCells = computed(() =>
  buildCalendarMonthCells(panelYear.value, panelMonth.value, {
    firstDayOfWeek: props.firstDayOfWeek as any,
    fillWithZero: props.fillWithZero,
    format: props.format,
    selected: selectedDates.value,
    showWeekend: showWeekendInner.value,
    disabledDate: props.disabledDate,
    isDateDisabled: props.isDateDisabled,
    range: props.range,
    validRange: props.validRange,
  }),
)

const yearCells = computed(() =>
  buildCalendarYearCells(panelYear.value, {
    selected: selectedDates.value,
    disabledDate: props.disabledDate,
    isDateDisabled: props.isDateDisabled,
    range: props.range,
    validRange: props.validRange,
  }),
)

const titleText = computed(() => {
  if (modeResolved.value === 'year') return `${panelYear.value}年`
  return `${panelYear.value}年${panelMonth.value + 1}月`
})

const headText = computed(() => props.head ?? '')

const rootClass = computed(() =>
  calendarClassName({
    mode: modeResolved.value,
    theme: themeResolved.value,
    showWeek: props.showWeek,
    showLunar: props.showLunar,
    showHoliday: props.showHoliday,
  }),
)

function dateText(cell: CalendarCell) {
  if (props.fillWithZero === false) return String(cell.date.getDate())
  return String(cell.date.getDate()).padStart(2, '0')
}

const dayExtraCache = new Map<string, CalendarDayExtra>()
watch(
  () => [panelYear.value, panelMonth.value, props.showLunar, props.showHoliday],
  () => dayExtraCache.clear(),
)

function dayExtra(cell: CalendarCell): CalendarDayExtra {
  const key = cell.formattedDate
  let extra = dayExtraCache.get(key)
  if (!extra) {
    extra = getCalendarDayExtra(cell.date)
    dayExtraCache.set(key, extra)
  }
  return extra
}

function dayHoliday(cell: CalendarCell): string {
  if (!props.showHoliday) return ''
  return dayExtra(cell).holiday?.name ?? ''
}

function dayLunarText(cell: CalendarCell): string {
  if (!props.showLunar) return ''
  return dayExtra(cell).lunar?.text ?? ''
}

/** 单行标注：节日优先，否则农历 */
function dayCaption(cell: CalendarCell): string {
  return dayHoliday(cell) || dayLunarText(cell) || ''
}

function cellClass(cell: CalendarCell) {
  return calendarCellClassName(
    cell,
    dayHoliday(cell) ? 'yp-calendar__cell--holiday' : undefined,
  )
}

function toDateCellData(cell: CalendarCell) {
  return {
    type: cell.type,
    isSelected: cell.isSelected,
    day: cell.formattedDate,
    date: cell.date,
  }
}

function emitPanel() {
  emit('panel-change', new Date(panelDate.value), modeResolved.value)
  emit('month-change', {
    month: String(panelMonth.value + 1).padStart(2, '0'),
    year: String(panelYear.value),
  })
  emitController()
}

function emitController() {
  emit('controller-change', {
    filterDate: new Date(panelDate.value),
    formattedFilterDate: formatCalendarDate(
      panelDate.value,
      props.format,
      props.fillWithZero,
    ),
    mode: modeResolved.value,
    isShowWeekend: showWeekendInner.value,
  })
}

function onShiftMonth(delta: number) {
  panelDate.value = shiftCalendarMonth(panelDate.value, delta)
  emitPanel()
}

function onYearSelect(value: string | number | Array<string | number> | null) {
  const y = Number(Array.isArray(value) ? value[0] : value)
  if (!Number.isFinite(y) || y === panelYear.value) return
  panelDate.value = new Date(y, panelMonth.value, 1)
  emitPanel()
}

function onMonthSelect(value: string | number | Array<string | number> | null) {
  const m = Number(Array.isArray(value) ? value[0] : value) - 1
  if (!Number.isFinite(m) || m === panelMonth.value) return
  panelDate.value = new Date(panelYear.value, m, 1)
  emitPanel()
}

function onShiftYear(delta: number) {
  panelDate.value = shiftCalendarYear(panelDate.value, delta)
  emitPanel()
}

function setMode(mode: CalendarMode) {
  modeInner.value = mode
  emitPanel()
}

function goToday() {
  const now = new Date()
  panelDate.value = new Date(now.getFullYear(), now.getMonth(), 1)
  if (modeResolved.value === 'month') {
    pickDate(now, 'date')
  }
  emitPanel()
}

function toggleWeekend() {
  showWeekendInner.value = !showWeekendInner.value
  emitController()
}

function emitValue(next: Date | Date[]) {
  emit('update:modelValue', next)
  emit('update:value', next)
  emit('change', next)
}

function pickDate(date: Date, source = 'date') {
  if (props.multiple) {
    const list = selectedDates.value.slice()
    const idx = list.findIndex(
      (d) => d.toDateString() === date.toDateString(),
    )
    if (idx >= 0) list.splice(idx, 1)
    else list.push(date)
    emitValue(list)
    emit('select', date, { source })
  } else {
    emitValue(date)
    emit('select', date, { source })
  }
}

function onCellClick(cell: CalendarCell, e: MouseEvent) {
  emit('cell-click', { cell, e })
  if (cell.isDisabled) return
  pickDate(cell.date, 'date')
}

function onCellDblClick(cell: CalendarCell, e: MouseEvent) {
  emit('cell-double-click', { cell, e })
}

function onCellContextMenu(cell: CalendarCell, e: MouseEvent) {
  if (props.preventCellContextmenu) e.preventDefault()
  emit('cell-right-click', { cell, e })
}

function onYearCellClick(cell: CalendarCell, e: MouseEvent) {
  emit('cell-click', { cell, e })
  if (cell.isDisabled) return
  panelDate.value = new Date(cell.date.getFullYear(), cell.date.getMonth(), 1)
  modeInner.value = 'month'
  pickDate(cell.date, 'month')
  emitPanel()
}

defineExpose({
  selectedDay: computed(() => selectedDates.value[0] ?? null),
  pickDay: (d: Date) => pickDate(d, 'customize'),
  selectDate: (type: 'prev-year' | 'prev-month' | 'today' | 'next-month' | 'next-year') => {
    if (type === 'today') goToday()
    else if (type === 'prev-month') onShiftMonth(-1)
    else if (type === 'next-month') onShiftMonth(1)
    else if (type === 'prev-year') onShiftYear(-1)
    else if (type === 'next-year') onShiftYear(1)
  },
})
</script>
