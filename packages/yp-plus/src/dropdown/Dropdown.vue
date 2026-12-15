<template>
  <span :class="rootClass">
    <span
      ref="triggerRef"
      class="yp-dropdown__trigger"
      :tabindex="focusTabIndex"
      @mouseenter="onEnter"
      @mouseleave="onLeave"
      @focusin="onFocus"
      @focusout="onBlur"
      @click.stop="onTriggerClick"
      @contextmenu.prevent="onContextMenu"
    >
      <slot />
    </span>
    <Teleport to="body">
      <ul
        v-if="!destroyOnHide || panelVisible"
        v-show="panelVisible"
        ref="popupRef"
        class="yp-overlay-popup"
        :class="panelClass"
        :style="panelStyle"
        role="menu"
        @mouseenter="onPopupEnter"
        @mouseleave="onPopupLeave"
      >
        <slot name="dropdown" :options="menuOptions">
          <li
            v-for="(opt, index) in menuOptions"
            :key="String(resolveDropdownOptionKey(opt, index))"
            role="menuitem"
            :aria-disabled="opt.disabled ? 'true' : undefined"
            :class="dropdownMenuItemClassName(opt)"
            @click.stop="onSelect(opt, index)"
          >
            <slot name="item" :option="opt" :index="index">
              {{ resolveDropdownOptionLabel(opt) }}
            </slot>
          </li>
        </slot>
      </ul>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, toRef, watch, type CSSProperties, type PropType } from 'vue'
import {
  dropdownClassName,
  dropdownMenuItemClassName,
  dropdownPanelClassName,
  resolveDropdownControlledOpen,
  resolveDropdownDestroyOnHide,
  resolveDropdownEnterDelay,
  resolveDropdownEnterable,
  resolveDropdownHideOnClick,
  resolveDropdownLeaveDelay,
  resolveDropdownMaxHeight,
  resolveDropdownOffset,
  resolveDropdownOptionKey,
  resolveDropdownOptionLabel,
  resolveDropdownOptions,
  resolveDropdownOverlayPlacement,
  resolveDropdownTrigger,
  type DropdownMenuOption,
  type DropdownPlacement,
  type DropdownTrigger,
} from 'yp-shared'
import { useOverlayPosition } from '../utils/useOverlayPosition'

defineOptions({ name: 'YpDropdown' })

const props = defineProps({
  options: { type: Array as PropType<DropdownMenuOption[]>, default: undefined },
  items: { type: Array as PropType<DropdownMenuOption[]>, default: undefined },
  trigger: { type: String as PropType<DropdownTrigger>, default: 'hover' },
  placement: { type: String as PropType<DropdownPlacement>, default: 'bottom' },
  open: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  visible: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  show: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  modelValue: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  defaultOpen: Boolean,
  defaultShow: Boolean,
  disabled: Boolean,
  hideOnClick: { type: Boolean, default: undefined },
  hideAfterItemClick: { type: Boolean, default: undefined },
  showTimeout: Number,
  mouseEnterDelay: Number,
  delay: Number,
  hideTimeout: Number,
  mouseLeaveDelay: Number,
  duration: Number,
  enterable: { type: Boolean, default: undefined },
  keepAliveOnHover: { type: Boolean, default: undefined },
  offset: { type: Number, default: 4 },
  maxHeight: [Number, String] as PropType<number | string>,
  showArrow: { type: Boolean, default: undefined },
  arrow: { type: Boolean, default: undefined },
  popperClass: String,
  overlayClassName: String,
  destroyOnHide: { type: Boolean, default: undefined },
  destroyPopupOnHide: { type: Boolean, default: undefined },
  destroyOnHidden: { type: Boolean, default: undefined },
})

const emit = defineEmits([
  'update:modelValue',
  'update:open',
  'update:visible',
  'update:show',
  'openChange',
  'showChange',
  'select',
  'command',
  'click',
])

const innerOpen = ref(Boolean(props.defaultOpen || props.defaultShow))
const triggerRef = ref<HTMLElement | null>(null)
const popupRef = ref<HTMLElement | null>(null)

const menuOptions = computed(() => resolveDropdownOptions(props))
const overlayPlacement = computed(() => resolveDropdownOverlayPlacement(props.placement))
const placementRef = toRef(() => overlayPlacement.value)
const gapRef = computed(() => resolveDropdownOffset(props))
const resolvedTrigger = computed(() => resolveDropdownTrigger(props.trigger))
const focusTabIndex = computed(() =>
  props.disabled || resolvedTrigger.value !== 'focus' ? -1 : 0,
)
const enterable = computed(() => resolveDropdownEnterable(props))
const destroyOnHide = computed(() => resolveDropdownDestroyOnHide(props))
const hideOnClick = computed(() => resolveDropdownHideOnClick(props))
const enterDelay = computed(() => resolveDropdownEnterDelay(props))
const leaveDelay = computed(() => resolveDropdownLeaveDelay(props))
/** Dropdown 默认无箭头（对齐 Ant）；显式传 showArrow/arrow 时覆盖 */
const showArrow = computed(() => {
  if (props.showArrow != null) return Boolean(props.showArrow)
  if (props.arrow != null) return Boolean(props.arrow)
  return false
})
const maxHeightCss = computed(() => resolveDropdownMaxHeight(props.maxHeight))

const controlled = computed(() => {
  if (props.modelValue != null) return Boolean(props.modelValue)
  return resolveDropdownControlledOpen(props)
})

const panelVisible = computed(() =>
  props.disabled ? false : controlled.value !== undefined ? controlled.value : innerOpen.value,
)

const openForPosition = computed(() => panelVisible.value)
const { style: overlayStyle } = useOverlayPosition(
  triggerRef,
  popupRef,
  placementRef,
  openForPosition,
  gapRef,
)

const rootClass = computed(() =>
  dropdownClassName({
    ...props,
    open: panelVisible.value,
  }),
)

const panelClass = computed(() =>
  [
    dropdownPanelClassName(props.placement, props.popperClass || props.overlayClassName),
    showArrow.value && 'yp-dropdown__menu--with-arrow',
  ]
    .filter(Boolean)
    .join(' '),
)

const panelStyle = computed<CSSProperties>(() => {
  const base = { ...(overlayStyle.value as CSSProperties) }
  if (maxHeightCss.value) {
    base.maxHeight = maxHeightCss.value
    base.overflowY = 'auto'
  }
  return base
})

let enterTimer: ReturnType<typeof setTimeout> | undefined
let leaveTimer: ReturnType<typeof setTimeout> | undefined

function clearTimers() {
  clearTimeout(enterTimer)
  clearTimeout(leaveTimer)
}

function setVisible(value: boolean) {
  if (props.disabled && value) return
  innerOpen.value = value
  emit('update:modelValue', value)
  emit('update:open', value)
  emit('update:visible', value)
  emit('update:show', value)
  emit('openChange', value)
  emit('showChange', value)
}

watch(
  () => props.disabled,
  (d) => {
    if (d) setVisible(false)
  },
)

function onDocMouseDown(event: MouseEvent) {
  if (resolvedTrigger.value !== 'click' && resolvedTrigger.value !== 'contextmenu') return
  if (!panelVisible.value) return
  const t = event.target as Node
  if (triggerRef.value?.contains(t) || popupRef.value?.contains(t)) return
  setVisible(false)
}

onMounted(() => document.addEventListener('mousedown', onDocMouseDown))
onUnmounted(() => {
  document.removeEventListener('mousedown', onDocMouseDown)
  clearTimers()
})

function onEnter() {
  if (props.disabled || resolvedTrigger.value !== 'hover') return
  clearTimeout(leaveTimer)
  enterTimer = setTimeout(() => setVisible(true), enterDelay.value)
}

function onLeave() {
  if (resolvedTrigger.value !== 'hover') return
  clearTimeout(enterTimer)
  leaveTimer = setTimeout(() => setVisible(false), leaveDelay.value)
}

function onPopupEnter() {
  if (!enterable.value || resolvedTrigger.value !== 'hover') return
  clearTimeout(leaveTimer)
}

function onPopupLeave() {
  if (!enterable.value || resolvedTrigger.value !== 'hover') return
  leaveTimer = setTimeout(() => setVisible(false), leaveDelay.value)
}

function onFocus() {
  if (props.disabled || resolvedTrigger.value !== 'focus') return
  setVisible(true)
}

function onBlur(event: FocusEvent) {
  if (resolvedTrigger.value !== 'focus') return
  const next = event.relatedTarget as Node | null
  if (next && (triggerRef.value?.contains(next) || popupRef.value?.contains(next))) return
  setVisible(false)
}

function onTriggerClick() {
  if (props.disabled || resolvedTrigger.value !== 'click') return
  setVisible(!panelVisible.value)
}

function onContextMenu() {
  if (props.disabled || resolvedTrigger.value !== 'contextmenu') return
  setVisible(!panelVisible.value)
}

function onSelect(opt: DropdownMenuOption, index: number) {
  if (opt.disabled) return
  const key = resolveDropdownOptionKey(opt, index)
  emit('select', key, opt)
  emit('command', key, opt)
  emit('click', opt, { key })
  if (hideOnClick.value) setVisible(false)
}

defineExpose({
  open: () => setVisible(true),
  close: () => setVisible(false),
})
</script>
