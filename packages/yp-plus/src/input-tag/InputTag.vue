<template>
  <div
    :class="wrapperClass"
    @click="focusInput"
  >
    <span v-if="$slots.prefix" class="yp-input-tag__prefix"><slot name="prefix" /></span>

    <span
      v-for="(tag, index) in visibleTags"
      :key="`${tag}-${index}`"
      class="yp-input-tag__tag"
      :draggable="canDrag"
      @dragstart="onDragStart(index, $event)"
      @dragover.prevent
      @drop.prevent="onDrop(index)"
    >
      <slot name="tag" :value="tag" :index="index">{{ tag }}</slot>
      <button
        v-if="showClosable"
        type="button"
        class="yp-input-tag__tag-close"
        aria-label="移除标签"
        @click.stop="removeTag(index)"
      >
        ×
      </button>
    </span>

    <span
      v-if="collapsedCount > 0"
      class="yp-input-tag__tag yp-input-tag__tag--collapse"
      :title="collapseTooltip"
    >
      +{{ collapsedCount }}
    </span>

    <input
      v-if="!reachedMax"
      ref="inputRef"
      v-model="draft"
      class="yp-input-tag__input"
      type="text"
      :id="id"
      :name="name"
      :disabled="mergedDisabled"
      :readonly="mergedReadonly"
      :maxlength="maxLen"
      :placeholder="tags.length ? '' : placeholder"
      :autocomplete="autocomplete || 'off'"
      :autofocus="autofocus || undefined"
      @keydown="onKeydown"
      @input="onDraftInput"
      @focus="onFocus"
      @blur="onBlur"
      @compositionstart="composing = true"
      @compositionend="onCompositionEnd"
    />

    <button
      v-if="showClear"
      type="button"
      class="yp-input-tag__clear"
      aria-label="清空"
      tabindex="-1"
      @mousedown.prevent
      @click.stop="onClear"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="6.2" />
        <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" />
      </svg>
    </button>

    <span v-if="$slots.suffix" class="yp-input-tag__suffix"><slot name="suffix" /></span>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  appendInputTags,
  collapseInputTags,
  inputTagClassName,
  isInputTagTriggerKey,
  moveInputTag,
  resolveInputTagAllowDuplicate,
  resolveInputTagClearable,
  resolveInputTagClosable,
  resolveInputTagCollapseCount,
  resolveInputTagDelimiters,
  resolveInputTagDraggable,
  resolveInputTagMax,
  resolveInputTagMaxLength,
  resolveInputTagSaveOnBlur,
  resolveInputTagTriggers,
  splitInputTagDraft,
  type InputTagBaseProps,
} from 'yp-shared'
import { useFormContext } from '../form/context'

defineOptions({ name: 'YpInputTag' })

const props = withDefaults(
  defineProps<
    InputTagBaseProps & {
      modelValue?: string[]
    }
  >(),
  {
    modelValue: () => [],
    placeholder: '回车添加标签',
    trigger: 'Enter',
    saveOnBlur: true,
    closable: true,
    autocomplete: 'off',
    // Boolean 缺省用 undefined，避免 Vue 默认 false 误伤
    disabled: undefined,
    readonly: undefined,
    clearable: undefined,
    allowClear: undefined,
    allowDuplicate: undefined,
    duplicate: undefined,
    collapseTags: undefined,
    collapseTagsTooltip: undefined,
    draggable: undefined,
    dragSort: undefined,
    autofocus: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
  change: [value: string[]]
  input: [draft: string]
  'add-tag': [value: string | string[]]
  addTag: [value: string | string[]]
  'remove-tag': [value: string, index: number]
  removeTag: [value: string, index: number]
  clear: []
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  'drag-tag': [payload: { from: number; to: number; value: string[] }]
  dragTag: [payload: { from: number; to: number; value: string[] }]
}>()

const form = useFormContext()
const draft = ref('')
const focused = ref(false)
const composing = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)
const dragFrom = ref<number | null>(null)

const mergedDisabled = computed(() => Boolean(props.disabled || form?.disabled.value))
const mergedReadonly = computed(() => Boolean(props.readonly || form?.readonly.value))
const tags = computed(() => props.modelValue ?? [])
const maxTags = computed(() => resolveInputTagMax(props))
const clearable = computed(() => resolveInputTagClearable(props))
const showClosable = computed(
  () => resolveInputTagClosable(props) && !mergedDisabled.value && !mergedReadonly.value,
)
const allowDuplicate = computed(() => resolveInputTagAllowDuplicate(props))
const saveOnBlur = computed(() => resolveInputTagSaveOnBlur(props))
const canDrag = computed(
  () => resolveInputTagDraggable(props) && !mergedDisabled.value && !mergedReadonly.value,
)
const triggers = computed(() => resolveInputTagTriggers(props))
const delimiters = computed(() => resolveInputTagDelimiters(props))
const maxLen = computed(() => resolveInputTagMaxLength(props))
const collapseKeep = computed(() => resolveInputTagCollapseCount(props))
const collapsed = computed(() => collapseInputTags(tags.value, collapseKeep.value))
const visibleTags = computed(() => collapsed.value.visible)
const collapsedCount = computed(() => collapsed.value.collapsedCount)
const collapseTooltip = computed(() =>
  props.collapseTagsTooltip ? collapsed.value.collapsed.join(', ') : undefined,
)
const reachedMax = computed(
  () => maxTags.value != null && tags.value.length >= maxTags.value,
)
const showClear = computed(
  () =>
    clearable.value &&
    tags.value.length > 0 &&
    !mergedDisabled.value &&
    !mergedReadonly.value,
)

const wrapperClass = computed(() =>
  inputTagClassName({
    ...props,
    disabled: mergedDisabled.value,
    readonly: mergedReadonly.value,
    focused: focused.value,
  }),
)

function commit(next: string[]) {
  emit('update:modelValue', next)
  emit('change', next)
}

function focusInput() {
  if (!mergedDisabled.value) inputRef.value?.focus()
}

function tryAddFromDraft(source = draft.value) {
  if (mergedDisabled.value || mergedReadonly.value) return
  const candidates = splitInputTagDraft(source, delimiters.value)
  if (!candidates.length) return
  const { next, added } = appendInputTags(tags.value, candidates, {
    max: maxTags.value,
    allowDuplicate: allowDuplicate.value,
  })
  if (!added.length) {
    draft.value = ''
    return
  }
  commit(next)
  emit('add-tag', added.length === 1 ? added[0] : added)
  emit('addTag', added.length === 1 ? added[0] : added)
  draft.value = ''
}

function removeTag(visibleIndex: number) {
  if (!showClosable.value) return
  const value = visibleTags.value[visibleIndex]
  const realIndex = tags.value.indexOf(value)
  if (realIndex < 0) return
  const next = tags.value.filter((_, i) => i !== realIndex)
  commit(next)
  emit('remove-tag', value, realIndex)
  emit('removeTag', value, realIndex)
}

function onClear() {
  commit([])
  draft.value = ''
  emit('clear')
  focusInput()
}

function onDraftInput() {
  emit('input', draft.value)
  if (!delimiters.value.length) return
  // 输入过程中遇到分隔符立即拆分
  const last = draft.value.slice(-1)
  const hit = delimiters.value.some((d) =>
    typeof d === 'string' ? last === d : d.test(last),
  )
  if (hit) tryAddFromDraft(draft.value)
}

function onKeydown(e: KeyboardEvent) {
  if (composing.value) return
  if (isInputTagTriggerKey(e.key, triggers.value)) {
    e.preventDefault()
    tryAddFromDraft()
    return
  }
  if (e.key === 'Backspace' && !draft.value && tags.value.length && showClosable.value) {
    const last = tags.value[tags.value.length - 1]
    const next = tags.value.slice(0, -1)
    commit(next)
    emit('remove-tag', last, tags.value.length - 1)
    emit('removeTag', last, tags.value.length - 1)
  }
}

function onCompositionEnd() {
  composing.value = false
}

function onFocus(e: FocusEvent) {
  focused.value = true
  emit('focus', e)
}

function onBlur(e: FocusEvent) {
  focused.value = false
  if (saveOnBlur.value) tryAddFromDraft()
  emit('blur', e)
}

function onDragStart(index: number, e: DragEvent) {
  if (!canDrag.value) return
  dragFrom.value = index
  e.dataTransfer?.setData('text/plain', String(index))
}

function onDrop(toVisibleIndex: number) {
  if (!canDrag.value || dragFrom.value == null) return
  const fromValue = visibleTags.value[dragFrom.value]
  const toValue = visibleTags.value[toVisibleIndex]
  const from = tags.value.indexOf(fromValue)
  const to = tags.value.indexOf(toValue)
  dragFrom.value = null
  if (from < 0 || to < 0 || from === to) return
  const next = moveInputTag(tags.value, from, to)
  commit(next)
  const payload = { from, to, value: next }
  emit('drag-tag', payload)
  emit('dragTag', payload)
}

defineExpose({
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
})
</script>
