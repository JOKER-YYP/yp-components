<template>
  <div
    ref="rootRef"
    :class="wrapperClass"
    @keydown.escape.prevent="close"
  >
    <div
      class="yp-tree-select__selector"
      role="combobox"
      :aria-expanded="open"
      :aria-disabled="mergedDisabled || undefined"
      :tabindex="isFilterable || mergedDisabled ? -1 : 0"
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
            v-if="!mergedDisabled && !mergedReadonly"
            type="button"
            class="yp-tree-select__tag-close"
            aria-label="移除"
            @click.stop="removeTag(item.value)"
          >
            ×
          </button>
        </span>
        <span v-if="collapsedCount > 0" class="yp-tree-select__tag-rest" :title="collapsedTitle">
          +{{ collapsedCount }}
        </span>
        <input
          v-if="isFilterable"
          ref="searchInputRef"
          v-model="filterQuery"
          type="text"
          class="yp-tree-select__search"
          :placeholder="selectedItems.length ? '' : placeholder"
          :disabled="mergedDisabled"
          :readonly="mergedReadonly || undefined"
          @input="onSearchInput"
          @focus="onSearchFocus"
          @click.stop
          @mousedown.stop
        />
        <span v-else-if="!selectedItems.length" class="yp-tree-select__placeholder">
          {{ placeholder }}
        </span>
      </div>

      <div v-else class="yp-tree-select__selection yp-tree-select__selection--single">
        <template v-if="isFilterable">
          <input
            ref="searchInputRef"
            v-model="filterQuery"
            type="text"
            class="yp-tree-select__search yp-tree-select__search--active"
            :placeholder="singleLabel || placeholder"
            :disabled="mergedDisabled"
            :readonly="mergedReadonly || undefined"
            autocomplete="off"
            @input="onSearchInput"
            @focus="onSearchFocus"
            @click.stop
            @mousedown.stop
          />
        </template>
        <template v-else>
          <span v-if="singleLabel" class="yp-tree-select__value">{{ singleLabel }}</span>
          <span v-else class="yp-tree-select__placeholder">{{ placeholder }}</span>
        </template>
      </div>

      <span v-if="loading" class="yp-tree-select__loading" aria-hidden="true" />
      <button
        v-else-if="showClear"
        type="button"
        class="yp-tree-select__clear"
        aria-label="清空"
        @click.stop="onClear"
      >
        ×
      </button>
      <span class="yp-tree-select__arrow" aria-hidden="true" />
    </div>

    <div v-show="open" :class="dropdownClass">
      <TreeSelectNodes
        v-if="filteredTree.length"
        :nodes="filteredTree"
        :expanded="expanded"
        :loading-keys="loadingKeys"
        :loaded-keys="loadedKeys"
        :has-loader="hasLoader"
        :checkable="isCheckable"
        :disabled="mergedDisabled"
        :show-line="isShowLine"
        :force-expand="isFiltering"
        :checked-values="checkedValues"
        :toggle="toggleExpand"
        :node-click="onNodeClick"
        :check="onCheckChange"
      />
      <div v-else class="yp-tree-select-dropdown__empty">
        {{ emptyText }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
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
  type TreeSelectBaseProps,
  type TreeSelectModelValue,
  type TreeSelectOption,
  type TreeSelectValue,
} from 'yp-shared'
import { useClickOutside } from '../utils/useClickOutside'
import { useFormContext } from '../form/context'
import TreeSelectNodes from './TreeSelectNodes.vue'

defineOptions({ name: 'YpTreeSelect' })

const props = withDefaults(
  defineProps<
    TreeSelectBaseProps & {
      modelValue?: TreeSelectModelValue
    }
  >(),
  {
    placeholder: '请选择',
    clearFilterAfterSelect: true,
    // Boolean 缺省用 undefined
    disabled: undefined,
    readonly: undefined,
    clearable: undefined,
    allowClear: undefined,
    multiple: undefined,
    showCheckbox: undefined,
    treeCheckable: undefined,
    checkable: undefined,
    checkStrictly: undefined,
    treeCheckStrictly: undefined,
    cascade: undefined,
    showCheckedStrategy: undefined,
    checkStrategy: undefined,
    onlyLeaf: undefined,
    filterable: undefined,
    showSearch: undefined,
    // 避免 Vue 将 Boolean 缺省转为 false，进而被当成「关闭过滤」
    filterTreeNode: undefined,
    showLine: undefined,
    treeLine: undefined,
    borderless: undefined,
    bordered: undefined,
    defaultExpandAll: undefined,
    treeDefaultExpandAll: undefined,
    loading: undefined,
    block: undefined,
    collapseTags: undefined,
    lazy: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: TreeSelectModelValue]
  change: [value: TreeSelectModelValue, nodes: NormalizedTreeSelectNode[]]
  clear: []
  search: [query: string]
  expand: [keys: TreeSelectValue[]]
  'update:expandedKeys': [keys: TreeSelectValue[]]
  visibleChange: [open: boolean]
  'dropdown-visible-change': [open: boolean]
  'update:options': [options: TreeSelectOption[]]
  'update:data': [data: TreeSelectOption[]]
  'update:treeData': [treeData: TreeSelectOption[]]
  load: [node: NormalizedTreeSelectNode]
}>()

const form = useFormContext()
const open = ref(false)
const filterQuery = ref('')
const rootRef = ref<HTMLElement | null>(null)
const searchInputRef = ref<HTMLInputElement | null>(null)
const expanded = ref<Set<TreeSelectValue>>(new Set())
const loadingKeys = ref<Set<TreeSelectValue>>(new Set())
const loadedKeys = ref<Set<TreeSelectValue>>(new Set())
const inner = ref<TreeSelectModelValue>(props.modelValue ?? null)
const localOptions = ref<TreeSelectOption[]>(resolveTreeSelectData(props))

watch(
  () => props.modelValue,
  (v) => {
    if (v !== undefined) inner.value = v
  },
)

watch(
  () => [props.options, props.data, props.treeData] as const,
  () => {
    localOptions.value = resolveTreeSelectData(props)
    const normalized = normalizeTreeSelectNodes(localOptions.value, props.fieldNames)
    loadedKeys.value = collectLoadedTreeSelectKeys(normalized)
  },
  { deep: true },
)

const mergedDisabled = computed(() => Boolean(props.disabled ?? form?.disabled.value))
const mergedReadonly = computed(() => Boolean(props.readonly ?? form?.readonly.value))
const isMultiple = computed(() => resolveTreeSelectMultiple(props))
const isCheckable = computed(() => resolveTreeSelectCheckable(props))
const isFilterable = computed(() => resolveTreeSelectFilterable(props))
const isShowLine = computed(() => resolveTreeSelectShowLine(props))
const isStrict = computed(() => resolveTreeSelectCheckStrictly(props))
const checkStrategy = computed(() => resolveTreeSelectCheckStrategy(props))
const canClear = computed(() => resolveTreeSelectClearable(props))
const emptyText = computed(() => resolveTreeSelectEmptyText(props))
const maxTagCount = computed(() => resolveTreeSelectMaxTagCount(props))
const hasLoader = computed(() => resolveTreeSelectHasLoader(props))

const tree = computed(() =>
  normalizeTreeSelectNodes(localOptions.value, props.fieldNames),
)
const flatAll = computed(() => flattenNormalizedTree(tree.value))

const isFiltering = computed(
  () => isFilterable.value && Boolean(filterQuery.value.trim()),
)

const filteredTree = computed(() => {
  if (!isFiltering.value) return tree.value
  return filterTreeSelectNodes(
    tree.value,
    filterQuery.value,
    resolveTreeSelectFilterFn(props),
  )
})

// 初始化已加载 keys
loadedKeys.value = collectLoadedTreeSelectKeys(tree.value)
const currentValue = computed(() =>
  normalizeTreeSelectValue(inner.value, isMultiple.value || isCheckable.value),
)

const checkedValues = computed<TreeSelectValue[]>(() => {
  const v = currentValue.value
  if (Array.isArray(v)) return v
  if (v != null) return [v]
  return []
})

const checkedSet = computed(() => new Set(checkedValues.value))

const selectedItems = computed(() => {
  const values = applyTreeSelectCheckStrategy(
    flatAll.value,
    checkedValues.value,
    checkStrategy.value,
  )
  return values.map((val) => ({
    value: val,
    label: flatAll.value.find((n) => n.value === val)?.label ?? String(val),
  }))
})

const visibleTags = computed(() => {
  const max = maxTagCount.value
  if (max == null || max === 'responsive') return selectedItems.value
  return selectedItems.value.slice(0, Math.max(0, Number(max)))
})

const collapsedCount = computed(() => {
  const max = maxTagCount.value
  if (max == null || max === 'responsive') return 0
  return Math.max(0, selectedItems.value.length - Number(max))
})

const collapsedTitle = computed(() =>
  selectedItems.value
    .slice(Number(maxTagCount.value) || 0)
    .map((i) => i.label)
    .join('、'),
)

const singleLabel = computed(() => selectedItems.value[0]?.label ?? '')

const showClear = computed(() => {
  if (!canClear.value || mergedDisabled.value || mergedReadonly.value) return false
  if (Array.isArray(currentValue.value)) return currentValue.value.length > 0
  return currentValue.value != null
})

const wrapperClass = computed(() =>
  treeSelectClassName({
    ...props,
    disabled: mergedDisabled.value,
    readonly: mergedReadonly.value,
    open: open.value,
    multiple: isMultiple.value,
    filterable: isFilterable.value,
  }),
)

const dropdownClass = computed(() =>
  treeSelectDropdownClassName(open.value, props.popupClassName ?? props.dropdownClassName, {
    showLine: isShowLine.value,
  }),
)

function initExpanded() {
  const controlled =
    props.expandedKeys ?? props.treeExpandedKeys ?? props.defaultExpandedKeys ?? props.treeDefaultExpandedKeys
  if (controlled) {
    expanded.value = new Set(controlled)
    return
  }
  if (resolveTreeSelectDefaultExpandAll(props)) {
    expanded.value = new Set(collectExpandableValues(tree.value))
  }
}

initExpanded()

watch(
  () => [props.expandedKeys, props.treeExpandedKeys, props.defaultExpandAll, props.treeDefaultExpandAll, tree.value],
  () => {
    if (props.expandedKeys || props.treeExpandedKeys) {
      expanded.value = new Set(props.expandedKeys ?? props.treeExpandedKeys ?? [])
    } else if (resolveTreeSelectDefaultExpandAll(props) && expanded.value.size === 0) {
      expanded.value = new Set(collectExpandableValues(tree.value))
    }
  },
)

watch(filterQuery, (q) => {
  if (!q.trim()) return
  // 筛选时展开匹配路径上的节点，确保过滤结果可见
  expanded.value = new Set(collectExpandableValues(filteredTree.value))
  if (!open.value) setOpen(true)
})

function isSelected(value: TreeSelectValue) {
  const node = flatAll.value.find((n) => n.value === value)
  if (node) return isTreeSelectNodeChecked(node, checkedSet.value)
  return checkedSet.value.has(value)
}

function commit(next: TreeSelectModelValue) {
  inner.value = next
  emit('update:modelValue', next)
  const values = Array.isArray(next) ? next : next != null ? [next] : []
  const nodes = values
    .map((v) => flatAll.value.find((n) => n.value === v))
    .filter(Boolean) as NormalizedTreeSelectNode[]
  emit('change', next, nodes)
}

function focusSearch() {
  nextTick(() => searchInputRef.value?.focus())
}

function setOpen(next: boolean) {
  if (open.value === next) return
  open.value = next
  emit('visibleChange', next)
  emit('dropdown-visible-change', next)
  if (next) {
    if (isFilterable.value) focusSearch()
  } else {
    filterQuery.value = ''
  }
}

/** 可搜索时点击保持展开并聚焦搜索框，不可搜索才切换开合 */
function onSelectorClick() {
  if (mergedDisabled.value || mergedReadonly.value) return
  if (!open.value) {
    setOpen(true)
    return
  }
  if (isFilterable.value) {
    focusSearch()
    return
  }
  setOpen(false)
}

function onSelectorMouseDown(e: MouseEvent) {
  if (mergedDisabled.value || mergedReadonly.value) return
  const t = e.target as HTMLElement
  // 防止 mousedown 抢走即将聚焦的搜索框
  if (isFilterable.value && t.tagName !== 'INPUT' && !t.closest('button')) {
    e.preventDefault()
  }
}

function close() {
  setOpen(false)
}

watch(isFilterable, (enabled) => {
  if (enabled && open.value) focusSearch()
})

function setExpandedKeys(next: Set<TreeSelectValue>) {
  expanded.value = next
  const keys = [...next]
  emit('expand', keys)
  emit('update:expandedKeys', keys)
}

function injectChildren(parentValue: TreeSelectValue, children: TreeSelectOption[]) {
  localOptions.value = updateTreeSelectChildren(
    localOptions.value,
    parentValue,
    children,
    props.fieldNames,
  )
  emit('update:options', localOptions.value)
  emit('update:data', localOptions.value)
  emit('update:treeData', localOptions.value)
}

async function loadNodeChildren(node: NormalizedTreeSelectNode) {
  if (!treeSelectNodeNeedsLoad(node, loadedKeys.value, hasLoader.value)) return
  if (loadingKeys.value.has(node.value)) return

  const nextLoading = new Set(loadingKeys.value)
  nextLoading.add(node.value)
  loadingKeys.value = nextLoading
  emit('load', node)

  const markLoaded = () => {
    const nextLoaded = new Set(loadedKeys.value)
    nextLoaded.add(node.value)
    loadedKeys.value = nextLoaded
    const loading = new Set(loadingKeys.value)
    loading.delete(node.value)
    loadingKeys.value = loading
  }

  try {
    if (props.load) {
      await new Promise<void>((resolve) => {
        props.load?.(node, (children) => {
          injectChildren(node.value, children || [])
          resolve()
        })
      })
    } else if (props.loadData) {
      const result = await props.loadData(node)
      if (Array.isArray(result)) injectChildren(node.value, result)
    } else if (props.onLoad) {
      await props.onLoad(node.raw)
      // onLoad 可能直接改 raw.children；同步回 localOptions
      if (Array.isArray(node.raw.children)) {
        injectChildren(node.value, node.raw.children as TreeSelectOption[])
      } else {
        // 若外部通过更新 props 回填，watch 会同步
        localOptions.value = resolveTreeSelectData(props)
      }
    }
  } finally {
    markLoaded()
  }
}

async function toggleExpand(value: TreeSelectValue) {
  const next = new Set(expanded.value)
  if (next.has(value)) {
    next.delete(value)
    setExpandedKeys(next)
    return
  }

  next.add(value)
  setExpandedKeys(next)

  const node = flatAll.value.find((n) => n.value === value)
  if (node) await loadNodeChildren(node)
}

function canSelectNode(node: NormalizedTreeSelectNode) {
  if (node.disabled) return false
  if (props.onlyLeaf && !node.isLeaf) return false
  return true
}

function onNodeClick(node: NormalizedTreeSelectNode) {
  if (!canSelectNode(node)) {
    if (treeSelectNodeExpandable(node, hasLoader.value, loadedKeys.value)) toggleExpand(node.value)
    return
  }
  if (isCheckable.value) {
    onCheckChange(node, !isSelected(node.value))
    return
  }
  if (isMultiple.value) {
    const next = toggleTreeSelectValue(currentValue.value, node.value, true) as TreeSelectValue[]
    commit(next)
    if (props.clearFilterAfterSelect !== false) filterQuery.value = ''
    return
  }
  commit(node.value)
  close()
}

function onCheckChange(node: NormalizedTreeSelectNode, checked: boolean) {
  if (!canSelectNode(node) || mergedDisabled.value) return
  const current = Array.isArray(currentValue.value)
    ? ([...currentValue.value] as TreeSelectValue[])
    : currentValue.value != null
      ? [currentValue.value as TreeSelectValue]
      : []
  let next: TreeSelectValue[]
  if (isStrict.value) {
    const set = new Set(current)
    if (checked) set.add(node.value)
    else set.delete(node.value)
    next = [...set]
  } else {
    next = cascadeToggleTreeSelectValue(
      flatAll.value,
      current,
      node.value,
      checked,
      checkStrategy.value,
    )
  }
  commit(isMultiple.value || isCheckable.value ? next : next[0] ?? null)
  if (!isMultiple.value && !isCheckable.value) close()
  if (props.clearFilterAfterSelect !== false) filterQuery.value = ''
}

function removeTag(value: TreeSelectValue) {
  if (mergedDisabled.value || mergedReadonly.value) return
  const next = toggleTreeSelectValue(currentValue.value, value, true)
  commit(next)
}

function onClear() {
  commit(isMultiple.value || isCheckable.value ? [] : null)
  emit('clear')
  filterQuery.value = ''
}

function onSearchFocus() {
  if (mergedDisabled.value || mergedReadonly.value) return
  if (!open.value) setOpen(true)
}

function onSearchInput(e: Event) {
  const q = (e.target as HTMLInputElement).value
  filterQuery.value = q
  emit('search', q)
  if (!open.value) setOpen(true)
}

useClickOutside(rootRef, () => {
  if (open.value) close()
})
</script>
