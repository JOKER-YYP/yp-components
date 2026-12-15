<template>
  <div
    ref="rootRef"
    :id="id"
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
      :aria-disabled="mergedDisabled || undefined"
      :tabindex="isFilterable || mergedDisabled || mergedReadonly ? -1 : 0"
      @mousedown="onSelectorMouseDown"
      @click="onSelectorClick"
      @keydown.enter.prevent="onSelectorEnter"
      @focus="onFocus"
      @blur="onBlur"
    >
      <!-- 多选：标签 + 行内搜索（对齐 Ant Design） -->
      <div v-if="isMultiple" class="yp-select__selection yp-select__selection--multiple">
        <span
          v-for="opt in visibleTags"
          :key="String(opt.value)"
          class="yp-input-tag__tag"
        >
          {{ opt.label }}
          <button
            v-if="!mergedDisabled && !mergedReadonly"
            type="button"
            class="yp-select__tag-close"
            aria-label="移除"
            @click.stop="removeTag(opt)"
            @mousedown.stop
          >
            ×
          </button>
        </span>
        <span v-if="collapsedCount > 0" class="yp-select__tag-rest" :title="collapsedTitle">
          +{{ collapsedCount }}
        </span>
        <input
          v-if="isFilterable"
          ref="searchInputRef"
          type="text"
          class="yp-select__search yp-select__search--inline"
          :value="filterQuery"
          :placeholder="selectedOptions.length ? '' : placeholder"
          :disabled="mergedDisabled"
          :readonly="mergedReadonly"
          :style="{ width: inlineSearchWidth }"
          @input="onSearchInput"
          @keydown="onSearchKeydown"
          @focus="onSearchFocus"
          @click.stop
          @mousedown.stop
        />
        <span
          v-else-if="!selectedOptions.length"
          class="yp-select__placeholder"
        >{{ placeholder }}</span>
      </div>

      <!-- 单选：展开后只显示搜索框（对齐 Ant Design showSearch） -->
      <div v-else class="yp-select__selection yp-select__selection--single">
        <template v-if="isFilterable && open">
          <input
            ref="searchInputRef"
            type="text"
            class="yp-select__search yp-select__search--active"
            :value="filterQuery"
            :placeholder="displayLabel || placeholder"
            :disabled="mergedDisabled"
            :readonly="mergedReadonly"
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

      <span v-if="loading" class="yp-select__loading" aria-hidden="true" />
      <button
        v-else-if="showClear"
        type="button"
        class="yp-select__clear"
        aria-label="Clear"
        @click.stop="onClear"
        @mousedown.stop
      >
        ×
      </button>
      <span v-if="showArrow && !loading" class="yp-select__arrow" aria-hidden="true" />
    </div>

    <Teleport to="body">
      <div
        v-show="open"
        ref="dropdownRef"
        :class="[dropdownClass, 'yp-select-dropdown--portal']"
        :style="dropdownStyle"
      >
        <div v-if="loading" class="yp-select-dropdown__loading">
          {{ loadingText || '加载中' }}
        </div>
        <div v-else-if="displayList.length" class="yp-select-dropdown__list" role="listbox">
          <template v-for="item in displayList" :key="item.kind === 'group' ? `g-${item.key}` : String(item.option.value)">
            <div v-if="item.kind === 'group'" class="yp-select-dropdown__group" role="presentation">
              {{ item.label }}
            </div>
            <div
              v-else
              role="option"
              :class="optionClass(item.option)"
              :aria-selected="isSelected(item.option)"
              @click.stop="selectOption(item.option)"
              @mousedown.prevent
            >
              {{ item.option.label }}
            </div>
          </template>
        </div>
        <div v-else class="yp-select-dropdown__empty">{{ emptyText }}</div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref } from 'vue'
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
  type SelectBaseProps,
  type SelectOption,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'
import { useClickOutside } from '../utils/useClickOutside'

defineOptions({ name: 'YpSelect' })

const props = withDefaults(
  defineProps<
    SelectBaseProps & {
      modelValue?: string | number | Array<string | number> | null
      options?: SelectOption[] | Record<string, unknown>[]
      /** Naive `filter` / EP filter-method */
      filter?: (query: string, option: SelectOption) => boolean
      filterMethod?: (query: string, option: SelectOption) => boolean
      /** Ant Design：默认 true；false 关闭本地过滤（常配合 remote） */
      filterOption?: boolean | ((query: string, option: SelectOption) => boolean)
      remoteMethod?: (query: string) => void
      filterPlaceholder?: string
    }
  >(),
  {
    options: () => [],
    clearable: false,
    filterable: false,
    multiple: false,
    placeholder: '请选择',
    showArrow: true,
    loadingText: '加载中',
    filterPlaceholder: '搜索',
    multipleLimit: 0,
    clearFilterAfterSelect: true,
    // 必须显式 default：含 Boolean 的联合类型在缺省时会被 Vue 铸成 false，导致永远不过滤
    filterOption: true,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string | number | Array<string | number> | null]
  change: [value: string | number | Array<string | number> | null, option?: SelectOption | SelectOption[] | null]
  clear: []
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
  search: [query: string]
  'visible-change': [visible: boolean]
  visibleChange: [visible: boolean]
  select: [value: string | number, option: SelectOption]
  'remove-tag': [value: string | number]
  removeTag: [value: string | number]
}>()

const form = useFormContext()
const formItem = useFormItemContext()

const open = ref(false)
const filterQuery = ref('')
const rootRef = ref<HTMLElement | null>(null)
const dropdownRef = ref<HTMLElement | null>(null)
const searchInputRef = ref<HTMLInputElement | null>(null)
const focused = ref(false)
const panelPos = ref({ top: 0, left: 0, width: 0 })

const mergedSize = computed(() => props.size ?? formItem?.size.value ?? form?.size.value)
const mergedDisabled = computed(() => Boolean(props.disabled || form?.disabled.value))
const mergedReadonly = computed(() => Boolean(props.readonly || form?.readonly.value))

const isMultiple = computed(() => resolveSelectMultiple(props))
const isFilterable = computed(() => resolveSelectFilterable(props))
const isClearable = computed(() => resolveSelectClearable(props))
const isAllowCreate = computed(() => resolveSelectAllowCreate(props))
const multipleLimit = computed(() => resolveSelectMultipleLimit(props))
const collapseCount = computed(() => resolveSelectCollapseCount(props))
const clearFilterAfterSelect = computed(() => resolveSelectClearFilterAfterSelect(props))
const fieldNamesResolved = computed(() => resolveSelectFieldNames(props))

const wrapperClass = computed(() =>
  selectClassName({
    ...props,
    size: mergedSize.value,
    disabled: mergedDisabled.value,
    readonly: mergedReadonly.value,
    multiple: isMultiple.value,
  }),
)
const dropdownClass = computed(() =>
  selectDropdownClassName(open.value, resolveSelectPopupClass(props)),
)
const dropdownStyle = computed(() => {
  const style: Record<string, string> = {
    position: 'fixed',
    top: `${panelPos.value.top}px`,
    left: `${panelPos.value.left}px`,
    width: `${panelPos.value.width}px`,
    minWidth: `${panelPos.value.width}px`,
    zIndex: '3100',
  }
  if (props.maxHeight != null) {
    style.maxHeight =
      typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : String(props.maxHeight)
    style.overflow = 'auto'
  }
  return style
})

const inlineSearchWidth = computed(() => {
  const q = filterQuery.value
  if (!q && !selectedOptions.value.length) return '100%'
  const chars = Math.max(q.length, 1) + 1
  return `${Math.min(Math.max(chars, 2), 20)}em`
})

function updatePanelPos() {
  const el = rootRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  panelPos.value = {
    top: rect.bottom + 4,
    left: rect.left,
    width: Math.max(rect.width, 120),
  }
}

function bindPanelListeners(bind: boolean) {
  const method = bind ? 'addEventListener' : 'removeEventListener'
  window[method]('resize', updatePanelPos)
  window[method]('scroll', updatePanelPos, true)
}

const resolvedOptions = computed(() =>
  normalizeSelectOptions(props.options as unknown[], fieldNamesResolved.value),
)

const customFilter = computed(() => {
  if (typeof props.filter === 'function') return props.filter
  if (typeof props.filterMethod === 'function') return props.filterMethod
  if (typeof props.filterOption === 'function') return props.filterOption
  return undefined
})

const rawList = computed(() => flattenSelectList(props.options as unknown[], fieldNamesResolved.value))

const displayList = computed(() => {
  let list = rawList.value
  if (!props.remote && isFilterable.value && props.filterOption !== false) {
    list = filterSelectList(list, filterQuery.value, customFilter.value)
  }
  if (
    isAllowCreate.value &&
    isFilterable.value &&
    filterQuery.value.trim() &&
    !list.some(
      (item) =>
        item.kind === 'option' &&
        (item.option.label === filterQuery.value.trim() ||
          String(item.option.value) === filterQuery.value.trim()),
    )
  ) {
    const q = filterQuery.value.trim()
    list = [{ kind: 'option', option: { value: q, label: q, __created: true } as SelectOption }, ...list]
  }
  return list
})

const displayOptions = computed(() =>
  displayList.value.filter((i) => i.kind === 'option').map((i) => (i as { kind: 'option'; option: SelectOption }).option),
)

const emptyText = computed(() =>
  resolveSelectEmptyText(props, Boolean(filterQuery.value.trim())),
)

const selectedOptions = computed(() => {
  if (!isMultiple.value || !Array.isArray(props.modelValue)) return []
  return resolvedOptions.value.filter((o) =>
    (props.modelValue as Array<string | number>).includes(o.value),
  )
})

const visibleTags = computed(() => {
  const all = selectedOptions.value
  const max = collapseCount.value
  if (max === false) return all
  return all.slice(0, max)
})

const collapsedCount = computed(() => {
  const max = collapseCount.value
  if (max === false) return 0
  return Math.max(0, selectedOptions.value.length - max)
})

const collapsedTitle = computed(() =>
  selectedOptions.value
    .slice(collapseCount.value === false ? 0 : collapseCount.value)
    .map((o) => o.label)
    .join('、'),
)

const displayLabel = computed(() => {
  if (isMultiple.value) return ''
  const v = props.modelValue
  if (v == null || v === '') return ''
  return resolvedOptions.value.find((o) => o.value === v)?.label ?? String(v)
})

const showClear = computed(
  () =>
    isClearable.value &&
    !mergedDisabled.value &&
    !mergedReadonly.value &&
    !props.loading &&
    !isSelectValueEmpty(props.modelValue, isMultiple.value),
)

const showArrow = computed(() => props.showArrow !== false)

function isSelected(opt: SelectOption) {
  if (isMultiple.value && Array.isArray(props.modelValue)) {
    return props.modelValue.includes(opt.value)
  }
  return props.modelValue === opt.value
}

function optionClass(opt: SelectOption) {
  return [
    'yp-select-dropdown__option',
    isSelected(opt) && 'yp-select-dropdown__option--selected',
    opt.disabled && 'yp-select-dropdown__option--disabled',
  ]
}

function focusSearch() {
  nextTick(() => {
    searchInputRef.value?.focus()
  })
}

function setOpen(next: boolean) {
  if (open.value === next) return
  open.value = next
  emit('visible-change', next)
  emit('visibleChange', next)
  if (next) {
    filterQuery.value = ''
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

/** Ant Design：可搜索时点击选择器保持展开并聚焦搜索，不可搜索才切换开合 */
function onSelectorClick() {
  if (mergedDisabled.value || mergedReadonly.value) return
  if (!open.value) {
    openDropdown()
    return
  }
  if (isFilterable.value) {
    focusSearch()
    return
  }
  close()
}

function onSelectorMouseDown(e: MouseEvent) {
  if (mergedDisabled.value || mergedReadonly.value) return
  // 防止 mousedown 抢走即将聚焦的搜索框
  const t = e.target as HTMLElement
  if (isFilterable.value && t.tagName !== 'INPUT' && !t.closest('button')) {
    e.preventDefault()
  }
}

function onSelectorEnter() {
  if (mergedDisabled.value || mergedReadonly.value) return
  if (!open.value) openDropdown()
  else if (!isFilterable.value) close()
}

function onSearchFocus(e: FocusEvent) {
  focused.value = true
  emit('focus', e)
  if (!open.value && !mergedDisabled.value && !mergedReadonly.value) {
    openDropdown()
  }
}

function emitChange(
  value: string | number | Array<string | number> | null,
  option?: SelectOption | SelectOption[] | null,
) {
  emit('update:modelValue', value)
  emit('change', value, option)
}

function selectOption(opt: SelectOption) {
  if (opt.disabled || mergedReadonly.value) return
  if (isMultiple.value) {
    const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const idx = current.indexOf(opt.value)
    if (idx >= 0) {
      current.splice(idx, 1)
      emit('remove-tag', opt.value)
      emit('removeTag', opt.value)
    } else {
      if (multipleLimit.value > 0 && current.length >= multipleLimit.value) return
      current.push(opt.value)
      emit('select', opt.value, opt)
    }
    const opts = resolvedOptions.value.filter((o) => current.includes(o.value))
    emitChange(current, opts)
    if (clearFilterAfterSelect.value) filterQuery.value = ''
    focusSearch()
    return
  }
  emit('select', opt.value, opt)
  emitChange(opt.value, opt)
  close()
}

function removeTag(opt: SelectOption) {
  if (!Array.isArray(props.modelValue)) return
  const current = props.modelValue.filter((v) => v !== opt.value)
  emit('remove-tag', opt.value)
  emit('removeTag', opt.value)
  emitChange(
    current,
    resolvedOptions.value.filter((o) => current.includes(o.value)),
  )
}

function onClear() {
  const empty = isMultiple.value ? [] : null
  emitChange(empty, isMultiple.value ? [] : null)
  emit('clear')
  filterQuery.value = ''
  if (isFilterable.value) focusSearch()
}

function onSearchInput(e: Event) {
  const q = (e.target as HTMLInputElement).value
  filterQuery.value = q
  if (!open.value) openDropdown()
  else updatePanelPos()
  emit('search', q)
  if (props.remote && props.remoteMethod) props.remoteMethod(q)
}

function onSearchKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.stopPropagation()
    close()
    return
  }
  if (e.key === 'Backspace' && isMultiple.value && !filterQuery.value && selectedOptions.value.length) {
    const last = selectedOptions.value[selectedOptions.value.length - 1]
    if (last) removeTag(last)
    return
  }
  if (e.key === 'Enter' && open.value) {
    e.preventDefault()
    const first = displayOptions.value.find((o) => !o.disabled)
    if (first) selectOption(first)
  }
}

function onFocus(e: FocusEvent) {
  focused.value = true
  emit('focus', e)
}

function onBlur(e: FocusEvent) {
  focused.value = false
  emit('blur', e)
}

useClickOutside([rootRef, dropdownRef], () => {
  if (open.value) close()
})

onUnmounted(() => {
  bindPanelListeners(false)
})

defineExpose({
  focus: () => {
    if (isFilterable.value) searchInputRef.value?.focus()
    else (rootRef.value?.querySelector('.yp-select__selector') as HTMLElement | null)?.focus()
  },
  blur: () => {
    searchInputRef.value?.blur()
    ;(rootRef.value?.querySelector('.yp-select__selector') as HTMLElement | null)?.blur()
  },
  open: openDropdown,
  close,
})
</script>
