<template>
  <div :class="rootClass" @contextmenu="onContextMenu">
    <slot />
    <Teleport to="body">
      <ul
        v-if="!destroyOnClose || panelVisible"
        v-show="panelVisible"
        ref="panelRef"
        :class="panelClass"
        :style="panelStyle"
        role="menu"
        @mousedown.stop
      >
        <li
          v-for="(opt, index) in menuItems"
          :key="String(resolveContextMenuItemKey(opt, index))"
          role="menuitem"
          :aria-disabled="opt.disabled ? 'true' : undefined"
          :class="contextMenuItemClassName(opt)"
          @click.stop="onSelect(opt, index)"
        >
          <slot name="item" :option="opt" :index="index">
            {{ resolveContextMenuItemLabel(opt) }}
          </slot>
        </li>
      </ul>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch, type CSSProperties } from 'vue'
import {
  clampContextMenuPosition,
  contextMenuClassName,
  contextMenuItemClassName,
  contextMenuPanelClassName,
  resolveContextMenuControlledOpen,
  resolveContextMenuDestroyOnClose,
  resolveContextMenuHideOnClick,
  resolveContextMenuItemKey,
  resolveContextMenuItemLabel,
  resolveContextMenuItems,
  type ContextMenuItem,
} from 'yp-shared'

defineOptions({ name: 'YpContextMenu' })

const props = withDefaults(
  defineProps<{
    items?: ContextMenuItem[]
    options?: ContextMenuItem[]
    open?: boolean | null
    visible?: boolean | null
    defaultOpen?: boolean
    disabled?: boolean
    hideOnClick?: boolean
    destroyOnClose?: boolean
  }>(),
  {
    items: undefined,
    options: undefined,
    open: undefined,
    visible: undefined,
    defaultOpen: false,
    disabled: false,
    hideOnClick: true,
    destroyOnClose: true,
  },
)

const emit = defineEmits<{
  'update:open': [open: boolean]
  'update:visible': [open: boolean]
  openChange: [open: boolean]
  select: [key: string | number, option: ContextMenuItem]
  open: [payload: { x: number; y: number }]
  close: []
}>()

const panelRef = ref<HTMLElement | null>(null)
const innerOpen = ref(Boolean(props.defaultOpen))
const pos = ref({ left: 0, top: 0 })

const menuItems = computed(() => resolveContextMenuItems(props))
const hideOnClick = computed(() => resolveContextMenuHideOnClick(props))
const destroyOnClose = computed(() => resolveContextMenuDestroyOnClose(props))
const controlled = computed(() => resolveContextMenuControlledOpen(props))

const panelVisible = computed(() =>
  props.disabled ? false : controlled.value !== undefined ? controlled.value : innerOpen.value,
)

const rootClass = computed(() =>
  contextMenuClassName({ open: panelVisible.value }),
)
const panelClass = computed(() => contextMenuPanelClassName())
const panelStyle = computed<CSSProperties>(() => ({
  position: 'fixed',
  left: `${pos.value.left}px`,
  top: `${pos.value.top}px`,
  zIndex: 1100,
}))

function setOpen(value: boolean) {
  if (props.disabled && value) return
  innerOpen.value = value
  emit('update:open', value)
  emit('update:visible', value)
  emit('openChange', value)
  if (!value) emit('close')
}

async function openAt(x: number, y: number) {
  pos.value = { left: x, top: y }
  setOpen(true)
  emit('open', { x, y })
  await nextTick()
  const el = panelRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  pos.value = clampContextMenuPosition(x, y, rect.width, rect.height)
}

function close() {
  setOpen(false)
}

function onContextMenu(e: MouseEvent) {
  if (props.disabled) return
  e.preventDefault()
  e.stopPropagation()
  void openAt(e.clientX, e.clientY)
}

function onSelect(opt: ContextMenuItem, index: number) {
  if (opt.disabled) return
  const key = resolveContextMenuItemKey(opt, index)
  emit('select', key, opt)
  if (hideOnClick.value) close()
}

function onDocMouseDown(e: MouseEvent) {
  if (!panelVisible.value) return
  const t = e.target as Node
  if (panelRef.value?.contains(t)) return
  close()
}

function onKeydown(e: KeyboardEvent) {
  if (!panelVisible.value) return
  if (e.key === 'Escape') close()
}

watch(
  () => props.disabled,
  (d) => {
    if (d) close()
  },
)

onMounted(() => {
  document.addEventListener('mousedown', onDocMouseDown)
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', onDocMouseDown)
  document.removeEventListener('keydown', onKeydown)
})

defineExpose({
  open: openAt,
  close,
})
</script>
