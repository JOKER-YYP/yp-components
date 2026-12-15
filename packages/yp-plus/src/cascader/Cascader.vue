<template>
  <div
    ref="rootRef"
    :id="id"
    :class="[wrapperClass, { 'yp-cascader--open': open, 'yp-cascader--show-search': isFilterable }]"
    @keydown.escape.prevent="close"
  >
    <div
      class="yp-cascader__selector"
      role="combobox"
      :aria-expanded="open"
      :aria-disabled="mergedDisabled || undefined"
      :tabindex="isFilterable || mergedDisabled || mergedReadonly ? -1 : 0"
      @mousedown="onSelectorMouseDown"
      @click="onSelectorClick"
      @focus="onFocus"
      @blur="onBlur"
    >
      <div v-if="isMultiple" class="yp-cascader__selection yp-cascader__selection--multiple">
        <span
          v-for="(tag, i) in visibleTags"
          :key="tag.key"
          class="yp-input-tag__tag"
        >
          {{ tag.label }}
          <button
            v-if="!mergedDisabled && !mergedReadonly"
            type="button"
            class="yp-cascader__tag-close"
            aria-label="移除"
            @click.stop="removePathAt(i)"
            @mousedown.stop
          >
            ×
          </button>
        </span>
        <span v-if="collapsedCount > 0" class="yp-cascader__tag-rest">+{{ collapsedCount }}</span>
        <input
          v-if="isFilterable"
          ref="searchInputRef"
          type="text"
          class="yp-cascader__search yp-cascader__search--inline"
          :value="filterQuery"
          :placeholder="multiPaths.length ? '' : placeholder"
          :disabled="mergedDisabled"
          :readonly="mergedReadonly"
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
            ref="searchInputRef"
            type="text"
            class="yp-cascader__search yp-cascader__search--active"
            :value="filterQuery"
            :placeholder="displayText || placeholder"
            :disabled="mergedDisabled"
            :readonly="mergedReadonly"
            autocomplete="off"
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

      <span v-if="loading" class="yp-cascader__loading" aria-hidden="true" />
      <button
        v-else-if="showClear"
        type="button"
        class="yp-cascader__clear"
        aria-label="Clear"
        @click.stop="onClear"
        @mousedown.stop
      >
        ×
      </button>
      <span v-if="showArrowResolved && !loading" class="yp-cascader__arrow" aria-hidden="true" />
    </div>

    <Teleport to="body">
      <div
        v-show="open"
        ref="dropdownRef"
        :class="[dropdownClass, 'yp-cascader-dropdown--portal']"
        :style="dropdownStyle"
      >
        <!-- 过滤结果扁平列表 -->
        <div v-if="isFilterable && filterQuery.trim()" class="yp-cascader-dropdown__search-list">
          <div v-if="filteredFlat.length" class="yp-cascader-dropdown__list" role="listbox">
            <div
              v-for="item in filteredFlat"
              :key="item.path.join('/')"
              role="option"
              :class="[
                'yp-cascader-panel__item',
                isPathSelected(item.path) && 'yp-cascader-panel__item--active',
                item.disabled && 'yp-cascader-panel__item--disabled',
              ]"
              @mousedown.prevent
              @click.stop="onPickFlat(item)"
            >
              {{ item.labels.join(separator) }}
            </div>
          </div>
          <div v-else class="yp-cascader-dropdown__empty">{{ emptyText }}</div>
        </div>

        <!-- 级联面板 -->
        <div v-else class="yp-cascader-dropdown__menus">
          <div v-if="loading" class="yp-cascader-dropdown__loading">{{ loadingText || '加载中' }}</div>
          <template v-else-if="panels.length">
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
                <span v-if="item.children?.length" class="yp-cascader-panel__arrow">›</span>
              </div>
            </div>
          </template>
          <div v-else class="yp-cascader-dropdown__empty">{{ emptyText }}</div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref } from 'vue'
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
  type CascaderBaseProps,
  type CascaderFlatOption,
  type CascaderOption,
  type CascaderPath,
  type CascaderValue,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'
import { useClickOutside } from '../utils/useClickOutside'

defineOptions({ name: 'YpCascader' })

const props = withDefaults(
  defineProps<
    CascaderBaseProps & {
      modelValue?: CascaderValue
      options?: CascaderOption[] | Record<string, unknown>[]
      filterMethod?: (query: string, option: CascaderFlatOption) => boolean
      filter?: (query: string, option: CascaderFlatOption) => boolean
    }
  >(),
  {
    options: () => [],
    clearable: false,
    changeOnSelect: false,
    expandTrigger: 'click',
    filterable: false,
    multiple: false,
    placeholder: '请选择',
    showArrow: true,
    showAllLevels: true,
    separator: ' / ',
    loadingText: '加载中',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: CascaderValue]
  change: [value: CascaderValue, selectedOptions?: CascaderOption | CascaderOption[] | null]
  clear: []
  search: [query: string]
  'visible-change': [visible: boolean]
  visibleChange: [visible: boolean]
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
}>()

const form = useFormContext()
const formItem = useFormItemContext()

const open = ref(false)
const filterQuery = ref('')
const rootRef = ref<HTMLElement | null>(null)
const dropdownRef = ref<HTMLElement | null>(null)
const searchInputRef = ref<HTMLInputElement | null>(null)
const activePath = ref<CascaderPath>([])
const panelPos = ref({ top: 0, left: 0, width: 0 })

const mergedSize = computed(() => props.size ?? formItem?.size.value ?? form?.size.value)
const mergedDisabled = computed(() => Boolean(props.disabled || form?.disabled.value))
const mergedReadonly = computed(() => Boolean(props.readonly || form?.readonly.value))

const isMultiple = computed(() => Boolean(props.multiple))
const isFilterable = computed(() => resolveCascaderFilterable(props))
const isClearable = computed(() => resolveCascaderClearable(props))
const canSelectAny = computed(() => resolveCascaderChangeOnSelect(props))
const expandTrigger = computed(() => resolveCascaderExpandTrigger(props))
const showPath = computed(() => resolveCascaderShowPath(props))
const separator = computed(() => resolveCascaderSeparator(props))
const fieldNames = computed(() => resolveCascaderFieldNames(props))
const collapseCount = computed(() => resolveCascaderCollapseCount(props))
const showArrowResolved = computed(() => props.showArrow !== false)

const wrapperClass = computed(() =>
  cascaderClassName({
    ...props,
    size: mergedSize.value,
    disabled: mergedDisabled.value,
    readonly: mergedReadonly.value,
    multiple: isMultiple.value,
  }),
)
const dropdownClass = computed(() =>
  cascaderDropdownClassName(open.value, resolveCascaderPopupClass(props)),
)

const resolvedOptions = computed(() =>
  normalizeCascaderOptions(props.options as unknown[], fieldNames.value),
)

const singlePath = computed<CascaderPath>(() => {
  if (isMultiple.value) return []
  const v = props.modelValue
  return Array.isArray(v) && v.length && !Array.isArray(v[0]) ? (v as CascaderPath) : []
})

const multiPaths = computed<CascaderPath[]>(() => {
  if (!isMultiple.value) return []
  const v = props.modelValue
  if (!Array.isArray(v) || !v.length) return []
  if (Array.isArray(v[0])) return v as CascaderPath[]
  return []
})

const displayText = computed(() => {
  if (isMultiple.value) return ''
  if (!singlePath.value.length) return ''
  return getCascaderLabelPath(
    resolvedOptions.value,
    singlePath.value,
    separator.value,
    showPath.value,
  )
})

const visibleTags = computed(() => {
  const all = multiPaths.value.map((p, index) => ({
    key: p.join('/') + index,
    path: p,
    label: getCascaderLabelPath(resolvedOptions.value, p, separator.value, showPath.value),
    index,
  }))
  const max = collapseCount.value
  if (max === false) return all
  return all.slice(0, max)
})

const collapsedCount = computed(() => {
  const max = collapseCount.value
  if (max === false) return 0
  return Math.max(0, multiPaths.value.length - max)
})

const showClear = computed(
  () =>
    isClearable.value &&
    !mergedDisabled.value &&
    !mergedReadonly.value &&
    !props.loading &&
    !isCascaderValueEmpty(props.modelValue, isMultiple.value),
)

const flatOptions = computed(() =>
  flattenCascaderOptions(resolvedOptions.value, canSelectAny.value),
)

const customFilter = computed(() => {
  if (typeof props.filter === 'function') return props.filter
  if (typeof props.filterMethod === 'function') return props.filterMethod
  return undefined
})

const filteredFlat = computed(() =>
  filterCascaderFlatOptions(flatOptions.value, filterQuery.value, customFilter.value),
)

const emptyText = computed(() =>
  resolveCascaderEmptyText(props, Boolean(filterQuery.value.trim())),
)

const panels = computed(() => {
  const result: CascaderOption[][] = []
  let level: CascaderOption[] = resolvedOptions.value
  if (!level.length) return result
  result.push(level)
  const walk = activePath.value.length
    ? activePath.value
    : isMultiple.value
      ? []
      : singlePath.value
  for (const v of walk) {
    const node = level.find((o) => o.value === v)
    if (!node?.children?.length) break
    level = node.children
    result.push(level)
  }
  return result
})

const dropdownStyle = computed(() => ({
  position: 'fixed' as const,
  top: `${panelPos.value.top}px`,
  left: `${panelPos.value.left}px`,
  zIndex: '3100',
}))

function updatePanelPos() {
  const el = rootRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  panelPos.value = { top: rect.bottom + 4, left: rect.left, width: rect.width }
}

function bindPanelListeners(bind: boolean) {
  const method = bind ? 'addEventListener' : 'removeEventListener'
  window[method]('resize', updatePanelPos)
  window[method]('scroll', updatePanelPos, true)
}

function isPathSelected(path: CascaderPath) {
  if (isMultiple.value) {
    return multiPaths.value.some(
      (p) => p.length === path.length && p.every((v, i) => v === path[i]),
    )
  }
  return (
    singlePath.value.length === path.length &&
    singlePath.value.every((v, i) => v === path[i])
  )
}

function panelItemClass(item: CascaderOption, depth: number) {
  const current = activePath.value[depth]
  return [
    'yp-cascader-panel__item',
    current === item.value && 'yp-cascader-panel__item--active',
    item.disabled && 'yp-cascader-panel__item--disabled',
  ]
}

function focusSearch() {
  nextTick(() => searchInputRef.value?.focus())
}

function setOpen(next: boolean) {
  if (open.value === next) return
  open.value = next
  emit('visible-change', next)
  emit('visibleChange', next)
  if (next) {
    filterQuery.value = ''
    activePath.value = isMultiple.value ? [] : [...singlePath.value]
    updatePanelPos()
    bindPanelListeners(true)
    nextTick(() => {
      updatePanelPos()
      if (isFilterable.value) searchInputRef.value?.focus()
    })
  } else {
    filterQuery.value = ''
    bindPanelListeners(false)
  }
}

function openDropdown() {
  if (mergedDisabled.value || mergedReadonly.value) return
  setOpen(true)
}

function close() {
  setOpen(false)
}

function onSelectorClick() {
  if (mergedDisabled.value || mergedReadonly.value) return
  if (!open.value) openDropdown()
  else if (isFilterable.value) focusSearch()
  else close()
}

function onSelectorMouseDown(e: MouseEvent) {
  if (mergedDisabled.value || mergedReadonly.value) return
  const t = e.target as HTMLElement
  if (isFilterable.value && t.tagName !== 'INPUT' && !t.closest('button')) {
    e.preventDefault()
  }
}

function onSearchFocus(e: FocusEvent) {
  emit('focus', e)
  if (!open.value) openDropdown()
}

function onSearchInput(e: Event) {
  const q = (e.target as HTMLInputElement).value
  filterQuery.value = q
  if (!open.value) openDropdown()
  emit('search', q)
}

function emitChange(value: CascaderValue, option?: CascaderOption | CascaderOption[] | null) {
  emit('update:modelValue', value)
  emit('change', value, option)
}

function onPick(item: CascaderOption, depth: number) {
  if (item.disabled || mergedReadonly.value) return
  const next = activePath.value.slice(0, depth)
  next.push(item.value)
  activePath.value = next
  const isLeaf = !item.children?.length
  if (!canSelectAny.value && !isLeaf) return

  if (isMultiple.value) {
    const exists = multiPaths.value.findIndex(
      (p) => p.length === next.length && p.every((v, i) => v === next[i]),
    )
    let paths = [...multiPaths.value]
    if (exists >= 0) paths.splice(exists, 1)
    else paths.push([...next])
    emitChange(paths)
    if (isLeaf) filterQuery.value = ''
    return
  }

  emitChange(next, item)
  if (isLeaf) close()
}

function onHoverExpand(item: CascaderOption, depth: number) {
  if (expandTrigger.value !== 'hover' || item.disabled) return
  const next = activePath.value.slice(0, depth)
  next.push(item.value)
  activePath.value = next
}

function onPickFlat(item: CascaderFlatOption) {
  if (item.disabled || mergedReadonly.value) return
  if (isMultiple.value) {
    const exists = multiPaths.value.findIndex(
      (p) => p.length === item.path.length && p.every((v, i) => v === item.path[i]),
    )
    let paths = [...multiPaths.value]
    if (exists >= 0) paths.splice(exists, 1)
    else paths.push([...item.path])
    emitChange(paths)
    filterQuery.value = ''
    return
  }
  emitChange([...item.path], item.option)
  close()
}

function removePathAt(visibleIndex: number) {
  const tag = visibleTags.value[visibleIndex]
  if (!tag) return
  const paths = multiPaths.value.filter((_, i) => i !== tag.index)
  emitChange(paths)
}

function onClear() {
  emitChange(isMultiple.value ? [] : [])
  emit('clear')
  filterQuery.value = ''
}

function onFocus(e: FocusEvent) {
  emit('focus', e)
}

function onBlur(e: FocusEvent) {
  emit('blur', e)
}

useClickOutside([rootRef, dropdownRef], () => {
  if (open.value) close()
})

onUnmounted(() => bindPanelListeners(false))

defineExpose({
  focus: () => {
    if (isFilterable.value) searchInputRef.value?.focus()
    else (rootRef.value?.querySelector('.yp-cascader__selector') as HTMLElement | null)?.focus()
  },
  blur: () => {
    searchInputRef.value?.blur()
    ;(rootRef.value?.querySelector('.yp-cascader__selector') as HTMLElement | null)?.blur()
  },
  open: openDropdown,
  close,
})
</script>
