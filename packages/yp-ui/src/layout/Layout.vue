<template>
  <section :class="classes"><slot /></section>
</template>
<script lang="ts">
import Vue from 'vue'
import { layoutClassName, resolveLayoutHasSider, type LayoutBaseProps } from 'yp-shared'
import { flattenVNodes, vnodeComponentName } from '../utils/slots'

export default Vue.extend({
  name: 'YpLayout',
  props: {
    direction: String,
    hasSider: Boolean,
    position: { type: String, default: 'static' },
    siderPlacement: { type: String, default: 'left' },
    embedded: Boolean,
  },
  computed: {
    detectedSider(): boolean {
      return flattenVNodes(this.$slots.default).some((v) => {
        const name = vnodeComponentName(v)
        return name === 'YpLayoutSider' || name === 'YpLayoutAside'
      })
    },
    resolvedHasSider(): boolean {
      return resolveLayoutHasSider(this.$props as LayoutBaseProps, this.detectedSider)
    },
    classes(): string {
      return layoutClassName({
        ...(this.$props as LayoutBaseProps),
        hasSider: this.resolvedHasSider,
      })
    },
  },
})
</script>
