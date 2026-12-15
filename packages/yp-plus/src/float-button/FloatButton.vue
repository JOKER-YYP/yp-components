<template>
  <component
    :is="tag"
    ref="rootRef"
    v-bind="rootAttrs"
    :class="rootClass"
    :style="rootStyle"
    :title="tooltipText"
    :aria-disabled="disabled || undefined"
    @pointerdown="onPointerDown"
    @click="onClick"
  >
    <span class="yp-float-btn__body">
      <span v-if="$slots.icon || $slots.default" class="yp-float-btn__icon">
        <slot name="icon"><slot /></slot>
      </span>
      <span v-if="descText" class="yp-float-btn__description">{{ descText }}</span>
      <span v-if="$slots.description" class="yp-float-btn__description">
        <slot name="description" />
      </span>
    </span>
    <span v-if="showBadge" class="yp-float-btn__badge">
      <Badge :count="badgeCount" :dot="badgeDot" />
    </span>
  </component>
</template>

<script setup lang="ts">
import {
  computed,
  inject,
  onBeforeUnmount,
  ref,
  type CSSProperties,
} from 'vue'
import {
  FLOAT_BUTTON_GROUP_KEY,
  clampFloatButtonPoint,
  floatButtonClassName,
  floatButtonPositionStyle,
  getFloatButtonDragArea,
  magnetFloatButtonPoint,
  resolveFloatButtonBounds,
  resolveFloatButtonDescription,
  resolveFloatButtonDraggable,
  resolveFloatButtonMagnet,
  resolveFloatButtonMagnetDistance,
  resolveFloatButtonPosition,
  resolveFloatButtonShape,
  resolveFloatButtonType,
  type FloatButtonBounds,
  type FloatButtonGroupContext,
  type FloatButtonMagnet,
  type FloatButtonPosition,
  type FloatButtonShape,
  type FloatButtonType,
} from 'yp-shared'
import { Badge } from '../badge'

defineOptions({ name: 'YpFloatButton' })

const props = withDefaults(
  defineProps<{
    shape?: FloatButtonShape
    type?: FloatButtonType
    href?: string
    target?: string
    description?: string
    content?: string
    text?: string
    tooltip?: string
    badge?: number | boolean
    disabled?: boolean
    htmlType?: 'button' | 'submit' | 'reset'
    position?: FloatButtonPosition
    left?: number | string
    right?: number | string
    top?: number | string
    bottom?: number | string
    width?: number | string
    height?: number | string
    draggable?: boolean | 'all' | 'horizontal' | 'vertical'
    magnet?: FloatButtonMagnet
    adsorb?: FloatButtonMagnet
    magnetDistance?: number
    adsorbOffset?: number
    edgeOffset?: number
    bounds?: number | [number, number] | FloatButtonBounds
    xBounds?: [number, number]
    yBounds?: [number, number]
  }>(),
  {
    shape: undefined,
    type: undefined,
    htmlType: 'button',
    position: 'fixed',
    disabled: false,
    draggable: false,
  },
)

const emit = defineEmits<{
  click: [e: MouseEvent]
  dragStart: [e: PointerEvent]
  dragEnd: [payload: { left: number; top: number; e: PointerEvent }]
}>()

const group = inject<FloatButtonGroupContext | null>(FLOAT_BUTTON_GROUP_KEY, null)
const rootRef = ref<HTMLElement | null>(null)
const dragPos = ref<{ left: number; top: number } | null>(null)
const dragging = ref(false)
let moved = false
let startX = 0
let startY = 0
let originLeft = 0
let originTop = 0
let activePointer = 0

const dragMode = computed(() => resolveFloatButtonDraggable(props.draggable))
const magnetMode = computed(() => resolveFloatButtonMagnet(props))
const magnetGap = computed(() => resolveFloatButtonMagnetDistance(props))
const edgeBounds = computed(() => resolveFloatButtonBounds(props))
const posMode = computed(() => resolveFloatButtonPosition(props.position))

const mergedShape = computed(() =>
  resolveFloatButtonShape(props.shape ?? group?.shape),
)
const mergedType = computed(() =>
  resolveFloatButtonType(props.type ?? group?.type ?? 'default'),
)
const descText = computed(() => resolveFloatButtonDescription(props))
const tooltipText = computed(() => props.tooltip || descText.value)
const inGroup = computed(() => !!group)

const showBadge = computed(
  () => props.badge === true || (typeof props.badge === 'number' && props.badge !== 0),
)
const badgeDot = computed(() => props.badge === true)
const badgeCount = computed(() =>
  typeof props.badge === 'number' ? props.badge : undefined,
)

const tag = computed(() => (props.href && !props.disabled ? 'a' : 'button'))

const rootAttrs = computed(() => {
  if (tag.value === 'a') {
    return { href: props.href, target: props.target }
  }
  return {
    type: props.htmlType,
    disabled: props.disabled || undefined,
  }
})

const rootClass = computed(() =>
  floatButtonClassName({
    shape: mergedShape.value,
    type: mergedType.value as FloatButtonType,
    disabled: props.disabled,
    hasDescription: !!(descText.value || undefined),
    draggable: !!dragMode.value && !inGroup.value,
    dragging: dragging.value,
  }),
)

const rootStyle = computed(() => {
  const base = floatButtonPositionStyle(props, {
    inGroup: inGroup.value,
  }) as CSSProperties
  if (!dragPos.value || inGroup.value) return base
  return {
    ...base,
    left: `${dragPos.value.left}px`,
    top: `${dragPos.value.top}px`,
    right: 'auto',
    bottom: 'auto',
  }
})

function el(): HTMLElement | null {
  const raw = rootRef.value as unknown
  if (!raw) return null
  if (raw instanceof HTMLElement) return raw
  // Vue component ref fallback
  const any = raw as { $el?: HTMLElement }
  return any.$el instanceof HTMLElement ? any.$el : null
}

function onPointerDown(e: PointerEvent) {
  if (props.disabled || inGroup.value || !dragMode.value) return
  if (e.button != null && e.button !== 0) return
  const node = el()
  if (!node) return

  const rect = node.getBoundingClientRect()
  const parent = node.offsetParent as HTMLElement | null
  const parentRect =
    posMode.value === 'fixed' || !parent
      ? { left: 0, top: 0 }
      : parent.getBoundingClientRect()

  originLeft = rect.left - parentRect.left
  originTop = rect.top - parentRect.top
  startX = e.clientX
  startY = e.clientY
  moved = false
  dragging.value = true
  activePointer = e.pointerId
  dragPos.value = { left: originLeft, top: originTop }

  node.setPointerCapture?.(e.pointerId)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
  emit('dragStart', e)
}

function onPointerMove(e: PointerEvent) {
  if (!dragging.value || e.pointerId !== activePointer) return
  const node = el()
  if (!node) return

  const mode = dragMode.value
  if (!mode) return

  let dx = e.clientX - startX
  let dy = e.clientY - startY
  if (mode === 'horizontal') dy = 0
  if (mode === 'vertical') dx = 0
  if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true

  const area = getFloatButtonDragArea(node, posMode.value)
  const size = { width: node.offsetWidth, height: node.offsetHeight }
  dragPos.value = clampFloatButtonPoint(
    { left: originLeft + dx, top: originTop + dy },
    size,
    area,
    edgeBounds.value,
  )
}

function onPointerUp(e: PointerEvent) {
  if (!dragging.value || e.pointerId !== activePointer) return
  const node = el()
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
  dragging.value = false

  if (node && dragPos.value) {
    const area = getFloatButtonDragArea(node, posMode.value)
    const size = { width: node.offsetWidth, height: node.offsetHeight }
    dragPos.value = magnetFloatButtonPoint(
      dragPos.value,
      size,
      area,
      magnetMode.value,
      magnetGap.value,
      edgeBounds.value,
    )
    emit('dragEnd', { ...dragPos.value, e })
  }
}

function onClick(e: MouseEvent) {
  if (props.disabled) {
    e.preventDefault()
    e.stopPropagation()
    return
  }
  if (moved) {
    e.preventDefault()
    e.stopPropagation()
    moved = false
    return
  }
  emit('click', e)
}

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
})
</script>
