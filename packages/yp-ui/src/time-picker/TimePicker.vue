<template>
  <div
    ref="root"
    :id="id"
    :class="wrapperClass"
    @keydown.esc.prevent="close"
  >
    <div
      class="yp-time-picker__selector"
      role="combobox"
      :aria-expanded="isOpen ? 'true' : 'false'"
      :tabindex="disabled || readonly ? -1 : 0"
      @mousedown="onSelectorMouseDown"
      @click="onSelectorClick"
      @focus="onFocus"
      @blur="onBlur"
    >
      <template v-if="isRangeMode">
        <span v-if="displayStart" class="yp-time-picker__value">{{ displayStart }}</span>
        <span v-else class="yp-time-picker__placeholder">{{ placeholders.start }}</span>
        <span class="yp-time-picker__separator">{{ separatorText }}</span>
        <span v-if="displayEnd" class="yp-time-picker__value">{{ displayEnd }}</span>
        <span v-else class="yp-time-picker__placeholder">{{ placeholders.end }}</span>
      </template>
      <template v-else>
        <span v-if="displaySingle" class="yp-time-picker__value">{{ displaySingle }}</span>
        <span v-else class="yp-time-picker__placeholder">{{ placeholders.single }}</span>
      </template>

      <button
        v-if="showClear"
        type="button"
        class="yp-time-picker__clear"
        aria-label="Clear"
        @click.stop="onClear"
        @mousedown.stop
      >×</button>
      <span v-else class="yp-time-picker__suffix" aria-hidden="true" />
    </div>

    <div
      v-show="isOpen"
      ref="dropdown"
      :class="[dropdownClass, 'yp-time-picker-dropdown--portal']"
      :style="dropdownStyle"
    >
      <div class="yp-time-picker-dropdown__body">
        <div
          v-for="sIdx in panelSides"
          :key="sIdx"
          class="yp-time-picker-panel"
        >
          <div class="yp-time-picker-panel__columns">
            <div class="yp-time-picker-panel__column">
              <button
                v-for="opt in hourOptions"
                :key="'h' + sIdx + opt.value"
                type="button"
                :class="[
                  'yp-time-picker-panel__cell',
                  draftParts[sIdx].hour === opt.value && 'yp-time-picker-panel__cell--selected',
                  opt.disabled && 'yp-time-picker-panel__cell--disabled',
                ]"
                :disabled="opt.disabled"
                @mousedown.prevent
                @click="onPickHour(sIdx, opt.value)"
              >{{ opt.label }}</button>
            </div>
            <div v-if="hasMinutes" class="yp-time-picker-panel__column">
              <button
                v-for="opt in minuteOptions(sIdx)"
                :key="'m' + sIdx + opt.value"
                type="button"
                :class="[
                  'yp-time-picker-panel__cell',
                  draftParts[sIdx].minute === opt.value && 'yp-time-picker-panel__cell--selected',
                  opt.disabled && 'yp-time-picker-panel__cell--disabled',
                ]"
                :disabled="opt.disabled"
                @mousedown.prevent
                @click="onPickMinute(sIdx, opt.value)"
              >{{ opt.label }}</button>
            </div>
            <div v-if="hasSeconds" class="yp-time-picker-panel__column">
              <button
                v-for="opt in secondOptions(sIdx)"
                :key="'s' + sIdx + opt.value"
                type="button"
                :class="[
                  'yp-time-picker-panel__cell',
                  draftParts[sIdx].second === opt.value && 'yp-time-picker-panel__cell--selected',
                  opt.disabled && 'yp-time-picker-panel__cell--disabled',
                ]"
                :disabled="opt.disabled"
                @mousedown.prevent
                @click="onPickSecond(sIdx, opt.value)"
              >{{ opt.label }}</button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="showFooter" class="yp-time-picker-dropdown__footer">
        <button
          v-if="showNowBtn"
          type="button"
          class="yp-time-picker-dropdown__now"
          @mousedown.prevent
          @click="onNow"
        >{{ nowText }}</button>
        <span class="yp-time-picker-dropdown__footer-spacer" />
        <button
          v-if="needConfirmBtn"
          type="button"
          class="yp-time-picker-dropdown__confirm"
          @mousedown.prevent
          @click="onConfirm"
        >{{ confirmText }}</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  buildHourOptions,
  buildMinuteOptions,
  buildSecondOptions,
  formatTime,
  nowTimeParts,
  parseTime,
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
  type TimePickerValue,
} from 'yp-shared'
import { bindClickOutside, unbindClickOutside } from '../utils/clickOutside'
import { useConfig } from '../config-provider/useConfig'

const EMPTY_PARTS: TimeParts = { hour: 0, minute: 0, second: 0 }

export default Vue.extend({
  name: 'YpTimePicker',
  props: {
    value: { type: [String, Array], default: null },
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
    isRange: Boolean,
    range: Boolean,
    rangeSeparator: String,
    separator: String,
    hourStep: { type: Number, default: 1 },
    minuteStep: { type: Number, default: 1 },
    secondStep: { type: Number, default: 1 },
    disabledHours: Function,
    disabledMinutes: Function,
    disabledSeconds: Function,
    hideDisabledOptions: Boolean,
    showNow: { type: Boolean, default: undefined },
    needConfirm: { type: Boolean, default: undefined },
    showConfirm: { type: Boolean, default: undefined },
    use12Hours: Boolean,
    status: String,
    bordered: Boolean,
    borderless: Boolean,
    block: Boolean,
    open: { type: Boolean, default: undefined },
    popupClassName: String,
    popperClass: String,
    overlayClassName: String,
    id: String,
    name: String,
  },
  data() {
    return {
      panelOpen: false,
      panelPos: { top: 0, left: 0 },
      draftParts: [
        { ...EMPTY_PARTS },
        { ...EMPTY_PARTS },
      ] as [TimeParts, TimeParts],
    }
  },
  computed: {
    isOpen(): boolean {
      return typeof this.open === 'boolean' ? this.open : this.panelOpen
    },
    isRangeMode(): boolean {
      return resolveTimePickerIsRange(this.$props as never)
    },
    isClearable(): boolean {
      return resolveTimePickerClearable(this.$props as never)
    },
    displayFormat(): string {
      return resolveTimePickerFormat(this.$props as never)
    },
    vFormat(): string {
      return resolveTimePickerValueFormat(this.$props as never)
    },
    separatorText(): string {
      return resolveTimePickerSeparator(this.$props as never)
    },
    needConfirmBtn(): boolean {
      return resolveTimePickerNeedConfirm(this.$props as never)
    },
    showNowBtn(): boolean {
      return resolveTimePickerShowNow(this.$props as never) && !this.isRangeMode
    },
    hasMinutes(): boolean {
      return timeFormatHasMinutes(this.displayFormat)
    },
    hasSeconds(): boolean {
      return timeFormatHasSeconds(this.displayFormat)
    },
    panelSides(): number[] {
      return this.isRangeMode ? [0, 1] : [0]
    },
    localeTp(): {
      placeholder?: string
      rangePlaceholder?: [string, string]
      now?: string
      confirm?: string
    } {
      return resolveLocale(useConfig().locale).TimePicker || {}
    },
    placeholders(): { single: string; start: string; end: string } {
      return resolveTimePickerPlaceholders(this.$props as never, this.localeTp)
    },
    nowText(): string {
      return this.localeTp.now || '此刻'
    },
    confirmText(): string {
      return this.localeTp.confirm || '确定'
    },
    showFooter(): boolean {
      return this.showNowBtn || this.needConfirmBtn
    },
    hourOptions(): Array<{ value: number; disabled: boolean; label: string }> {
      return buildHourOptions(this.$props as never)
    },
    singleParts(): TimeParts | null {
      if (this.isRangeMode) return null
      return parseTime(typeof this.value === 'string' ? this.value : null)
    },
    rangeRaw(): [string | null, string | null] {
      if (!this.isRangeMode) return [null, null]
      const v = this.value
      if (!Array.isArray(v)) return [null, null]
      return [v[0] ?? null, v[1] ?? null]
    },
    displaySingle(): string {
      const p = this.singleParts
      return p ? formatTime(p, this.displayFormat) : ''
    },
    displayStart(): string {
      const p = parseTime(this.rangeRaw[0])
      return p ? formatTime(p, this.displayFormat) : ''
    },
    displayEnd(): string {
      const p = parseTime(this.rangeRaw[1])
      return p ? formatTime(p, this.displayFormat) : ''
    },
    showClear(): boolean {
      if (!this.isClearable || this.disabled || this.readonly) return false
      if (this.isRangeMode) return !!(this.displayStart || this.displayEnd)
      return !!this.displaySingle
    },
    wrapperClass(): string {
      return timePickerClassName({
        ...(this.$props as never),
        open: this.isOpen,
      })
    },
    dropdownClass(): string {
      return timePickerDropdownClassName(true, resolveTimePickerPopupClass(this.$props as never))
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
      if (typeof v !== 'boolean') return
      if (v) {
        this.syncDraftFromValue()
        this.$nextTick(() => {
          this.updatePanelPos()
          this.scrollSelectedIntoView()
          this.bindPanelListeners()
        })
      } else {
        this.unbindPanelListeners()
      }
      this.panelOpen = v
    },
  },
  mounted() {
    bindClickOutside(
      this,
      [() => this.$refs.root as HTMLElement, () => this.$refs.dropdown as HTMLElement],
      () => {
        if (!this.isOpen) return
        if (this.needConfirmBtn) this.commitDraft(false)
        this.close()
      },
    )
  },
  beforeDestroy() {
    this.unbindPanelListeners()
    const dropdown = this.$refs.dropdown as HTMLElement | undefined
    if (dropdown?.parentElement === document.body) document.body.removeChild(dropdown)
    unbindClickOutside(this)
  },
  methods: {
    minuteOptions(side: number) {
      return buildMinuteOptions(this.draftParts[side].hour, this.$props as never)
    },
    secondOptions(side: number) {
      return buildSecondOptions(
        this.draftParts[side].hour,
        this.draftParts[side].minute,
        this.$props as never,
      )
    },
    setOpen(next: boolean) {
      if (this.panelOpen === next) return
      this.panelOpen = next
      this.$emit('update:open', next)
      this.$emit('visible-change', next)
      this.$emit('visibleChange', next)
      if (next) {
        this.syncDraftFromValue()
        this.$nextTick(() => {
          this.updatePanelPos()
          this.scrollSelectedIntoView()
          this.bindPanelListeners()
        })
      } else {
        this.unbindPanelListeners()
      }
    },
    openPanel() {
      if (this.disabled || this.readonly) return
      this.setOpen(true)
    },
    open() {
      this.openPanel()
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
      if ((e.target as HTMLElement).closest('.yp-time-picker__clear')) return
      e.preventDefault()
    },
    onSelectorClick() {
      if (this.disabled || this.readonly) return
      this.setOpen(!this.isOpen)
    },
    onFocus(e: FocusEvent) {
      this.$emit('focus', e)
    },
    onBlur(e: FocusEvent) {
      this.$emit('blur', e)
    },
    emitValue(v: TimePickerValue) {
      this.$emit('input', v)
      this.$emit('change', v)
    },
    syncDraftFromValue() {
      if (this.isRangeMode) {
        this.draftParts = [
          parseTime(this.rangeRaw[0]) ?? { ...EMPTY_PARTS },
          parseTime(this.rangeRaw[1]) ?? { ...EMPTY_PARTS },
        ]
      } else {
        const p = this.singleParts ?? { ...EMPTY_PARTS }
        this.draftParts = [p, { ...EMPTY_PARTS }]
      }
    },
    scrollSelectedIntoView() {
      const root = this.$refs.dropdown as HTMLElement | undefined
      if (!root) return
      root.querySelectorAll<HTMLElement>('.yp-time-picker-panel__cell--selected').forEach((el) => {
        el.scrollIntoView({ block: 'nearest' })
      })
    },
    commitDraft(closeAfter = true) {
      if (this.isRangeMode) {
        this.emitValue([
          timeToValue(this.draftParts[0], this.vFormat),
          timeToValue(this.draftParts[1], this.vFormat),
        ])
      } else {
        this.emitValue(timeToValue(this.draftParts[0], this.vFormat))
      }
      if (closeAfter && !this.needConfirmBtn) this.close()
    },
    onClear() {
      this.emitValue(null)
      this.$emit('clear')
      this.close()
    },
    patchDraft(side: number, patch: Partial<TimeParts>) {
      const next: [TimeParts, TimeParts] = [
        { ...this.draftParts[0] },
        { ...this.draftParts[1] },
      ]
      next[side] = { ...next[side], ...patch }
      this.draftParts = next
      if (!this.needConfirmBtn) this.commitDraft(false)
    },
    onPickHour(side: number, hour: number) {
      this.patchDraft(side, { hour })
    },
    onPickMinute(side: number, minute: number) {
      this.patchDraft(side, { minute })
      if (!this.needConfirmBtn && !this.hasSeconds && !this.isRangeMode) this.close()
    },
    onPickSecond(side: number, second: number) {
      this.patchDraft(side, { second })
      if (!this.needConfirmBtn && !this.isRangeMode) this.close()
    },
    onNow() {
      const n = nowTimeParts()
      this.draftParts = [n, this.draftParts[1]]
      this.commitDraft(true)
      this.close()
    },
    onConfirm() {
      this.commitDraft(true)
      this.close()
    },
    focus() {
      ;(this.$refs.root as HTMLElement | undefined)
        ?.querySelector<HTMLElement>('.yp-time-picker__selector')
        ?.focus()
    },
    blur() {
      ;(this.$refs.root as HTMLElement | undefined)
        ?.querySelector<HTMLElement>('.yp-time-picker__selector')
        ?.blur()
    },
  },
})
</script>
