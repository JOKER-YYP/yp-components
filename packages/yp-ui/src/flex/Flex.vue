<template>
  <component :is="resolved.tag" :class="classes" :style="inlineStyle">
    <slot />
  </component>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  flexClassName,
  flexInlineStyle,
  resolveFlexProps,
  type FlexBaseProps,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpFlex',
  props: {
    vertical: Boolean,
    orientation: String,
    wrap: [Boolean, String],
    justify: String,
    align: String,
    gap: [String, Number, Array],
    size: [String, Number, Array],
    inline: Boolean,
    reverse: Boolean,
    flex: [String, Number],
    component: String,
    tag: String,
  },
  computed: {
    resolved(): ReturnType<typeof resolveFlexProps> {
      return resolveFlexProps(this.$props as FlexBaseProps)
    },
    classes(): string {
      return flexClassName(this.$props as FlexBaseProps)
    },
    inlineStyle(): Record<string, string> {
      return flexInlineStyle(this.$props as FlexBaseProps)
    },
  },
})
</script>
