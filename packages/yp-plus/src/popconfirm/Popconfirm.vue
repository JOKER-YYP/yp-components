<template>
  <Popover
    :class="rootClass"
    :placement="placement"
    :trigger="resolvedTrigger"
    :open="panelOpen"
    :disabled="disabled"
    :show-arrow="showArrow"
    :offset="offset"
    :width="width"
    :popper-class="mergedPopperClass"
    :destroy-on-hide="destroyOnHide"
    @update:open="onOpenChange"
  >
    <template #content>
      <div class="yp-popconfirm__main">
        <span v-if="showIcon" class="yp-popconfirm__icon" aria-hidden="true">
          <slot name="icon">!</slot>
        </span>
        <div class="yp-popconfirm__body">
          <div v-if="resolvedTitle || $slots.title" class="yp-popconfirm__title">
            <slot name="title">{{ resolvedTitle }}</slot>
          </div>
          <div v-if="description || $slots.description" class="yp-popconfirm__description">
            <slot name="description">{{ description }}</slot>
          </div>
        </div>
      </div>
      <div class="yp-popconfirm__actions">
        <slot name="actions" :confirm="onOk" :cancel="onCancel">
          <button
            v-if="showCancelBtn && cancelLabel != null"
            type="button"
            class="yp-popconfirm__btn"
            @click="onCancel"
          >
            {{ cancelLabel }}
          </button>
          <button
            v-if="okLabel != null"
            type="button"
            class="yp-popconfirm__btn"
            :class="okBtnClass"
            @click="onOk"
          >
            {{ okLabel }}
          </button>
        </slot>
      </div>
    </template>
    <slot />
  </Popover>
</template>

<script setup lang="ts">
import { computed, ref, watch, type PropType } from 'vue'
import {
  popconfirmClassName,
  popconfirmContentClassName,
  resolvePopconfirmCancelText,
  resolvePopconfirmControlledOpen,
  resolvePopconfirmDestroyOnHide,
  resolvePopconfirmOkText,
  resolvePopconfirmOkType,
  resolvePopconfirmShowArrow,
  resolvePopconfirmShowCancel,
  resolvePopconfirmShowIcon,
  resolvePopconfirmTitle,
  type PopconfirmPlacement,
  type PopconfirmTheme,
  type PopconfirmTrigger,
} from 'yp-shared'
import Popover from '../popover/Popover.vue'

defineOptions({ name: 'YpPopconfirm' })

const props = defineProps({
  title: String,
  content: String,
  description: String,
  okText: { type: [String, null] as PropType<string | null>, default: undefined },
  confirmButtonText: { type: [String, null] as PropType<string | null>, default: undefined },
  positiveText: { type: [String, null] as PropType<string | null>, default: undefined },
  cancelText: { type: [String, null] as PropType<string | null>, default: undefined },
  cancelButtonText: { type: [String, null] as PropType<string | null>, default: undefined },
  negativeText: { type: [String, null] as PropType<string | null>, default: undefined },
  showCancel: { type: Boolean, default: undefined },
  okType: String,
  confirmButtonType: String,
  theme: { type: String as PropType<PopconfirmTheme>, default: 'default' },
  placement: { type: String as PropType<PopconfirmPlacement>, default: 'top' },
  trigger: { type: String as PropType<PopconfirmTrigger>, default: 'click' },
  open: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  visible: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  show: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  modelValue: { type: [Boolean, null] as PropType<boolean | null>, default: null },
  defaultOpen: Boolean,
  defaultShow: Boolean,
  disabled: Boolean,
  showIcon: { type: Boolean, default: undefined },
  hideIcon: { type: Boolean, default: undefined },
  showArrow: { type: Boolean, default: undefined },
  arrow: { type: Boolean, default: undefined },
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
  'confirm',
  'cancel',
])

const innerOpen = ref(Boolean(props.defaultOpen || props.defaultShow))

const controlled = computed(() => {
  if (props.modelValue != null) return Boolean(props.modelValue)
  return resolvePopconfirmControlledOpen(props)
})

const panelOpen = computed(() =>
  props.disabled ? false : controlled.value !== undefined ? controlled.value : innerOpen.value,
)

const resolvedTitle = computed(() => resolvePopconfirmTitle(props))
const okLabel = computed(() => resolvePopconfirmOkText(props))
const cancelLabel = computed(() => resolvePopconfirmCancelText(props))
const showCancelBtn = computed(() => resolvePopconfirmShowCancel(props))
const showIcon = computed(() => resolvePopconfirmShowIcon(props))
const showArrow = computed(() => resolvePopconfirmShowArrow(props))
const destroyOnHide = computed(() => resolvePopconfirmDestroyOnHide(props))
const resolvedTrigger = computed(() => props.trigger ?? 'click')
const okType = computed(() => resolvePopconfirmOkType(props))

const rootClass = computed(() =>
  popconfirmClassName({
    ...props,
    open: panelOpen.value,
  }),
)

const mergedPopperClass = computed(() =>
  [
    popconfirmContentClassName(
      props.placement,
      props.popperClass || props.overlayClassName,
      props.theme,
    ),
    showArrow.value && 'yp-popconfirm__content--with-arrow',
  ]
    .filter(Boolean)
    .join(' '),
)

const okBtnClass = computed(() => {
  const t = okType.value
  if (t === 'danger') return 'yp-popconfirm__btn--danger'
  if (t === 'warning') return 'yp-popconfirm__btn--warning'
  if (t === 'primary' || !t) return 'yp-popconfirm__btn--primary'
  return `yp-popconfirm__btn--${t}`
})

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

function onOpenChange(value: boolean) {
  setVisible(value)
}

watch(
  () => props.disabled,
  (d) => {
    if (d) setVisible(false)
  },
)

function onCancel(event?: MouseEvent) {
  emit('cancel', event)
  setVisible(false)
}

function onOk(event?: MouseEvent) {
  emit('confirm', event)
  setVisible(false)
}

defineExpose({
  open: () => setVisible(true),
  close: () => setVisible(false),
})
</script>
