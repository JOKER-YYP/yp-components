<template>
  <Teleport :to="teleportTo" :disabled="false">
    <div
      v-if="rendered"
      ref="rootRef"
      :class="rootClass"
      :style="rootStyle"
      role="presentation"
    >
      <div
        v-if="showMask"
        :class="maskClass"
        @click="onMaskClick"
      />
      <div
        :class="panelClass"
        :style="panelStyle"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
      >
        <div
          v-if="showHeader && (title || showCloseBtn || $slots.title || $slots.header)"
          class="yp-drawer__header"
        >
          <div :id="titleId" class="yp-drawer__title">
            <slot name="header">
              <slot name="title">{{ title }}</slot>
            </slot>
          </div>
          <button
            v-if="showCloseBtn"
            type="button"
            class="yp-drawer__close"
            aria-label="Close"
            @click="requestClose('close')"
          >
            ×
          </button>
        </div>
        <div class="yp-drawer__body">
          <slot />
        </div>
        <div v-if="$slots.footer || showDefaultFooter" class="yp-drawer__footer">
          <slot name="footer">
            <button type="button" class="yp-drawer__footer-btn" @click="onCancel">
              {{ cancelLabel }}
            </button>
            <button
              type="button"
              class="yp-drawer__footer-btn yp-drawer__footer-btn--primary"
              :disabled="isConfirmLoading"
              @click="onOk"
            >
              {{ okLabel }}
            </button>
          </slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  ref,
  watch,
  type CSSProperties,
  type PropType,
} from 'vue'
import {
  DRAWER_MOTION_MS,
  applyDrawerPush,
  clearDrawerPush,
  drawerClassName,
  drawerMaskClassName,
  drawerPanelClassName,
  lockBodyScroll,
  resolveDrawerAttachTarget,
  resolveDrawerCancelText,
  resolveDrawerClosable,
  resolveDrawerConfirmLoading,
  resolveDrawerDestroyOnClose,
  resolveDrawerKeyboard,
  resolveDrawerLockScroll,
  resolveDrawerMask,
  resolveDrawerMaskClosable,
  resolveDrawerMode,
  resolveDrawerOkText,
  resolveDrawerOpen,
  resolveDrawerPlacement,
  resolveDrawerShowFooter,
  resolveDrawerSize,
  resolveDrawerWithHeader,
  unlockBodyScroll,
  type DrawerAttach,
  type DrawerDirection,
  type DrawerMode,
  type DrawerPlacement,
  type DrawerSizePreset,
} from 'yp-shared'

defineOptions({ name: 'YpDrawer' })

const props = defineProps({
  title: String,
  modelValue: { type: Boolean, default: undefined },
  open: { type: Boolean, default: undefined },
  visible: { type: Boolean, default: undefined },
  show: { type: Boolean, default: undefined },
  placement: String as PropType<DrawerPlacement>,
  direction: String as PropType<DrawerDirection>,
  width: [String, Number] as PropType<string | number>,
  height: [String, Number] as PropType<string | number>,
  size: [String, Number] as PropType<string | number | DrawerSizePreset>,
  mode: { type: String as PropType<DrawerMode>, default: 'overlay' },
  attach: { type: [String, Object, Function] as PropType<DrawerAttach>, default: 'body' },
  showInAttachedElement: Boolean,
  closable: { type: Boolean, default: undefined },
  showClose: { type: Boolean, default: undefined },
  closeBtn: { type: Boolean, default: undefined },
  withHeader: { type: Boolean, default: undefined },
  header: { type: Boolean, default: undefined },
  mask: { type: Boolean, default: undefined },
  modal: { type: Boolean, default: undefined },
  showOverlay: { type: Boolean, default: undefined },
  showMask: { type: Boolean, default: undefined },
  maskClosable: { type: Boolean, default: undefined },
  closeOnClickModal: { type: Boolean, default: undefined },
  closeOnOverlayClick: { type: Boolean, default: undefined },
  keyboard: { type: Boolean, default: undefined },
  closeOnPressEscape: { type: Boolean, default: undefined },
  closeOnEsc: { type: Boolean, default: undefined },
  closeOnEscKeydown: { type: Boolean, default: undefined },
  destroyOnClose: Boolean,
  destroyOnHidden: Boolean,
  lockScroll: { type: Boolean, default: undefined },
  blockScroll: { type: Boolean, default: undefined },
  preventScrollThrough: { type: Boolean, default: undefined },
  zIndex: Number,
  maskClass: String,
  modalClass: String,
  footer: { type: [Boolean, null] as PropType<boolean | null>, default: false },
  okText: String,
  confirmButtonText: String,
  cancelText: String,
  cancelButtonText: String,
  confirmLoading: Boolean,
  loading: Boolean,
  beforeClose: Function as PropType<(done: () => void) => void>,
})

const emit = defineEmits([
  'update:modelValue',
  'update:open',
  'update:visible',
  'update:show',
  'openChange',
  'ok',
  'cancel',
  'close',
  'afterClose',
  'afterOpen',
])

const rootRef = ref<HTMLElement | null>(null)
const rendered = ref(false)
const active = ref(false)
const titleId = `yp-drawer-title-${Math.random().toString(36).slice(2, 9)}`
let motionTimer: ReturnType<typeof setTimeout> | undefined
let enterRaf = 0
let pushParent: HTMLElement | null = null

const isOpen = computed(() => resolveDrawerOpen(props))
const placement = computed(() => resolveDrawerPlacement(props))
const drawerMode = computed(() => resolveDrawerMode(props.mode))
const destroyOnClose = computed(() => resolveDrawerDestroyOnClose(props))
const showMask = computed(() => resolveDrawerMask(props))
const canMaskClose = computed(() => resolveDrawerMaskClosable(props))
const canEscClose = computed(() => resolveDrawerKeyboard(props))
const showCloseBtn = computed(() => resolveDrawerClosable(props))
const showHeader = computed(() => resolveDrawerWithHeader(props))
const lockBody = computed(() => resolveDrawerLockScroll(props))
const showDefaultFooter = computed(() => resolveDrawerShowFooter(props.footer))
const okLabel = computed(() => resolveDrawerOkText(props))
const cancelLabel = computed(() => resolveDrawerCancelText(props))
const isConfirmLoading = computed(() => resolveDrawerConfirmLoading(props))
const sizeValue = computed(() =>
  resolveDrawerSize(placement.value, props.width, props.height, props.size),
)
const teleportTo = computed(() => resolveDrawerAttachTarget(props.attach))
const isAttached = computed(() => Boolean(props.showInAttachedElement))

const rootClass = computed(() =>
  drawerClassName(active.value, placement.value, undefined, {
    mode: drawerMode.value,
    attached: isAttached.value,
    withoutMask: !showMask.value,
  }),
)
const maskClass = computed(() => drawerMaskClassName(props.maskClass || props.modalClass))
const panelClass = computed(() => drawerPanelClassName(placement.value))
const rootStyle = computed<CSSProperties>(() =>
  props.zIndex != null ? { zIndex: props.zIndex } : {},
)
const panelStyle = computed(() => ({
  '--yp-drawer-size': sizeValue.value,
}))

function syncPush(open: boolean) {
  const parent = rootRef.value?.parentElement ?? pushParent
  if (drawerMode.value !== 'push') {
    clearDrawerPush(parent)
    pushParent = null
    return
  }
  if (parent) pushParent = parent
  applyDrawerPush(pushParent, placement.value, sizeValue.value, open)
}

function clearMotionTimers() {
  if (motionTimer != null) {
    clearTimeout(motionTimer)
    motionTimer = undefined
  }
  if (enterRaf) {
    cancelAnimationFrame(enterRaf)
    enterRaf = 0
  }
}

function playEnter() {
  clearMotionTimers()
  rendered.value = true
  if (lockBody.value && !isAttached.value) lockBodyScroll()
  nextTick(() => {
    enterRaf = requestAnimationFrame(() => {
      enterRaf = requestAnimationFrame(() => {
        active.value = true
        syncPush(true)
        emit('afterOpen')
      })
    })
  })
}

function playLeave() {
  clearMotionTimers()
  active.value = false
  syncPush(false)
  if (lockBody.value && !isAttached.value) unlockBodyScroll()
  motionTimer = setTimeout(() => {
    motionTimer = undefined
    if (destroyOnClose.value) rendered.value = false
    emit('afterClose')
  }, DRAWER_MOTION_MS)
}

watch(
  isOpen,
  (open, prev) => {
    if (open) playEnter()
    else if (prev || rendered.value) playLeave()
  },
  { immediate: true },
)

watch([drawerMode, placement, sizeValue], () => {
  if (active.value) syncPush(true)
})

function setOpen(open: boolean) {
  emit('update:modelValue', open)
  emit('update:open', open)
  emit('update:visible', open)
  emit('update:show', open)
  emit('openChange', open)
}

function doClose(reason: 'close' | 'cancel' | 'mask' | 'esc' = 'close') {
  setOpen(false)
  emit('close', reason)
}

function requestClose(reason: 'close' | 'cancel' | 'mask' | 'esc' = 'close') {
  if (typeof props.beforeClose === 'function') {
    props.beforeClose(() => doClose(reason))
    return
  }
  doClose(reason)
}

function onMaskClick() {
  if (canMaskClose.value) requestClose('mask')
}

function onOk() {
  emit('ok')
}

function onCancel() {
  emit('cancel')
  requestClose('cancel')
}

function onKeydown(e: KeyboardEvent) {
  if (!active.value) return
  if (e.key === 'Escape' && canEscClose.value) requestClose('esc')
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  clearMotionTimers()
  clearDrawerPush(pushParent || rootRef.value?.parentElement)
  document.removeEventListener('keydown', onKeydown)
  if (lockBody.value) unlockBodyScroll()
})

defineExpose({
  close: () => requestClose('close'),
})
</script>
