<template>
  <div
    ref="root"
    :id="id"
    :class="wrapperClass"
    @keydown.esc.prevent="close"
  >
    <div
      class="yp-date-picker__selector"
      role="combobox"
      :aria-expanded="isOpen ? 'true' : 'false'"
      :tabindex="disabled || readonly ? -1 : 0"
      @mousedown="onSelectorMouseDown"
      @click="onSelectorClick"
    >
      <template v-if="isMultiple">
        <div class="yp-date-picker__selection yp-date-picker__selection--multiple">
          <span v-for="tag in multipleTags" :key="tag" class="yp-input-tag__tag">
            {{ tag }}
            <button
              v-if="!disabled && !readonly"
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
        @click.stop="onClear"
        @mousedown.stop
      >×</button>
      <span v-else class="yp-date-picker__suffix" aria-hidden="true" />
    </div>

    <div
      v-show="isOpen"
      ref="dropdown"
      :class="[dropdownClass, 'yp-date-picker-dropdown--portal', showTimePanel && 'yp-date-picker-dropdown--datetime']"
      :style="dropdownStyle"
    >
      <div class="yp-date-picker-dropdown__body">
        <div v-for="(panel, pIdx) in panels" :key="pIdx" class="yp-date-picker-panel">
          <div class="yp-date-picker-panel__header">
            <button type="button" class="yp-date-picker-panel__nav" @mousedown.prevent @click="shiftPanel(pIdx, -yearStep)">«</button>
            <button
              v-if="panelViewMode === 'date' || panelViewMode === 'week'"
              type="button"
              class="yp-date-picker-panel__nav"
              @mousedown.prevent
              @click="shiftPanel(pIdx, -1, 'month')"
            >‹</button>
            <button type="button" class="yp-date-picker-panel__title" @mousedown.prevent @click="onTitleClick">{{ panelTitle(panel) }}</button>
            <button
              v-if="panelViewMode === 'date' || panelViewMode === 'week'"
              type="button"
              class="yp-date-picker-panel__nav"
              @mousedown.prevent
              @click="shiftPanel(pIdx, 1, 'month')"
            >›</button>
            <button type="button" class="yp-date-picker-panel__nav" @mousedown.prevent @click="shiftPanel(pIdx, yearStep)">»</button>
          </div>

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
              >{{ cell.day }}</button>
            </div>
          </template>

          <div v-else-if="panelViewMode === 'month'" class="yp-date-picker-panel__months">
            <button
              v-for="(mLabel, mIdx) in monthLabels"
              :key="mIdx"
              type="button"
              :class="monthCellClass(panel, mIdx)"
              @mousedown.prevent
              @click="onPickMonth(pIdx, panel, mIdx)"
            >{{ mLabel }}</button>
          </div>

          <div v-else-if="panelViewMode === 'quarter'" class="yp-date-picker-panel__quarters">
            <button
              v-for="q in 4"
              :key="q"
              type="button"
              :class="quarterCellClass(panel, q)"
              @mousedown.prevent
              @click="onPickQuarter(panel, q)"
            >Q{{ q }}</button>
          </div>

          <div v-else class="yp-date-picker-panel__years">
            <button
              v-for="y in yearCells(panel)"
              :key="y"
              type="button"
              :class="yearCellClass(panel, y)"
              @mousedown.prevent
              @click="onPickYear(pIdx, panel, y)"
            >{{ y }}</button>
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
          >{{ shortcutLabelOf(s) }}</button>
        </div>
        <button
          v-if="showTodayBtn"
          type="button"
          class="yp-date-picker-dropdown__today"
          @mousedown.prevent
          @click="onToday"
        >{{ todayText }}</button>
        <button
          v-if="showTimePanel"
          type="button"
          class="yp-date-picker-dropdown__now"
          @mousedown.prevent
          @click="onNowDateTime"
        >{{ nowText }}</button>
        <span v-if="showTimePanel" class="yp-date-picker-dropdown__footer-spacer" />
        <button
          v-if="showTimePanel"
          type="button"
          class="yp-date-picker-dropdown__confirm"
          @mousedown.prevent
          @click="onConfirmDateTime"
        >{{ confirmText }}</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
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
  type DatePickerPanelKind,
  type DatePickerShortcut,
  type DatePickerValue,
} from 'yp-shared'
import { bindClickOutside, unbindClickOutside } from '../utils/clickOutside'
import { useConfig } from '../config-provider/useConfig'

export default Vue.extend({
  name: 'YpDatePicker',
  props: {
    value: [String, Array],
    type: String,
    mode: { type: String, default: 'date' },
    picker: String,
    multiple: Boolean,
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    clearable: Boolean,
    allowClear: Boolean,
    placeholder: String,
    startPlaceholder: String,
    endPlaceholder: String,
    rangePlaceholder: Array,
    format: String,
    valueFormat: String,
    rangeSeparator: String,
    separator: String,
    allowEmpty: [Boolean, Array],
    disabledDate: Function,
    disableDate: Function,
    shortcuts: Array,
    presets: Array,
    showToday: { type: Boolean, default: undefined },
    showNow: Boolean,
    showTime: [Boolean, Object],
    hourStep: Number,
    minuteStep: Number,
    secondStep: Number,
    defaultPickerValue: [String, Date, Array],
    open: { type: Boolean, default: undefined },
    status: String,
    bordered: Boolean,
    borderless: Boolean,
    block: Boolean,
    popupClassName: String,
    popperClass: String,
    overlayClassName: String,
    id: String,
  },
  data() {
    const base = startOfDay(new Date())
    return {
      panelOpen: false,
      panelPos: { top: 0, left: 0 },
      viewDates: [base, addMonths(base, 1)] as [Date, Date],
      innerMode: null as null | DatePickerPanelKind,
      rangePicking: null as Date | null,
      rangeHover: null as Date | null,
      draftSelectedDate: null as Date | null,
      draftTime: { hour: 0, minute: 0, second: 0 },
    }
  },
  computed: {
    isOpen(): boolean {
      return typeof this.open === 'boolean' ? this.open : this.panelOpen
    },
    pickerType(): string {
      return resolveDatePickerType(this.$props as never)
    },
    panelKind(): DatePickerPanelKind {
      return resolveDatePickerPanelKind(this.$props as never)
    },
    isRange(): boolean {
      return resolveDatePickerIsRange(this.pickerType as never)
    },
    isMultiple(): boolean {
      return resolveDatePickerMultiple(this.$props as never)
    },
    showTimePanel(): boolean {
      return resolveDatePickerShowTime(this.$props as never) && !this.isMultiple
    },
    displayFormat(): string {
      return resolveDatePickerFormat(this.$props as never)
    },
    vFormat(): string {
      return resolveDatePickerValueFormat(this.$props as never)
    },
    timeFormat(): string {
      return resolveDatePickerTimeFormat(this.$props as never)
    },
    timeHasSeconds(): boolean {
      return timeFormatHasSeconds(this.timeFormat)
    },
    separator(): string {
      return resolveDatePickerSeparator(this.$props as never)
    },
    isClearable(): boolean {
      return resolveDatePickerClearable(this.$props as never)
    },
    allowEmptyPair(): [boolean, boolean] {
      return resolveDatePickerAllowEmpty(this.$props as never)
    },
    disabledDateFn(): ((d: Date) => boolean) | undefined {
      return resolveDatePickerDisabledDate(this.$props as never)
    },
    shortcutList(): DatePickerShortcut[] {
      return resolveDatePickerShortcuts(this.$props as never)
    },
    showTodayBtn(): boolean {
      return (
        resolveDatePickerShowToday(this.$props as never) &&
        !this.isRange &&
        !this.isMultiple &&
        !this.showTimePanel
      )
    },
    localeDp(): {
      placeholder?: string
      rangePlaceholder?: [string, string]
      today?: string
      confirm?: string
      weekdays?: string[]
      months?: string[]
    } {
      return resolveLocale(useConfig().locale).DatePicker || {}
    },
    placeholders(): { single: string; start: string; end: string } {
      return resolveDatePickerPlaceholders(this.$props as never, this.localeDp)
    },
    weekdays(): string[] {
      return this.localeDp.weekdays || WEEKDAY_LABELS_ZH
    },
    monthLabels(): string[] {
      return this.localeDp.months || MONTH_LABELS_ZH
    },
    todayText(): string {
      return this.localeDp.today || '今天'
    },
    nowText(): string {
      return this.localeDp.now || '此刻'
    },
    confirmText(): string {
      return this.localeDp.confirm || '确定'
    },
    hourOptions(): Array<{ value: number; disabled: boolean; label: string }> {
      return buildHourOptions({ hourStep: (this.hourStep as number) || 1 })
    },
    minuteOptions(): Array<{ value: number; disabled: boolean; label: string }> {
      return buildMinuteOptions(this.draftTime.hour, {
        minuteStep: (this.minuteStep as number) || 1,
      })
    },
    secondOptions(): Array<{ value: number; disabled: boolean; label: string }> {
      return buildSecondOptions(this.draftTime.hour, this.draftTime.minute, {
        secondStep: (this.secondStep as number) || 1,
      })
    },
    timeHeaderText(): string {
      const { hour, minute, second } = this.draftTime
      const h = String(hour).padStart(2, '0')
      const m = String(minute).padStart(2, '0')
      const s = String(second).padStart(2, '0')
      return this.timeHasSeconds ? `${h}:${m}:${s}` : `${h}:${m}`
    },
    panelViewMode(): DatePickerPanelKind {
      if (this.innerMode) return this.innerMode
      return this.panelKind
    },
    yearStep(): number {
      return this.panelViewMode === 'year' ? 10 : 1
    },
    panels(): Date[] {
      return this.isRange ? this.viewDates : [this.viewDates[0]]
    },
    multipleTags(): string[] {
      return this.isMultiple ? normalizeDatePickerMultipleValue((this.value as DatePickerValue) ?? null) : []
    },
    multipleDates(): Date[] {
      return this.multipleTags.map((t) => parseDate(t)).filter((d): d is Date => !!d)
    },
    singleDate(): Date | null {
      if (this.isRange || this.isMultiple) return null
      const raw = typeof this.value === 'string' ? this.value : null
      return this.showTimePanel ? parseDateTime(raw) : parseDate(raw)
    },
    highlightDate(): Date | null {
      if (this.showTimePanel && this.draftSelectedDate) return this.draftSelectedDate
      return this.singleDate
    },
    rangeRaw(): [string | null, string | null] {
      if (!this.isRange || !Array.isArray(this.value)) return [null, null]
      return [this.value[0] ?? null, this.value[1] ?? null]
    },
    rangeDates(): [Date | null, Date | null] {
      return [parseDate(this.rangeRaw[0]), parseDate(this.rangeRaw[1])]
    },
    displaySingle(): string {
      return this.singleDate ? formatDate(this.singleDate, this.displayFormat) : ''
    },
    displayStart(): string {
      return this.rangeDates[0] ? formatDate(this.rangeDates[0], this.displayFormat) : ''
    },
    displayEnd(): string {
      return this.rangeDates[1] ? formatDate(this.rangeDates[1], this.displayFormat) : ''
    },
    showClear(): boolean {
      if (!this.isClearable || this.disabled || this.readonly) return false
      if (this.isMultiple) return this.multipleTags.length > 0
      if (this.isRange) {
        return (
          !isDatePickerRangePartEmpty(this.rangeRaw[0]) ||
          !isDatePickerRangePartEmpty(this.rangeRaw[1])
        )
      }
      return !!this.displaySingle
    },
    wrapperClass(): string {
      return datePickerClassName({
        ...(this.$props as never),
        multiple: this.isMultiple,
        open: this.isOpen,
      })
    },
    dropdownClass(): string {
      return datePickerDropdownClassName(true, resolveDatePickerPopupClass(this.$props as never))
    },
    dropdownStyle(): Record<string, string> {
      return {
        position: 'fixed',
        top: `${this.panelPos.top}px`,
        left: `${this.panelPos.left}px`,
        zIndex: '3100',
      }
    },
  },
  watch: {
    open(v: boolean | undefined) {
      if (typeof v === 'boolean') this.panelOpen = v
    },
  },
  mounted() {
    bindClickOutside(
      this,
      [() => this.$refs.root as HTMLElement, () => this.$refs.dropdown as HTMLElement],
      () => this.close(),
    )
  },
  beforeDestroy() {
    this.unbindPanelListeners()
    const dropdown = this.$refs.dropdown as HTMLElement | undefined
    if (dropdown?.parentElement === document.body) document.body.removeChild(dropdown)
    unbindClickOutside(this)
  },
  methods: {
    shortcutLabelOf(s: DatePickerShortcut) {
      return shortcutLabel(s)
    },
    syncDateTimeDraft() {
      const base = this.singleDate || startOfDay(new Date())
      this.draftSelectedDate = startOfDay(base)
      this.draftTime = {
        hour: base.getHours(),
        minute: base.getMinutes(),
        second: base.getSeconds(),
      }
    },
    setOpen(next: boolean) {
      if (this.panelOpen === next) return
      if (!next) this.commitPartialOnClose()
      this.panelOpen = next
      this.$emit('update:open', next)
      this.$emit('visible-change', next)
      this.$emit('visibleChange', next)
      if (next) {
        const base =
          this.singleDate ||
          this.rangeDates[0] ||
          parseDate(this.defaultPickerValue as string) ||
          startOfDay(new Date())
        this.viewDates = [base, addMonths(base, 1)]
        this.innerMode = null
        this.rangePicking = null
        this.rangeHover = null
        if (this.showTimePanel) this.syncDateTimeDraft()
        this.$nextTick(() => {
          this.updatePanelPos()
          if (this.showTimePanel) {
            const dropdown = this.$refs.dropdown as HTMLElement | undefined
            dropdown
              ?.querySelectorAll<HTMLElement>('.yp-time-picker-panel__cell--selected')
              .forEach((el) => el.scrollIntoView({ block: 'nearest' }))
          }
          this.bindPanelListeners()
        })
      } else {
        this.rangePicking = null
        this.rangeHover = null
        this.innerMode = null
        this.unbindPanelListeners()
      }
    },
    openDropdown() {
      if (this.disabled || this.readonly) return
      this.setOpen(true)
    },
    close() {
      this.setOpen(false)
    },
    updatePanelPos() {
      const root = this.$refs.root as HTMLElement | undefined
      const dropdown = this.$refs.dropdown as HTMLElement | undefined
      if (!root || !dropdown) return
      if (dropdown.parentElement !== document.body) document.body.appendChild(dropdown)
      const rect = root.getBoundingClientRect()
      this.panelPos = { top: rect.bottom + 4, left: rect.left }
    },
    bindPanelListeners() {
      window.addEventListener('resize', this.updatePanelPos)
      window.addEventListener('scroll', this.updatePanelPos, true)
    },
    unbindPanelListeners() {
      window.removeEventListener('resize', this.updatePanelPos)
      window.removeEventListener('scroll', this.updatePanelPos, true)
    },
    onSelectorMouseDown(e: MouseEvent) {
      if (this.disabled || this.readonly) return
      if ((e.target as HTMLElement).closest('.yp-date-picker__clear')) return
      e.preventDefault()
    },
    onSelectorClick() {
      if (this.disabled || this.readonly) return
      this.setOpen(!this.isOpen)
    },
    emitValue(v: DatePickerValue) {
      this.$emit('input', v)
      this.$emit('change', v)
    },
    onClear() {
      this.emitValue(this.isMultiple ? [] : null)
      this.$emit('clear')
      this.close()
    },
    tokenFromDate(date: Date): string {
      let d = date
      if (this.panelKind === 'week') d = startOfWeek(date, 1)
      if (this.panelKind === 'quarter') d = dateFromQuarter(date.getFullYear(), Math.floor(date.getMonth() / 3) + 1)
      if (this.panelKind === 'month') d = new Date(date.getFullYear(), date.getMonth(), 1)
      if (this.panelKind === 'year') d = new Date(date.getFullYear(), 0, 1)
      return dateToValue(d, this.vFormat)
    },
    isMultipleSelected(date: Date): boolean {
      return this.multipleDates.some((d) => {
        if (this.panelKind === 'week') return isSameWeek(d, date)
        if (this.panelKind === 'quarter') return isSameQuarter(d, date)
        if (this.panelKind === 'month') return isSameMonth(d, date)
        if (this.panelKind === 'year') return isSameYear(d, date)
        return isSameDay(d, date)
      })
    },
    toggleMultiple(date: Date) {
      if (this.disabledDateFn?.(date)) return
      const token = this.tokenFromDate(date)
      this.emitValue(toggleDatePickerMultipleValue(this.multipleTags, token))
    },
    removeMultipleTag(tag: string) {
      this.emitValue(this.multipleTags.filter((t) => t !== tag))
    },
    panelTitle(panel: Date) {
      const y = panel.getFullYear()
      const m = panel.getMonth() + 1
      if (this.panelViewMode === 'year') {
        const start = Math.floor(y / 10) * 10
        return `${start} - ${start + 9}`
      }
      if (this.panelViewMode === 'month' || this.panelViewMode === 'quarter') return `${y}`
      return `${y}年${m}月`
    },
    monthCells(panel: Date) {
      return buildMonthCells(panel, { disabledDate: this.disabledDateFn })
    },
    yearCells(panel: Date) {
      return buildYearCells(panel.getFullYear())
    },
    dayCellClass(cell: DateCell) {
      const [rs, re] = this.rangeDates
      const hoverEnd = this.rangePicking && this.rangeHover ? this.rangeHover : re
      const hoverStart = this.rangePicking || rs
      const edge = isRangeEdge(cell.date, hoverStart, hoverEnd)
      const selected = this.isMultiple
        ? this.isMultipleSelected(cell.date)
        : (!this.isRange && this.highlightDate && isSameDay(cell.date, this.highlightDate)) || !!edge
      return [
        'yp-date-picker-panel__cell',
        'yp-date-picker-panel__day',
        !cell.inCurrentMonth && 'yp-date-picker-panel__cell--other',
        cell.isToday && 'yp-date-picker-panel__cell--today',
        cell.disabled && 'yp-date-picker-panel__cell--disabled',
        selected && 'yp-date-picker-panel__cell--selected',
        edge === 'start' && 'yp-date-picker-panel__cell--range-start',
        edge === 'end' && 'yp-date-picker-panel__cell--range-end',
        !this.isMultiple && isDateInRange(cell.date, hoverStart, hoverEnd) && 'yp-date-picker-panel__cell--in-range',
      ]
    },
    monthCellClass(panel: Date, monthIdx: number) {
      const d = new Date(panel.getFullYear(), monthIdx, 1)
      const selected = this.isMultiple
        ? this.isMultipleSelected(d)
        : (!this.isRange && this.singleDate && isSameMonth(d, this.singleDate)) ||
          (this.isRange &&
            ((this.rangeDates[0] && isSameMonth(d, this.rangeDates[0])) ||
              (this.rangeDates[1] && isSameMonth(d, this.rangeDates[1]))))
      return [
        'yp-date-picker-panel__cell',
        'yp-date-picker-panel__month',
        selected && 'yp-date-picker-panel__cell--selected',
      ]
    },
    yearCellClass(panel: Date, year: number) {
      const decadeStart = Math.floor(panel.getFullYear() / 10) * 10
      const other = year < decadeStart || year > decadeStart + 9
      const d = new Date(year, 0, 1)
      const selected = this.isMultiple
        ? this.isMultipleSelected(d)
        : (!this.isRange && this.singleDate && isSameYear(d, this.singleDate)) ||
          (this.isRange &&
            ((this.rangeDates[0] && isSameYear(d, this.rangeDates[0])) ||
              (this.rangeDates[1] && isSameYear(d, this.rangeDates[1]))))
      return [
        'yp-date-picker-panel__cell',
        'yp-date-picker-panel__year',
        other && 'yp-date-picker-panel__cell--other',
        selected && 'yp-date-picker-panel__cell--selected',
      ]
    },
    quarterCellClass(panel: Date, quarter: number) {
      const d = dateFromQuarter(panel.getFullYear(), quarter)
      const selected = this.isMultiple
        ? this.isMultipleSelected(d)
        : !!(this.singleDate && isSameQuarter(d, this.singleDate))
      return [
        'yp-date-picker-panel__cell',
        'yp-date-picker-panel__quarter',
        selected && 'yp-date-picker-panel__cell--selected',
      ]
    },
    shiftPanel(panelIdx: number, delta: number, unit: 'month' | 'year' = 'year') {
      const next: [Date, Date] = [this.viewDates[0], this.viewDates[1]]
      if (unit === 'month' || this.panelViewMode === 'date' || this.panelViewMode === 'week') {
        next[panelIdx] = unit === 'month' ? addMonths(next[panelIdx], delta) : addYears(next[panelIdx], delta)
      } else {
        // month / quarter / year：delta 已含 yearStep（年面板为 10）
        next[panelIdx] = addYears(next[panelIdx], delta)
      }
      if (this.isRange && panelIdx === 0 && next[0] >= next[1]) next[1] = addMonths(next[0], 1)
      if (this.isRange && panelIdx === 1 && next[1] <= next[0]) next[0] = addMonths(next[1], -1)
      this.viewDates = next
    },
    onTitleClick() {
      if (this.panelViewMode === 'date' || this.panelViewMode === 'week') this.innerMode = 'month'
      else if (this.panelViewMode === 'month' || this.panelViewMode === 'quarter') this.innerMode = 'year'
    },
    commitSingle(date: Date) {
      if (this.disabledDateFn?.(date)) return
      this.emitValue(dateToValue(date, this.vFormat))
      this.close()
    },
    commitRange(start: Date, end: Date) {
      const a = start.getTime() <= end.getTime() ? start : end
      const b = start.getTime() <= end.getTime() ? end : start
      this.emitValue([dateToValue(a, this.vFormat), dateToValue(b, this.vFormat)])
      this.rangePicking = null
      this.rangeHover = null
      this.close()
    },
    commitPartialOnClose() {
      if (!this.isRange || !this.rangePicking) return
      const [allowStart, allowEnd] = this.allowEmptyPair
      if (!allowStart && !allowEnd) return
      const token = dateToValue(this.rangePicking, this.vFormat)
      if (allowEnd) this.emitValue([token, ''])
      else if (allowStart) this.emitValue(['', token])
    },
    onNowDateTime() {
      const now = new Date()
      this.draftSelectedDate = startOfDay(now)
      this.draftTime = {
        hour: now.getHours(),
        minute: now.getMinutes(),
        second: now.getSeconds(),
      }
      this.emitValue(dateToValue(now, this.vFormat))
      this.close()
    },
    onConfirmDateTime() {
      const day = this.draftSelectedDate || startOfDay(new Date())
      const { hour, minute, second } = this.draftTime
      const full = combineDateAndTime(day, hour, minute, second)
      this.emitValue(dateToValue(full, this.vFormat))
      this.close()
    },
    onPickDay(cell: DateCell) {
      if (cell.disabled) return
      if (this.isMultiple) {
        this.toggleMultiple(this.panelKind === 'week' ? startOfWeek(cell.date, 1) : cell.date)
        return
      }
      if (this.showTimePanel && !this.isRange) {
        this.draftSelectedDate = startOfDay(cell.date)
        return
      }
      if (this.pickerType === 'week') {
        this.commitSingle(startOfWeek(cell.date, 1))
        return
      }
      if (!this.isRange) {
        this.commitSingle(cell.date)
        return
      }
      const [allowStart, allowEnd] = this.allowEmptyPair
      if (!this.rangePicking && this.rangeDates[0] && !this.rangeDates[1] && allowEnd) {
        this.commitRange(this.rangeDates[0], cell.date)
        return
      }
      if (!this.rangePicking && !this.rangeDates[0] && this.rangeDates[1] && allowStart) {
        this.commitRange(cell.date, this.rangeDates[1])
        return
      }
      if (!this.rangePicking) {
        this.rangePicking = cell.date
        this.rangeHover = cell.date
        if (allowEnd) this.emitValue([dateToValue(cell.date, this.vFormat), ''])
        else if (allowStart) this.emitValue(['', dateToValue(cell.date, this.vFormat)])
        return
      }
      this.commitRange(this.rangePicking, cell.date)
    },
    onHoverDay(cell: DateCell) {
      if (this.rangePicking && !cell.disabled) this.rangeHover = cell.date
    },
    onPickMonth(pIdx: number, panel: Date, monthIdx: number) {
      const kind = this.panelKind
      const drilling =
        this.panelViewMode === 'month' &&
        (kind === 'date' || kind === 'week' || kind === 'quarter' || this.isRange)
      if (drilling && !this.isMultiple && kind !== 'month') {
        const next: [Date, Date] = [this.viewDates[0], this.viewDates[1]]
        next[pIdx] = new Date(panel.getFullYear(), monthIdx, 1)
        this.viewDates = next
        this.innerMode = kind === 'week' ? 'week' : kind === 'quarter' ? 'quarter' : 'date'
        return
      }
      const date = new Date(panel.getFullYear(), monthIdx, 1)
      if (this.isMultiple) {
        this.toggleMultiple(date)
        return
      }
      if (!this.isRange) {
        this.commitSingle(date)
        return
      }
      if (!this.rangePicking) {
        this.rangePicking = date
        return
      }
      this.commitRange(this.rangePicking, date)
    },
    onPickQuarter(panel: Date, quarter: number) {
      const date = dateFromQuarter(panel.getFullYear(), quarter)
      if (this.isMultiple) {
        this.toggleMultiple(date)
        return
      }
      this.commitSingle(date)
    },
    onPickYear(pIdx: number, panel: Date, year: number) {
      const kind = this.panelKind
      if (kind !== 'year' || this.isRange) {
        const next: [Date, Date] = [this.viewDates[0], this.viewDates[1]]
        next[pIdx] = new Date(year, panel.getMonth(), 1)
        this.viewDates = next
        if (kind === 'year' && this.isMultiple) {
          this.toggleMultiple(new Date(year, 0, 1))
          return
        }
        if (kind !== 'year') {
          this.innerMode =
            kind === 'month' ? 'month' : kind === 'quarter' ? 'quarter' : kind === 'week' ? 'week' : 'date'
          return
        }
      }
      const date = new Date(year, 0, 1)
      if (this.isMultiple) {
        this.toggleMultiple(date)
        return
      }
      if (!this.isRange) {
        this.commitSingle(date)
        return
      }
      if (!this.rangePicking) {
        this.rangePicking = date
        return
      }
      this.commitRange(this.rangePicking, date)
    },
    onToday() {
      this.commitSingle(startOfDay(new Date()))
    },
    onShortcut(s: DatePickerShortcut) {
      const v = resolveShortcutValue(s)
      if (!v) return
      if (Array.isArray(v)) {
        this.emitValue([dateToValue(v[0], this.vFormat), dateToValue(v[1], this.vFormat)])
      } else {
        this.emitValue(dateToValue(v, this.vFormat))
      }
      this.close()
    },
    focus() {
      ;(this.$refs.root as HTMLElement | undefined)
        ?.querySelector<HTMLElement>('.yp-date-picker__selector')
        ?.focus()
    },
    blur() {
      ;(this.$refs.root as HTMLElement | undefined)
        ?.querySelector<HTMLElement>('.yp-date-picker__selector')
        ?.blur()
    },
  },
})
</script>
