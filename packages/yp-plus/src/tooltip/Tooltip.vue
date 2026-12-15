<template>
  <span :class="rootClass">
    <span
      ref="triggerRef"
      class="yp-tooltip__trigger"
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
        role="tooltip"
        @mouseenter="onPopupEnter"
        @mouseleave="onPopupLeave"
      >
        <span v-if="showArrow" class="yp-tooltip__arrow" aria-hidden="true" />
        <div class="yp-tooltip__inner">
          <slot name="title">
            <slot name="content">{{ resolvedTitle }}</slot>
          </slot>
        </div>
      </div>
    </Teleport>
  </span>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, toRef, watch, type CSSProperties, type PropType } from 'vue'
import {
  resolveTooltipControlledOpen,
  resolveTooltipDestroyOnHide,
  resolveTooltipEffect,
  resolveTooltipEnterDelay,
  resolveTooltipEnterable,
  resolveTooltipLeaveDelay,
  resolveTooltipOffset,
  resolveTooltipOverlayPlacement,
  resolveTooltipShowArrow,
  resolveTooltipTitle,
  resolveTooltipTrigger,
  tooltipClassName,
  tooltipContentClassName,
  type TooltipEffect,
  type TooltipPlacement,
  type TooltipTrigger,
} from 'yp-shared'
import { useOverlayPosition } from '../utils/useOverlayPosition'

defineOptions({ name: 'YpTooltip' })

const props = defineProps({
  title: String,
  content: String,
  placement: { type: String as PropType<TooltipPlacement>, default: 'top' },
  trigger: { type: String as PropType<TooltipTrigger>, default: 'hover' },
  // Boolean 缺省勿用 false，否则受控 open 无法区分「未传」→ 永远不展开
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
  effect: String as PropType<TooltipEffect>,
  theme: String as PropType<TooltipEffect>,
  color: String,
  showArrow: { type: Boolean, default: undefined },
  arrow: { type: Boolean, default: undefined },
  enterable: { type: Boolean, default: undefined },
  keepAliveOnHover: { type: Boolean, default: undefined },
  offset: { type: Number, default: 8 },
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

const overlayPlacement = computed(() => resolveTooltipOverlayPlacement(props.placement))
const placementRef = toRef(() => overlayPlacement.value)
const gapRef = computed(() => resolveTooltipOffset(props))
const resolvedTrigger = computed(() => resolveTooltipTrigger(props.trigger))
/** focus 不冒泡，用 focusin；仅 focus 触发时让包裹层可聚焦（纯文本场景） */
const focusTabIndex = computed(() =>
  props.disabled || resolvedTrigger.value !== 'focus' ? -1 : 0,
)
const effect = computed(() => resolveTooltipEffect(props))
const showArrow = computed(() => resolveTooltipShowArrow(props))
const enterable = computed(() => resolveTooltipEnterable(props))
const destroyOnHide = computed(() => resolveTooltipDestroyOnHide(props))
const resolvedTitle = computed(() => resolveTooltipTitle(props))
const enterDelay = computed(() => resolveTooltipEnterDelay(props))
const leaveDelay = computed(() => resolveTooltipLeaveDelay(props))

const controlled = computed(() => {
  if (props.modelValue != null) return Boolean(props.modelValue)
  return resolveTooltipControlledOpen(props)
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
  tooltipClassName({
    ...props,
    open: panelVisible.value,
  }),
)

const contentClass = computed(() =>
  [
    tooltipContentClassName(props.placement, props.popperClass || props.overlayClassName, effect.value),
    showArrow.value && 'yp-tooltip__content--with-arrow',
  ]
    .filter(Boolean)
    .join(' '),
)

const contentStyle = computed<CSSProperties>(() => {
  const base = { ...(overlayStyle.value as CSSProperties) }
  if (props.color) {
    base.background = props.color
    ;(base as Record<string, string>)['--yp-tooltip-bg'] = props.color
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
  if (next && triggerRef.value?.contains(next)) return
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
