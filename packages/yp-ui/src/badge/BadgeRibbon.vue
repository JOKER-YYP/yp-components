<template>
  <div :class="classes" :style="inlineStyle">
    <slot />
    <div class="yp-badge-ribbon__wrapper">
      <span class="yp-badge-ribbon__text"><slot name="text">{{ text }}</slot></span>
      <span class="yp-badge-ribbon__corner" />
    </div>
  </div>
</template>
<script lang="ts">
import Vue from 'vue'
import { badgeRibbonClassName, badgeRibbonStyle } from 'yp-shared'

export default Vue.extend({
  name: 'YpBadgeRibbon',
  props: {
    text: String,
    color: String,
    placement: { type: String, default: 'end' },
  },
  computed: {
    classes(): string {
      return badgeRibbonClassName(this.$props as never)
    },
    inlineStyle(): Record<string, string> | undefined {
      return badgeRibbonStyle(this.color)
    },
  },
})
</script>
