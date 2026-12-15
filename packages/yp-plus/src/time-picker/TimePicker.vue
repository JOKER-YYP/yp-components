<template>
  <div
    ref="rootRef"
    :id="id"
    :class="wrapperClass"
    @keydown.escape.prevent="close"
  >
    <div
      class="yp-time-picker__selector"
      role="combobox"
      :aria-expanded="open"
      :tabindex="mergedDisabled || mergedReadonly ? -1 : 0"
      @mousedown="onSelectorMouseDown"
      @click="onSelectorClick"
      @focus="onFocus"
      @blur="onBlur"
    >
      <template v-if="isRange">
        <span v-if="displayStart" class="yp-time-picker__value">{{ displayStart }}</span>
        <span v-else class="yp-time-picker__placeholder">{{ placeholders.start }}</span>
        <span class="yp-time-picker__separator">{{ separator }}</span>
        <span v-if="displayEnd" class="yp-time-picker__value">{{ displayEnd }}</span>
        <span v-else class="yp-time-picker__placeholder">{{ placeholders.end }}</span>
      </template>
      <template v-else>
        <span v-if="displaySingle" class="yp-time-picker__value">{{ displaySingle }}</span>
        <span v-else class="yp-time-picker__placeholder">{{ placeholders.single }}</span>
      </template>

      <button
        v-if="showClear"
        type="button"
        class="yp-time-picker__clear"
        aria-label="Clear"
        @click.stop="onClear"
        @mousedown.stop
      >×</button>
      <span v-else class="yp-time-picker__suffix" aria-hidden="true" />
    </div>

    <Teleport to="body">
      <div
        v-show="open"
        ref="dropdownRef"
        :class="[dropdownClass, 'yp-time-picker-dropdown--portal']"
        :style="dropdownStyle"
      >
        <div class="yp-time-picker-dropdown__body">
          <div
            v-for="(side, sIdx) in panelSides"
            :key="sIdx"
            class="yp-time-picker-panel"
          >
            <div class="yp-time-picker-panel__columns">
              <div class="yp-time-picker-panel__column" ref="hourCols">
                <button
                  v-for="opt in hourOptions"
                  :key="'h' + sIdx + opt.value"
                  type="button"
                  :class="[
                    'yp-time-picker-panel__cell',
                    draftParts[sIdx].hour === opt.value && 'yp-time-picker-panel__cell--selected',
                    opt.disabled && 'yp-time-picker-panel__cell--disabled',
                  ]"
                  :disabled="opt.disabled"
                  @mousedown.prevent
                  @click="onPickHour(sIdx, opt.value)"
                >{{ opt.label }}</button>
              </div>
              <div v-if="hasMinutes" class="yp-time-picker-panel__column">
                <button
                  v-for="opt in minuteOptions(sIdx)"
                  :key="'m' + sIdx + opt.value"
                  type="button"
                  :class="[
                    'yp-time-picker-panel__cell',
                    draftParts[sIdx].minute === opt.value && 'yp-time-picker-panel__cell--selected',
                    opt.disabled && 'yp-time-picker-panel__cell--disabled',
                  ]"
                  :disabled="opt.disabled"
                  @mousedown.prevent
                  @click="onPickMinute(sIdx, opt.value)"
                >{{ opt.label }}</button>
              </div>
              <div v-if="hasSeconds" class="yp-time-picker-panel__column">
                <button
                  v-for="opt in secondOptions(sIdx)"
                  :key="'s' + sIdx + opt.value"
                  type="button"
                  :class="[
                    'yp-time-picker-panel__cell',
                    draftParts[sIdx].second === opt.value && 'yp-time-picker-panel__cell--selected',
                    opt.disabled && 'yp-time-picker-panel__cell--disabled',
                  ]"
                  :disabled="opt.disabled"
                  @mousedown.prevent
                  @click="onPickSecond(sIdx, opt.value)"
                >{{ opt.label }}</button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="showFooter" class="yp-time-picker-dropdown__footer">
          <button
            v-if="showNowBtn"
            type="button"
            class="yp-time-picker-dropdown__now"
            @mousedown.prevent
            @click="onNow"
          >{{ nowText }}</button>
          <span class="yp-time-picker-dropdown__footer-spacer" />
          <button
            v-if="needConfirm"
            type="button"
            class="yp-time-picker-dropdown__confirm"
            @mousedown.prevent
            @click="onConfirm"
          >{{ confirmText }}</button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import {
  buildHourOptions,
  buildMinuteOptions,
  buildSecondOptions,
  formatTime,
  nowTimeParts,
  parseTime,
  resolveConfigSize,
  resolveLocale,
  resolveTimePickerClearable,
  resolveTimePickerFormat,
  resolveTimePickerIsRange,
  resolveTimePickerNeedConfirm,
  resolveTimePickerPlaceholders,
  resolveTimePickerPopupClass,
  resolveTimePickerSeparator,
  resolveTimePickerShowNow,
  resolveTimePickerValueFormat,
  timeFormatHasMinutes,
  timeFormatHasSeconds,
  timePickerClassName,
  timePickerDropdownClassName,
  timeToValue,
  type TimeParts,
  type TimePickerBaseProps,
  type TimePickerValue,
} from 'yp-shared'
import { useFormContext, useFormItemContext } from '../form/context'
import { useConfig } from '../config-provider/useConfig'
import { useClickOutside } from '../utils/useClickOutside'

defineOptions({ name: 'YpTimePicker' })

const props = withDefaults(
  defineProps<
    TimePickerBaseProps & {
      modelValue?: TimePickerValue
    }
  >(),
  {
    clearable: false,
    hourStep: 1,
    minuteStep: 1,
    secondStep: 1,
    // 避免 Vue Boolean 缺省被转成 false，导致「此刻/确定」不渲染
    showNow: undefined,
    needConfirm: undefined,
    showConfirm: undefined,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: TimePickerValue]
  change: [value: TimePickerValue]
  clear: []
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
  'visible-change': [visible: boolean]
  visibleChange: [visible: boolean]
  'update:open': [visible: boolean]
}>()

const form = useFormContext()
const formItem = useFormItemContext()
const config = useConfig()

const rootRef = ref<HTMLElement | null>(null)
const dropdownRef = ref<HTMLElement | null>(null)
const open = ref(false)
const panelPos = ref({ top: 0, left: 0 })
const draftParts = ref<[TimeParts, TimeParts]>([
  { hour: 0, minute: 0, second: 0 },
  { hour: 0, minute: 0, second: 0 },
])

const mergedSize = computed(() =>
  resolveConfigSize({
    size: (props.size ??
      formItem?.size.value ??
      form?.size.value ??
      config.value.size) as TimePickerBaseProps['size'],
  }),
)
const mergedDisabled = computed(() =>
  Boolean(
    props.disabled || form?.disabled.value || config.value.componentDisabled,
  ),
)
const mergedReadonly = computed(() => Boolean(props.readonly || form?.readonly.value))

const isRange = computed(() => resolveTimePickerIsRange(props))
const isClearable = computed(() => resolveTimePickerClearable(props))
const displayFormat = computed(() => resolveTimePickerFormat(props))
const valueFormat = computed(() => resolveTimePickerValueFormat(props))
const separator = computed(() => resolveTimePickerSeparator(props))
const needConfirm = computed(() => resolveTimePickerNeedConfirm(props))
const showNowBtn = computed(() => resolveTimePickerShowNow(props) && !isRange.value)
const hasMinutes = computed(() => timeFormatHasMinutes(displayFormat.value))
const hasSeconds = computed(() => timeFormatHasSeconds(displayFormat.value))
const panelSides = computed(() => (isRange.value ? [0, 1] : [0]))

const localeTp = computed(() => resolveLocale(config.value.locale).TimePicker)
const placeholders = computed(() => resolveTimePickerPlaceholders(props, localeTp.value))
const nowText = computed(() => localeTp.value?.now ?? '此刻')
const confirmText = computed(() => localeTp.value?.confirm ?? '确定')
const showFooter = computed(() => showNowBtn.value || needConfirm.value)

const hourOptions = computed(() => buildHourOptions(props))

function minuteOptions(side: number) {
  return buildMinuteOptions(draftParts.value[side].hour, props)
}
function secondOptions(side: number) {
  return buildSecondOptions(draftParts.value[side].hour, draftParts.value[side].minute, props)
}

const singleParts = computed(() => {
  if (isRange.value) return null
  return parseTime(typeof props.modelValue === 'string' ? props.modelValue : null)
})

const rangeRaw = computed((): [string | null, string | null] => {
  if (!isRange.value) return [null, null]
  const v = props.modelValue
  if (!Array.isArray(v)) return [null, null]
  return [v[0] ?? null, v[1] ?? null]
})

const displaySingle = computed(() => {
  const p = singleParts.value
  return p ? formatTime(p, displayFormat.value) : ''
})
const displayStart = computed(() => {
  const p = parseTime(rangeRaw.value[0])
  return p ? formatTime(p, displayFormat.value) : ''
})
const displayEnd = computed(() => {
  const p = parseTime(rangeRaw.value[1])
  return p ? formatTime(p, displayFormat.value) : ''
})

const showClear = computed(() => {
  if (!isClearable.value || mergedDisabled.value || mergedReadonly.value) return false
  if (isRange.value) return !!(displayStart.value || displayEnd.value)
  return !!displaySingle.value
})

const wrapperClass = computed(() =>
  timePickerClassName({
    ...props,
    size: mergedSize.value,
    disabled: mergedDisabled.value,
    readonly: mergedReadonly.value,
    open: open.value,
  }),
)
const dropdownClass = computed(() =>
  timePickerDropdownClassName(open.value, resolveTimePickerPopupClass(props)),
)
const dropdownStyle = computed(() => ({
  position: 'fixed' as const,
  top: `${panelPos.value.top}px`,
  left: `${panelPos.value.left}px`,
  zIndex: '3100',
}))

function emitValue(v: TimePickerValue) {
  emit('update:modelValue', v)
  emit('change', v)
}

function syncDraftFromValue() {
  if (isRange.value) {
    draftParts.value = [
      parseTime(rangeRaw.value[0]) ?? { hour: 0, minute: 0, second: 0 },
      parseTime(rangeRaw.value[1]) ?? { hour: 0, minute: 0, second: 0 },
    ]
  } else {
    const p = singleParts.value ?? { hour: 0, minute: 0, second: 0 }
    draftParts.value = [p, { hour: 0, minute: 0, second: 0 }]
  }
}

function scrollSelectedIntoView() {
  const root = dropdownRef.value
  if (!root) return
  root.querySelectorAll<HTMLElement>('.yp-time-picker-panel__cell--selected').forEach((el) => {
    el.scrollIntoView({ block: 'nearest' })
  })
}

function commitDraft(closeAfter = true) {
  if (isRange.value) {
    emitValue([
      timeToValue(draftParts.value[0], valueFormat.value),
      timeToValue(draftParts.value[1], valueFormat.value),
    ])
  } else {
    emitValue(timeToValue(draftParts.value[0], valueFormat.value))
  }
  if (closeAfter && !needConfirm.value) close()
}

function setOpen(v: boolean) {
  if (open.value === v) return
  open.value = v
  emit('update:open', v)
  emit('visible-change', v)
  emit('visibleChange', v)
  if (v) {
    syncDraftFromValue()
    nextTick(() => {
      updatePanelPos()
      scrollSelectedIntoView()
    })
  }
}

function openPanel() {
  if (mergedDisabled.value || mergedReadonly.value) return
  setOpen(true)
}
function close() {
  setOpen(false)
}

function updatePanelPos() {
  const el = rootRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  panelPos.value = { top: rect.bottom + 4, left: rect.left }
}

function bindPanelListeners(bind: boolean) {
  const method = bind ? 'addEventListener' : 'removeEventListener'
  window[method]('scroll', updatePanelPos, true)
  window[method]('resize', updatePanelPos)
}

function onSelectorMouseDown(e: MouseEvent) {
  if (mergedDisabled.value || mergedReadonly.value) return
  if ((e.target as HTMLElement).closest('.yp-time-picker__clear')) return
  e.preventDefault()
}
function onSelectorClick() {
  if (mergedDisabled.value || mergedReadonly.value) return
  setOpen(!open.value)
}
function onFocus(e: FocusEvent) {
  emit('focus', e)
}
function onBlur(e: FocusEvent) {
  emit('blur', e)
}
function onClear() {
  emitValue(isRange.value ? null : null)
  emit('clear')
  close()
}

function patchDraft(side: number, patch: Partial<TimeParts>) {
  const next = [...draftParts.value] as [TimeParts, TimeParts]
  next[side] = { ...next[side], ...patch }
  draftParts.value = next
  if (!needConfirm.value) commitDraft(false)
}

function onPickHour(side: number, hour: number) {
  patchDraft(side, { hour })
}
function onPickMinute(side: number, minute: number) {
  patchDraft(side, { minute })
  if (!needConfirm.value && !hasSeconds.value && !isRange.value) close()
}
function onPickSecond(side: number, second: number) {
  patchDraft(side, { second })
  if (!needConfirm.value && !isRange.value) close()
}

function onNow() {
  const n = nowTimeParts()
  draftParts.value = [n, draftParts.value[1]]
  commitDraft(true)
  close()
}
function onConfirm() {
  commitDraft(true)
  close()
}

watch(
  () => props.open,
  (v) => {
    if (v == null) return
    setOpen(!!v)
  },
)
watch(open, (v) => {
  bindPanelListeners(v)
  if (v) updatePanelPos()
})

useClickOutside([rootRef, dropdownRef], () => {
  if (open.value) {
    if (needConfirm.value) commitDraft(false)
    close()
  }
})

onBeforeUnmount(() => bindPanelListeners(false))

defineExpose({
  focus: () => rootRef.value?.querySelector<HTMLElement>('.yp-time-picker__selector')?.focus(),
  blur: () => rootRef.value?.querySelector<HTMLElement>('.yp-time-picker__selector')?.blur(),
  open: openPanel,
  close,
})
</script>
