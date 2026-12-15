<template>
  <div
    ref="root"
    :class="[
      wrapperClass,
      {
        'yp-select--open': open,
        'yp-select--searching': Boolean(filterQuery),
        'yp-select--show-search': isFilterable,
      },
    ]"
    @keydown.escape.prevent="close"
  >
    <div
      class="yp-select__selector"
      role="combobox"
      :aria-expanded="open"
      :tabindex="isFilterable || disabled || readonly ? -1 : 0"
      @mousedown="onSelectorMouseDown"
      @click="onSelectorClick"
    >
      <div v-if="isMultiple" class="yp-select__selection yp-select__selection--multiple">
        <span v-for="opt in visibleTags" :key="String(opt.value)" class="yp-input-tag__tag">
          {{ opt.label }}
          <button
            v-if="!disabled && !readonly"
            type="button"
            class="yp-select__tag-close"
            @click.stop="removeTag(opt)"
            @mousedown.stop
          >
            ×
          </button>
        </span>
        <span v-if="collapsedCount > 0" class="yp-select__tag-rest">+{{ collapsedCount }}</span>
        <input
          v-if="isFilterable"
          ref="searchInput"
          type="text"
          class="yp-select__search yp-select__search--inline"
          :value="filterQuery"
          :placeholder="selectedOptions.length ? '' : placeholder"
          :disabled="disabled"
          :readonly="readonly"
          :style="{ width: inlineSearchWidth }"
          @input="onSearchInput"
          @keydown="onSearchKeydown"
          @focus="onSearchFocus"
          @click.stop
          @mousedown.stop
        />
        <span v-else-if="!selectedOptions.length" class="yp-select__placeholder">{{ placeholder }}</span>
      </div>
      <div v-else class="yp-select__selection yp-select__selection--single">
        <template v-if="isFilterable && open">
          <input
            ref="searchInput"
            type="text"
            class="yp-select__search yp-select__search--active"
            :value="filterQuery"
            :placeholder="displayLabel || placeholder"
            :disabled="disabled"
            :readonly="readonly"
            autocomplete="off"
            @input="onSearchInput"
            @keydown="onSearchKeydown"
            @focus="onSearchFocus"
            @click.stop
            @mousedown.stop
          />
        </template>
        <template v-else>
          <span v-if="displayLabel" class="yp-select__value">{{ displayLabel }}</span>
          <span v-else class="yp-select__placeholder">{{ placeholder }}</span>
        </template>
      </div>
      <span v-if="loading" class="yp-select__loading" />
      <button v-else-if="showClear" type="button" class="yp-select__clear" @click.stop="onClear" @mousedown.stop>×</button>
      <span v-if="showArrowResolved && !loading" class="yp-select__arrow" aria-hidden="true" />
    </div>
    <div
      v-show="open"
      ref="dropdown"
      :class="[dropdownClass, 'yp-select-dropdown--portal']"
      :style="dropdownStyle"
    >
      <div v-if="loading" class="yp-select-dropdown__loading">{{ loadingText || '加载中' }}</div>
      <div v-else-if="displayList.length" class="yp-select-dropdown__list" role="listbox">
        <template v-for="item in displayList">
          <div
            v-if="item.kind === 'group'"
            :key="'g-' + item.key"
            class="yp-select-dropdown__group"
          >{{ item.label }}</div>
          <div
            v-else
            :key="String(item.option.value)"
            role="option"
            :class="optionClass(item.option)"
            @click.stop="selectOption(item.option)"
            @mousedown.prevent
          >
            {{ item.option.label }}
          </div>
        </template>
      </div>
      <div v-else class="yp-select-dropdown__empty">{{ emptyText }}</div>
    </div>
  </div>
</template>
<script lang="ts">
import Vue from 'vue'
import {
  filterSelectList,
  flattenSelectList,
  isSelectValueEmpty,
  normalizeSelectOptions,
  resolveSelectAllowCreate,
  resolveSelectClearable,
  resolveSelectClearFilterAfterSelect,
  resolveSelectCollapseCount,
  resolveSelectEmptyText,
  resolveSelectFieldNames,
  resolveSelectFilterable,
  resolveSelectMultiple,
  resolveSelectMultipleLimit,
  resolveSelectPopupClass,
  selectClassName,
  selectDropdownClassName,
  type SelectOption,
} from 'yp-shared'
import { bindClickOutside, unbindClickOutside } from '../utils/clickOutside'

export default Vue.extend({
  name: 'YpSelect',
  props: {
    value: { type: [String, Number, Array], default: null },
    options: { type: Array, default: () => [] },
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    clearable: Boolean,
    allowClear: Boolean,
    filterable: Boolean,
    showSearch: Boolean,
    multiple: Boolean,
    mode: String,
    placeholder: { type: String, default: '请选择' },
    block: Boolean,
    loading: Boolean,
    loadingText: { type: String, default: '加载中' },
    remote: Boolean,
    remoteMethod: Function,
    allowCreate: Boolean,
    tag: Boolean,
    multipleLimit: { type: Number, default: 0 },
    max: Number,
    collapseTags: Boolean,
    maxTagCount: Number,
    noMatchText: String,
    noDataText: String,
    notFoundContent: String,
    empty: String,
    showArrow: { type: Boolean, default: true },
    status: String,
    bordered: { type: Boolean, default: undefined },
    borderless: Boolean,
    popupClassName: String,
    popperClass: String,
    overlayClassName: String,
    fieldNames: Object,
    keys: Object,
    maxHeight: [Number, String],
    filterPlaceholder: { type: String, default: '搜索' },
    filter: Function,
    filterMethod: Function,
    // 必须 default: true —— [Boolean, Function] 缺省会被 Vue 铸成 false，导致不过滤
    filterOption: { type: [Boolean, Function], default: true },
    labelField: String,
    valueField: String,
    childrenField: String,
    clearFilterAfterSelect: { type: Boolean, default: true },
  },
  data() {
    return {
      open: false,
      filterQuery: '',
      panelPos: { top: 0, left: 0, width: 0 },
    }
  },
  computed: {
    isMultiple(): boolean {
      return resolveSelectMultiple(this.$props as never)
    },
    isFilterable(): boolean {
      return resolveSelectFilterable(this.$props as never)
    },
    isClearable(): boolean {
      return resolveSelectClearable(this.$props as never)
    },
    isAllowCreate(): boolean {
      return resolveSelectAllowCreate(this.$props as never)
    },
    multipleLimitResolved(): number {
      return resolveSelectMultipleLimit(this.$props as never)
    },
    collapseCount(): number | false {
      return resolveSelectCollapseCount(this.$props as never)
    },
    wrapperClass(): string {
      return selectClassName({
        ...(this.$props as never),
        multiple: this.isMultiple,
      })
    },
    dropdownClass(): string {
      return selectDropdownClassName(this.open, resolveSelectPopupClass(this.$props as never))
    },
    dropdownStyle(): Record<string, string> {
      const style: Record<string, string> = {
        position: 'fixed',
        top: `${this.panelPos.top}px`,
        left: `${this.panelPos.left}px`,
        width: `${this.panelPos.width}px`,
        minWidth: `${this.panelPos.width}px`,
        zIndex: '3100',
      }
      if (this.maxHeight != null) {
        style.maxHeight =
          typeof this.maxHeight === 'number' ? `${this.maxHeight}px` : String(this.maxHeight)
        style.overflow = 'auto'
      }
      return style
    },
    inlineSearchWidth(): string {
      const q = this.filterQuery
      if (!q && !this.selectedOptions.length) return '100%'
      const chars = Math.max(q.length, 1) + 1
      return `${Math.min(Math.max(chars, 2), 20)}em`
    },
    showArrowResolved(): boolean {
      return this.showArrow !== false
    },
    fieldNamesResolved() {
      return resolveSelectFieldNames(this.$props as never)
    },
    resolvedOptions(): SelectOption[] {
      return normalizeSelectOptions(this.options as never[], this.fieldNamesResolved)
    },
    displayList(): Array<
      | { kind: 'group'; key: string | number; label: string }
      | { kind: 'option'; option: SelectOption }
    > {
      let list = flattenSelectList(this.options as never[], this.fieldNamesResolved)
      if (!this.remote && this.isFilterable && this.filterOption !== false) {
        const method =
          (typeof this.filter === 'function' ? this.filter : undefined) ||
          (typeof this.filterMethod === 'function' ? this.filterMethod : undefined) ||
          (typeof this.filterOption === 'function' ? this.filterOption : undefined)
        list = filterSelectList(list, this.filterQuery, method as never)
      }
      const q = this.filterQuery.trim()
      if (
        this.isAllowCreate &&
        this.isFilterable &&
        q &&
        !list.some(
          (item) =>
            item.kind === 'option' &&
            (item.option.label === q || String(item.option.value) === q),
        )
      ) {
        list = [{ kind: 'option', option: { value: q, label: q } }, ...list]
      }
      return list
    },
    displayOptions(): SelectOption[] {
      return this.displayList
        .filter((i) => i.kind === 'option')
        .map((i) => (i as { kind: 'option'; option: SelectOption }).option)
    },
    emptyText(): string {
      return resolveSelectEmptyText(this.$props as never, Boolean(this.filterQuery.trim()))
    },
    selectedOptions(): SelectOption[] {
      if (!this.isMultiple || !Array.isArray(this.value)) return []
      return this.resolvedOptions.filter((o) => (this.value as Array<string | number>).includes(o.value))
    },
    visibleTags(): SelectOption[] {
      const max = this.collapseCount
      if (max === false) return this.selectedOptions
      return this.selectedOptions.slice(0, max)
    },
    collapsedCount(): number {
      const max = this.collapseCount
      if (max === false) return 0
      return Math.max(0, this.selectedOptions.length - max)
    },
    displayLabel(): string {
      if (this.isMultiple) return ''
      const v = this.value
      if (v == null || v === '') return ''
      return this.resolvedOptions.find((o) => o.value === v)?.label ?? String(v)
    },
    showClear(): boolean {
      return (
        this.isClearable &&
        !this.disabled &&
        !this.readonly &&
        !this.loading &&
        !isSelectValueEmpty(this.value as never, this.isMultiple)
      )
    },
  },
  mounted() {
    bindClickOutside(
      this,
      [() => this.$refs.root as HTMLElement, () => this.$refs.dropdown as HTMLElement],
      () => {
        this.open = false
        this.filterQuery = ''
      },
    )
  },
  beforeDestroy() {
    this.unbindPanelListeners()
    const dropdown = this.$refs.dropdown as HTMLElement | undefined
    if (dropdown?.parentElement === document.body) {
      document.body.removeChild(dropdown)
    }
    unbindClickOutside(this)
  },
  methods: {
    updatePanelPos() {
      const root = this.$refs.root as HTMLElement | undefined
      const dropdown = this.$refs.dropdown as HTMLElement | undefined
      if (!root || !dropdown) return
      if (dropdown.parentElement !== document.body) {
        document.body.appendChild(dropdown)
      }
      const rect = root.getBoundingClientRect()
      this.panelPos = {
        top: rect.bottom + 4,
        left: rect.left,
        width: Math.max(rect.width, 120),
      }
    },
    bindPanelListeners() {
      window.addEventListener('resize', this.updatePanelPos)
      window.addEventListener('scroll', this.updatePanelPos, true)
    },
    unbindPanelListeners() {
      window.removeEventListener('resize', this.updatePanelPos)
      window.removeEventListener('scroll', this.updatePanelPos, true)
    },
    focusSearch() {
      this.$nextTick(() => {
        ;(this.$refs.searchInput as HTMLInputElement | undefined)?.focus()
      })
    },
    optionClass(opt: SelectOption) {
      const selected = this.isMultiple
        ? Array.isArray(this.value) && (this.value as Array<string | number>).includes(opt.value)
        : this.value === opt.value
      return [
        'yp-select-dropdown__option',
        selected && 'yp-select-dropdown__option--selected',
        opt.disabled && 'yp-select-dropdown__option--disabled',
      ]
    },
    setOpen(next: boolean) {
      if (this.open === next) return
      this.open = next
      this.$emit('visible-change', next)
      this.$emit('visibleChange', next)
      if (next) {
        this.filterQuery = ''
        this.$nextTick(() => {
          this.updatePanelPos()
          this.bindPanelListeners()
          if (this.isFilterable) this.focusSearch()
        })
      } else {
        this.filterQuery = ''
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
    onSelectorClick() {
      if (this.disabled || this.readonly) return
      if (!this.open) {
        this.openDropdown()
        return
      }
      if (this.isFilterable) {
        this.focusSearch()
        return
      }
      this.close()
    },
    onSelectorMouseDown(e: MouseEvent) {
      if (this.disabled || this.readonly) return
      const t = e.target as HTMLElement
      if (this.isFilterable && t.tagName !== 'INPUT' && !t.closest('button')) {
        e.preventDefault()
      }
    },
    onSearchFocus() {
      if (!this.open && !this.disabled && !this.readonly) this.openDropdown()
    },
    selectOption(opt: SelectOption) {
      if (opt.disabled || this.readonly) return
      if (this.isMultiple) {
        const current = Array.isArray(this.value) ? [...(this.value as Array<string | number>)] : []
        const idx = current.indexOf(opt.value)
        if (idx >= 0) {
          current.splice(idx, 1)
          this.$emit('remove-tag', opt.value)
          this.$emit('removeTag', opt.value)
        } else {
          if (this.multipleLimitResolved > 0 && current.length >= this.multipleLimitResolved) return
          current.push(opt.value)
          this.$emit('select', opt.value, opt)
        }
        this.$emit('input', current)
        this.$emit('change', current)
        if (resolveSelectClearFilterAfterSelect(this.$props as never)) this.filterQuery = ''
        this.focusSearch()
        return
      }
      this.$emit('select', opt.value, opt)
      this.$emit('input', opt.value)
      this.$emit('change', opt.value)
      this.close()
    },
    removeTag(opt: SelectOption) {
      if (!Array.isArray(this.value)) return
      const current = (this.value as Array<string | number>).filter((v) => v !== opt.value)
      this.$emit('remove-tag', opt.value)
      this.$emit('removeTag', opt.value)
      this.$emit('input', current)
      this.$emit('change', current)
    },
    onClear() {
      const empty = this.isMultiple ? [] : null
      this.$emit('input', empty)
      this.$emit('change', empty)
      this.$emit('clear')
      this.filterQuery = ''
      if (this.isFilterable) this.focusSearch()
    },
    onSearchInput(e: Event) {
      const q = (e.target as HTMLInputElement).value
      this.filterQuery = q
      if (!this.open) this.openDropdown()
      else this.updatePanelPos()
      this.$emit('search', q)
      if (this.remote && typeof this.remoteMethod === 'function') {
        this.remoteMethod(q)
      }
    },
    onSearchKeydown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.stopPropagation()
        this.close()
        return
      }
      if (e.key === 'Backspace' && this.isMultiple && !this.filterQuery && this.selectedOptions.length) {
        const last = this.selectedOptions[this.selectedOptions.length - 1]
        if (last) this.removeTag(last)
        return
      }
      if (e.key === 'Enter' && this.open) {
        e.preventDefault()
        const first = this.displayOptions.find((o) => !o.disabled)
        if (first) this.selectOption(first)
      }
    },
  },
})
</script>
