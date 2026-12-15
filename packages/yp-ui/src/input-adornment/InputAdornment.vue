<template>
  <div :class="rootClass">
    <span v-if="hasPrepend" class="yp-input-adornment__prepend">
      <slot name="prepend">
        <slot name="addonBefore">{{ prependText }}</slot>
      </slot>
    </span>
    <div class="yp-input-adornment__main">
      <slot />
    </div>
    <span v-if="hasAppend" class="yp-input-adornment__append">
      <slot name="append">
        <slot name="addonAfter">{{ appendText }}</slot>
      </slot>
    </span>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  inputAdornmentClassName,
  resolveAdornmentAppend,
  resolveAdornmentPrepend,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpInputAdornment',
  props: {
    size: String,
    prepend: [String, Number],
    append: [String, Number],
    addonBefore: [String, Number],
    addonAfter: [String, Number],
    disabled: Boolean,
    status: String,
    borderless: Boolean,
    block: Boolean,
  },
  computed: {
    prependText(): string {
      const v = resolveAdornmentPrepend(this.$props)
      return typeof v === 'string' || typeof v === 'number' ? String(v) : ''
    },
    appendText(): string {
      const v = resolveAdornmentAppend(this.$props)
      return typeof v === 'string' || typeof v === 'number' ? String(v) : ''
    },
    hasPrepend(): boolean {
      return (
        Boolean(this.$slots.prepend || this.$slots.addonBefore) ||
        resolveAdornmentPrepend(this.$props) != null
      )
    },
    hasAppend(): boolean {
      return (
        Boolean(this.$slots.append || this.$slots.addonAfter) ||
        resolveAdornmentAppend(this.$props) != null
      )
    },
    rootClass(): string {
      return inputAdornmentClassName({
        ...this.$props,
        hasPrepend: this.hasPrepend,
        hasAppend: this.hasAppend,
      })
    },
  },
})
</script>
