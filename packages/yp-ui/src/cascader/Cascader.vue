<template>
  <div
    ref="root"
    :class="[wrapperClass, { 'yp-cascader--open': open, 'yp-cascader--show-search': isFilterable }]"
    @keydown.escape.prevent="close"
  >
    <div
      class="yp-cascader__selector"
      :tabindex="isFilterable || disabled || readonly ? -1 : 0"
      @mousedown="onSelectorMouseDown"
      @click="onSelectorClick"
    >
      <div v-if="isMultiple" class="yp-cascader__selection yp-cascader__selection--multiple">
        <span v-for="(tag, i) in visibleTags" :key="tag.key" class="yp-input-tag__tag">
          {{ tag.label }}
          <button
            v-if="!disabled && !readonly"
            type="button"
            class="yp-cascader__tag-close"
            @click.stop="removePathAt(i)"
            @mousedown.stop
          >×</button>
        </span>
        <span v-if="collapsedCount > 0" class="yp-cascader__tag-rest">+{{ collapsedCount }}</span>
        <input
          v-if="isFilterable"
          ref="searchInput"
          type="text"
          class="yp-cascader__search yp-cascader__search--inline"
          :value="filterQuery"
          :placeholder="multiPaths.length ? '' : placeholder"
          :disabled="disabled"
          @input="onSearchInput"
          @focus="onSearchFocus"
          @click.stop
          @mousedown.stop
        />
        <span v-else-if="!multiPaths.length" class="yp-cascader__placeholder">{{ placeholder }}</span>
      </div>
      <div v-else class="yp-cascader__selection yp-cascader__selection--single">
        <template v-if="isFilterable && open">
          <input
            ref="searchInput"
            type="text"
            class="yp-cascader__search yp-cascader__search--active"
            :value="filterQuery"
            :placeholder="displayText || placeholder"
            :disabled="disabled"
            @input="onSearchInput"
            @focus="onSearchFocus"
            @click.stop
            @mousedown.stop
          />
        </template>
        <template v-else>
          <span v-if="displayText" class="yp-cascader__value">{{ displayText }}</span>
          <span v-else class="yp-cascader__placeholder">{{ placeholder }}</span>
        </template>
      </div>
      <button v-if="showClear" type="button" class="yp-cascader__clear" @click.stop="onClear" @mousedown.stop>×</button>
      <span v-if="showArrowResolved && !loading" class="yp-cascader__arrow" aria-hidden="true" />
    </div>
    <div
      v-show="open"
      ref="dropdown"
      :class="[dropdownClass, 'yp-cascader-dropdown--portal']"
      :style="dropdownStyle"
    >
      <div v-if="isFilterable && filterQuery.trim()" class="yp-cascader-dropdown__search-list">
        <div v-if="filteredFlat.length" class="yp-cascader-dropdown__list">
          <div
            v-for="item in filteredFlat"
            :key="item.path.join('/')"
            :class="['yp-cascader-panel__item', item.disabled && 'yp-cascader-panel__item--disabled']"
            @mousedown.prevent
            @click.stop="onPickFlat(item)"
          >{{ item.labels.join(separator) }}</div>
        </div>
        <div v-else class="yp-cascader-dropdown__empty">{{ emptyText }}</div>
      </div>
      <div v-else class="yp-cascader-dropdown__menus">
        <div v-for="(panel, idx) in panels" :key="idx" class="yp-cascader-panel">
          <div
            v-for="item in panel"
            :key="String(item.value)"
            :class="panelItemClass(item, idx)"
            @click.stop="onPick(item, idx)"
            @mouseenter="onHoverExpand(item, idx)"
            @mousedown.prevent
          >
            <span>{{ item.label }}</span>
            <span v-if="item.children && item.children.length" class="yp-cascader-panel__arrow">›</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import Vue from 'vue'
import {
  cascaderClassName,
  cascaderDropdownClassName,
  filterCascaderFlatOptions,
  flattenCascaderOptions,
  getCascaderLabelPath,
  isCascaderValueEmpty,
  normalizeCascaderOptions,
  resolveCascaderChangeOnSelect,
  resolveCascaderClearable,
  resolveCascaderCollapseCount,
  resolveCascaderEmptyText,
  resolveCascaderExpandTrigger,
  resolveCascaderFieldNames,
  resolveCascaderFilterable,
  resolveCascaderPopupClass,
  resolveCascaderSeparator,
  resolveCascaderShowPath,
  type CascaderFlatOption,
  type CascaderOption,
  type CascaderPath,
} from 'yp-shared'
import { bindClickOutside, unbindClickOutside } from '../utils/clickOutside'

export default Vue.extend({
  name: 'YpCascader',
  props: {
    value: { type: [Array, null], default: () => [] },
    options: { type: Array, default: () => [] },
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    clearable: Boolean,
    allowClear: Boolean,
    changeOnSelect: Boolean,
    checkStrictly: Boolean,
    expandTrigger: { type: String, default: 'click' },
    filterable: Boolean,
    showSearch: Boolean,
    multiple: Boolean,
    showAllLevels: { type: Boolean, default: true },
    showPath: { type: Boolean, default: undefined },
    separator: { type: String, default: ' / ' },
    showArrow: { type: Boolean, default: true },
    loading: Boolean,
    loadingText: { type: String, default: '加载中' },
    status: String,
    bordered: { type: Boolean, default: undefined },
    borderless: Boolean,
    collapseTags: Boolean,
    maxTagCount: Number,
    fieldNames: Object,
    keys: Object,
    labelField: String,
    valueField: String,
    childrenField: String,
    popupClassName: String,
    popperClass: String,
    overlayClassName: String,
    placeholder: { type: String, default: '请选择' },
    block: Boolean,
    empty: String,
    noMatchText: String,
    notFoundContent: String,
    filter: Function,
    filterMethod: Function,
  },
  data() {
    return {
      open: false,
      filterQuery: '',
      activePath: [] as CascaderPath,
      panelPos: { top: 0, left: 0, width: 0 },
    }
  },
  computed: {
    isMultiple(): boolean {
      return Boolean(this.multiple)
    },
    isFilterable(): boolean {
      return resolveCascaderFilterable(this.$props as never)
    },
    canSelectAny(): boolean {
      return resolveCascaderChangeOnSelect(this.$props as never)
    },
    expandTriggerResolved() {
      return resolveCascaderExpandTrigger(this.$props as never)
    },
    showPathResolved(): boolean {
      return resolveCascaderShowPath(this.$props as never)
    },
    separator(): string {
      return resolveCascaderSeparator(this.$props as never)
    },
    fieldNamesResolved() {
      return resolveCascaderFieldNames(this.$props as never)
    },
    collapseCount() {
      return resolveCascaderCollapseCount(this.$props as never)
    },
    showArrowResolved(): boolean {
      return this.showArrow !== false
    },
    wrapperClass(): string {
      return cascaderClassName({ ...(this.$props as never), multiple: this.isMultiple })
    },
    dropdownClass(): string {
      return cascaderDropdownClassName(this.open, resolveCascaderPopupClass(this.$props as never))
    },
    dropdownStyle(): Record<string, string> {
      return {
        position: 'fixed',
        top: `${this.panelPos.top}px`,
        left: `${this.panelPos.left}px`,
        zIndex: '3100',
      }
    },
    resolvedOptions(): CascaderOption[] {
      return normalizeCascaderOptions(this.options as never[], this.fieldNamesResolved)
    },
    singlePath(): CascaderPath {
      if (this.isMultiple) return []
      const v = this.value as unknown
      return Array.isArray(v) && v.length && !Array.isArray(v[0]) ? (v as CascaderPath) : []
    },
    multiPaths(): CascaderPath[] {
      if (!this.isMultiple) return []
      const v = this.value as unknown
      if (!Array.isArray(v) || !v.length) return []
      return Array.isArray(v[0]) ? (v as CascaderPath[]) : []
    },
    displayText(): string {
      if (this.isMultiple || !this.singlePath.length) return ''
      return getCascaderLabelPath(
        this.resolvedOptions,
        this.singlePath,
        this.separator,
        this.showPathResolved,
      )
    },
    visibleTags() {
      const all = this.multiPaths.map((p, index) => ({
        key: p.join('/') + index,
        path: p,
        label: getCascaderLabelPath(this.resolvedOptions, p, this.separator, this.showPathResolved),
        index,
      }))
      const max = this.collapseCount
      if (max === false) return all
      return all.slice(0, max)
    },
    collapsedCount(): number {
      const max = this.collapseCount
      if (max === false) return 0
      return Math.max(0, this.multiPaths.length - max)
    },
    showClear(): boolean {
      return (
        resolveCascaderClearable(this.$props as never) &&
        !this.disabled &&
        !this.readonly &&
        !this.loading &&
        !isCascaderValueEmpty(this.value as never, this.isMultiple)
      )
    },
    flatOptions() {
      return flattenCascaderOptions(this.resolvedOptions, this.canSelectAny)
    },
    filteredFlat() {
      const method =
        (typeof this.filter === 'function' ? this.filter : undefined) ||
        (typeof this.filterMethod === 'function' ? this.filterMethod : undefined)
      return filterCascaderFlatOptions(this.flatOptions, this.filterQuery, method as never)
    },
    emptyText(): string {
      return resolveCascaderEmptyText(this.$props as never, Boolean(this.filterQuery.trim()))
    },
    panels(): CascaderOption[][] {
      const result: CascaderOption[][] = []
      let level = this.resolvedOptions
      if (!level.length) return result
      result.push(level)
      const walk = this.activePath.length ? this.activePath : this.isMultiple ? [] : this.singlePath
      for (const v of walk) {
        const node = level.find((o) => o.value === v)
        if (!node || !node.children || !node.children.length) break
        level = node.children
        result.push(level)
      }
      return result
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
    if (dropdown?.parentElement === document.body) document.body.removeChild(dropdown)
    unbindClickOutside(this)
  },
  methods: {
    updatePanelPos() {
      const root = this.$refs.root as HTMLElement | undefined
      const dropdown = this.$refs.dropdown as HTMLElement | undefined
      if (!root || !dropdown) return
      if (dropdown.parentElement !== document.body) document.body.appendChild(dropdown)
      const rect = root.getBoundingClientRect()
      this.panelPos = { top: rect.bottom + 4, left: rect.left, width: rect.width }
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
      this.$nextTick(() => (this.$refs.searchInput as HTMLInputElement | undefined)?.focus())
    },
    setOpen(next: boolean) {
      if (this.open === next) return
      this.open = next
      this.$emit('visible-change', next)
      this.$emit('visibleChange', next)
      if (next) {
        this.filterQuery = ''
        this.activePath = this.isMultiple ? [] : [...this.singlePath]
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
      if (!this.open) this.openDropdown()
      else if (this.isFilterable) this.focusSearch()
      else this.close()
    },
    onSelectorMouseDown(e: MouseEvent) {
      if (this.disabled || this.readonly) return
      const t = e.target as HTMLElement
      if (this.isFilterable && t.tagName !== 'INPUT' && !t.closest('button')) e.preventDefault()
    },
    onSearchFocus() {
      if (!this.open) this.openDropdown()
    },
    onSearchInput(e: Event) {
      this.filterQuery = (e.target as HTMLInputElement).value
      if (!this.open) this.openDropdown()
      this.$emit('search', this.filterQuery)
    },
    panelItemClass(item: CascaderOption, depth: number) {
      return [
        'yp-cascader-panel__item',
        this.activePath[depth] === item.value && 'yp-cascader-panel__item--active',
        item.disabled && 'yp-cascader-panel__item--disabled',
      ]
    },
    onPick(item: CascaderOption, depth: number) {
      if (item.disabled || this.readonly) return
      const next = this.activePath.slice(0, depth)
      next.push(item.value)
      this.activePath = next
      const isLeaf = !item.children || !item.children.length
      if (!this.canSelectAny && !isLeaf) return
      if (this.isMultiple) {
        const exists = this.multiPaths.findIndex(
          (p) => p.length === next.length && p.every((v, i) => v === next[i]),
        )
        const paths = [...this.multiPaths]
        if (exists >= 0) paths.splice(exists, 1)
        else paths.push([...next])
        this.$emit('input', paths)
        this.$emit('change', paths)
        return
      }
      this.$emit('input', next)
      this.$emit('change', next)
      if (isLeaf) this.close()
    },
    onHoverExpand(item: CascaderOption, depth: number) {
      if (this.expandTriggerResolved !== 'hover' || item.disabled) return
      const next = this.activePath.slice(0, depth)
      next.push(item.value)
      this.activePath = next
    },
    onPickFlat(item: CascaderFlatOption) {
      if (item.disabled || this.readonly) return
      if (this.isMultiple) {
        const exists = this.multiPaths.findIndex(
          (p) => p.length === item.path.length && p.every((v, i) => v === item.path[i]),
        )
        const paths = [...this.multiPaths]
        if (exists >= 0) paths.splice(exists, 1)
        else paths.push([...item.path])
        this.$emit('input', paths)
        this.$emit('change', paths)
        this.filterQuery = ''
        return
      }
      this.$emit('input', [...item.path])
      this.$emit('change', [...item.path])
      this.close()
    },
    removePathAt(visibleIndex: number) {
      const tag = this.visibleTags[visibleIndex]
      if (!tag) return
      const paths = this.multiPaths.filter((_, i) => i !== tag.index)
      this.$emit('input', paths)
      this.$emit('change', paths)
    },
    onClear() {
      this.$emit('input', [])
      this.$emit('change', [])
      this.$emit('clear')
      this.filterQuery = ''
    },
  },
})
</script>
