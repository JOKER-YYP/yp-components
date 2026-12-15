<template>
  <span
    :class="classes"
    :style="inlineStyle"
    role="img"
    :aria-hidden="hasContent ? true : undefined"
    @click="onClick"
  >
    <component :is="component" v-if="component" class="yp-icon__inner" />
    <slot v-else />
  </span>
</template>

<script lang="ts">
import Vue from 'vue'
import { iconClassName, iconInlineStyle, type IconBaseProps } from 'yp-shared'

export default Vue.extend({
  name: 'YpIcon',
  props: {
    size: [Number, String],
    color: String,
    spin: Boolean,
    rotate: Number,
    depth: [Number, String],
    component: {
      type: [Object, Function],
      default: undefined,
    },
  },
  computed: {
    classes(): string {
      return iconClassName(this.$props as IconBaseProps)
    },
    inlineStyle(): Record<string, string> {
      return iconInlineStyle(this.$props as IconBaseProps)
    },
    hasContent(): boolean {
      return Boolean(this.component || this.$slots.default)
    },
  },
  methods: {
    onClick(event: MouseEvent) {
      this.$emit('click', event)
    },
  },
})
</script>
