<template>
  <Teleport to="body">
    <ul
      v-show="open"
      ref="popupRef"
      :class="panelClass"
      :style="panelStyle"
      role="menu"
      @mouseenter="$emit('popupEnter')"
      @mouseleave="$emit('popupLeave')"
    >
      <slot />
    </ul>
  </Teleport>
</template>

<script setup lang="ts">
import {
  computed,
  inject,
  isRef,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  toRef,
  watch,
  type CSSProperties,
  type Ref,
} from 'vue'
import {
  computeMenuPopupFixedPosition,
  menuThemeCssVars,
  overlayPopupClassName,
  resolveMenuTheme,
  type MenuMode,
  type MenuTheme,
  type OverlayPlacement,
} from 'yp-shared'

interface MenuPopupCtx {
  theme?: { value: MenuTheme }
  mode?: { value: MenuMode }
}

/** 模板传入的 ref 会被解包成 DOM，需兼容 Ref 与 HTMLElement */
function resolveTriggerElement(
  raw: Ref<HTMLElement | null> | HTMLElement | null | undefined,
): HTMLElement | null {
  if (raw == null) return null
  if (isRef(raw)) return raw.value
  if (typeof raw === 'object' && 'getBoundingClientRect' in raw) {
    return raw as HTMLElement
  }
  return null
}

defineOptions({ name: 'YpMenuSubmenuPopup' })

const props = withDefaults(
  defineProps<{
    open: boolean
    placement: OverlayPlacement
    triggerRef: Ref<HTMLElement | null> | HTMLElement | null
    gap?: number
  }>(),
  {
    gap: undefined,
  },
)

defineEmits<{
  popupEnter: []
  popupLeave: []
}>()

const menuCtx = inject<MenuPopupCtx | null>('yp-menu', null)

const popupTheme = computed(
  () => menuCtx?.theme?.value ?? resolveMenuTheme({}),
)

const resolvedGap = computed(() => {
  if (props.gap != null) return props.gap
  return menuCtx?.mode?.value === 'horizontal' ? 8 : 8
})

const popupRef = ref<HTMLElement | null>(null)
const triggerForPosition = ref<HTMLElement | null>(null)
const openRef = toRef(() => props.open)
const position = ref({ top: 0, left: 0 })

function syncTriggerEl() {
  triggerForPosition.value = resolveTriggerElement(props.triggerRef)
}

function updatePosition() {
  const trigger = triggerForPosition.value
  if (!trigger || !props.open) return
  const rect = trigger.getBoundingClientRect()
  position.value = computeMenuPopupFixedPosition(
    rect,
    props.placement,
    resolvedGap.value,
  )
}

watch(
  () => props.triggerRef,
  () => syncTriggerEl(),
  { flush: 'post', immediate: true },
)

watch(
  [openRef, () => props.placement, resolvedGap],
  ([visible]) => {
    if (!visible) return
    syncTriggerEl()
    nextTick(() => {
      updatePosition()
      requestAnimationFrame(updatePosition)
    })
  },
  { immediate: true },
)

onMounted(() => {
  window.addEventListener('scroll', updatePosition, true)
  window.addEventListener('resize', updatePosition)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updatePosition, true)
  window.removeEventListener('resize', updatePosition)
})

const panelClass = computed(() => {
  const side =
    menuCtx?.mode?.value !== 'horizontal'
      ? 'yp-menu__submenu--popup-side'
      : ''
  const dark = popupTheme.value === 'dark' ? 'yp-menu--dark' : ''
  return [
    overlayPopupClassName(
      props.placement,
      'yp-menu__submenu yp-menu__submenu--popup',
    ),
    side,
    dark,
  ]
    .filter(Boolean)
    .join(' ')
})

const panelStyle = computed((): CSSProperties => {
  const horizontal = menuCtx?.mode?.value === 'horizontal'
  return {
    ...menuThemeCssVars(popupTheme.value),
    position: 'fixed',
    zIndex: 'var(--yp-z-dropdown, 1050)',
    top: `${position.value.top}px`,
    left: `${position.value.left}px`,
    maxWidth: 'none',
    boxSizing: 'border-box',
    background: 'var(--yp-menu-bg)',
    border: '1px solid var(--yp-menu-border)',
    borderRadius: '6px',
    boxShadow: 'var(--yp-menu-shadow)',
    padding: horizontal ? '6px' : '8px',
    minWidth: horizontal ? '160px' : '120px',
    width: 'max-content',
  }
})
</script>