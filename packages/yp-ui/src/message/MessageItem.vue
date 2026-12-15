<template>
  <div
    :class="klass"
    role="status"
    @mouseenter="$emit('mouseenter')"
    @mouseleave="$emit('mouseleave')"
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
    </span>
    <span class="yp-message__content">{{ content }}</span>
    <button
      v-if="closable"
      type="button"
      class="yp-message__close"
      aria-label="Close"
      @click="$emit('close')"
    >
      ×
    </button>
  </div>
</template>

<script>
import { messageClassName, messageIconSvg } from 'yp-shared'

export default {
  name: 'YpMessageItem',
  props: {
    content: String,
    type: String,
    closable: Boolean,
    iconMode: { type: String, default: 'default' },
    customIcon: { default: undefined },
    variant: String,
    class: String,
  },
  computed: {
    klass() {
      return this.class || messageClassName(this.type, undefined, this.variant)
    },
    defaultSvg() {
      return messageIconSvg(this.type)
    },
    isComponentIcon() {
      const icon = this.customIcon
      if (icon == null || typeof icon === 'string') return false
      return typeof icon === 'object' || typeof icon === 'function'
    },
  },
}
</script>
