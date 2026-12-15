<template>
  <Transition name="yp-alert-fade" @after-leave="onAfterLeave">
    <div v-if="!closed" :class="rootClass" role="alert">
      <span v-if="iconState.mode !== 'none'" class="yp-alert__icon" aria-hidden="true">
        <slot name="icon">
          <span
            v-if="iconState.mode === 'default'"
            class="yp-alert__svg-wrap"
            v-html="defaultSvg"
          />
          <template v-else-if="typeof iconState.value === 'string'">{{ iconState.value }}</template>
          <component :is="iconState.value" v-else-if="isComponentIcon" />
        </slot>
      </span>
      <div class="yp-alert__body">
        <div v-if="titleText || $slots.title" class="yp-alert__title">
          <slot name="title">{{ titleText }}</slot>
        </div>
        <div
          v-if="descriptionText || $slots.description || $slots.default || $slots.message"
          class="yp-alert__description"
        >
          <slot name="description">
            <slot name="message">
              <slot>{{ descriptionText }}</slot>
            </slot>
          </slot>
        </div>
      </div>
      <div v-if="$slots.action || $slots.operation" class="yp-alert__action">
        <slot name="action">
          <slot name="operation" />
        </slot>
      </div>
      <button
        v-if="isClosable"
        type="button"
        class="yp-alert__close"
        :aria-label="closeLabel || 'Close'"
        @click="onClose"
      >
        <span v-if="closeLabel" class="yp-alert__close-text">{{ closeLabel }}</span>
        <template v-else>×</template>
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  alertClassName,
  alertIconSvg,
  resolveAlertBordered,
  resolveAlertClassName,
  resolveAlertCloseText,
  resolveAlertClosable,
  resolveAlertDescription,
  resolveAlertEffect,
  resolveAlertIcon,
  resolveAlertShowIcon,
  resolveAlertTitle,
  resolveAlertType,
  resolveAlertVariant,
  type AlertEffect,
  type AlertTypeInput,
  type AlertVariant,
} from 'yp-shared'

defineOptions({ name: 'YpAlert' })

const props = withDefaults(
  defineProps<{
    type?: AlertTypeInput
    theme?: AlertTypeInput
    status?: AlertTypeInput
    title?: string
    message?: string
    description?: string
    content?: string
    closable?: boolean
    showClose?: boolean
    closeBtn?: boolean | string
    closeText?: string
    showIcon?: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    icon?: boolean | string | any
    banner?: boolean
    center?: boolean
    effect?: AlertEffect
    variant?: AlertVariant
    bordered?: boolean
    className?: string
    customClass?: string
  }>(),
  {
    showIcon: undefined,
    closable: undefined,
    banner: false,
    center: false,
    bordered: undefined,
  },
)

const emit = defineEmits<{
  close: []
  closed: []
  afterClose: []
}>()

const closed = ref(false)

const alertType = computed(() =>
  resolveAlertType({ type: props.type, theme: props.theme, status: props.status }),
)
const titleText = computed(() =>
  resolveAlertTitle({
    title: props.title,
    message: props.message,
    description: props.description,
    content: props.content,
  }),
)
const descriptionText = computed(() =>
  resolveAlertDescription({
    description: props.description,
    content: props.content,
    message: props.message,
    title: props.title,
  }),
)
const isClosable = computed(() =>
  resolveAlertClosable({
    closable: props.closable,
    showClose: props.showClose,
    closeBtn: props.closeBtn,
  }),
)
const closeLabel = computed(() =>
  resolveAlertCloseText({ closeText: props.closeText, closeBtn: props.closeBtn }),
)
const showIconFlag = computed(() =>
  resolveAlertShowIcon({ showIcon: props.showIcon, icon: props.icon, banner: props.banner }),
)
const iconState = computed(() =>
  resolveAlertIcon({ showIcon: props.showIcon, icon: props.icon, banner: props.banner }),
)
const isComponentIcon = computed(() => {
  const v = iconState.value.mode === 'custom' ? iconState.value.value : null
  return typeof v === 'object' || typeof v === 'function'
})
const effect = computed(() => resolveAlertEffect({ effect: props.effect, variant: props.variant }))
const variant = computed(() =>
  resolveAlertVariant({ effect: props.effect, variant: props.variant }),
)
const bordered = computed(() =>
  resolveAlertBordered({
    bordered: props.bordered,
    banner: props.banner,
    effect: props.effect,
    variant: props.variant,
  }),
)
const defaultSvg = computed(() => alertIconSvg(alertType.value))
const extraClass = computed(() =>
  resolveAlertClassName({ className: props.className, customClass: props.customClass }),
)

const rootClass = computed(() =>
  alertClassName(
    {
      type: alertType.value,
      banner: props.banner,
      showIcon: showIconFlag.value,
      center: props.center,
      effect: effect.value,
      variant: variant.value,
      bordered: bordered.value,
      closable: isClosable.value,
    },
    extraClass.value,
  ),
)

function onClose() {
  closed.value = true
  emit('close')
}

function onAfterLeave() {
  emit('closed')
  emit('afterClose')
}
</script>

<style>
.yp-alert-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.yp-alert-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
