<template>
  <div :class="classes" role="group">
    <slot />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  buttonGroupClassName,
  resolveButtonGroupContext,
  type ButtonGroupBaseProps,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpButtonGroup',
  props: {
    size: String,
    type: String,
    theme: String,
    direction: String,
    vertical: Boolean,
  },
  provide() {
    return { ycButtonGroup: this }
  },
  computed: {
    classes(): string {
      return buttonGroupClassName(this.$props as ButtonGroupBaseProps)
    },
    groupContext() {
      return resolveButtonGroupContext(this.$props as ButtonGroupBaseProps)
    },
  },
})
</script>
