<template>
  <div ref="root" :class="wrapperClass">
    <div
      class="yp-tree-select__selector"
      :tabindex="isFilterable || disabled ? -1 : 0"
      @mousedown="onSelectorMouseDown"
      @click="onSelectorClick"
    >
      <div v-if="isMultiple" class="yp-tree-select__selection yp-tree-select__selection--multiple">
        <span
          v-for="item in visibleTags"
          :key="String(item.value)"
          class="yp-tree-select__tag"
        >
          {{ item.label }}
          <button
            v-if="!disabled && !readonly"
            type="button"
            class="yp-tree-select__tag-close"
            @click.stop="removeTag(item.value)"
          >
            ×
          </button>
        </span>
        <span v-if="collapsedCount > 0" class="yp-tree-select__tag-rest">+{{ collapsedCount }}</span>
        <input
          v-if="isFilterable"
          ref="search"
          type="text"
          class="yp-tree-select__search"
          :value="filterQuery"
          :placeholder="selectedItems.length ? '' : placeholder"
          :disabled="disabled"
          @input="onSearchInput"
          @click.stop
        />
        <span v-else-if="!selectedItems.length" class="yp-tree-select__placeholder">
          {{ placeholder }}
        </span>
      </div>
      <div v-else class="yp-tree-select__selection yp-tree-select__selection--single">
        <input
          v-if="isFilterable"
          ref="search"
          type="text"
          class="yp-tree-select__search yp-tree-select__search--active"
          :value="filterQuery"
          :placeholder="singleLabel || placeholder"
          :disabled="disabled"
          @input="onSearchInput"
          @focus="onSearchFocus"
          @click.stop
          @mousedown.stop
        />
        <template v-else>
          <span v-if="singleLabel" class="yp-tree-select__value">{{ singleLabel }}</span>
          <span v-else class="yp-tree-select__placeholder">{{ placeholder }}</span>
        </template>
      </div>
      <button v-if="showClear" type="button" class="yp-tree-select__clear" @click.stop="onClear">
        ×
      </button>
      <span class="yp-tree-select__arrow" aria-hidden="true" />
    </div>

    <div v-show="open" :class="dropdownClass">
      <tree-select-nodes
        v-if="filteredTree.length"
        :nodes="filteredTree"
        :expanded-map="expandedMap"
        :loading-map="loadingMap"
        :loaded-map="loadedMap"
        :has-loader="hasLoader"
        :checkable="isCheckable"
        :disabled="disabled"
        :show-line="isShowLine"
        :force-expand="isFiltering"
        :checked-values="checkedValues"
        @toggle="toggleExpand"
        @node-click="onNodeClick"
        @check="onCheckChange"
      />
      <div v-else class="yp-tree-select-dropdown__empty">{{ emptyText }}</div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { type PropType } from 'vue'
import {
  applyTreeSelectCheckStrategy,
  cascadeToggleTreeSelectValue,
  collectExpandableValues,
  collectLoadedTreeSelectKeys,
  filterTreeSelectNodes,
  flattenNormalizedTree,
  isTreeSelectNodeChecked,
  normalizeTreeSelectNodes,
  normalizeTreeSelectValue,
  resolveTreeSelectCheckStrategy,
  resolveTreeSelectCheckStrictly,
  resolveTreeSelectCheckable,
  resolveTreeSelectClearable,
  resolveTreeSelectData,
  resolveTreeSelectDefaultExpandAll,
  resolveTreeSelectEmptyText,
  resolveTreeSelectFilterFn,
  resolveTreeSelectFilterable,
  resolveTreeSelectHasLoader,
  resolveTreeSelectMaxTagCount,
  resolveTreeSelectMultiple,
  resolveTreeSelectShowLine,
  toggleTreeSelectValue,
  treeSelectClassName,
  treeSelectDropdownClassName,
  treeSelectNodeExpandable,
  treeSelectNodeNeedsLoad,
  updateTreeSelectChildren,
  type NormalizedTreeSelectNode,
  type TreeSelectFieldNames,
  type TreeSelectModelValue,
  type TreeSelectOption,
  type TreeSelectValue,
} from 'yp-shared'
import { bindClickOutside, unbindClickOutside } from '../utils/clickOutside'
import TreeSelectNodes from './TreeSelectNodes.vue'

export default Vue.extend({
  name: 'YpTreeSelect',
  components: { TreeSelectNodes },
  props: {
    value: { type: [String, Number, Array, null] as PropType<TreeSelectModelValue>, default: null },
    options: { type: Array as PropType<TreeSelectOption[]>, default: () => [] },
    data: Array as PropType<TreeSelectOption[]>,
    treeData: Array as PropType<TreeSelectOption[]>,
    fieldNames: Object as PropType<TreeSelectFieldNames>,
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    clearable: Boolean,
    allowClear: Boolean,
    placeholder: { type: String, default: '请选择' },
    block: Boolean,
    status: String,
    loading: Boolean,
    multiple: Boolean,
    showCheckbox: Boolean,
    treeCheckable: Boolean,
    checkable: Boolean,
    checkStrictly: Boolean,
    treeCheckStrictly: Boolean,
    cascade: Boolean,
    showCheckedStrategy: String,
    checkStrategy: String,
    onlyLeaf: Boolean,
    filterable: Boolean,
    showSearch: Boolean,
    showLine: Boolean,
    treeLine: Boolean,
    borderless: Boolean,
    bordered: Boolean,
    defaultExpandAll: Boolean,
    treeDefaultExpandAll: Boolean,
    expandedKeys: Array as PropType<TreeSelectValue[]>,
    defaultExpandedKeys: Array as PropType<TreeSelectValue[]>,
    maxTagCount: [Number, String] as PropType<number | 'responsive'>,
    maxCollapseTags: Number,
    collapseTags: Boolean,
    clearFilterAfterSelect: { type: Boolean, default: true },
    lazy: Boolean,
    loadData: Function,
    load: Function,
    onLoad: Function,
  },
  data() {
    const initial = resolveTreeSelectData(this.$props)
    const normalized = normalizeTreeSelectNodes(initial, this.fieldNames)
    const loaded = collectLoadedTreeSelectKeys(normalized)
    const loadedMap: Record<string, boolean> = {}
    loaded.forEach((k) => {
      loadedMap[String(k)] = true
    })
    return {
      open: false,
      filterQuery: '',
      expandedMap: {} as Record<string, boolean>,
      loadingMap: {} as Record<string, boolean>,
      loadedMap,
      localOptions: initial as TreeSelectOption[],
      inner: this.value as TreeSelectModelValue,
    }
  },
  computed: {
    isMultiple(): boolean {
      return resolveTreeSelectMultiple(this.$props)
    },
    isCheckable(): boolean {
      return resolveTreeSelectCheckable(this.$props)
    },
    isFilterable(): boolean {
      return resolveTreeSelectFilterable(this.$props)
    },
    isFiltering(): boolean {
      return this.isFilterable && Boolean(this.filterQuery.trim())
    },
    isShowLine(): boolean {
      return resolveTreeSelectShowLine(this.$props)
    },
    isStrict(): boolean {
      return resolveTreeSelectCheckStrictly(this.$props)
    },
    checkStrategyResolved(): 'all' | 'parent' | 'child' {
      return resolveTreeSelectCheckStrategy(this.$props)
    },
    hasLoader(): boolean {
      return resolveTreeSelectHasLoader(this.$props)
    },
    emptyText(): string {
      return resolveTreeSelectEmptyText(this.$props)
    },
    tree() {
      return normalizeTreeSelectNodes(this.localOptions, this.fieldNames)
    },
    flatAll() {
      return flattenNormalizedTree(this.tree)
    },
    filteredTree() {
      if (!this.isFilterable || !this.filterQuery.trim()) return this.tree
      return filterTreeSelectNodes(
        this.tree,
        this.filterQuery,
        resolveTreeSelectFilterFn(this.$props),
      )
    },
    loadedSet(): Set<TreeSelectValue> {
      return new Set(
        Object.keys(this.loadedMap)
          .filter((k) => this.loadedMap[k])
          .map((k) => (Number.isNaN(Number(k)) ? k : Number(k))),
      )
    },
    expandedSet(): Set<TreeSelectValue> {
      return new Set(
        Object.keys(this.expandedMap)
          .filter((k) => this.expandedMap[k])
          .map((k) => (Number.isNaN(Number(k)) ? k : Number(k))),
      )
    },
    currentValue(): TreeSelectModelValue {
      return normalizeTreeSelectValue(this.inner, this.isMultiple || this.isCheckable)
    },
    checkedValues(): TreeSelectValue[] {
      const v = this.currentValue
      if (Array.isArray(v)) return v
      if (v != null) return [v as TreeSelectValue]
      return []
    },
    selectedItems() {
      const values = applyTreeSelectCheckStrategy(
        this.flatAll,
        this.checkedValues,
        this.checkStrategyResolved,
      )
      return values.map((val) => ({
        value: val,
        label: this.flatAll.find((n) => n.value === val)?.label ?? String(val),
      }))
    },
    maxTag() {
      return resolveTreeSelectMaxTagCount(this.$props)
    },
    visibleTags() {
      if (this.maxTag == null || this.maxTag === 'responsive') return this.selectedItems
      return this.selectedItems.slice(0, Math.max(0, Number(this.maxTag)))
    },
    collapsedCount(): number {
      if (this.maxTag == null || this.maxTag === 'responsive') return 0
      return Math.max(0, this.selectedItems.length - Number(this.maxTag))
    },
    singleLabel(): string {
      return this.selectedItems[0]?.label ?? ''
    },
    showClear(): boolean {
      if (!resolveTreeSelectClearable(this.$props) || this.disabled || this.readonly) return false
      if (Array.isArray(this.currentValue)) return this.currentValue.length > 0
      return this.currentValue != null
    },
    wrapperClass(): string {
      return treeSelectClassName({
        ...this.$props,
        open: this.open,
        multiple: this.isMultiple,
        filterable: this.isFilterable,
      })
    },
    dropdownClass(): string {
      return treeSelectDropdownClassName(this.open, undefined, { showLine: this.isShowLine })
    },
  },
  watch: {
    value(v: TreeSelectModelValue) {
      this.inner = v
    },
    options: {
      deep: true,
      handler() {
        this.syncLocalOptions()
      },
    },
    data: {
      deep: true,
      handler() {
        this.syncLocalOptions()
      },
    },
    treeData: {
      deep: true,
      handler() {
        this.syncLocalOptions()
      },
    },
    filterQuery(q: string) {
      if (q.trim()) {
        collectExpandableValues(this.filteredTree).forEach((key) => {
          this.$set(this.expandedMap, key, true)
        })
      }
    },
  },
  created() {
    const controlled = this.expandedKeys ?? this.defaultExpandedKeys
    if (controlled?.length) {
      controlled.forEach((k) => this.$set(this.expandedMap, k, true))
    } else if (resolveTreeSelectDefaultExpandAll(this.$props)) {
      collectExpandableValues(this.tree).forEach((k) => this.$set(this.expandedMap, k, true))
    }
  },
  mounted() {
    bindClickOutside(this, () => this.$refs.root as HTMLElement, () => {
      this.open = false
      this.filterQuery = ''
    })
  },
  beforeDestroy() {
    unbindClickOutside(this)
  },
  methods: {
    syncLocalOptions() {
      this.localOptions = resolveTreeSelectData(this.$props)
      const loaded = collectLoadedTreeSelectKeys(
        normalizeTreeSelectNodes(this.localOptions, this.fieldNames),
      )
      const map: Record<string, boolean> = {}
      loaded.forEach((k) => {
        map[String(k)] = true
      })
      this.loadedMap = map
    },
    isSelected(value: TreeSelectValue) {
      const node = this.flatAll.find((n) => n.value === value)
      const set = new Set(this.checkedValues)
      if (node) return isTreeSelectNodeChecked(node, set)
      return set.has(value)
    },
    commit(next: TreeSelectModelValue) {
      this.inner = next
      this.$emit('input', next)
      this.$emit('change', next)
    },
    focusSearch() {
      this.$nextTick(() => {
        const el = this.$refs.search as HTMLInputElement | undefined
        el?.focus()
      })
    },
    onSelectorClick() {
      if (this.disabled || this.readonly) return
      if (!this.open) {
        this.open = true
        this.$emit('visibleChange', true)
        if (this.isFilterable) this.focusSearch()
        return
      }
      if (this.isFilterable) {
        this.focusSearch()
        return
      }
      this.open = false
      this.filterQuery = ''
      this.$emit('visibleChange', false)
    },
    onSelectorMouseDown(e: MouseEvent) {
      if (this.disabled || this.readonly) return
      const t = e.target as HTMLElement
      if (this.isFilterable && t.tagName !== 'INPUT' && !t.closest('button')) {
        e.preventDefault()
      }
    },
    injectChildren(parentValue: TreeSelectValue, children: TreeSelectOption[]) {
      this.localOptions = updateTreeSelectChildren(
        this.localOptions,
        parentValue,
        children,
        this.fieldNames,
      )
      this.$emit('update:options', this.localOptions)
      this.$emit('update:data', this.localOptions)
      this.$emit('update:treeData', this.localOptions)
    },
    async loadNodeChildren(node: NormalizedTreeSelectNode) {
      if (!treeSelectNodeNeedsLoad(node, this.loadedSet, this.hasLoader)) return
      if (this.loadingMap[node.value as string]) return
      this.$set(this.loadingMap, node.value, true)
      try {
        if (this.load) {
          await new Promise<void>((resolve) => {
            this.load(node, (children: TreeSelectOption[]) => {
              this.injectChildren(node.value, children || [])
              resolve()
            })
          })
        } else if (this.loadData) {
          const result = await this.loadData(node)
          if (Array.isArray(result)) this.injectChildren(node.value, result)
        } else if (this.onLoad) {
          await this.onLoad(node.raw)
          if (Array.isArray(node.raw.children)) {
            this.injectChildren(node.value, node.raw.children as TreeSelectOption[])
          }
        }
      } finally {
        this.$set(this.loadedMap, node.value, true)
        this.$set(this.loadingMap, node.value, false)
      }
    },
    async toggleExpand(value: TreeSelectValue) {
      const next = !this.expandedMap[value as string]
      this.$set(this.expandedMap, value, next)
      this.$emit('expand', [...this.expandedSet])
      if (next) {
        const node = this.flatAll.find((n) => n.value === value)
        if (node) await this.loadNodeChildren(node)
      }
    },
    canSelect(node: NormalizedTreeSelectNode) {
      if (node.disabled) return false
      if (this.onlyLeaf && !node.isLeaf) return false
      return true
    },
    onNodeClick(node: NormalizedTreeSelectNode) {
      if (!this.canSelect(node)) {
        if (treeSelectNodeExpandable(node, this.hasLoader, this.loadedSet)) {
          this.toggleExpand(node.value)
        }
        return
      }
      if (this.isCheckable) {
        this.applyCheck(node, !this.isSelected(node.value))
        return
      }
      if (this.isMultiple) {
        this.commit(toggleTreeSelectValue(this.currentValue, node.value, true))
        if (this.clearFilterAfterSelect) this.filterQuery = ''
        return
      }
      this.commit(node.value)
      this.open = false
      this.filterQuery = ''
    },
    onCheckChange(node: NormalizedTreeSelectNode, checked: boolean) {
      this.applyCheck(node, checked)
    },
    applyCheck(node: NormalizedTreeSelectNode, checked: boolean) {
      if (!this.canSelect(node) || this.disabled) return
      const cur = Array.isArray(this.currentValue)
        ? [...this.currentValue]
        : this.currentValue != null
          ? [this.currentValue as TreeSelectValue]
          : []
      let next: TreeSelectValue[]
      if (this.isStrict) {
        const set = new Set(cur)
        if (checked) set.add(node.value)
        else set.delete(node.value)
        next = [...set]
      } else {
        next = cascadeToggleTreeSelectValue(
          this.flatAll,
          cur,
          node.value,
          checked,
          this.checkStrategyResolved,
        )
      }
      this.commit(this.isMultiple || this.isCheckable ? next : next[0] ?? null)
      if (this.clearFilterAfterSelect) this.filterQuery = ''
    },
    removeTag(value: TreeSelectValue) {
      this.commit(toggleTreeSelectValue(this.currentValue, value, true))
    },
    onClear() {
      this.commit(this.isMultiple || this.isCheckable ? [] : null)
      this.$emit('clear')
      this.filterQuery = ''
    },
    onSearchFocus() {
      if (this.disabled || this.readonly) return
      if (!this.open) {
        this.open = true
        this.$emit('visibleChange', true)
      }
    },
    onSearchInput(e: Event) {
      this.filterQuery = (e.target as HTMLInputElement).value
      this.$emit('search', this.filterQuery)
      if (!this.open) {
        this.open = true
        this.$emit('visibleChange', true)
      }
      if (this.filterQuery.trim()) {
        collectExpandableValues(this.filteredTree).forEach((key) => {
          this.$set(this.expandedMap, key, true)
        })
      }
    },
  },
})
</script>
