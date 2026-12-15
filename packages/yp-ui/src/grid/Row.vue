<template>
  <component :is="tag || 'div'" :class="classes" :style="inlineStyle">
    <slot />
  </component>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  createDefaultGridScreens,
  resolveGutterPair,
  rowClassName,
  rowInlineStyle,
  subscribeGridScreens,
  type GridScreens,
  type RowBaseProps,
} from 'yp-shared'
import { YC_ROW_GUTTER_KEY } from '../constants'

export default Vue.extend({
  name: 'YpRow',
  props: {
    gutter: [Number, String, Array, Object],
    justify: String,
    align: String,
    wrap: { type: Boolean, default: true },
    tag: String,
  },
  data() {
    return {
      screens: createDefaultGridScreens() as GridScreens,
      stopScreens: null as null | (() => void),
    }
  },
  computed: {
    classes(): string {
      return rowClassName(this.$props as RowBaseProps)
    },
    inlineStyle(): Record<string, string> {
      return rowInlineStyle(this.$props as RowBaseProps, this.screens)
    },
    gutterX(): number {
      return resolveGutterPair(this.gutter as RowBaseProps['gutter'], this.screens)[0]
    },
  },
  provide() {
    return { [YC_ROW_GUTTER_KEY]: () => this.gutterX }
  },
  mounted() {
    this.stopScreens = subscribeGridScreens((next) => {
      this.screens = next
    })
  },
  beforeDestroy() {
    this.stopScreens?.()
  },
})
</script>
