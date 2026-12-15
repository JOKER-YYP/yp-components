<template>
  <div
    ref="rootRef"
    :class="wrapperClass"
    @keydown.escape.prevent="close"
  >
    <div class="yp-auto-complete__inner">
      <div :class="inputWrapClass">
        <input
          ref="inputRef"
          class="yp-input__inner"
          type="text"
          role="combobox"
          :aria-expanded="isOpen"
          aria-autocomplete="list"
          :aria-controls="listboxId"
          :value="displayValue"
          :placeholder="placeholder"
          :disabled="mergedDisabled"
          :readonly="mergedReadonly"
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

      <Teleport to="body">
        <div
          v-show="isOpen"
          :id="listboxId"
          ref="panelRef"
          role="listbox"
          :class="dropdownClass"
          :style="dropdownStyle"
        >
          <div v-if="showLoading" class="yp-auto-complete-dropdown__loading">加载中</div>
          <template v-else-if="suggestions.length">
            <div
              v-for="(opt, index) in suggestions"
              :key="`${opt.value}-${index}`"
              role="option"
              :class="optionClass(opt, index)"
              :aria-selected="activeIndex === index"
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
              <template v-else>{{ opt.label ?? opt.value }}</template>
            </div>
          </template>
          <div v-else class="yp-auto-complete-dropdown__empty">{{ emptyText }}</div>
        </div>
      </Teleport>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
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
  type AutoCompleteBaseProps,
  type AutoCompleteOption,
} from 'yp-shared'
import { useFormContext } from '../form/context'
import { useClickOutside } from '../utils/useClickOutside'

defineOptions({ name: 'YpAutoComplete' })

const props = withDefaults(
  defineProps<
    AutoCompleteBaseProps & {
      modelValue?: string
    }
  >(),
  {
    options: () => [],
    placeholder: '请输入',
    triggerOnFocus: true,
    highlightKeyword: true,
    backfill: false,
    blurAfterSelect: false,
    clearAfterSelect: false,
    selectWhenUnmatched: false,
    hideLoading: false,
    // Boolean 缺省必须是 undefined，否则 Vue 会变成 false，受控 open 永远关死
    open: undefined,
    defaultOpen: undefined,
    filterable: undefined,
    clearable: undefined,
    allowClear: undefined,
    fitInputWidth: undefined,
    popupMatchSelectWidth: undefined,
    dropdownMatchSelectWidth: undefined,
    defaultActiveFirstOption: undefined,
    highlightFirstItem: undefined,
    loading: undefined,
    disabled: undefined,
    readonly: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:open': [open: boolean]
  change: [value: string]
  select: [value: string, option: AutoCompleteOption]
  search: [value: string]
  clear: []
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  openChange: [open: boolean]
  dropdownVisibleChange: [open: boolean]
}>()

const form = useFormContext()
const rootRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
const listboxId = `yp-ac-${Math.random().toString(36).slice(2, 9)}`

const innerOpen = ref(Boolean(props.defaultOpen))
const activeIndex = ref(-1)
const remoteOptions = ref<AutoCompleteOption[]>([])
const remoteLoading = ref(false)
const backfillCache = ref<string | null>(null)

const mergedDisabled = computed(() => Boolean(props.disabled || form?.disabled.value))
const mergedReadonly = computed(() => Boolean(props.readonly || form?.readonly.value))
const clearable = computed(() => resolveAutoCompleteClearable(props))
const filterOption = computed(() => resolveAutoCompleteFilterOption(props))
const highlightFirst = computed(() => resolveAutoCompleteHighlightFirst(props))
const fitWidth = computed(() => resolveAutoCompleteFitWidth(props))
const emptyText = computed(() => resolveAutoCompleteEmptyText(props))
const popupExtra = computed(() => resolveAutoCompletePopupClass(props))
const debounceMs = computed(() => resolveAutoCompleteDebounce(props))
const isRemote = computed(() => Boolean(props.fetchSuggestions))
const isOpen = computed(() =>
  props.open !== undefined && props.open !== null ? Boolean(props.open) : innerOpen.value,
)
const text = computed(() => props.modelValue ?? '')
const displayValue = computed(() =>
  backfillCache.value != null && isOpen.value ? backfillCache.value : text.value,
)
const showLoading = computed(
  () => Boolean((props.loading || remoteLoading.value) && !props.hideLoading),
)
const showClear = computed(
  () => clearable.value && !!text.value && !mergedDisabled.value && !mergedReadonly.value,
)
const doHighlight = computed(() => props.highlightKeyword !== false && !isRemote.value)

const staticOptions = computed(() => resolveAutoCompleteOptions(props))
const suggestions = computed(() => {
  if (isRemote.value) return remoteOptions.value.filter((o) => !o.disabled)
  return filterAutoCompleteOptions(staticOptions.value, text.value, filterOption.value)
})

const panelPos = ref({ top: 0, left: 0, width: 200 })

const wrapperClass = computed(() =>
  autoCompleteClassName({
    ...props,
    disabled: mergedDisabled.value,
    readonly: mergedReadonly.value,
    open: isOpen.value,
    loading: showLoading.value,
  }),
)
const inputWrapClass = computed(() =>
  [
    'yp-input',
    props.size && props.size !== 'md' && props.size !== 'medium' && props.size !== 'default'
      ? `yp-input--${props.size === 'small' || props.size === 'sm' ? 'sm' : props.size === 'large' || props.size === 'lg' ? 'lg' : props.size}`
      : null,
    mergedDisabled.value && 'yp-input--disabled',
    props.status && `yp-input--${props.status}`,
    (showClear.value || showLoading.value) && 'yp-input--with-suffix',
  ]
    .filter(Boolean)
    .join(' '),
)
const dropdownClass = computed(() =>
  autoCompleteDropdownClassName(isOpen.value, true, popupExtra.value),
)
const dropdownStyle = computed(() => {
  const style: Record<string, string> = {
    position: 'fixed',
    top: `${panelPos.value.top}px`,
    left: `${panelPos.value.left}px`,
    zIndex: '3100',
  }
  if (fitWidth.value) {
    style.width = `${panelPos.value.width}px`
    style.minWidth = `${panelPos.value.width}px`
  } else {
    style.minWidth = `${panelPos.value.width}px`
  }
  if (props.maxHeight != null) {
    style.maxHeight =
      typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : String(props.maxHeight)
    style.overflow = 'auto'
  }
  return style
})

function setOpen(next: boolean) {
  if (props.open === undefined || props.open === null) innerOpen.value = next
  emit('update:open', next)
  emit('openChange', next)
  emit('dropdownVisibleChange', next)
  if (next) {
    nextTick(updatePanelPos)
    if (highlightFirst.value && suggestions.value.length) activeIndex.value = 0
    else activeIndex.value = -1
  } else {
    activeIndex.value = -1
    backfillCache.value = null
  }
}

function close() {
  setOpen(false)
}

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

watch(isOpen, (v) => {
  bindPanelListeners(v)
  if (v) updatePanelPos()
})

let fetchTimer: ReturnType<typeof setTimeout> | null = null

onBeforeUnmount(() => {
  bindPanelListeners(false)
  if (fetchTimer) clearTimeout(fetchTimer)
})

const panelRef = ref<HTMLElement | null>(null)
useClickOutside([rootRef, panelRef], () => {
  if (isOpen.value) close()
})

function commit(value: string) {
  emit('update:modelValue', value)
  emit('change', value)
}

async function fetchRemote(query: string) {
  if (!props.fetchSuggestions) return
  remoteLoading.value = true
  try {
    remoteOptions.value = await runAutoCompleteFetch(props.fetchSuggestions, query)
  } finally {
    remoteLoading.value = false
  }
  if (!isOpen.value && (props.triggerOnFocus !== false || query)) setOpen(true)
  else if (isOpen.value && highlightFirst.value && remoteOptions.value.length) {
    activeIndex.value = 0
  }
}

function requestSuggestions(query: string, immediate = false) {
  emit('search', query)
  if (!isRemote.value) {
    setOpen(true)
    return
  }
  if (fetchTimer) clearTimeout(fetchTimer)
  const wait = immediate ? 0 : debounceMs.value
  if (wait <= 0) {
    void fetchRemote(query)
    return
  }
  fetchTimer = setTimeout(() => {
    fetchTimer = null
    void fetchRemote(query)
  }, wait)
}

function onInput(e: Event) {
  const v = (e.target as HTMLInputElement).value
  backfillCache.value = null
  commit(v)
  requestSuggestions(v)
}

function onFocus(e: FocusEvent) {
  emit('focus', e)
  if (mergedDisabled.value || mergedReadonly.value) return
  if (props.triggerOnFocus !== false) {
    requestSuggestions(text.value, true)
    setOpen(true)
  }
}

function onBlur(e: FocusEvent) {
  emit('blur', e)
}

function onClear() {
  commit('')
  emit('clear')
  remoteOptions.value = []
  requestSuggestions('', true)
  inputRef.value?.focus()
}

function pick(opt: AutoCompleteOption) {
  if (opt.disabled) return
  backfillCache.value = null
  if (props.clearAfterSelect) commit('')
  else commit(opt.value)
  emit('select', opt.value, opt)
  close()
  if (props.blurAfterSelect) inputRef.value?.blur()
  else inputRef.value?.focus()
}

function optionClass(opt: AutoCompleteOption, index: number) {
  return autoCompleteOptionClassName(
    opt,
    activeIndex.value === index,
    opt.value === text.value,
  )
}

function highlightParts(opt: AutoCompleteOption) {
  return highlightAutoCompleteLabel(opt.label ?? opt.value, text.value)
}

function applyBackfill(index: number) {
  if (!props.backfill) return
  const opt = suggestions.value[index]
  if (!opt) {
    backfillCache.value = null
    return
  }
  backfillCache.value = opt.value
}

function onKeydown(e: KeyboardEvent) {
  if (mergedDisabled.value || mergedReadonly.value) return
  const list = suggestions.value
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (!isOpen.value) {
      requestSuggestions(text.value, true)
      setOpen(true)
      return
    }
    if (!list.length) return
    const next = activeIndex.value < list.length - 1 ? activeIndex.value + 1 : 0
    activeIndex.value = next
    applyBackfill(next)
    return
  }
  if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (!isOpen.value || !list.length) return
    const next = activeIndex.value <= 0 ? list.length - 1 : activeIndex.value - 1
    activeIndex.value = next
    applyBackfill(next)
    return
  }
  if (e.key === 'Enter') {
    if (isOpen.value && activeIndex.value >= 0 && list[activeIndex.value]) {
      e.preventDefault()
      pick(list[activeIndex.value])
      return
    }
    if (props.selectWhenUnmatched) {
      emit('select', text.value, { value: text.value, label: text.value })
    }
  }
}

watch(
  () => suggestions.value.length,
  (len) => {
    if (!isOpen.value) return
    if (highlightFirst.value && len > 0 && activeIndex.value < 0) activeIndex.value = 0
    if (activeIndex.value >= len) activeIndex.value = len ? 0 : -1
  },
)

defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
  close,
})
</script>
