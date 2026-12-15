<template>
  <div :class="rootClass" role="search">
    <div class="yp-search__field">
      <Input
        ref="inputRef"
        :model-value="currentValue"
        :size="size"
        :placeholder="placeholder"
        :disabled="mergedDisabled"
        :readonly="mergedReadonly"
        :clearable="clearable"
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
        @update:model-value="onUpdate"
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
                <path d="M11 11l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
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
                <path d="M11 11l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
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
      <span v-if="loading" class="yp-search__spinner yp-search__spinner--light" aria-hidden="true" />
      <slot name="enterButton">{{ buttonLabel }}</slot>
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  resolveSearchButtonLabel,
  resolveSearchClearable,
  resolveSearchEnterButton,
  resolveSearchHasTextButton,
  resolveSearchIconPlacement,
  resolveSearchReadonly,
  resolveSearchShowIcon,
  searchClassName,
  type SearchBaseProps,
  type SearchSource,
} from 'yp-shared'
import { useFormContext } from '../form/context'
import { Input } from '../input'

defineOptions({ name: 'YpSearch' })

const props = withDefaults(
  defineProps<
    SearchBaseProps & {
      modelValue?: string
      value?: string
    }
  >(),
  {
    enterButton: true,
    searchButton: undefined,
    iconPlacement: undefined,
    searchIconPosition: undefined,
    placeholder: '请输入关键词',
    clearable: undefined,
    allowClear: undefined,
    searchOnClear: false,
    bordered: true,
    borderless: false,
    round: false,
    block: false,
    loading: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:value': [value: string]
  change: [value: string]
  search: [value: string, event: Event | undefined, info: { source: SearchSource }]
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
  clear: []
  keydown: [e: KeyboardEvent]
}>()

const form = useFormContext()
const inputRef = ref<{ focus?: () => void; blur?: () => void } | null>(null)
const focused = ref(false)

const currentValue = computed(() => props.modelValue ?? props.value ?? '')
const mergedDisabled = computed(() => Boolean(props.disabled ?? form?.disabled.value))
const mergedReadonly = computed(() => resolveSearchReadonly(props))
const enterButton = computed(() => resolveSearchEnterButton(props))
const hasTextButton = computed(() => resolveSearchHasTextButton(enterButton.value))
const buttonLabel = computed(() => resolveSearchButtonLabel(enterButton.value))
const clearable = computed(() => resolveSearchClearable(props))
const iconPlacement = computed(() => resolveSearchIconPlacement(props))
const showIcon = computed(() => resolveSearchShowIcon(props))

const rootClass = computed(() =>
  searchClassName({
    ...props,
    disabled: mergedDisabled.value,
    enterButton: enterButton.value,
    focused: focused.value,
  }),
)

function onUpdate(value: string) {
  emit('update:modelValue', value)
  emit('update:value', value)
  emit('change', value)
}

function fireSearch(source: SearchSource, event?: Event) {
  if (mergedDisabled.value || mergedReadonly.value) return
  if (props.loading && source === 'button') return
  emit('search', currentValue.value, event, { source })
}

function onEnter(e: KeyboardEvent) {
  fireSearch('input', e)
}

function onClear() {
  emit('clear')
  if (props.searchOnClear) fireSearch('clear')
}

function onFocus(e: FocusEvent) {
  focused.value = true
  emit('focus', e)
}

function onBlur(e: FocusEvent) {
  focused.value = false
  emit('blur', e)
}

function onKeydown(e: KeyboardEvent) {
  emit('keydown', e)
}

defineExpose({
  focus: () => inputRef.value?.focus?.(),
  blur: () => inputRef.value?.blur?.(),
  search: (event?: Event) => fireSearch('button', event),
})
</script>
