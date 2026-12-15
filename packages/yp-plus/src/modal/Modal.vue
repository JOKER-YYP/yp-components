<template>
  <Teleport to="body">
    <div
      v-if="shouldRender"
      :class="rootClass"
      :style="rootStyle"
      role="presentation"
    >
      <div
        v-if="showMask"
        :class="maskClass"
        @click="onMaskClick"
      />
      <div :class="wrapClass" @click.self="onMaskClick">
        <div
          ref="dialogRef"
          :class="dialogClass"
          :style="dialogStyle"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
        >
          <div
            v-if="title || showCloseBtn || $slots.title || $slots.header"
            class="yp-modal__header"
          >
            <div :id="titleId" class="yp-modal__title">
              <slot name="header">
                <slot name="title">{{ title }}</slot>
              </slot>
            </div>
            <button
              v-if="showCloseBtn"
              type="button"
              class="yp-modal__close"
              aria-label="Close"
              @click="requestClose('close')"
            >
              ×
            </button>
          </div>
          <div class="yp-modal__body">
            <slot />
          </div>
          <div v-if="$slots.footer || showDefaultFooter" class="yp-modal__footer">
            <slot name="footer">
              <button type="button" class="yp-modal__footer-btn" @click="onCancel">
                {{ cancelLabel }}
              </button>
              <button
                type="button"
                class="yp-modal__footer-btn"
                :class="okBtnClass"
                :disabled="isConfirmLoading"
                @click="onOk"
              >
                {{ okLabel }}
              </button>
            </slot>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch, type CSSProperties, type PropType } from 'vue'
import {
  lockBodyScroll,
  modalClassName,
  modalDialogClassName,
  modalMaskClassName,
  modalWrapClassName,
  resolveModalCancelText,
  resolveModalCentered,
  resolveModalClosable,
  resolveModalConfirmLoading,
  resolveModalDestroyOnClose,
  resolveModalKeyboard,
  resolveModalLockScroll,
  resolveModalMask,
  resolveModalMaskClosable,
  resolveModalOkText,
  resolveModalOpen,
  resolveModalShowFooter,
  resolveModalWidth,
  unlockBodyScroll,
} from 'yp-shared'

defineOptions({ name: 'YpModal' })

const props = defineProps({
  title: String,
  modelValue: { type: Boolean, default: undefined },
  open: { type: Boolean, default: undefined },
  visible: { type: Boolean, default: undefined },
  show: { type: Boolean, default: undefined },
  width: [String, Number] as PropType<string | number>,
  fullscreen: Boolean,
  centered: { type: Boolean, default: undefined },
  alignCenter: { type: Boolean, default: undefined },
  top: { type: String, default: '15vh' },
  mask: { type: Boolean, default: undefined },
  modal: { type: Boolean, default: undefined },
  maskClosable: { type: Boolean, default: undefined },
  closeOnClickModal: { type: Boolean, default: undefined },
  keyboard: { type: Boolean, default: undefined },
  closeOnPressEscape: { type: Boolean, default: undefined },
  closeOnEsc: { type: Boolean, default: undefined },
  closable: { type: Boolean, default: undefined },
  showClose: { type: Boolean, default: undefined },
  destroyOnClose: Boolean,
  destroyOnHidden: Boolean,
  okText: String,
  confirmButtonText: String,
  positiveText: String,
  cancelText: String,
  cancelButtonText: String,
  negativeText: String,
  confirmLoading: Boolean,
  loading: Boolean,
  okType: { type: String, default: 'primary' },
  footer: { type: [Boolean, null] as PropType<boolean | null>, default: true },
  lockScroll: { type: Boolean, default: undefined },
  blockScroll: { type: Boolean, default: undefined },
  zIndex: Number,
  maskClass: String,
  modalClass: String,
  wrapClassName: String,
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
])

const dialogRef = ref<HTMLElement | null>(null)
const hasOpened = ref(false)
const titleId = `yp-modal-title-${Math.random().toString(36).slice(2, 9)}`

const isOpen = computed(() => resolveModalOpen(props))
const destroyOnClose = computed(() => resolveModalDestroyOnClose(props))
const shouldRender = computed(() => isOpen.value || (!destroyOnClose.value && hasOpened.value))
const showMask = computed(() => resolveModalMask(props))
const canMaskClose = computed(() => resolveModalMaskClosable(props))
const canEscClose = computed(() => resolveModalKeyboard(props))
const showCloseBtn = computed(() => resolveModalClosable(props))
const isCentered = computed(() => resolveModalCentered(props))
const lockBody = computed(() => resolveModalLockScroll(props))
const okLabel = computed(() => resolveModalOkText(props))
const cancelLabel = computed(() => resolveModalCancelText(props))
const isConfirmLoading = computed(() => resolveModalConfirmLoading(props))
const showDefaultFooter = computed(() => resolveModalShowFooter(props.footer))

const rootClass = computed(() =>
  modalClassName(isOpen.value, undefined, { fullscreen: props.fullscreen }),
)
const maskClass = computed(() =>
  modalMaskClassName(props.maskClass || props.modalClass),
)
const wrapClass = computed(() =>
  modalWrapClassName(isCentered.value, props.wrapClassName),
)
const dialogClass = computed(() =>
  modalDialogClassName(undefined, { fullscreen: props.fullscreen }),
)
const rootStyle = computed<CSSProperties>(() =>
  props.zIndex != null ? { zIndex: props.zIndex } : {},
)
const dialogStyle = computed<CSSProperties>(() => {
  if (props.fullscreen) return {}
  const style: CSSProperties = { width: resolveModalWidth(props.width) }
  if (!isCentered.value && props.top) style.marginTop = props.top
  return style
})
const okBtnClass = computed(() => {
  const t = props.okType || 'primary'
  if (t === 'danger') return 'yp-modal__footer-btn--danger'
  if (t === 'warning') return 'yp-modal__footer-btn--warning'
  return 'yp-modal__footer-btn--primary'
})

watch(
  isOpen,
  (open, prev) => {
    if (open) {
      hasOpened.value = true
      if (lockBody.value) lockBodyScroll()
    } else {
      if (lockBody.value) unlockBodyScroll()
      if (prev) emit('afterClose')
    }
  },
  { immediate: true },
)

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
  if (!isOpen.value) return
  if (e.key === 'Escape' && canEscClose.value && showCloseBtn.value !== false) {
    requestClose('esc')
  }
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  if (lockBody.value) unlockBodyScroll()
})

defineExpose({
  close: () => requestClose('close'),
})
</script>
