<template>
  <div
    :class="klass"
    role="status"
    @mouseenter="emit('mouseenter')"
    @mouseleave="emit('mouseleave')"
  >
    <span v-if="iconMode !== 'none'" class="yp-message__icon" aria-hidden="true">
      <span v-if="type === 'loading' && iconMode === 'default'" class="yp-message__spinner" />
      <span
        v-else-if="iconMode === 'default'"
        class="yp-message__svg-wrap"
        v-html="defaultSvg"
      />
      <template v-else-if="typeof customIcon === 'string'">{{ customIcon }}</template>
      <component :is="customIcon" v-else-if="isComponentIcon" />
      <span v-else-if="customIcon != null" class="yp-message__svg-wrap">
        <RenderNode :node="customIcon" />
      </span>
    </span>
    <span class="yp-message__content">{{ content }}</span>
    <button
      v-if="closable"
      type="button"
      class="yp-message__close"
      aria-label="Close"
      @click="emit('close')"
    >
      ×
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, isVNode, type PropType } from 'vue'
import {
  messageClassName,
  messageIconSvg,
  type MessageType,
  type MessageVariant,
} from 'yp-shared'

defineOptions({ name: 'YpMessageItem' })

const RenderNode = defineComponent({
  name: 'YpMessageIconNode',
  props: {
    node: { type: null as unknown as PropType<unknown>, required: true },
  },
  setup(props) {
    return () => (isVNode(props.node) ? props.node : null)
  },
})

const props = defineProps({
  content: String,
  type: String as PropType<MessageType>,
  closable: Boolean,
  iconMode: { type: String as PropType<'none' | 'default' | 'custom'>, default: 'default' },
  customIcon: { type: null as unknown as PropType<unknown>, default: undefined },
  variant: String as PropType<MessageVariant>,
  class: String,
})

const emit = defineEmits<{
  close: []
  mouseenter: []
  mouseleave: []
}>()

const klass = computed(
  () => props.class ?? messageClassName(props.type, undefined, props.variant),
)
const defaultSvg = computed(() => messageIconSvg(props.type))
const isComponentIcon = computed(() => {
  const icon = props.customIcon
  if (icon == null || typeof icon === 'string' || isVNode(icon)) return false
  return typeof icon === 'object' || typeof icon === 'function'
})
</script>
