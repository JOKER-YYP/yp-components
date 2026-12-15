<template>
  <div
    :class="klass"
    role="alert"
    @mouseenter="emit('mouseenter')"
    @mouseleave="emit('mouseleave')"
    @click="emit('click')"
  >
    <span v-if="iconMode !== 'none'" class="yp-notification__icon" aria-hidden="true">
      <span
        v-if="iconMode === 'default'"
        class="yp-notification__svg-wrap"
        v-html="defaultSvg"
      />
      <template v-else-if="typeof customIcon === 'string'">{{ customIcon }}</template>
      <component :is="customIcon" v-else-if="isComponentIcon" />
      <span v-else-if="customIcon != null" class="yp-notification__svg-wrap">
        <RenderNode :node="customIcon" />
      </span>
    </span>
    <div class="yp-notification__body">
      <div v-if="title" class="yp-notification__title">{{ title }}</div>
      <div v-if="description" class="yp-notification__description">{{ description }}</div>
    </div>
    <button
      v-if="closable"
      type="button"
      class="yp-notification__close"
      aria-label="Close"
      @click.stop="emit('close')"
    >
      ×
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, isVNode, type PropType } from 'vue'
import {
  notificationClassName,
  notificationIconSvg,
  type NotificationType,
  type NotificationVariant,
} from 'yp-shared'

defineOptions({ name: 'YpNotificationItem' })

const RenderNode = defineComponent({
  name: 'YpNotificationIconNode',
  props: {
    node: { type: null as unknown as PropType<unknown>, required: true },
  },
  setup(props) {
    return () => (isVNode(props.node) ? props.node : null)
  },
})

const props = defineProps({
  title: String,
  description: String,
  type: String as PropType<NotificationType>,
  closable: { type: Boolean, default: true },
  iconMode: { type: String as PropType<'none' | 'default' | 'custom'>, default: 'none' },
  customIcon: { type: null as unknown as PropType<unknown>, default: undefined },
  variant: String as PropType<NotificationVariant>,
  class: String,
})

const emit = defineEmits<{
  close: []
  click: []
  mouseenter: []
  mouseleave: []
}>()

const klass = computed(
  () => props.class ?? notificationClassName(props.type, undefined, props.variant),
)
const defaultSvg = computed(() => notificationIconSvg(props.type))
const isComponentIcon = computed(() => {
  const icon = props.customIcon
  if (icon == null || typeof icon === 'string' || isVNode(icon)) return false
  return typeof icon === 'object' || typeof icon === 'function'
})
</script>
