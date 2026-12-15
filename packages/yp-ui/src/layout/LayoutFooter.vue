<template>
  <footer :class="classes" :style="inlineStyle"><slot /></footer>
</template>
<script lang="ts">
import Vue from 'vue'
import {
  layoutFooterClassName,
  layoutFooterInlineStyle,
  type LayoutFooterBaseProps,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpLayoutFooter',
  props: {
    height: [Number, String],
    bordered: Boolean,
    inverted: Boolean,
    position: { type: String, default: 'static' },
  },
  computed: {
    classes(): string {
      return layoutFooterClassName(this.$props as LayoutFooterBaseProps)
    },
    inlineStyle(): Record<string, string> {
      return layoutFooterInlineStyle(this.$props as LayoutFooterBaseProps)
    },
  },
})
</script>
