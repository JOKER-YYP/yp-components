<template>
  <div
    :class="klass"
    role="alert"
    @mouseenter="$emit('mouseenter')"
    @mouseleave="$emit('mouseleave')"
    @click="$emit('click')"
  >
    <span v-if="iconMode !== 'none'" class="yp-notification__icon" aria-hidden="true">
      <span
        v-if="iconMode === 'default'"
        class="yp-notification__svg-wrap"
        v-html="defaultSvg"
      />
      <template v-else-if="typeof customIcon === 'string'">{{ customIcon }}</template>
      <component :is="customIcon" v-else-if="isComponentIcon" />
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
      @click.stop="$emit('close')"
    >
      ×
    </button>
  </div>
</template>

<script>
import { notificationClassName, notificationIconSvg } from 'yp-shared'

export default {
  name: 'YpNotificationItem',
  props: {
    title: String,
    description: String,
    type: String,
    closable: { type: Boolean, default: true },
    iconMode: { type: String, default: 'none' },
    customIcon: { default: undefined },
    variant: String,
    class: String,
  },
  computed: {
    klass() {
      return this.class || notificationClassName(this.type, undefined, this.variant)
    },
    defaultSvg() {
      return notificationIconSvg(this.type)
    },
    isComponentIcon() {
      const icon = this.customIcon
      if (icon == null || typeof icon === 'string') return false
      return typeof icon === 'object' || typeof icon === 'function'
    },
  },
}
</script>
