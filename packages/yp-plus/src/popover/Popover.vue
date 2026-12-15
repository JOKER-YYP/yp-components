<template>
  <span :class="rootClass">
    <span
      ref="triggerRef"
      class="yp-popover__trigger"
      :tabindex="focusTabIndex"
      @mouseenter="onEnter"
      @mouseleave="onLeave"
      @focusin="onFocus"
      @focusout="onBlur"
      @click="onTriggerClick"
      @contextmenu.prevent="onContextMenu"
    >
      <slot />
    </span>
    <Teleport to="body">
      <div
        v-if="!destroyOnHide || panelVisible"
        v-show="panelVisible"
        ref="popupRef"
        class="yp-overlay-popup"
        :class="contentClass"
        :style="contentStyle"
        role="dialog"
        @mouseenter="onPopupEnter"
        @mouseleave="onPopupLeave"
      >
        <span v-if="showArrow" class="yp-popover__arrow" aria-hidden="true" />
        <div v-if="title || $slots.title" class="yp-popover__title">
          <slot name="title">{{ title }}</slot>
        </div>
        <div class="yp-popover__body">
          <slot name="content">{{ content }}</slot>
        </div>
      </div>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, toRef, watch, type CSSProperties, type PropType } from 'vue'
import {
  popoverClassName,
  popoverContentClassName,
  resolvePopoverControlledOpen,
  resolvePopoverDestroyOnHide,
  resolvePopoverEnterDelay,
  resolvePopoverEnterable,
  resolvePopoverLeaveDelay,
  resolvePopoverOffset,
  resolvePopoverOverlayPlacement,
  resolvePopoverShowArrow,
  resolvePopoverTrigger,
  resolvePopoverWidth,
  type PopoverPlacement,
  type PopoverTrigger,
} from 'yp-shared'
import { useOverlayPosition } from '../utils/useOverlayPosition'

defineOptions({ name: 'YpPopover' })

const props = defineProps({
  title: String,
  content: String,
  placement: { type: String as PropType<PopoverPlacement>, default: 'top' },
  trigger: { type: String as PropType<PopoverTrigger>, default: 'click' },
  open: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  visible: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  show: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  modelValue: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  defaultOpen: Boolean,
  defaultShow: Boolean,
  disabled: Boolean,
  mouseEnterDelay: Number,
  mouseLeaveDelay: Number,
  showAfter: Number,
  hideAfter: Number,
  delay: Number,
  duration: Number,
  showArrow: { type: Boolean, default: undefined },
  arrow: { type: Boolean, default: undefined },
  enterable: { type: Boolean, default: undefined },
  keepAliveOnHover: { type: Boolean, default: undefined },
  offset: { type: Number, default: 8 },
  width: [Number, String] as PropType<number | string>,
  popperClass: String,
  overlayClassName: String,
  destroyOnHide: { type: Boolean, default: undefined },
  destroyTooltipOnHide: { type: Boolean, default: undefined },
})

const emit = defineEmits([
  'update:modelValue',
  'update:open',
  'update:visible',
  'update:show',
  'openChange',
  'showChange',
])

const innerOpen = ref(Boolean(props.defaultOpen || props.defaultShow))
const triggerRef = ref<HTMLElement | null>(null)
const popupRef = ref<HTMLElement | null>(null)

const overlayPlacement = computed(() => resolvePopoverOverlayPlacement(props.placement))
const placementRef = toRef(() => overlayPlacement.value)
const gapRef = computed(() => resolvePopoverOffset(props))
const resolvedTrigger = computed(() => resolvePopoverTrigger(props.trigger))
const focusTabIndex = computed(() =>
  props.disabled || resolvedTrigger.value !== 'focus' ? -1 : 0,
)
const showArrow = computed(() => resolvePopoverShowArrow(props))
const enterable = computed(() => resolvePopoverEnterable(props))
const destroyOnHide = computed(() => resolvePopoverDestroyOnHide(props))
const enterDelay = computed(() => resolvePopoverEnterDelay(props))
const leaveDelay = computed(() => resolvePopoverLeaveDelay(props))
const resolvedWidth = computed(() => resolvePopoverWidth(props.width))

const controlled = computed(() => {
  if (props.modelValue != null) return Boolean(props.modelValue)
  return resolvePopoverControlledOpen(props)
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
  popoverClassName({
    ...props,
    open: panelVisible.value,
  }),
)

const contentClass = computed(() =>
  [
    popoverContentClassName(props.placement, props.popperClass || props.overlayClassName),
    showArrow.value && 'yp-popover__content--with-arrow',
  ]
    .filter(Boolean)
    .join(' '),
)

const contentStyle = computed<CSSProperties>(() => {
  const base = { ...(overlayStyle.value as CSSProperties) }
  if (resolvedWidth.value) base.width = resolvedWidth.value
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

defineExpose({
  open: () => setVisible(true),
  close: () => setVisible(false),
})
</script>
