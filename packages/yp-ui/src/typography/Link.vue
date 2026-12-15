<template>
  <a :class="classes" :href="disabled ? undefined : href" :target="target" @click="onClick">
    <slot>{{ content }}</slot>
  </a>
</template>
<script lang="ts">
import Vue from 'vue'
import { linkClassName } from 'yp-shared'

export default Vue.extend({
  name: 'YpLink',
  props: {
    href: String,
    target: String,
    type: String,
    theme: String,
    disabled: Boolean,
    underline: Boolean,
    hoverable: Boolean,
    content: String,
  },
  computed: {
    classes(): string {
      return linkClassName(this.$props as never)
    },
  },
  methods: {
    onClick(event: MouseEvent) {
      if (this.disabled) event.preventDefault()
      else this.$emit('click', event)
    },
  },
})
</script>
