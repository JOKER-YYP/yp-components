<template>
  <div
    ref="rootRef"
    :id="id"
    :class="rootClass"
    @mouseenter="onRootEnter"
    @mouseleave="onRootLeave"
  >
    <button
      ref="triggerRef"
      type="button"
      class="yp-color-picker__trigger"
      :disabled="mergedDisabled"
      :tabindex="tabindex ?? 0"
      :aria-label="ariaLabel || '颜色选择'"
      :aria-expanded="innerOpen"
      @click="onTriggerClick"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    >
      <span class="yp-color-picker__swatch" :class="{ 'yp-color-picker__swatch--empty': !displayCss }">
        <span
          v-if="displayCss"
          class="yp-color-picker__swatch-inner"
          :style="{ background: displayCss }"
        />
      </span>
      <span v-if="textLabel" class="yp-color-picker__text">{{ textLabel }}</span>
      <span
        v-if="showClearable && currentValue"
        role="button"
        class="yp-color-picker__clear"
        aria-label="清空"
        tabindex="-1"
        @mousedown.prevent
        @click.stop="onClear"
      >
        ×
      </span>
    </button>

    <div
      v-show="innerOpen"
      :class="dropdownClass"
      :style="dropdownStyle"
      @mousedown.stop
    >
      <div
        ref="svRef"
        class="yp-color-picker__sv"
        :style="{ backgroundColor: svBg }"
        @mousedown="onSvDown"
      >
        <div class="yp-color-picker__sv-white" />
        <div class="yp-color-picker__sv-black" />
        <div
          class="yp-color-picker__sv-thumb"
          :style="{ left: `${draft.s * 100}%`, top: `${(1 - draft.v) * 100}%` }"
        />
      </div>

      <div class="yp-color-picker__sliders">
        <div
          v-if="showPreview"
          class="yp-color-picker__preview"
          :style="{ background: colorToCss(draft) }"
        />
        <div class="yp-color-picker__slider-col">
          <div
            ref="hueRef"
            class="yp-color-picker__hue"
            :style="{ background: hueGradientCss() }"
            @mousedown="onHueDown"
          >
            <div class="yp-color-picker__slider-thumb" :style="{ left: `${(draft.h / 360) * 100}%` }" />
          </div>
          <div
            v-if="showAlpha"
            ref="alphaRef"
            class="yp-color-picker__alpha"
            @mousedown="onAlphaDown"
          >
            <div class="yp-color-picker__alpha-inner" :style="{ background: alphaGradientCss(draft) }" />
            <div class="yp-color-picker__slider-thumb" :style="{ left: `${draft.a * 100}%` }" />
          </div>
        </div>
      </div>

      <div class="yp-color-picker__input-row">
        <select
          v-if="modes.length > 1"
          class="yp-color-picker__mode"
          :value="activeMode"
          @change="onModeChange"
        >
          <option v-for="m in modes" :key="m" :value="m">{{ m.toUpperCase() }}</option>
        </select>
        <span v-else class="yp-color-picker__mode-label">{{ activeMode.toUpperCase() }}</span>
        <input
          class="yp-color-picker__input"
          :value="inputText"
          @change="onInputCommit"
          @keydown.enter="onInputCommit"
        />
      </div>

      <div v-if="presetGroups.length" class="yp-color-picker__presets">
        <div v-for="(group, gi) in presetGroups" :key="gi" class="yp-color-picker__preset-group">
          <div v-if="group.label" class="yp-color-picker__preset-label">{{ group.label }}</div>
          <div class="yp-color-picker__preset-list">
            <button
              v-for="(c, ci) in group.colors"
              :key="`${c}-${ci}`"
              type="button"
              class="yp-color-picker__preset"
              :title="c"
              :style="{ background: c }"
              @click="pickPreset(c)"
            />
          </div>
        </div>
      </div>

      <div v-if="recentList.length" class="yp-color-picker__presets">
        <div class="yp-color-picker__preset-label">最近使用</div>
        <div class="yp-color-picker__preset-list">
          <button
            v-for="(c, ci) in recentList"
            :key="`r-${c}-${ci}`"
            type="button"
            class="yp-color-picker__preset"
            :title="c"
            :style="{ background: c }"
            @click="pickPreset(c)"
          />
        </div>
      </div>

      <div v-if="actionList.length" class="yp-color-picker__footer">
        <button
          v-if="actionList.includes('clear')"
          type="button"
          class="yp-color-picker__btn"
          @click="onClear"
        >
          清空
        </button>
        <button
          v-if="actionList.includes('confirm')"
          type="button"
          class="yp-color-picker__btn yp-color-picker__btn--primary"
          @click="onConfirm"
        >
          确定
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  alphaGradientCss,
  colorPickerClassName,
  colorPickerDropdownClassName,
  colorToCss,
  formatHsva,
  hueGradientCss,
  parseColorToHsva,
  pointerRatio,
  resolveColorPickerActions,
  resolveColorPickerClearable,
  resolveColorPickerFormat,
  resolveColorPickerModes,
  resolveColorPickerPlacement,
  resolveColorPickerPresets,
  resolveColorPickerShowAlpha,
  resolveColorPickerShowPreview,
  resolveColorPickerTrigger,
  resolveColorPickerValueOnClear,
  svPanelBackground,
  type ColorPickerBaseProps,
  type ColorPickerFormat,
  type ColorPickerMode,
  type HsvaColor,
} from 'yp-shared'
import { useFormContext } from '../form/context'

defineOptions({ name: 'YpColorPicker' })

const props = withDefaults(
  defineProps<
    Omit<ColorPickerBaseProps, 'open' | 'show'> & {
      modelValue?: string | null
      value?: string | null
      /** null/undefined = 非受控 */
      open?: boolean | null
      show?: boolean | null
    }
  >(),
  {
    clearable: undefined,
    allowClear: undefined,
    showAlpha: undefined,
    enableAlpha: undefined,
    disabledAlpha: undefined,
    showText: false,
    showPreview: undefined,
    // null = 非受控；Boolean 未传时 Vue 会落到 false，导致永远打不开
    open: null,
    show: null,
    trigger: 'click',
    borderless: false,
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string | null]
  'update:value': [value: string | null]
  'update:open': [open: boolean]
  'update:show': [open: boolean]
  change: [value: string | null]
  'active-change': [value: string]
  'change-complete': [value: string]
  clear: []
  focus: [e: FocusEvent]
  blur: [e: FocusEvent]
  'recent-colors-change': [colors: string[]]
}>()

const form = useFormContext()
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLButtonElement | null>(null)
const svRef = ref<HTMLElement | null>(null)
const hueRef = ref<HTMLElement | null>(null)
const alphaRef = ref<HTMLElement | null>(null)

const uncontrolledOpen = ref(Boolean(props.defaultOpen ?? props.defaultShow))
const draft = ref<HsvaColor>({ h: 0, s: 0, v: 0, a: 1 })
const activeMode = ref<ColorPickerMode>('hex')
const inputText = ref('')
const innerRecent = ref<string[]>([])
let dragKind: 'sv' | 'hue' | 'alpha' | null = null
let hoverTimer = 0 as number | ReturnType<typeof setTimeout>

const mergedDisabled = computed(() => Boolean(props.disabled ?? form?.disabled.value))
const currentValue = computed(() => {
  const raw = props.modelValue !== undefined ? props.modelValue : props.value
  return raw == null ? '' : String(raw)
})
const showAlpha = computed(() => resolveColorPickerShowAlpha(props))
const showClearable = computed(() => resolveColorPickerClearable(props))
const format = computed(() => resolveColorPickerFormat(props))
const modes = computed(() => resolveColorPickerModes(props))
const presetGroups = computed(() => resolveColorPickerPresets(props))
const triggerMode = computed(() => resolveColorPickerTrigger(props))
const placement = computed(() => resolveColorPickerPlacement(props))
const showPreview = computed(() => resolveColorPickerShowPreview(props))
const actionList = computed(() => resolveColorPickerActions(props))
const needConfirm = computed(() => actionList.value.includes('confirm'))

const isOpenControlled = computed(
  () => props.open != null || props.show != null,
)
const innerOpen = computed(() => {
  if (props.open != null) return Boolean(props.open)
  if (props.show != null) return Boolean(props.show)
  return uncontrolledOpen.value
})

const displayHsva = computed(
  () => parseColorToHsva(currentValue.value) ?? { h: 0, s: 0, v: 0, a: 1 },
)
const displayCss = computed(() =>
  currentValue.value ? colorToCss(parseColorToHsva(currentValue.value) ?? draft.value) : '',
)
const textLabel = computed(() => {
  if (!props.showText) return ''
  if (typeof props.showText === 'function') {
    return props.showText(currentValue.value || '')
  }
  return currentValue.value || ''
})
const svBg = computed(() => svPanelBackground(draft.value.h))
const recentList = computed(() => {
  if (props.recentColors === false || props.recentColors === null) return []
  if (Array.isArray(props.recentColors) && props.recentColors.length > 0) {
    return props.recentColors
  }
  return innerRecent.value
})

const rootClass = computed(() =>
  colorPickerClassName({
    ...props,
    disabled: mergedDisabled.value,
    open: innerOpen.value,
  }),
)
const dropdownClass = computed(() => colorPickerDropdownClassName(props))
const dropdownStyle = computed(() => {
  const p = placement.value
  const style: Record<string, string> = {}
  if (p.startsWith('top')) {
    style.bottom = 'calc(100% + 6px)'
    style.top = 'auto'
  } else {
    style.top = 'calc(100% + 6px)'
    style.bottom = 'auto'
  }
  if (p.endsWith('Right')) {
    style.right = '0'
    style.left = 'auto'
  } else {
    style.left = '0'
    style.right = 'auto'
  }
  return style
})

watch(
  modes,
  (list) => {
    if (!list.includes(activeMode.value)) {
      activeMode.value = list[0] ?? 'hex'
    }
  },
  { immediate: true },
)

watch(
  () => [currentValue.value, innerOpen.value] as const,
  () => {
    if (!innerOpen.value) return
    syncDraftFromValue()
  },
)

function syncDraftFromValue() {
  draft.value = { ...(parseColorToHsva(currentValue.value) ?? { h: 210, s: 1, v: 1, a: 1 }) }
  syncInputText()
}

function outputFormat(): ColorPickerFormat {
  if (props.modes?.length) {
    return (activeMode.value === 'hsb' ? 'hsv' : activeMode.value) as ColorPickerFormat
  }
  return format.value
}

function formatDraft(mode?: ColorPickerMode): string {
  const fmt = mode
    ? ((mode === 'hsb' ? 'hsv' : mode) as ColorPickerFormat)
    : outputFormat()
  return formatHsva(draft.value, fmt, showAlpha.value)
}

function syncInputText() {
  inputText.value = formatDraft(activeMode.value)
}

function setOpen(next: boolean) {
  if (mergedDisabled.value && next) return
  if (!isOpenControlled.value) uncontrolledOpen.value = next
  emit('update:open', next)
  emit('update:show', next)
  if (next) {
    nextTick(() => syncDraftFromValue())
  }
}

function commit(value: string | null, complete = false) {
  emit('update:modelValue', value)
  emit('update:value', value)
  emit('change', value)
  if (value) {
    emit('active-change', value)
    if (complete) emit('change-complete', value)
    pushRecent(value)
  }
}

function pushRecent(value: string) {
  if (props.recentColors === false || props.recentColors === null) return
  if (Array.isArray(props.recentColors) && props.recentColors.length > 0) return
  const next = [value, ...innerRecent.value.filter((c) => c !== value)].slice(0, 8)
  innerRecent.value = next
  emit('recent-colors-change', next)
}

function applyDraft(complete = false) {
  const value = formatDraft()
  emit('active-change', value)
  if (!needConfirm.value) {
    commit(value, complete)
  } else {
    syncInputText()
  }
}

function onTriggerClick() {
  if (mergedDisabled.value) return
  if (triggerMode.value !== 'click') return
  setOpen(!innerOpen.value)
}

function onRootEnter() {
  if (mergedDisabled.value || triggerMode.value !== 'hover') return
  clearTimeout(hoverTimer)
  setOpen(true)
}

function onRootLeave() {
  if (triggerMode.value !== 'hover') return
  hoverTimer = setTimeout(() => setOpen(false), 160)
}

function onClear() {
  const empty = resolveColorPickerValueOnClear(props)
  commit(empty)
  emit('clear')
  if (!actionList.value.includes('confirm')) setOpen(false)
}

function onConfirm() {
  commit(formatDraft(), true)
  setOpen(false)
}

function pickPreset(color: string) {
  const hsva = parseColorToHsva(color)
  if (!hsva) return
  draft.value = { ...hsva }
  syncInputText()
  applyDraft(true)
  if (!needConfirm.value) setOpen(false)
}

function onModeChange(e: Event) {
  activeMode.value = (e.target as HTMLSelectElement).value as ColorPickerMode
  syncInputText()
}

function onInputCommit(e: Event) {
  const raw = (e.target as HTMLInputElement).value
  const hsva = parseColorToHsva(raw)
  if (!hsva) {
    syncInputText()
    return
  }
  draft.value = { ...hsva }
  syncInputText()
  applyDraft(true)
}

function onSvDown(e: MouseEvent) {
  dragKind = 'sv'
  updateSv(e)
  bindDrag()
}

function onHueDown(e: MouseEvent) {
  dragKind = 'hue'
  updateHue(e)
  bindDrag()
}

function onAlphaDown(e: MouseEvent) {
  dragKind = 'alpha'
  updateAlpha(e)
  bindDrag()
}

function updateSv(e: MouseEvent) {
  const el = svRef.value
  if (!el) return
  const { x, y } = pointerRatio(el, e.clientX, e.clientY)
  draft.value = { ...draft.value, s: x, v: 1 - y }
  syncInputText()
  applyDraft(false)
}

function updateHue(e: MouseEvent) {
  const el = hueRef.value
  if (!el) return
  const { x } = pointerRatio(el, e.clientX, e.clientY)
  draft.value = { ...draft.value, h: x * 360 }
  syncInputText()
  applyDraft(false)
}

function updateAlpha(e: MouseEvent) {
  const el = alphaRef.value
  if (!el) return
  const { x } = pointerRatio(el, e.clientX, e.clientY)
  draft.value = { ...draft.value, a: x }
  syncInputText()
  applyDraft(false)
}

function onDragMove(e: MouseEvent) {
  if (dragKind === 'sv') updateSv(e)
  else if (dragKind === 'hue') updateHue(e)
  else if (dragKind === 'alpha') updateAlpha(e)
}

function onDragUp() {
  if (dragKind) {
    applyDraft(true)
    dragKind = null
  }
  unbindDrag()
}

function bindDrag() {
  window.addEventListener('mousemove', onDragMove)
  window.addEventListener('mouseup', onDragUp)
}

function unbindDrag() {
  window.removeEventListener('mousemove', onDragMove)
  window.removeEventListener('mouseup', onDragUp)
}

function onDocPointer(e: MouseEvent) {
  if (!innerOpen.value) return
  const root = rootRef.value
  if (root && !root.contains(e.target as Node)) setOpen(false)
}

onMounted(() => {
  document.addEventListener('mousedown', onDocPointer)
  syncDraftFromValue()
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocPointer)
  unbindDrag()
  clearTimeout(hoverTimer)
})

defineExpose({
  show: () => setOpen(true),
  hide: () => setOpen(false),
  focus: () => triggerRef.value?.focus(),
  blur: () => triggerRef.value?.blur(),
})
</script>
