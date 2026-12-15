<template>
  <aside :class="classes" :style="inlineStyle">
    <div class="yp-layout-sider__children"><slot /></div>
    <div
      v-if="showTrigger && !isZeroWidth"
      class="yp-layout-sider__trigger"
      @click="toggle"
    >
      <slot name="trigger">{{ collapsedInner ? '»' : '«' }}</slot>
    </div>
    <div
      v-else-if="showTrigger && isZeroWidth && collapsedInner"
      class="yp-layout-sider__zero-trigger"
      @click="toggle"
    >
      <slot name="trigger">☰</slot>
    </div>
  </aside>
</template>
<script lang="ts">
import Vue from 'vue'
import {
  siderBreakpointQuery,
  siderClassName,
  siderInlineStyle,
  shouldShowSiderTrigger,
  type LayoutCollapseType,
  type SiderBaseProps,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpLayoutSider',
  props: {
    width: { type: [Number, String], default: 200 },
    collapsed: { type: Boolean, default: undefined },
    collapsedWidth: { type: [Number, String], default: 64 },
    collapsible: Boolean,
    defaultCollapsed: Boolean,
    theme: { type: String, default: 'dark' },
    breakpoint: String,
    reverseArrow: Boolean,
    bordered: Boolean,
    inverted: Boolean,
    showTrigger: [Boolean, String],
    trigger: {},
    collapseMode: { type: String, default: 'width' },
  },
  data() {
    return {
      uncontrolled: this.defaultCollapsed,
      mql: null as MediaQueryList | null,
    }
  },
  computed: {
    collapsedInner(): boolean {
      return this.collapsed != null ? this.collapsed : this.uncontrolled
    },
    showTrigger(): boolean {
      return shouldShowSiderTrigger(this.$props as SiderBaseProps)
    },
    isZeroWidth(): boolean {
      return Number.parseFloat(String(this.collapsedWidth ?? 64)) === 0
    },
    classes(): string {
      return siderClassName(this.$props as SiderBaseProps, this.collapsedInner)
    },
    inlineStyle(): Record<string, string> {
      return siderInlineStyle(this.$props as SiderBaseProps, this.collapsedInner)
    },
  },
  watch: {
    collapsed(v: boolean | undefined) {
      if (v != null) this.uncontrolled = v
    },
  },
  mounted() {
    if (!this.breakpoint || typeof window === 'undefined' || !window.matchMedia) return
    this.mql = window.matchMedia(siderBreakpointQuery(this.breakpoint as never))
    this.onBreakpointChange(this.mql)
    this.mql.addEventListener?.('change', this.onBreakpointChange)
  },
  beforeDestroy() {
    this.mql?.removeEventListener?.('change', this.onBreakpointChange)
  },
  methods: {
    setCollapsed(next: boolean, type: LayoutCollapseType) {
      this.uncontrolled = next
      this.$emit('input', next)
      this.$emit('update:collapsed', next)
      this.$emit('collapse', next, type)
    },
    toggle() {
      this.setCollapsed(!this.collapsedInner, 'clickTrigger')
    },
    onBreakpointChange(e: MediaQueryList | MediaQueryListEvent) {
      const broken = 'matches' in e ? e.matches : false
      this.$emit('breakpoint', broken)
      this.setCollapsed(broken, 'responsive')
    },
  },
})
</script>
