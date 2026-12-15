<template>
  <div ref="root" :class="wrapperClass" @keydown.esc.prevent="close">
    <div class="yp-auto-complete__inner">
      <div :class="inputWrapClass">
        <input
          ref="input"
          class="yp-input__inner"
          type="text"
          role="combobox"
          :aria-expanded="isOpen ? 'true' : 'false'"
          aria-autocomplete="list"
          :value="displayValue"
          :placeholder="placeholder"
          :disabled="disabled"
          :readonly="readonly"
          @input="onInput"
          @focus="onFocus"
          @blur="onBlur"
          @keydown="onKeydown"
        />
        <span v-if="showLoading || showClear" class="yp-input__suffix">
          <span v-if="showLoading" class="yp-input__loading" aria-hidden="true" />
          <button
            v-if="showClear"
            type="button"
            class="yp-input__clear"
            aria-label="清空"
            tabindex="-1"
            @mousedown.prevent
            @click="onClear"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="6.2" />
              <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" />
            </svg>
          </button>
        </span>
      </div>
      <div
        v-show="isOpen"
        role="listbox"
        :class="dropdownClass"
        :style="dropdownStyle"
      >
        <div v-if="showLoading" class="yp-auto-complete-dropdown__loading">加载中</div>
        <template v-else-if="suggestions.length">
          <div
            v-for="(opt, index) in suggestions"
            :key="opt.value + '-' + index"
            role="option"
            :class="optionClass(opt, index)"
            @mousedown.prevent="pick(opt)"
            @mouseenter="activeIndex = index"
          >
            <template v-if="doHighlight">
              <span
                v-for="(part, pi) in highlightParts(opt)"
                :key="pi"
                :class="part.matched ? 'yp-auto-complete-dropdown__mark' : undefined"
              >{{ part.text }}</span>
            </template>
            <template v-else>{{ opt.label || opt.value }}</template>
          </div>
        </template>
        <div v-else class="yp-auto-complete-dropdown__empty">{{ emptyText }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  autoCompleteClassName,
  autoCompleteDropdownClassName,
  autoCompleteOptionClassName,
  filterAutoCompleteOptions,
  highlightAutoCompleteLabel,
  resolveAutoCompleteClearable,
  resolveAutoCompleteDebounce,
  resolveAutoCompleteEmptyText,
  resolveAutoCompleteFilterOption,
  resolveAutoCompleteFitWidth,
  resolveAutoCompleteHighlightFirst,
  resolveAutoCompleteOptions,
  resolveAutoCompletePopupClass,
  runAutoCompleteFetch,
  type AutoCompleteOption,
} from 'yp-shared'
import { bindClickOutside, unbindClickOutside } from '../utils/clickOutside'

export default Vue.extend({
  name: 'YpAutoComplete',
  props: {
    value: { type: String, default: '' },
    options: { type: Array, default: () => [] },
    dataSource: Array,
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    clearable: Boolean,
    allowClear: Boolean,
    placeholder: { type: String, default: '请输入' },
    block: Boolean,
    status: String,
    loading: Boolean,
    hideLoading: Boolean,
    filterOption: { type: [Boolean, Function], default: undefined },
    filter: { type: [Boolean, Function], default: undefined },
    highlightKeyword: { type: Boolean, default: true },
    fetchSuggestions: Function,
    debounce: Number,
    triggerOnFocus: { type: Boolean, default: true },
    selectWhenUnmatched: Boolean,
    defaultActiveFirstOption: { type: Boolean, default: undefined },
    highlightFirstItem: { type: Boolean, default: undefined },
    backfill: Boolean,
    blurAfterSelect: Boolean,
    clearAfterSelect: Boolean,
    notFoundContent: String,
    empty: String,
    noDataText: String,
    open: { type: Boolean, default: undefined },
    defaultOpen: { type: Boolean, default: undefined },
    fitInputWidth: { type: Boolean, default: undefined },
    popupMatchSelectWidth: { type: Boolean, default: undefined },
    filterable: { type: Boolean, default: undefined },
    popupClassName: String,
    popperClass: String,
    valueKey: String,
    maxHeight: [Number, String],
  },
  data() {
    return {
      innerOpen: Boolean(this.defaultOpen),
      activeIndex: -1,
      remoteOptions: [] as AutoCompleteOption[],
      remoteLoading: false,
      backfillCache: null as string | null,
      panelPos: { top: 0, left: 0, width: 200 },
      fetchTimer: null as ReturnType<typeof setTimeout> | null,
    }
  },
  computed: {
    isRemote(): boolean {
      return Boolean(this.fetchSuggestions)
    },
    isOpen(): boolean {
      return this.open !== undefined && this.open !== null ? Boolean(this.open) : this.innerOpen
    },
    displayValue(): string {
      return this.backfillCache != null && this.isOpen ? this.backfillCache : this.value
    },
    showLoading(): boolean {
      return Boolean((this.loading || this.remoteLoading) && !this.hideLoading)
    },
    showClear(): boolean {
      return (
        resolveAutoCompleteClearable(this) &&
        !!this.value &&
        !this.disabled &&
        !this.readonly
      )
    },
    doHighlight(): boolean {
      return this.highlightKeyword !== false && !this.isRemote
    },
    emptyText(): string {
      return resolveAutoCompleteEmptyText(this)
    },
    fitWidth(): boolean {
      return resolveAutoCompleteFitWidth(this)
    },
    highlightFirst(): boolean {
      return resolveAutoCompleteHighlightFirst(this)
    },
    filterOptionResolved() {
      return resolveAutoCompleteFilterOption(this)
    },
    staticOptions(): AutoCompleteOption[] {
      return resolveAutoCompleteOptions(this)
    },
    suggestions(): AutoCompleteOption[] {
      if (this.isRemote) return this.remoteOptions.filter((o) => !o.disabled)
      return filterAutoCompleteOptions(this.staticOptions, this.value, this.filterOptionResolved)
    },
    wrapperClass(): string {
      return autoCompleteClassName({
        ...this.$props,
        open: this.isOpen,
        loading: this.showLoading,
      } as never)
    },
    inputWrapClass(): string {
      const size = this.size
      const sizeClass =
        size && size !== 'md' && size !== 'medium' && size !== 'default'
          ? `yp-input--${
              size === 'small' || size === 'sm'
                ? 'sm'
                : size === 'large' || size === 'lg'
                  ? 'lg'
                  : size
            }`
          : ''
      return [
        'yp-input',
        sizeClass,
        this.disabled && 'yp-input--disabled',
        this.status && `yp-input--${this.status}`,
        (this.showClear || this.showLoading) && 'yp-input--with-suffix',
      ]
        .filter(Boolean)
        .join(' ')
    },
    dropdownClass(): string {
      return autoCompleteDropdownClassName(
        this.isOpen,
        false,
        resolveAutoCompletePopupClass(this),
      )
    },
    dropdownStyle(): Record<string, string> {
      return {
        minWidth: '100%',
        ...(this.maxHeight != null
          ? {
              maxHeight:
                typeof this.maxHeight === 'number' ? `${this.maxHeight}px` : String(this.maxHeight),
              overflow: 'auto',
            }
          : {}),
      }
    },
  },
  watch: {
    isOpen(v: boolean) {
      if (v && this.highlightFirst && this.suggestions.length) this.activeIndex = 0
      if (!v) {
        this.activeIndex = -1
        this.backfillCache = null
      }
    },
  },
  mounted() {
    bindClickOutside(this, () => this.$refs.root as HTMLElement, () => {
      if (this.isOpen) this.close()
    })
  },
  beforeDestroy() {
    unbindClickOutside(this)
    if (this.fetchTimer) clearTimeout(this.fetchTimer)
  },
  methods: {
    setOpen(next: boolean) {
      if (this.open === undefined || this.open === null) this.innerOpen = next
      this.$emit('update:open', next)
      this.$emit('openChange', next)
      this.$emit('dropdownVisibleChange', next)
    },
    close() {
      this.setOpen(false)
    },
    commit(v: string) {
      this.$emit('input', v)
      this.$emit('change', v)
    },
    async fetchRemote(query: string) {
      if (!this.fetchSuggestions) return
      this.remoteLoading = true
      try {
        this.remoteOptions = await runAutoCompleteFetch(this.fetchSuggestions as never, query)
      } finally {
        this.remoteLoading = false
      }
      this.setOpen(true)
      if (this.highlightFirst && this.remoteOptions.length) this.activeIndex = 0
    },
    requestSuggestions(query: string, immediate = false) {
      this.$emit('search', query)
      if (!this.isRemote) {
        this.setOpen(true)
        return
      }
      if (this.fetchTimer) clearTimeout(this.fetchTimer)
      const wait = immediate ? 0 : resolveAutoCompleteDebounce(this)
      if (wait <= 0) {
        void this.fetchRemote(query)
        return
      }
      this.fetchTimer = setTimeout(() => {
        this.fetchTimer = null
        void this.fetchRemote(query)
      }, wait)
    },
    onInput(e: Event) {
      const v = (e.target as HTMLInputElement).value
      this.backfillCache = null
      this.commit(v)
      this.requestSuggestions(v)
    },
    onFocus(e: FocusEvent) {
      this.$emit('focus', e)
      if (this.disabled || this.readonly) return
      if (this.triggerOnFocus !== false) {
        this.requestSuggestions(this.value, true)
        this.setOpen(true)
      }
    },
    onBlur(e: FocusEvent) {
      this.$emit('blur', e)
    },
    onClear() {
      this.commit('')
      this.$emit('clear')
      this.remoteOptions = []
      this.requestSuggestions('', true)
      ;(this.$refs.input as HTMLInputElement | undefined)?.focus()
    },
    pick(opt: AutoCompleteOption) {
      if (opt.disabled) return
      this.backfillCache = null
      if (this.clearAfterSelect) this.commit('')
      else this.commit(opt.value)
      this.$emit('select', opt.value, opt)
      this.close()
      const input = this.$refs.input as HTMLInputElement | undefined
      if (this.blurAfterSelect) input?.blur()
      else input?.focus()
    },
    optionClass(opt: AutoCompleteOption, index: number) {
      return autoCompleteOptionClassName(opt, this.activeIndex === index, opt.value === this.value)
    },
    highlightParts(opt: AutoCompleteOption) {
      return highlightAutoCompleteLabel(opt.label || opt.value, this.value)
    },
    onKeydown(e: KeyboardEvent) {
      if (this.disabled || this.readonly) return
      const list = this.suggestions
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        if (!this.isOpen) {
          this.requestSuggestions(this.value, true)
          this.setOpen(true)
          return
        }
        if (!list.length) return
        this.activeIndex = this.activeIndex < list.length - 1 ? this.activeIndex + 1 : 0
        if (this.backfill) this.backfillCache = list[this.activeIndex]?.value || null
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        if (!this.isOpen || !list.length) return
        this.activeIndex = this.activeIndex <= 0 ? list.length - 1 : this.activeIndex - 1
        if (this.backfill) this.backfillCache = list[this.activeIndex]?.value || null
      } else if (e.key === 'Enter') {
        if (this.isOpen && this.activeIndex >= 0 && list[this.activeIndex]) {
          e.preventDefault()
          this.pick(list[this.activeIndex])
        } else if (this.selectWhenUnmatched) {
          this.$emit('select', this.value, { value: this.value, label: this.value })
        }
      }
    },
  },
})
</script>
