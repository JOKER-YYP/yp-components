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
      :tabindex="tabindex != null ? tabindex : 0"
      :aria-label="ariaLabel || '颜色选择'"
      :aria-expanded="innerOpen ? 'true' : 'false'"
      @click="onTriggerClick"
      @focus="$emit('focus', $event)"
      @blur="$emit('blur', $event)"
    >
      <span
        class="yp-color-picker__swatch"
        :class="{ 'yp-color-picker__swatch--empty': !displayCss }"
      >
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
          :style="{ left: draft.s * 100 + '%', top: (1 - draft.v) * 100 + '%' }"
        />
      </div>

      <div class="yp-color-picker__sliders">
        <div
          v-if="showPreviewResolved"
          class="yp-color-picker__preview"
          :style="{ background: previewCss }"
        />
        <div class="yp-color-picker__slider-col">
          <div
            ref="hueRef"
            class="yp-color-picker__hue"
            :style="{ background: hueBg }"
            @mousedown="onHueDown"
          >
            <div
              class="yp-color-picker__slider-thumb"
              :style="{ left: (draft.h / 360) * 100 + '%' }"
            />
          </div>
          <div
            v-if="showAlphaResolved"
            ref="alphaRef"
            class="yp-color-picker__alpha"
            @mousedown="onAlphaDown"
          >
            <div class="yp-color-picker__alpha-inner" :style="{ background: alphaBg }" />
            <div
              class="yp-color-picker__slider-thumb"
              :style="{ left: draft.a * 100 + '%' }"
            />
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
          <option v-for="m in modes" :key="m" :value="m">{{ String(m).toUpperCase() }}</option>
        </select>
        <span v-else class="yp-color-picker__mode-label">{{ String(activeMode).toUpperCase() }}</span>
        <input
          class="yp-color-picker__input"
          :value="inputText"
          @change="onInputCommit"
          @keydown.enter="onInputCommit"
        />
      </div>

      <div v-if="presetGroups.length" class="yp-color-picker__presets">
        <div
          v-for="(group, gi) in presetGroups"
          :key="'g-' + gi"
          class="yp-color-picker__preset-group"
        >
          <div v-if="group.label" class="yp-color-picker__preset-label">{{ group.label }}</div>
          <div class="yp-color-picker__preset-list">
            <button
              v-for="(c, ci) in group.colors"
              :key="c + '-' + ci"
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
            :key="'r-' + c + '-' + ci"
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
          v-if="actionList.indexOf('clear') >= 0"
          type="button"
          class="yp-color-picker__btn"
          @click="onClear"
        >
          清空
        </button>
        <button
          v-if="actionList.indexOf('confirm') >= 0"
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

<script lang="ts">
import Vue, { type PropType } from 'vue'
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
  type ColorPickerAction,
  type ColorPickerFormat,
  type ColorPickerMode,
  type ColorPickerPlacement,
  type ColorPickerTrigger,
  type ColorPresetGroup,
  type HsvaColor,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpColorPicker',
  props: {
    value: { type: String, default: undefined },
    modelValue: { type: String, default: undefined },
    disabled: Boolean,
    size: String,
    clearable: { type: Boolean, default: undefined },
    allowClear: { type: Boolean, default: undefined },
    showAlpha: { type: Boolean, default: undefined },
    enableAlpha: { type: Boolean, default: undefined },
    disabledAlpha: { type: Boolean, default: undefined },
    colorFormat: String,
    format: String,
    modes: Array as PropType<ColorPickerMode[]>,
    predefine: Array as PropType<string[]>,
    swatches: Array as PropType<string[]>,
    swatchColors: Array as PropType<string[] | null>,
    presets: Array,
    showText: [Boolean, Function],
    showPreview: { type: Boolean, default: undefined },
    showPrimaryColorPreview: { type: Boolean, default: undefined },
    actions: Array as PropType<ColorPickerAction[] | null>,
    trigger: String as PropType<ColorPickerTrigger>,
    open: { type: Boolean, default: null },
    show: { type: Boolean, default: null },
    defaultOpen: { type: Boolean, default: false },
    defaultShow: { type: Boolean, default: false },
    placement: String as PropType<ColorPickerPlacement>,
    popperClass: String,
    popupClassName: String,
    overlayClassName: String,
    borderless: Boolean,
    valueOnClear: { default: undefined },
    recentColors: { default: undefined },
    tabindex: [String, Number],
    id: String,
    ariaLabel: String,
  },
  data() {
    return {
      uncontrolledOpen: Boolean(this.defaultOpen || this.defaultShow),
      draft: { h: 210, s: 1, v: 1, a: 1 } as HsvaColor,
      activeMode: 'hex' as ColorPickerMode,
      inputText: '',
      innerRecent: [] as string[],
      dragKind: null as 'sv' | 'hue' | 'alpha' | null,
      hoverTimer: 0 as number | ReturnType<typeof setTimeout>,
      hueBg: hueGradientCss(),
    }
  },
  computed: {
    mergedDisabled(): boolean {
      return Boolean(this.disabled)
    },
    currentValue(): string {
      const raw = this.modelValue !== undefined ? this.modelValue : this.value
      return raw == null ? '' : String(raw)
    },
    showAlphaResolved(): boolean {
      return resolveColorPickerShowAlpha(this.$props)
    },
    showClearable(): boolean {
      return resolveColorPickerClearable(this.$props)
    },
    formatResolved(): ColorPickerFormat {
      return resolveColorPickerFormat(this.$props)
    },
    modes(): ColorPickerMode[] {
      return resolveColorPickerModes(this.$props)
    },
    presetGroups(): ColorPresetGroup[] {
      return resolveColorPickerPresets(this.$props)
    },
    triggerMode(): ColorPickerTrigger {
      return resolveColorPickerTrigger(this.$props)
    },
    placementResolved(): ColorPickerPlacement {
      return resolveColorPickerPlacement(this.$props)
    },
    showPreviewResolved(): boolean {
      return resolveColorPickerShowPreview(this.$props)
    },
    actionList(): ColorPickerAction[] {
      return resolveColorPickerActions(this.$props)
    },
    needConfirm(): boolean {
      return this.actionList.indexOf('confirm') >= 0
    },
    isOpenControlled(): boolean {
      return this.open != null || this.show != null
    },
    innerOpen(): boolean {
      if (this.open != null) return Boolean(this.open)
      if (this.show != null) return Boolean(this.show)
      return this.uncontrolledOpen
    },
    displayCss(): string {
      if (!this.currentValue) return ''
      const hsva = parseColorToHsva(this.currentValue)
      return hsva ? colorToCss(hsva) : ''
    },
    previewCss(): string {
      return colorToCss(this.draft)
    },
    textLabel(): string {
      if (!this.showText) return ''
      if (typeof this.showText === 'function') {
        return (this.showText as (c: string) => string)(this.currentValue || '')
      }
      return this.currentValue || ''
    },
    svBg(): string {
      return svPanelBackground(this.draft.h)
    },
    alphaBg(): string {
      return alphaGradientCss(this.draft)
    },
    recentList(): string[] {
      if (this.recentColors === false || this.recentColors === null) return []
      if (Array.isArray(this.recentColors) && this.recentColors.length > 0) {
        return this.recentColors as string[]
      }
      return this.innerRecent
    },
    rootClass(): string {
      return colorPickerClassName({
        ...this.$props,
        disabled: this.mergedDisabled,
        open: this.innerOpen,
      })
    },
    dropdownClass(): string {
      return colorPickerDropdownClassName(this.$props)
    },
    dropdownStyle(): Record<string, string> {
      const p = this.placementResolved
      const style: Record<string, string> = {}
      if (p.indexOf('top') === 0) {
        style.bottom = 'calc(100% + 6px)'
        style.top = 'auto'
      } else {
        style.top = 'calc(100% + 6px)'
        style.bottom = 'auto'
      }
      if (p.indexOf('Right') >= 0) {
        style.right = '0'
        style.left = 'auto'
      } else {
        style.left = '0'
        style.right = 'auto'
      }
      return style
    },
  },
  watch: {
    modes: {
      immediate: true,
      handler(list: ColorPickerMode[]) {
        if (list.indexOf(this.activeMode) < 0) {
          this.activeMode = list[0] || 'hex'
        }
      },
    },
    currentValue() {
      if (this.innerOpen) this.syncDraftFromValue()
    },
    innerOpen(v: boolean) {
      if (v) this.syncDraftFromValue()
    },
  },
  mounted() {
    document.addEventListener('mousedown', this.onDocPointer)
    this.syncDraftFromValue()
  },
  beforeDestroy() {
    document.removeEventListener('mousedown', this.onDocPointer)
    this.unbindDrag()
    clearTimeout(this.hoverTimer as number)
  },
  methods: {
    outputFormat(): ColorPickerFormat {
      if (this.modes && this.modes.length && this.$props.modes) {
        return (this.activeMode === 'hsb' ? 'hsv' : this.activeMode) as ColorPickerFormat
      }
      return this.formatResolved
    },
    formatDraft(mode?: ColorPickerMode): string {
      const fmt = mode
        ? ((mode === 'hsb' ? 'hsv' : mode) as ColorPickerFormat)
        : this.outputFormat()
      return formatHsva(this.draft, fmt, this.showAlphaResolved)
    },
    syncInputText() {
      this.inputText = this.formatDraft(this.activeMode)
    },
    syncDraftFromValue() {
      this.draft = {
        ...(parseColorToHsva(this.currentValue) || { h: 210, s: 1, v: 1, a: 1 }),
      }
      this.syncInputText()
    },
    setOpen(next: boolean) {
      if (this.mergedDisabled && next) return
      if (!this.isOpenControlled) this.uncontrolledOpen = next
      this.$emit('update:open', next)
      this.$emit('update:show', next)
      if (next) this.$nextTick(() => this.syncDraftFromValue())
    },
    commit(value: string | null, complete = false) {
      this.$emit('input', value)
      this.$emit('update:value', value)
      this.$emit('update:modelValue', value)
      this.$emit('change', value)
      if (value) {
        this.$emit('active-change', value)
        if (complete) this.$emit('change-complete', value)
        this.pushRecent(value)
      }
    },
    pushRecent(value: string) {
      if (this.recentColors === false || this.recentColors === null) return
      if (Array.isArray(this.recentColors) && this.recentColors.length > 0) return
      const next = [value].concat(this.innerRecent.filter((c) => c !== value)).slice(0, 8)
      this.innerRecent = next
      this.$emit('recent-colors-change', next)
    },
    applyDraft(complete = false) {
      const value = this.formatDraft()
      this.$emit('active-change', value)
      if (!this.needConfirm) this.commit(value, complete)
      else this.syncInputText()
    },
    onTriggerClick() {
      if (this.mergedDisabled) return
      if (this.triggerMode !== 'click') return
      this.setOpen(!this.innerOpen)
    },
    onRootEnter() {
      if (this.mergedDisabled || this.triggerMode !== 'hover') return
      clearTimeout(this.hoverTimer as number)
      this.setOpen(true)
    },
    onRootLeave() {
      if (this.triggerMode !== 'hover') return
      this.hoverTimer = setTimeout(() => this.setOpen(false), 160)
    },
    onClear() {
      const empty = resolveColorPickerValueOnClear(this.$props)
      this.commit(empty)
      this.$emit('clear')
      if (this.actionList.indexOf('confirm') < 0) this.setOpen(false)
    },
    onConfirm() {
      this.commit(this.formatDraft(), true)
      this.setOpen(false)
    },
    pickPreset(color: string) {
      const hsva = parseColorToHsva(color)
      if (!hsva) return
      this.draft = { ...hsva }
      this.syncInputText()
      this.applyDraft(true)
      if (!this.needConfirm) this.setOpen(false)
    },
    onModeChange(e: Event) {
      this.activeMode = (e.target as HTMLSelectElement).value as ColorPickerMode
      this.syncInputText()
    },
    onInputCommit(e: Event) {
      const raw = (e.target as HTMLInputElement).value
      const hsva = parseColorToHsva(raw)
      if (!hsva) {
        this.syncInputText()
        return
      }
      this.draft = { ...hsva }
      this.syncInputText()
      this.applyDraft(true)
    },
    onSvDown(e: MouseEvent) {
      this.dragKind = 'sv'
      this.updateSv(e)
      this.bindDrag()
    },
    onHueDown(e: MouseEvent) {
      this.dragKind = 'hue'
      this.updateHue(e)
      this.bindDrag()
    },
    onAlphaDown(e: MouseEvent) {
      this.dragKind = 'alpha'
      this.updateAlpha(e)
      this.bindDrag()
    },
    updateSv(e: MouseEvent) {
      const el = this.$refs.svRef as HTMLElement | undefined
      if (!el) return
      const { x, y } = pointerRatio(el, e.clientX, e.clientY)
      this.draft = { ...this.draft, s: x, v: 1 - y }
      this.syncInputText()
      this.applyDraft(false)
    },
    updateHue(e: MouseEvent) {
      const el = this.$refs.hueRef as HTMLElement | undefined
      if (!el) return
      const { x } = pointerRatio(el, e.clientX, e.clientY)
      this.draft = { ...this.draft, h: x * 360 }
      this.syncInputText()
      this.applyDraft(false)
    },
    updateAlpha(e: MouseEvent) {
      const el = this.$refs.alphaRef as HTMLElement | undefined
      if (!el) return
      const { x } = pointerRatio(el, e.clientX, e.clientY)
      this.draft = { ...this.draft, a: x }
      this.syncInputText()
      this.applyDraft(false)
    },
    onDragMove(e: MouseEvent) {
      if (this.dragKind === 'sv') this.updateSv(e)
      else if (this.dragKind === 'hue') this.updateHue(e)
      else if (this.dragKind === 'alpha') this.updateAlpha(e)
    },
    onDragUp() {
      if (this.dragKind) {
        this.applyDraft(true)
        this.dragKind = null
      }
      this.unbindDrag()
    },
    bindDrag() {
      window.addEventListener('mousemove', this.onDragMove)
      window.addEventListener('mouseup', this.onDragUp)
    },
    unbindDrag() {
      window.removeEventListener('mousemove', this.onDragMove)
      window.removeEventListener('mouseup', this.onDragUp)
    },
    onDocPointer(e: MouseEvent) {
      if (!this.innerOpen) return
      const root = this.$refs.rootRef as HTMLElement | undefined
      if (root && !root.contains(e.target as Node)) this.setOpen(false)
    },
    showPanel() {
      this.setOpen(true)
    },
    hide() {
      this.setOpen(false)
    },
    focus() {
      const el = this.$refs.triggerRef as HTMLButtonElement | undefined
      el && el.focus()
    },
    blur() {
      const el = this.$refs.triggerRef as HTMLButtonElement | undefined
      el && el.blur()
    },
  },
})
</script>
