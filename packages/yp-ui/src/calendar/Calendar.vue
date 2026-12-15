<template>
  <div :class="rootClass">
    <div v-if="showController || $slots.header || $slots.head" class="yp-calendar__header">
      <div class="yp-calendar__header-left">
        <slot name="header" :year="panelYear" :month="panelMonth + 1" :date="panelDate">
          <slot name="head">{{ head }}</slot>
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
              @update:model-value="onMonthSelect"
            />
          </template>
          <template v-else>
            <button
              v-if="showYearCtrl"
              type="button"
              class="yp-calendar__btn"
              :disabled="controllerDisabled"
              @click="onShiftYear(-1)"
            >
              «
            </button>
            <button
              v-if="showMonthCtrl && modeResolved === 'month'"
              type="button"
              class="yp-calendar__btn"
              :disabled="controllerDisabled"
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
              @click="onShiftMonth(1)"
            >
              ›
            </button>
            <button
              v-if="showYearCtrl"
              type="button"
              class="yp-calendar__btn"
              :disabled="controllerDisabled"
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
              @click="setMode('month')"
            >
              月
            </button>
            <button
              type="button"
              class="yp-calendar__mode-btn"
              :class="{ 'yp-calendar__mode-btn--active': modeResolved === 'year' }"
              @click="setMode('year')"
            >
              年
            </button>
          </div>
          <button
            v-if="showCurrentCtrl && !useSelectController"
            type="button"
            class="yp-calendar__btn yp-calendar__btn--today"
            @click="goToday"
          >
            {{ modeResolved === 'year' ? '本月' : '今天' }}
          </button>
          <button
            v-if="showWeekendCtrl && modeResolved === 'month'"
            type="button"
            class="yp-calendar__btn"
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
        <div
          v-if="showWeek"
          class="yp-calendar__week-col yp-calendar__cell yp-calendar__cell--head"
        >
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
        <template v-for="(cell, i) in monthCells">
          <div
            v-if="showWeek && i % colCount === 0"
            :key="'wk-' + i"
            class="yp-calendar__week-col yp-calendar__cell yp-calendar__cell--muted"
          >
            {{ cell.weekOrder }}
          </div>
          <div
            :key="cell.formattedDate + '-' + i"
            :class="cellClass(cell)"
            @click="onCellClick(cell, $event)"
            @dblclick="$emit('cell-double-click', { cell: cell, e: $event })"
            @contextmenu="onCellContextMenu(cell, $event)"
          >
            <slot name="cell" :cell="cell" :date="cell.date" :data="toDateCellData(cell)">
              <slot name="date-cell" :date="cell.date" :data="toDateCellData(cell)">
                <slot
                  name="default"
                  :year="cell.date.getFullYear()"
                  :month="cell.date.getMonth() + 1"
                  :date="cell.date.getDate()"
                >
                  <span class="yp-calendar__date">
                    <span class="yp-calendar__date-num">{{ dateText(cell) }}</span>
                  </span>
                  <div v-if="showLunar || showHoliday" class="yp-calendar__meta">
                    <span
                      v-if="dayCaption(cell)"
                      :class="
                        dayHoliday(cell) ? 'yp-calendar__holiday' : 'yp-calendar__lunar'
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

<script>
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
} from 'yp-shared'
import { Select } from '../select'

export default {
  name: 'YpCalendar',
  components: { Select },
  props: {
    value: [Date, String, Number, Array],
    modelValue: [Date, String, Number, Array],
    defaultValue: [Date, String, Number],
    mode: { type: String, default: 'month' },
    theme: String,
    fullscreen: Boolean,
    firstDayOfWeek: Number,
    fillWithZero: { type: Boolean, default: true },
    isShowWeekendDefault: { type: Boolean, default: true },
    // default undefined：区分未传与 false，避免一周只剩五天
    showWeekend: { type: Boolean, default: undefined },
    showWeek: Boolean,
    showLunar: Boolean,
    showHoliday: Boolean,
    controllerConfig: { type: [Boolean, Object], default: true },
    controllerType: { type: String, default: 'select' },
    year: [Number, String],
    month: [Number, String],
    range: Array,
    validRange: Array,
    multiple: Boolean,
    week: Array,
    format: { type: String, default: 'YYYY-MM-DD' },
    disabledDate: Function,
    isDateDisabled: Function,
    preventCellContextmenu: Boolean,
    head: String,
  },
  data() {
    const selected = toCalendarDateList(this.modelValue || this.value || this.defaultValue)
    let panel
    if (this.year != null) {
      const m = this.month != null ? Math.max(0, Number(this.month) - 1) : 0
      panel = new Date(Number(this.year), m, 1)
    } else if (selected[0]) {
      panel = new Date(selected[0].getFullYear(), selected[0].getMonth(), 1)
    } else {
      const now = new Date()
      panel = new Date(now.getFullYear(), now.getMonth(), 1)
    }
    return {
      modeInner: this.mode || 'month',
      panelDate: panel,
      showWeekendInner:
        this.showWeekend !== undefined
          ? Boolean(this.showWeekend)
          : this.isShowWeekendDefault !== false,
    }
  },
  computed: {
    selectedDates() {
      return toCalendarDateList(this.modelValue || this.value || this.defaultValue)
    },
    modeResolved() {
      return this.modeInner
    },
    themeResolved() {
      return resolveCalendarTheme(this)
    },
    showController() {
      return resolveShowController(this.controllerConfig)
    },
    useSelectController() {
      return (this.controllerType || 'select') === 'select'
    },
    controllerDisabled() {
      return (
        this.controllerConfig &&
        typeof this.controllerConfig === 'object' &&
        this.controllerConfig.disabled === true
      )
    },
    showYearCtrl() {
      return resolveControllerPart(this.controllerConfig, 'year')
    },
    showMonthCtrl() {
      return resolveControllerPart(this.controllerConfig, 'month')
    },
    showModeCtrl() {
      return resolveControllerPart(this.controllerConfig, 'mode')
    },
    showCurrentCtrl() {
      return resolveControllerPart(this.controllerConfig, 'current')
    },
    showWeekendCtrl() {
      return resolveControllerPart(this.controllerConfig, 'weekend', false)
    },
    yearOptions() {
      var center = this.panelYear
      var min = center - 50
      var max = center + 50
      var range = this.validRange || this.range
      if (range && range.length === 2) {
        var start = parseCalendarDate(range[0])
        var end = parseCalendarDate(range[1])
        if (start) min = start.getFullYear()
        if (end) max = end.getFullYear()
      }
      var list = []
      for (var y = min; y <= max; y++) list.push(y)
      if (list.indexOf(center) < 0) list.push(center)
      return list.sort(function (a, b) {
        return a - b
      })
    },
    yearSelectOptions() {
      return this.yearOptions.map(function (y) {
        return { label: y + '年', value: y }
      })
    },
    monthSelectOptions() {
      var list = []
      for (var m = 1; m <= 12; m++) {
        list.push({ label: m + '月', value: m })
      }
      return list
    },
    panelYear() {
      return this.panelDate.getFullYear()
    },
    panelMonth() {
      return this.panelDate.getMonth()
    },
    weekHeads() {
      const heads = resolveWeekHeads(this.week, this.firstDayOfWeek)
      if (this.showWeekendInner) return heads
      return heads.filter(function (h) {
        return !h.weekend
      })
    },
    colCount() {
      return this.showWeekendInner ? 7 : 5
    },
    monthCells() {
      return buildCalendarMonthCells(this.panelYear, this.panelMonth, {
        firstDayOfWeek: this.firstDayOfWeek,
        fillWithZero: this.fillWithZero,
        format: this.format,
        selected: this.selectedDates,
        showWeekend: this.showWeekendInner,
        disabledDate: this.disabledDate,
        isDateDisabled: this.isDateDisabled,
        range: this.range,
        validRange: this.validRange,
      })
    },
    yearCells() {
      return buildCalendarYearCells(this.panelYear, {
        selected: this.selectedDates,
        disabledDate: this.disabledDate,
        isDateDisabled: this.isDateDisabled,
        range: this.range,
        validRange: this.validRange,
      })
    },
    titleText() {
      if (this.modeResolved === 'year') return this.panelYear + '年'
      return this.panelYear + '年' + (this.panelMonth + 1) + '月'
    },
    rootClass() {
      return calendarClassName({
        mode: this.modeResolved,
        theme: this.themeResolved,
        showWeek: this.showWeek,
        showLunar: this.showLunar,
        showHoliday: this.showHoliday,
      })
    },
  },
  watch: {
    mode(v) {
      if (v) this.modeInner = v
    },
    year() {
      this.syncYearMonth()
    },
    month() {
      this.syncYearMonth()
    },
  },
  methods: {
    syncYearMonth() {
      if (this.year == null) return
      const m =
        this.month != null ? Math.max(0, Number(this.month) - 1) : this.panelMonth
      this.panelDate = new Date(Number(this.year), m, 1)
    },
    dateText(cell) {
      if (this.fillWithZero === false) return String(cell.date.getDate())
      return String(cell.date.getDate()).padStart(2, '0')
    },
    dayExtra(cell) {
      if (!this._dayExtraCache) this._dayExtraCache = {}
      var key = cell.formattedDate
      if (!this._dayExtraCache[key]) {
        this._dayExtraCache[key] = getCalendarDayExtra(cell.date)
      }
      return this._dayExtraCache[key]
    },
    dayHoliday(cell) {
      if (!this.showHoliday) return ''
      var h = this.dayExtra(cell).holiday
      return h ? h.name : ''
    },
    dayLunarText(cell) {
      if (!this.showLunar) return ''
      var l = this.dayExtra(cell).lunar
      return l ? l.text : ''
    },
    dayCaption(cell) {
      return this.dayHoliday(cell) || this.dayLunarText(cell) || ''
    },
    cellClass(cell) {
      return calendarCellClassName(
        cell,
        this.dayHoliday(cell) ? 'yp-calendar__cell--holiday' : undefined,
      )
    },
    toDateCellData(cell) {
      return {
        type: cell.type,
        isSelected: cell.isSelected,
        day: cell.formattedDate,
        date: cell.date,
      }
    },
    emitPanel() {
      this.$emit('panel-change', new Date(this.panelDate), this.modeResolved)
      this.$emit('month-change', {
        month: String(this.panelMonth + 1).padStart(2, '0'),
        year: String(this.panelYear),
      })
      this.emitController()
    },
    emitController() {
      this.$emit('controller-change', {
        filterDate: new Date(this.panelDate),
        formattedFilterDate: formatCalendarDate(
          this.panelDate,
          this.format,
          this.fillWithZero,
        ),
        mode: this.modeResolved,
        isShowWeekend: this.showWeekendInner,
      })
    },
    onShiftMonth(delta) {
      this.panelDate = shiftCalendarMonth(this.panelDate, delta)
      this.emitPanel()
    },
    onShiftYear(delta) {
      this.panelDate = shiftCalendarYear(this.panelDate, delta)
      this.emitPanel()
    },
    onYearSelect(value) {
      var raw = Array.isArray(value) ? value[0] : value
      var y = Number(raw)
      if (!isFinite(y) || y === this.panelYear) return
      this.panelDate = new Date(y, this.panelMonth, 1)
      this.emitPanel()
    },
    onMonthSelect(value) {
      var raw = Array.isArray(value) ? value[0] : value
      var m = Number(raw) - 1
      if (!isFinite(m) || m === this.panelMonth) return
      this.panelDate = new Date(this.panelYear, m, 1)
      this.emitPanel()
    },
    setMode(mode) {
      this.modeInner = mode
      this.emitPanel()
    },
    goToday() {
      const now = new Date()
      this.panelDate = new Date(now.getFullYear(), now.getMonth(), 1)
      if (this.modeResolved === 'month') this.pickDate(now, 'date')
      this.emitPanel()
    },
    toggleWeekend() {
      this.showWeekendInner = !this.showWeekendInner
      this.emitController()
    },
    emitValue(next) {
      this.$emit('update:modelValue', next)
      this.$emit('update:value', next)
      this.$emit('change', next)
      this.$emit('input', next)
    },
    pickDate(date, source) {
      if (this.multiple) {
        const list = this.selectedDates.slice()
        const idx = list.findIndex(function (d) {
          return d.toDateString() === date.toDateString()
        })
        if (idx >= 0) list.splice(idx, 1)
        else list.push(date)
        this.emitValue(list)
        this.$emit('select', date, { source: source })
      } else {
        this.emitValue(date)
        this.$emit('select', date, { source: source })
      }
    },
    onCellClick(cell, e) {
      this.$emit('cell-click', { cell: cell, e: e })
      if (cell.isDisabled) return
      this.pickDate(cell.date, 'date')
    },
    onCellContextMenu(cell, e) {
      if (this.preventCellContextmenu) e.preventDefault()
      this.$emit('cell-right-click', { cell: cell, e: e })
    },
    onYearCellClick(cell, e) {
      this.$emit('cell-click', { cell: cell, e: e })
      if (cell.isDisabled) return
      this.panelDate = new Date(cell.date.getFullYear(), cell.date.getMonth(), 1)
      this.modeInner = 'month'
      this.pickDate(cell.date, 'month')
      this.emitPanel()
    },
  },
}
</script>
