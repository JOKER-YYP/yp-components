<template>
  <div ref="rootRef" :class="rootClass">
    <div
      class="yp-mention__control"
      :class="{ 'yp-mention__control--highlight': highlightEnabled }"
    >
      <div
        v-if="highlightEnabled"
        ref="highlightRef"
        class="yp-mention__highlight"
        :class="inputType === 'textarea' ? 'yp-mention__highlight--textarea' : 'yp-mention__highlight--input'"
        aria-hidden="true"
        v-html="highlightHtml"
      />
      <textarea
        v-if="inputType === 'textarea'"
        ref="inputRef"
        class="yp-mention__inner yp-mention__textarea"
        :class="{ 'yp-mention__inner--overlay': highlightEnabled }"
        :value="currentValue"
        :placeholder="placeholder"
        :disabled="mergedDisabled"
        :readonly="mergedReadonly"
        :rows="textareaRows"
        :style="textareaStyle"
        @input="onInput"
        @keydown="onKeydown"
        @focus="onFocus"
        @blur="onBlur"
        @click="syncMentionFromCursor"
        @keyup="onKeyup"
        @scroll="onInputScroll"
      />
      <input
        v-else
        ref="inputRef"
        class="yp-mention__inner yp-mention__input"
        :class="{ 'yp-mention__inner--overlay': highlightEnabled }"
        type="text"
        :value="currentValue"
        :placeholder="placeholder"
        :disabled="mergedDisabled"
        :readonly="mergedReadonly"
        @input="onInput"
        @keydown="onKeydown"
        @focus="onFocus"
        @blur="onBlur"
        @click="syncMentionFromCursor"
        @keyup="onKeyup"
        @scroll="onInputScroll"
      />
      <span v-if="showLoading || showClear" class="yp-mention__suffix">
        <span v-if="showLoading" class="yp-mention__loading" aria-hidden="true" />
        <button
          v-if="showClear"
          type="button"
          class="yp-mention__clear"
          aria-label="清空"
          tabindex="-1"
          @mousedown.prevent
          @click="onClear"
        >
          ×
        </button>
      </span>
    </div>

    <div v-show="open" :class="dropdownClass" :style="dropdownStyle" role="listbox">
      <div v-if="loading" class="yp-mention__loading-text">加载中</div>
      <template v-else-if="filtered.length">
        <div
          v-for="(opt, index) in filtered"
          :key="String(opt.value) + '-' + index"
          role="option"
          :class="optionClass(opt, index)"
          :aria-selected="activeIndex === index"
          @mousedown.prevent="pick(opt)"
          @mouseenter="activeIndex = index"
        >
          <slot name="label" :item="opt" :index="index">{{ opt.label }}</slot>
        </div>
      </template>
      <div v-else class="yp-mention__empty">{{ emptyText }}</div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { type PropType } from 'vue'
import {
  applyMentionInsert,
  buildMentionHighlightHtml,
  filterMentionOptions,
  findMentionRangeAtCursor,
  findMentionRanges,
  getMentionDropdownOffset,
  getMentionMatch,
  mentionClassName,
  mentionDropdownClassName,
  mentionOptionClassName,
  normalizeMentionOptions,
  resolveAutosizeRows,
  resolveMentionAutosize,
  resolveMentionClearable,
  resolveMentionEmptyText,
  resolveMentionFilterOption,
  resolveMentionHighlight,
  resolveMentionHighlightColor,
  resolveMentionPlacement,
  resolveMentionPrefixes,
  resolveMentionReadonly,
  resolveMentionSplit,
  resolveMentionType,
  type MentionFieldNames,
  type MentionFilterOption,
  type MentionMatch,
  type MentionOption,
  type MentionPlacement,
  type MentionRawOption,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpMention',
  props: {
    value: { type: String, default: '' },
    modelValue: String,
    options: { type: Array as PropType<MentionRawOption[]>, default: () => [] },
    disabled: Boolean,
    readonly: Boolean,
    readOnly: Boolean,
    placeholder: String,
    type: String as PropType<'text' | 'textarea'>,
    autosize: [Boolean, Object],
    autoSize: [Boolean, Object],
    rows: Number,
    size: String,
    status: String,
    clearable: Boolean,
    allowClear: Boolean,
    loading: Boolean,
    prefix: [String, Array] as PropType<string | string[]>,
    split: String,
    separator: String,
    fieldNames: Object as PropType<MentionFieldNames>,
    props: Object as PropType<MentionFieldNames>,
    keys: Object as PropType<MentionFieldNames>,
    filterOption: [Boolean, Function] as PropType<MentionFilterOption>,
    filter: [Boolean, Function] as PropType<MentionFilterOption>,
    placement: String as PropType<MentionPlacement>,
    whole: Boolean,
    checkIsWhole: Function,
    highlight: Boolean,
    highlightMentions: Boolean,
    highlightColor: String,
    notFoundContent: String,
    empty: String,
    popperClass: String,
    popupClassName: String,
    overlayClassName: String,
    dropdownClassName: String,
  },
  data() {
    return {
      open: false,
      focused: false,
      activeIndex: 0,
      match: null as MentionMatch | null,
      dropdownPos: { left: 0, top: 0 },
      blurTimer: 0 as number | ReturnType<typeof setTimeout>,
    }
  },
  computed: {
    dropdownStyle(): Record<string, string | undefined> {
      const placement = resolveMentionPlacement(this.$props)
      return {
        left: `${this.dropdownPos.left}px`,
        top: `${this.dropdownPos.top}px`,
        transform: placement === 'top' ? 'translateY(-100%)' : undefined,
      }
    },
    currentValue(): string {
      return this.modelValue ?? this.value ?? ''
    },
    mergedDisabled(): boolean {
      return Boolean(this.disabled)
    },
    mergedReadonly(): boolean {
      return resolveMentionReadonly(this.$props)
    },
    inputType(): 'text' | 'textarea' {
      return resolveMentionType(this.$props)
    },
    prefixes(): string[] {
      return resolveMentionPrefixes(this.prefix)
    },
    splitChar(): string {
      return resolveMentionSplit(this.$props)
    },
    filterFn(): MentionFilterOption {
      return resolveMentionFilterOption(this.$props)
    },
    emptyText(): string {
      return resolveMentionEmptyText(this.$props)
    },
    showClearable(): boolean {
      return resolveMentionClearable(this.$props)
    },
    highlightEnabled(): boolean {
      return resolveMentionHighlight(this.$props)
    },
    highlightColorResolved(): string | undefined {
      return resolveMentionHighlightColor(this.$props)
    },
    knownValues(): string[] {
      return this.normalizedOptions.map((o) => String(o.value ?? ''))
    },
    mentionRanges() {
      return findMentionRanges(
        this.currentValue,
        this.prefixes,
        this.knownValues,
        this.splitChar,
        this.checkIsWhole as ((pattern: string, prefix: string) => boolean) | undefined,
      )
    },
    highlightHtml(): string {
      return buildMentionHighlightHtml(
        this.currentValue,
        this.mentionRanges,
        this.highlightColorResolved,
      )
    },
    showClear(): boolean {
      return (
        this.showClearable &&
        !!this.currentValue &&
        !this.mergedDisabled &&
        !this.mergedReadonly
      )
    },
    showLoading(): boolean {
      return Boolean(this.loading)
    },
    normalizedOptions(): MentionOption[] {
      return normalizeMentionOptions(this.options, this.$props)
    },
    filtered(): MentionOption[] {
      return filterMentionOptions(
        this.normalizedOptions,
        this.match ? this.match.query : '',
        this.filterFn,
      )
    },
    autosizeResolved() {
      return resolveMentionAutosize(this.$props)
    },
    autosizeRows() {
      return resolveAutosizeRows(
        this.autosizeResolved === false ? undefined : this.autosizeResolved,
        this.rows ?? 2,
      )
    },
    textareaRows(): number {
      return this.autosizeRows?.minRows ?? this.rows ?? 3
    },
    textareaStyle(): Record<string, string> | undefined {
      const opt = this.autosizeRows
      if (!opt) return undefined
      const style: Record<string, string> = {
        minHeight: `${opt.minRows * 1.6}em`,
      }
      if (opt.maxRows != null) style.maxHeight = `${opt.maxRows * 1.6}em`
      if (this.autosizeResolved) style.overflow = 'auto'
      return style
    },
    rootClass(): string {
      return mentionClassName({
        ...this.$props,
        disabled: this.mergedDisabled,
        type: this.inputType,
        focused: this.focused,
      })
    },
    dropdownClass(): string {
      return mentionDropdownClassName(this.$props)
    },
  },
  watch: {
    'match.query'() {
      this.activeIndex = 0
    },
  },
  beforeDestroy() {
    if (this.blurTimer) clearTimeout(this.blurTimer as number)
  },
  methods: {
    commit(next: string) {
      this.$emit('input', next)
      this.$emit('update:value', next)
      this.$emit('update:modelValue', next)
      this.$emit('change', next)
    },
    setCursor(pos: number) {
      this.$nextTick(() => {
        const el = this.$refs.inputRef as HTMLTextAreaElement | HTMLInputElement | undefined
        if (!el) return
        el.focus()
        el.setSelectionRange(pos, pos)
      })
    },
    setSelection(start: number, end: number) {
      this.$nextTick(() => {
        const el = this.$refs.inputRef as HTMLTextAreaElement | HTMLInputElement | undefined
        if (!el) return
        el.focus()
        el.setSelectionRange(start, end)
      })
    },
    syncHighlightScroll() {
      const input = this.$refs.inputRef as HTMLTextAreaElement | HTMLInputElement | undefined
      const layer = this.$refs.highlightRef as HTMLElement | undefined
      if (!input || !layer) return
      layer.scrollTop = input.scrollTop
      layer.scrollLeft = input.scrollLeft
    },
    onInputScroll() {
      this.syncHighlightScroll()
      this.updateDropdownPosition()
    },
    updateDropdownPosition() {
      const root = this.$refs.rootRef as HTMLElement | undefined
      const input = this.$refs.inputRef as HTMLTextAreaElement | HTMLInputElement | undefined
      if (!root || !input || !this.match) return
      this.dropdownPos = getMentionDropdownOffset({
        root,
        input,
        caretIndex: this.match.start,
        placement: resolveMentionPlacement(this.$props),
      })
    },
    syncMentionFromCursor() {
      if (this.mergedDisabled || this.mergedReadonly) {
        this.open = false
        this.match = null
        return
      }
      const el = this.$refs.inputRef as HTMLTextAreaElement | HTMLInputElement | undefined
      const cursor = el && el.selectionStart != null ? el.selectionStart : this.currentValue.length
      const nextMatch = getMentionMatch(
        this.currentValue,
        cursor,
        this.prefixes,
        this.splitChar,
      )
      const prev = this.match
      const same =
        (!prev && !nextMatch) ||
        (Boolean(prev) &&
          Boolean(nextMatch) &&
          prev!.start === nextMatch!.start &&
          prev!.end === nextMatch!.end &&
          prev!.query === nextMatch!.query &&
          prev!.prefix === nextMatch!.prefix)
      if (!same) {
        this.match = nextMatch
        this.open = Boolean(nextMatch)
        if (nextMatch) this.$emit('search', nextMatch.query, nextMatch.prefix)
      } else if (nextMatch) {
        this.open = true
      } else {
        this.open = false
      }
      if (nextMatch) this.$nextTick(() => this.updateDropdownPosition())
    },
    onKeyup(e: KeyboardEvent) {
      if (
        this.open &&
        (e.key === 'ArrowDown' ||
          e.key === 'ArrowUp' ||
          e.key === 'Enter' ||
          e.key === 'Escape')
      ) {
        return
      }
      this.syncMentionFromCursor()
    },
    onInput(e: Event) {
      const el = e.target as HTMLTextAreaElement | HTMLInputElement
      this.commit(el.value)
      this.$nextTick(() => {
        this.syncMentionFromCursor()
        this.syncHighlightScroll()
      })
    },
    onFocus(e: FocusEvent) {
      this.focused = true
      this.$emit('focus', e)
      this.syncMentionFromCursor()
    },
    onBlur(e: FocusEvent) {
      this.focused = false
      this.$emit('blur', e)
      this.blurTimer = setTimeout(() => {
        this.open = false
      }, 150)
    },
    onClear() {
      this.commit('')
      this.open = false
      this.match = null
      this.$emit('clear')
      this.$nextTick(() => {
        const el = this.$refs.inputRef as HTMLTextAreaElement | HTMLInputElement | undefined
        el && el.focus()
      })
    },
    pick(opt: MentionOption) {
      if (opt.disabled || !this.match) return
      const { next, cursor } = applyMentionInsert({
        value: this.currentValue,
        start: this.match.start,
        end: this.match.end,
        prefix: this.match.prefix,
        mentionValue: String(opt.value ?? ''),
        split: this.splitChar,
      })
      const prefix = this.match.prefix
      this.commit(next)
      this.$emit('select', opt, prefix)
      this.open = false
      this.match = null
      this.setCursor(cursor)
    },
    moveActive(delta: number) {
      if (!this.filtered.length) return
      const len = this.filtered.length
      this.activeIndex = (this.activeIndex + delta + len) % len
    },
    handleWholeBackspace(e: KeyboardEvent): boolean {
      if (!this.whole || this.mergedDisabled || this.mergedReadonly) return false
      const el = this.$refs.inputRef as HTMLTextAreaElement | HTMLInputElement | undefined
      if (!el) return false
      const cursor = el.selectionStart != null ? el.selectionStart : this.currentValue.length
      const selectionEnd = el.selectionEnd != null ? el.selectionEnd : cursor
      const hit = findMentionRangeAtCursor(
        this.mentionRanges,
        cursor,
        el.selectionStart != null ? el.selectionStart : cursor,
        selectionEnd,
      )
      if (!hit) return false

      e.preventDefault()
      if (hit.alreadySelected) {
        const next =
          this.currentValue.slice(0, hit.range.start) +
          this.currentValue.slice(hit.range.end)
        this.commit(next)
        this.$emit('whole-remove', { prefix: hit.range.prefix, value: hit.range.value })
        this.setCursor(hit.range.start)
        this.open = false
        return true
      }

      this.setSelection(hit.range.start, hit.range.end)
      this.open = false
      return true
    },
    onKeydown(e: KeyboardEvent) {
      if (this.open && this.filtered.length) {
        if (e.key === 'ArrowDown') {
          e.preventDefault()
          this.moveActive(1)
          return
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault()
          this.moveActive(-1)
          return
        }
        if (e.key === 'Enter') {
          e.preventDefault()
          const opt = this.filtered[this.activeIndex]
          if (opt) this.pick(opt)
          return
        }
        if (e.key === 'Escape') {
          e.preventDefault()
          this.open = false
          return
        }
      }

      if (e.key === 'Backspace') {
        this.handleWholeBackspace(e)
      }
    },
    optionClass(opt: MentionOption, index: number) {
      return mentionOptionClassName(opt, index === this.activeIndex)
    },
    focus() {
      const el = this.$refs.inputRef as HTMLTextAreaElement | HTMLInputElement | undefined
      el && el.focus()
    },
    blur() {
      const el = this.$refs.inputRef as HTMLTextAreaElement | HTMLInputElement | undefined
      el && el.blur()
    },
  },
})
</script>
