<template>
  <div
    :class="classes"
    :style="inlineStyle"
    role="separator"
    :aria-orientation="resolved.direction"
  >
    <template v-if="showText">
      <div class="yp-divider__line yp-divider__line--left" aria-hidden="true" />
      <span class="yp-divider__text">
        <slot>{{ content }}</slot>
      </span>
      <div class="yp-divider__line yp-divider__line--right" aria-hidden="true" />
    </template>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  dividerClassName,
  dividerInlineStyle,
  resolveDividerProps,
  type DividerBaseProps,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpDivider',
  props: {
    direction: String,
    type: String,
    layout: String,
    orientation: String,
    vertical: Boolean,
    contentPosition: String,
    titlePlacement: String,
    align: String,
    dashed: Boolean,
    borderStyle: String,
    variant: String,
    plain: Boolean,
    size: [String, Number],
    orientationMargin: [String, Number],
    content: String,
  },
  computed: {
    resolved(): ReturnType<typeof resolveDividerProps> {
      return resolveDividerProps(this.$props as DividerBaseProps)
    },
    showText(): boolean {
      if (this.resolved.direction !== 'horizontal') return false
      if (this.content != null && this.content !== '') return true
      return Boolean(this.$slots.default)
    },
    classes(): string {
      return dividerClassName(this.$props as DividerBaseProps, { hasContent: this.showText })
    },
    inlineStyle(): Record<string, string> {
      return dividerInlineStyle(this.$props as DividerBaseProps)
    },
  },
})
</script>
