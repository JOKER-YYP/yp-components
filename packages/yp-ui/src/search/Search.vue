<template>
  <div :class="rootClass" role="search">
    <div class="yp-search__field">
      <Input
        ref="inputRef"
        :value="currentValue"
        :size="size"
        :placeholder="placeholder"
        :disabled="mergedDisabled"
        :readonly="mergedReadonly"
        :clearable="clearableResolved"
        :allow-clear="allowClear"
        :loading="loading && showIcon && iconPlacement === 'right'"
        :status="status"
        :variant="variant"
        :bordered="bordered"
        :borderless="borderless"
        :round="round"
        :maxlength="maxlength"
        :max-length="maxLength"
        :autofocus="autofocus"
        :id="id"
        :name="name"
        :autocomplete="autocomplete"
        @input="onUpdate"
        @focus="onFocus"
        @blur="onBlur"
        @clear="onClear"
        @enter="onEnter"
        @keydown="onKeydown"
      >
        <template v-if="$slots.prefix || (showIcon && iconPlacement === 'left')" #prefix>
          <button
            v-if="showIcon && iconPlacement === 'left'"
            type="button"
            class="yp-search__icon-btn"
            :disabled="mergedDisabled || loading || mergedReadonly"
            :aria-label="ariaLabel || '搜索'"
            @mousedown.prevent
            @click="fireSearch('button', $event)"
          >
            <span v-if="loading" class="yp-search__spinner" aria-hidden="true" />
            <slot v-else name="searchIcon">
              <svg class="yp-search__icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5" />
                <path
                  d="M11 11l3.5 3.5"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
            </slot>
          </button>
          <slot name="prefix" />
        </template>
        <template v-if="$slots.suffix || (showIcon && iconPlacement === 'right')" #suffix>
          <slot name="suffix" />
          <button
            v-if="showIcon && iconPlacement === 'right'"
            type="button"
            class="yp-search__icon-btn"
            :disabled="mergedDisabled || loading || mergedReadonly"
            :aria-label="ariaLabel || '搜索'"
            @mousedown.prevent
            @click="fireSearch('button', $event)"
          >
            <span v-if="loading" class="yp-search__spinner" aria-hidden="true" />
            <slot v-else name="searchIcon">
              <svg class="yp-search__icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.5" />
                <path
                  d="M11 11l3.5 3.5"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
            </slot>
          </button>
        </template>
      </Input>
    </div>
    <button
      v-if="hasTextButton"
      type="button"
      class="yp-search__btn"
      :disabled="mergedDisabled || loading || mergedReadonly"
      @click="fireSearch('button', $event)"
    >
      <span
        v-if="loading"
        class="yp-search__spinner yp-search__spinner--light"
        aria-hidden="true"
      />
      <slot name="enterButton">{{ buttonLabel }}</slot>
    </button>
  </div>
</template>

<script lang="ts">
import Vue, { type PropType } from 'vue'
import {
  resolveSearchButtonLabel,
  resolveSearchClearable,
  resolveSearchEnterButton,
  resolveSearchHasTextButton,
  resolveSearchIconPlacement,
  resolveSearchReadonly,
  resolveSearchShowIcon,
  searchClassName,
  type SearchEnterButton,
  type SearchIconPlacement,
  type SearchSource,
} from 'yp-shared'
import Input from '../input/Input.vue'

export default Vue.extend({
  name: 'YpSearch',
  components: { Input },
  props: {
    value: { type: String, default: '' },
    modelValue: String,
    size: String,
    placeholder: { type: String, default: '请输入关键词' },
    disabled: Boolean,
    readonly: Boolean,
    readOnly: Boolean,
    loading: Boolean,
    enterButton: { type: [Boolean, String] as PropType<SearchEnterButton>, default: true },
    searchButton: { type: [Boolean, String] as PropType<SearchEnterButton>, default: undefined },
    iconPlacement: { type: String as PropType<SearchIconPlacement>, default: undefined },
    searchIconPosition: { type: String as PropType<SearchIconPlacement>, default: undefined },
    clearable: { type: Boolean, default: undefined },
    allowClear: { type: Boolean, default: undefined },
    searchOnClear: Boolean,
    status: String,
    variant: String,
    bordered: { type: Boolean, default: true },
    borderless: Boolean,
    round: Boolean,
    block: Boolean,
    maxlength: [Number, String],
    maxLength: [Number, String],
    autofocus: Boolean,
    id: String,
    name: String,
    autocomplete: String,
    ariaLabel: String,
  },
  data() {
    return {
      focused: false,
    }
  },
  computed: {
    currentValue(): string {
      return this.modelValue ?? this.value ?? ''
    },
    mergedDisabled(): boolean {
      return Boolean(this.disabled)
    },
    mergedReadonly(): boolean {
      return resolveSearchReadonly(this.$props)
    },
    enterButtonResolved(): SearchEnterButton {
      return resolveSearchEnterButton(this.$props)
    },
    hasTextButton(): boolean {
      return resolveSearchHasTextButton(this.enterButtonResolved)
    },
    buttonLabel(): string {
      return resolveSearchButtonLabel(this.enterButtonResolved)
    },
    clearableResolved(): boolean {
      return resolveSearchClearable(this.$props)
    },
    iconPlacement(): 'left' | 'right' {
      return resolveSearchIconPlacement(this.$props)
    },
    showIcon(): boolean {
      return resolveSearchShowIcon(this.$props)
    },
    rootClass(): string {
      return searchClassName({
        ...this.$props,
        disabled: this.mergedDisabled,
        enterButton: this.enterButtonResolved,
        focused: this.focused,
      })
    },
  },
  methods: {
    onUpdate(value: string) {
      this.$emit('input', value)
      this.$emit('update:value', value)
      this.$emit('update:modelValue', value)
      this.$emit('change', value)
    },
    fireSearch(source: SearchSource, event?: Event) {
      if (this.mergedDisabled || this.mergedReadonly) return
      if (this.loading && source === 'button') return
      this.$emit('search', this.currentValue, event, { source })
    },
    onEnter(e: KeyboardEvent) {
      this.fireSearch('input', e)
    },
    onClear() {
      this.$emit('clear')
      if (this.searchOnClear) this.fireSearch('clear')
    },
    onFocus(e: FocusEvent) {
      this.focused = true
      this.$emit('focus', e)
    },
    onBlur(e: FocusEvent) {
      this.focused = false
      this.$emit('blur', e)
    },
    onKeydown(e: KeyboardEvent) {
      this.$emit('keydown', e)
    },
    focus() {
      const el = this.$refs.inputRef as { focus?: () => void } | undefined
      el && el.focus && el.focus()
    },
    blur() {
      const el = this.$refs.inputRef as { blur?: () => void } | undefined
      el && el.blur && el.blur()
    },
    search(event?: Event) {
      this.fireSearch('button', event)
    },
  },
})
</script>
