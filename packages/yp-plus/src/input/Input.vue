<template>
  <div :class="wrapClass">
    <div :class="hasAddon ? 'yp-input-wrap__row' : 'yp-input-wrap__solo'">
      <span v-if="hasBefore" class="yp-input-group__addon yp-input-group__addon--before">
        <slot name="addonBefore" /><slot name="prepend" />
      </span>
      <div :class="wrapperClass">
        <span v-if="$slots.prefix" class="yp-input__prefix"><slot name="prefix" /></span>
        <textarea
          v-if="isTextarea"
          ref="textareaRef"
          class="yp-input__inner yp-input__textarea"
          :id="id"
          :name="name"
          :value="stringValue"
          :placeholder="placeholder"
          :disabled="mergedDisabled"
          :readonly="mergedReadonly"
          :maxlength="maxLen"
          :minlength="minLen"
          :rows="textareaRows"
          :style="textareaStyle"
          :autofocus="autofocus || undefined"
          @input="onInput"
          @change="onChange"
          @focus="emit('focus', $event)"
          @blur="emit('blur', $event)"
          @keydown="onKeydown"
        />
        <input
          v-else
          ref="inputRef"
          class="yp-input__inner"
          :id="id"
          :name="name"
          :type="inputType"
          :value="stringValue"
          :placeholder="placeholder"
          :disabled="mergedDisabled"
          :readonly="mergedReadonly"
          :maxlength="maxLen"
          :minlength="minLen"
          :autocomplete="autocomplete"
          :autofocus="autofocus || undefined"
          @input="onInput"
          @change="onChange"
          @focus="emit('focus', $event)"
          @blur="emit('blur', $event)"
          @keydown="onKeydown"
        />
        <span v-if="showSuffix || $slots.suffix" class="yp-input__suffix">
          <span v-if="loading" class="yp-input__loading" aria-hidden="true" />
          <button
            v-if="showClear"
            type="button"
            class="yp-input__clear"
            aria-label="Clear"
            tabindex="-1"
            @mousedown.prevent
            @click="onClear"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="6.2" />
              <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" />
            </svg>
          </button>
          <button
            v-if="passwordMode"
            type="button"
            class="yp-input__eye"
            aria-label="Toggle password"
            tabindex="-1"
            @mousedown="onEyeMouseDown"
            @click="onEyeClick"
          >
            <svg v-if="!passwordVisible" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
              <circle cx="8" cy="8" r="2.2" />
            </svg>
            <svg v-else viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" />
              <path d="M3 13L13 3" />
            </svg>
          </button>
          <span v-if="countVisible && !isTextarea" class="yp-input__count">{{ countText }}</span>
          <slot name="suffix" />
        </span>
      </div>
      <span v-if="hasAfter" class="yp-input-group__addon yp-input-group__addon--after">
        <slot name="addonAfter" /><slot name="append" />
      </span>
    </div>
    <div v-if="countVisible && isTextarea" class="yp-input__count yp-input__count--outside">
      {{ countText }}
    </div>
    <div v-if="tips || $slots.tips" :class="tipsClass">
      <slot name="tips">{{ tips }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useSlots, watch } from 'vue'
import {
  inputCountText,
  inputWrapperClassName,
  resolveAutosizeRows,
  resolveConfigSize,
  resolveInputClearable,
  resolveInputMaxLength,
  resolveInputMinLength,
  resolveInputShowCount,
  resolveInputStatus,
  resolveShowPassword,
  type InputBaseProps,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'
import { useConfig } from '../config-provider/useConfig'

defineOptions({ name: 'YpInput' })

const props = withDefaults(
  defineProps<
    InputBaseProps & {
      modelValue?: string
    }
  >(),
  {
    type: 'text',
    rows: 3,
    showPassword: false,
    round: false,
    loading: false,
    block: false,
    autoWidth: false,
    showClearIconOnEmpty: false,
    /** Ant 默认 true；避免 Vue Boolean 缺省 false 被当成 borderless */
    bordered: true,
    borderless: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: [value: string]
  change: [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  clear: []
  enter: [event: KeyboardEvent]
  keydown: [event: KeyboardEvent]
}>()

const slots = useSlots()
const form = useFormContext()
const formItem = useFormItemContext()
const config = useConfig()
const passwordVisible = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)
const textareaRef = ref<HTMLTextAreaElement | null>(null)

const mergedSize = computed(() =>
  resolveConfigSize({
    size: (props.size ??
      formItem?.size.value ??
      form?.size.value ??
      config.value.size) as InputBaseProps['size'],
  }),
)
const mergedDisabled = computed(() =>
  Boolean(
    props.disabled || form?.disabled.value || config.value.componentDisabled,
  ),
)
const mergedReadonly = computed(() => Boolean(props.readonly || form?.readonly.value))
const fieldProps = computed(() => ({
  ...props,
  size: mergedSize.value,
  disabled: mergedDisabled.value,
  readonly: mergedReadonly.value,
}))

const isTextarea = computed(() => props.type === 'textarea')
const stringValue = computed(() => props.modelValue ?? '')
const maxLen = computed(() => resolveInputMaxLength(props))
const minLen = computed(() => resolveInputMinLength(props))
const clearable = computed(() => resolveInputClearable(props))
const countEnabled = computed(() => resolveInputShowCount(props))
const passwordMode = computed(() => resolveShowPassword(props))
const status = computed(() => resolveInputStatus(props))

const hasBefore = computed(() => !!(slots.addonBefore || slots.prepend))
const hasAfter = computed(() => !!(slots.addonAfter || slots.append))
const hasAddon = computed(() => hasBefore.value || hasAfter.value)

const inputType = computed(() => {
  if (props.type === 'password' && passwordMode.value) {
    return passwordVisible.value ? 'text' : 'password'
  }
  return props.type === 'textarea' ? 'text' : props.type ?? 'text'
})

const wrapClass = computed(() =>
  [
    'yp-input-wrap',
    props.block && !props.autoWidth && 'yp-input-wrap--block',
    props.autoWidth && 'yp-input-wrap--auto-width',
  ]
    .filter(Boolean)
    .join(' '),
)

const wrapperClass = computed(() => inputWrapperClassName(fieldProps.value))

const showClear = computed(() => {
  if (!clearable.value || mergedDisabled.value || mergedReadonly.value) return false
  if (props.showClearIconOnEmpty) return true
  return stringValue.value.length > 0
})

const countVisible = computed(() => countEnabled.value)
const countText = computed(() => inputCountText(stringValue.value, maxLen.value))
const showSuffix = computed(
  () =>
    showClear.value ||
    !!passwordMode.value ||
    (countVisible.value && !isTextarea.value) ||
    props.loading,
)

const tipsClass = computed(() =>
  ['yp-input__tips', status.value && `yp-input__tips--${status.value}`].filter(Boolean).join(' '),
)

const autosizeOpt = computed(() => resolveAutosizeRows(props.autosize, props.rows ?? 2))
const textareaRows = computed(() => (autosizeOpt.value ? autosizeOpt.value.minRows : props.rows))

const textareaStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.resize) style.resize = props.resize
  if (autosizeOpt.value) {
    style.minHeight = `${autosizeOpt.value.minRows * 1.6}em`
    if (autosizeOpt.value.maxRows != null) {
      style.maxHeight = `${autosizeOpt.value.maxRows * 1.6}em`
      style.overflowY = 'auto'
    } else {
      style.overflowY = 'hidden'
    }
  }
  return style
})

function syncAutosize() {
  const el = textareaRef.value
  const opt = autosizeOpt.value
  if (!el || !opt) return
  el.style.height = 'auto'
  const line = parseFloat(getComputedStyle(el).lineHeight) || 22
  const minH = opt.minRows * line
  const maxH = opt.maxRows != null ? opt.maxRows * line : Infinity
  el.style.height = `${Math.min(Math.max(el.scrollHeight, minH), maxH)}px`
}

watch(
  () => [stringValue.value, props.autosize, props.rows] as const,
  () => {
    if (isTextarea.value) nextTick(syncAutosize)
  },
  { immediate: true },
)

function onInput(event: Event) {
  const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value
  emit('update:modelValue', value)
  emit('input', value)
  if (isTextarea.value) nextTick(syncAutosize)
}

function onChange(event: Event) {
  emit('change', (event.target as HTMLInputElement | HTMLTextAreaElement).value)
}

function onClear() {
  emit('update:modelValue', '')
  emit('input', '')
  emit('clear')
  nextTick(() => {
    ;(inputRef.value || textareaRef.value)?.focus()
  })
}

function onKeydown(event: KeyboardEvent) {
  emit('keydown', event)
  if (event.key === 'Enter' && !event.isComposing) emit('enter', event)
}

function onEyeClick(event: MouseEvent) {
  if (passwordMode.value === 'mousedown') {
    event.preventDefault()
    return
  }
  passwordVisible.value = !passwordVisible.value
}

function onEyeMouseDown(event: MouseEvent) {
  if (passwordMode.value !== 'mousedown') return
  event.preventDefault()
  passwordVisible.value = true
  const up = () => {
    passwordVisible.value = false
    window.removeEventListener('mouseup', up)
  }
  window.addEventListener('mouseup', up)
}

defineExpose({
  focus: () => (inputRef.value || textareaRef.value)?.focus(),
  blur: () => (inputRef.value || textareaRef.value)?.blur(),
  select: () => (inputRef.value || textareaRef.value)?.select(),
})
</script>
