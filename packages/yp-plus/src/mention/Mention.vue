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

    <div
      v-show="open"
      :class="dropdownClass"
      :style="dropdownStyle"
      role="listbox"
    >
      <div v-if="loading" class="yp-mention__loading-text">加载中</div>
      <template v-else-if="filtered.length">
        <div
          v-for="(opt, index) in filtered"
          :key="`${opt.value}-${index}`"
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

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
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
  type MentionBaseProps,
  type MentionMatch,
  type MentionOption,
} from 'yp-shared'
import { useFormContext } from '../form/context'

defineOptions({ name: 'YpMention' })

const props = withDefaults(
  defineProps<
    MentionBaseProps & {
      modelValue?: string
      value?: string
    }
  >(),
  {
    modelValue: undefined,
    value: undefined,
    options: () => [],
    disabled: undefined,
    readonly: undefined,
    readOnly: undefined,
    clearable: undefined,
    allowClear: undefined,
    loading: undefined,
    whole: undefined,
    highlight: undefined,
    highlightMentions: undefined,
    type: undefined,
    placement: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:value': [value: string]
  change: [value: string]
  search: [pattern: string, prefix: string]
  select: [option: MentionOption, prefix: string]
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
  clear: []
  'whole-remove': [payload: { prefix: string; value: string }]
}>()

const form = useFormContext()
const rootRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLTextAreaElement | HTMLInputElement | null>(null)
const highlightRef = ref<HTMLElement | null>(null)
const open = ref(false)
const focused = ref(false)
const activeIndex = ref(0)
const match = ref<MentionMatch | null>(null)
const dropdownPos = ref({ left: 0, top: 0 })

const currentValue = computed(() => props.modelValue ?? props.value ?? '')
const mergedDisabled = computed(() => Boolean(props.disabled ?? form?.disabled.value))
const mergedReadonly = computed(() => resolveMentionReadonly(props))
const inputType = computed(() => resolveMentionType(props))
const prefixes = computed(() => resolveMentionPrefixes(props.prefix))
const splitChar = computed(() => resolveMentionSplit(props))
const filterFn = computed(() => resolveMentionFilterOption(props))
const emptyText = computed(() => resolveMentionEmptyText(props))
const showClearable = computed(() => resolveMentionClearable(props))
const highlightEnabled = computed(() => resolveMentionHighlight(props))
const highlightColor = computed(() => resolveMentionHighlightColor(props))
const showClear = computed(
  () =>
    showClearable.value &&
    !!currentValue.value &&
    !mergedDisabled.value &&
    !mergedReadonly.value,
)
const showLoading = computed(() => Boolean(props.loading))

const normalizedOptions = computed(() =>
  normalizeMentionOptions(props.options, props),
)
const knownValues = computed(() =>
  normalizedOptions.value.map((o) => String(o.value ?? '')),
)

const mentionRanges = computed(() =>
  findMentionRanges(
    currentValue.value,
    prefixes.value,
    knownValues.value,
    splitChar.value,
    props.checkIsWhole,
  ),
)

const highlightHtml = computed(() =>
  buildMentionHighlightHtml(
    currentValue.value,
    mentionRanges.value,
    highlightColor.value,
  ),
)

const filtered = computed(() =>
  filterMentionOptions(
    normalizedOptions.value,
    match.value?.query ?? '',
    filterFn.value,
  ),
)

const autosize = computed(() => resolveMentionAutosize(props))
const autosizeRows = computed(() =>
  resolveAutosizeRows(autosize.value === false ? undefined : autosize.value, props.rows ?? 2),
)
const textareaRows = computed(() => autosizeRows.value?.minRows ?? props.rows ?? 3)
const textareaStyle = computed(() => {
  const opt = autosizeRows.value
  if (!opt) return undefined
  const style: Record<string, string> = {
    minHeight: `${opt.minRows * 1.6}em`,
  }
  if (opt.maxRows != null) style.maxHeight = `${opt.maxRows * 1.6}em`
  if (autosize.value) style.overflow = 'auto'
  return style
})

const rootClass = computed(() =>
  mentionClassName({
    ...props,
    disabled: mergedDisabled.value,
    type: inputType.value,
    focused: focused.value,
  }),
)
const dropdownClass = computed(() => mentionDropdownClassName(props))
const dropdownStyle = computed(() => {
  const placement = resolveMentionPlacement(props)
  return {
    left: `${dropdownPos.value.left}px`,
    top: `${dropdownPos.value.top}px`,
    transform: placement === 'top' ? 'translateY(-100%)' : undefined,
  }
})

watch(
  () => match.value?.query ?? '',
  () => {
    activeIndex.value = 0
  },
)

function syncHighlightScroll() {
  const input = inputRef.value
  const layer = highlightRef.value
  if (!input || !layer) return
  layer.scrollTop = input.scrollTop
  layer.scrollLeft = input.scrollLeft
}

function onInputScroll() {
  syncHighlightScroll()
  updateDropdownPosition()
}

function updateDropdownPosition() {
  const root = rootRef.value
  const input = inputRef.value
  const m = match.value
  if (!root || !input || !m) return
  dropdownPos.value = getMentionDropdownOffset({
    root,
    input,
    caretIndex: m.start,
    placement: resolveMentionPlacement(props),
  })
}

function commit(next: string) {
  emit('update:modelValue', next)
  emit('update:value', next)
  emit('change', next)
}

function setCursor(pos: number) {
  nextTick(() => {
    const el = inputRef.value
    if (!el) return
    el.focus()
    el.setSelectionRange(pos, pos)
  })
}

function setSelection(start: number, end: number) {
  nextTick(() => {
    const el = inputRef.value
    if (!el) return
    el.focus()
    el.setSelectionRange(start, end)
  })
}

function syncMentionFromCursor() {
  if (mergedDisabled.value || mergedReadonly.value) {
    open.value = false
    match.value = null
    return
  }
  const el = inputRef.value
  const cursor = el?.selectionStart ?? currentValue.value.length
  const nextMatch = getMentionMatch(
    currentValue.value,
    cursor,
    prefixes.value,
    splitChar.value,
  )
  const prev = match.value
  const same =
    (!prev && !nextMatch) ||
    (Boolean(prev) &&
      Boolean(nextMatch) &&
      prev!.start === nextMatch!.start &&
      prev!.end === nextMatch!.end &&
      prev!.query === nextMatch!.query &&
      prev!.prefix === nextMatch!.prefix)
  if (!same) {
    match.value = nextMatch
    open.value = Boolean(nextMatch)
    if (nextMatch) emit('search', nextMatch.query, nextMatch.prefix)
  } else if (nextMatch) {
    open.value = true
  } else {
    open.value = false
  }
  if (nextMatch) nextTick(() => updateDropdownPosition())
}

function onKeyup(e: KeyboardEvent) {
  // 下拉导航键勿在 keyup 再同步，避免重置 activeIndex
  if (
    open.value &&
    (e.key === 'ArrowDown' ||
      e.key === 'ArrowUp' ||
      e.key === 'Enter' ||
      e.key === 'Escape')
  ) {
    return
  }
  syncMentionFromCursor()
}

function onInput(e: Event) {
  const el = e.target as HTMLTextAreaElement | HTMLInputElement
  commit(el.value)
  nextTick(() => {
    syncMentionFromCursor()
    syncHighlightScroll()
  })
}

function onFocus(e: FocusEvent) {
  focused.value = true
  emit('focus', e)
  syncMentionFromCursor()
}

function onBlur(e: FocusEvent) {
  focused.value = false
  emit('blur', e)
  setTimeout(() => {
    open.value = false
  }, 150)
}

function onClear() {
  commit('')
  open.value = false
  match.value = null
  emit('clear')
  nextTick(() => inputRef.value?.focus())
}

function pick(opt: MentionOption) {
  if (opt.disabled || !match.value) return
  const { next, cursor } = applyMentionInsert({
    value: currentValue.value,
    start: match.value.start,
    end: match.value.end,
    prefix: match.value.prefix,
    mentionValue: String(opt.value ?? ''),
    split: splitChar.value,
  })
  commit(next)
  emit('select', opt, match.value.prefix)
  open.value = false
  match.value = null
  setCursor(cursor)
}

function moveActive(delta: number) {
  if (!filtered.value.length) return
  const len = filtered.value.length
  activeIndex.value = (activeIndex.value + delta + len) % len
}

function handleWholeBackspace(e: KeyboardEvent): boolean {
  if (!props.whole || mergedDisabled.value || mergedReadonly.value) return false
  const el = inputRef.value
  if (!el) return false
  const cursor = el.selectionStart ?? currentValue.value.length
  const selectionEnd = el.selectionEnd ?? cursor
  const hit = findMentionRangeAtCursor(
    mentionRanges.value,
    cursor,
    el.selectionStart ?? cursor,
    selectionEnd,
  )
  if (!hit) return false

  e.preventDefault()
  if (hit.alreadySelected) {
    const next =
      currentValue.value.slice(0, hit.range.start) +
      currentValue.value.slice(hit.range.end)
    commit(next)
    emit('whole-remove', { prefix: hit.range.prefix, value: hit.range.value })
    setCursor(hit.range.start)
    open.value = false
    return true
  }

  // 首次 Backspace：整串选中
  setSelection(hit.range.start, hit.range.end)
  open.value = false
  return true
}

function onKeydown(e: KeyboardEvent) {
  if (open.value && filtered.value.length) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      moveActive(1)
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      moveActive(-1)
      return
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      const opt = filtered.value[activeIndex.value]
      if (opt) pick(opt)
      return
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      open.value = false
      return
    }
  }

  if (e.key === 'Backspace') {
    handleWholeBackspace(e)
  }
}

function optionClass(opt: MentionOption, index: number) {
  return mentionOptionClassName(opt, index === activeIndex.value)
}

defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
})
</script>
