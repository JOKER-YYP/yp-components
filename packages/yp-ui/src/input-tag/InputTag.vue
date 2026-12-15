<template>
  <div :class="wrapperClass" @click="focusInput">
    <span v-if="$slots.prefix" class="yp-input-tag__prefix"><slot name="prefix" /></span>

    <span
      v-for="(tag, index) in visibleTags"
      :key="tag + '-' + index"
      class="yp-input-tag__tag"
      :draggable="canDrag ? 'true' : undefined"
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
      ref="input"
      v-model="draft"
      class="yp-input-tag__input"
      type="text"
      :id="id"
      :name="name"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxLen"
      :placeholder="tags.length ? '' : placeholder"
      :autocomplete="autocomplete || 'off'"
      :autofocus="autofocus || undefined"
      @keydown="onKeydown"
      @input="onDraftInput"
      @focus="onFocus"
      @blur="onBlur"
      @compositionstart="composing = true"
      @compositionend="composing = false"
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

<script lang="ts">
import Vue from 'vue'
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
} from 'yp-shared'

export default Vue.extend({
  name: 'YpInputTag',
  props: {
    value: { type: Array, default: () => [] },
    size: String,
    disabled: { type: Boolean, default: undefined },
    readonly: { type: Boolean, default: undefined },
    placeholder: { type: String, default: '回车添加标签' },
    max: Number,
    maxCount: Number,
    block: Boolean,
    clearable: { type: Boolean, default: undefined },
    allowClear: { type: Boolean, default: undefined },
    closable: { type: Boolean, default: true },
    status: String,
    trigger: { type: String, default: 'Enter' },
    delimiter: [String, RegExp],
    separators: Array,
    saveOnBlur: { type: Boolean, default: true },
    allowDuplicate: { type: Boolean, default: undefined },
    duplicate: { type: Boolean, default: undefined },
    collapseTags: { type: Boolean, default: undefined },
    maxCollapseTags: Number,
    minCollapsedNum: Number,
    collapseTagsTooltip: { type: Boolean, default: undefined },
    draggable: { type: Boolean, default: undefined },
    dragSort: { type: Boolean, default: undefined },
    maxlength: [Number, String],
    maxLength: [Number, String],
    id: String,
    name: String,
    autofocus: { type: Boolean, default: undefined },
    autocomplete: { type: String, default: 'off' },
  },
  data() {
    return {
      draft: '',
      focused: false,
      composing: false,
      dragFrom: null as number | null,
    }
  },
  computed: {
    tags(): string[] {
      return (this.value as string[]) || []
    },
    maxTags(): number | undefined {
      return resolveInputTagMax(this)
    },
    clearableResolved(): boolean {
      return resolveInputTagClearable(this)
    },
    showClosable(): boolean {
      return resolveInputTagClosable(this) && !this.disabled && !this.readonly
    },
    allowDuplicateResolved(): boolean {
      return resolveInputTagAllowDuplicate(this)
    },
    saveOnBlurResolved(): boolean {
      return resolveInputTagSaveOnBlur(this)
    },
    canDrag(): boolean {
      return resolveInputTagDraggable(this) && !this.disabled && !this.readonly
    },
    triggers(): string[] {
      return resolveInputTagTriggers(this)
    },
    delimiters(): Array<string | RegExp> {
      return resolveInputTagDelimiters(this)
    },
    maxLen(): number | undefined {
      return resolveInputTagMaxLength(this)
    },
    collapsedInfo() {
      return collapseInputTags(this.tags, resolveInputTagCollapseCount(this))
    },
    visibleTags(): string[] {
      return this.collapsedInfo.visible
    },
    collapsedCount(): number {
      return this.collapsedInfo.collapsedCount
    },
    collapseTooltip(): string | undefined {
      return this.collapseTagsTooltip ? this.collapsedInfo.collapsed.join(', ') : undefined
    },
    reachedMax(): boolean {
      return this.maxTags != null && this.tags.length >= this.maxTags
    },
    showClear(): boolean {
      return (
        this.clearableResolved &&
        this.tags.length > 0 &&
        !this.disabled &&
        !this.readonly
      )
    },
    wrapperClass(): string {
      return inputTagClassName({
        ...this.$props,
        focused: this.focused,
      } as never)
    },
  },
  methods: {
    commit(next: string[]) {
      this.$emit('input', next)
      this.$emit('change', next)
    },
    focusInput() {
      if (!this.disabled) (this.$refs.input as HTMLInputElement | undefined)?.focus()
    },
    tryAddFromDraft(source?: string) {
      if (this.disabled || this.readonly) return
      const candidates = splitInputTagDraft(source != null ? source : this.draft, this.delimiters)
      if (!candidates.length) return
      const { next, added } = appendInputTags(this.tags, candidates, {
        max: this.maxTags,
        allowDuplicate: this.allowDuplicateResolved,
      })
      this.draft = ''
      if (!added.length) return
      this.commit(next)
      const payload = added.length === 1 ? added[0] : added
      this.$emit('add-tag', payload)
      this.$emit('addTag', payload)
    },
    removeTag(visibleIndex: number) {
      if (!this.showClosable) return
      const value = this.visibleTags[visibleIndex]
      const realIndex = this.tags.indexOf(value)
      if (realIndex < 0) return
      const next = this.tags.filter((_, i) => i !== realIndex)
      this.commit(next)
      this.$emit('remove-tag', value, realIndex)
      this.$emit('removeTag', value, realIndex)
    },
    onClear() {
      this.commit([])
      this.draft = ''
      this.$emit('clear')
      this.focusInput()
    },
    onDraftInput() {
      this.$emit('input-draft', this.draft)
      if (!this.delimiters.length) return
      const last = this.draft.slice(-1)
      const hit = this.delimiters.some((d) =>
        typeof d === 'string' ? last === d : d.test(last),
      )
      if (hit) this.tryAddFromDraft(this.draft)
    },
    onKeydown(e: KeyboardEvent) {
      if (this.composing) return
      if (isInputTagTriggerKey(e.key, this.triggers)) {
        e.preventDefault()
        this.tryAddFromDraft()
        return
      }
      if (e.key === 'Backspace' && !this.draft && this.tags.length && this.showClosable) {
        const last = this.tags[this.tags.length - 1]
        this.commit(this.tags.slice(0, -1))
        this.$emit('remove-tag', last, this.tags.length - 1)
        this.$emit('removeTag', last, this.tags.length - 1)
      }
    },
    onFocus(e: FocusEvent) {
      this.focused = true
      this.$emit('focus', e)
    },
    onBlur(e: FocusEvent) {
      this.focused = false
      if (this.saveOnBlurResolved) this.tryAddFromDraft()
      this.$emit('blur', e)
    },
    onDragStart(index: number, e: DragEvent) {
      if (!this.canDrag) return
      this.dragFrom = index
      e.dataTransfer?.setData('text/plain', String(index))
    },
    onDrop(toVisibleIndex: number) {
      if (!this.canDrag || this.dragFrom == null) return
      const fromValue = this.visibleTags[this.dragFrom]
      const toValue = this.visibleTags[toVisibleIndex]
      const from = this.tags.indexOf(fromValue)
      const to = this.tags.indexOf(toValue)
      this.dragFrom = null
      if (from < 0 || to < 0 || from === to) return
      const next = moveInputTag(this.tags, from, to)
      this.commit(next)
      const payload = { from, to, value: next }
      this.$emit('drag-tag', payload)
      this.$emit('dragTag', payload)
    },
  },
})
</script>
