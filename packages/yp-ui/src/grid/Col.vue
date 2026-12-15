<template>
  <component :is="tag || 'div'" :class="classes" :style="inlineStyle">
    <slot />
  </component>
</template>

<script lang="ts">
import Vue from 'vue'
import { colClassName, colInlineStyle, type ColBaseProps } from 'yp-shared'
import { YC_ROW_GUTTER_KEY } from '../constants'

export default Vue.extend({
  name: 'YpCol',
  props: {
    span: Number,
    offset: Number,
    push: Number,
    pull: Number,
    order: Number,
    flex: [String, Number],
    xs: [Number, Object],
    sm: [Number, Object],
    md: [Number, Object],
    lg: [Number, Object],
    xl: [Number, Object],
    xxl: [Number, Object],
    tag: String,
  },
  inject: {
    gutterXProvider: { from: YC_ROW_GUTTER_KEY, default: () => () => 0 },
  },
  computed: {
    gutterX(): number {
      return typeof this.gutterXProvider === 'function' ? this.gutterXProvider() : 0
    },
    classes(): string {
      return colClassName(this.$props as ColBaseProps)
    },
    inlineStyle(): Record<string, string | number | undefined> {
      return colInlineStyle(this.$props as ColBaseProps, this.gutterX)
    },
  },
})
</script>
