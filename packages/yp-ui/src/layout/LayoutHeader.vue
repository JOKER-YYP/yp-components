<template>
  <header :class="classes" :style="inlineStyle"><slot /></header>
</template>
<script lang="ts">
import Vue from 'vue'
import {
  layoutHeaderClassName,
  layoutHeaderInlineStyle,
  type LayoutHeaderBaseProps,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpLayoutHeader',
  props: {
    height: [Number, String],
    bordered: Boolean,
    inverted: Boolean,
    position: { type: String, default: 'static' },
  },
  computed: {
    classes(): string {
      return layoutHeaderClassName(this.$props as LayoutHeaderBaseProps)
    },
    inlineStyle(): Record<string, string> {
      return layoutHeaderInlineStyle(this.$props as LayoutHeaderBaseProps)
    },
  },
})
</script>
