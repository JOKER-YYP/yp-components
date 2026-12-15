<template>
  <main :class="classes"><slot /></main>
</template>
<script lang="ts">
import Vue from 'vue'
import { layoutContentClassName, type LayoutContentBaseProps } from 'yp-shared'

export default Vue.extend({
  name: 'YpLayoutContent',
  props: {
    position: { type: String, default: 'static' },
    embedded: Boolean,
  },
  computed: {
    classes(): string {
      return layoutContentClassName(this.$props as LayoutContentBaseProps)
    },
  },
})
</script>
