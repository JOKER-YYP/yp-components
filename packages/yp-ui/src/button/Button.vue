<template>
  <component
    :is="resolved.tag"
    :class="classes"
    :style="inlineStyle"
    :type="resolved.tag === 'button' ? resolved.nativeType : undefined"
    :disabled="resolved.tag === 'button' ? disabled || loading : undefined"
    :href="resolved.tag === 'a' ? resolved.href : undefined"
    :target="resolved.tag === 'a' ? resolved.target : undefined"
    :autofocus="resolved.autofocus || undefined"
    :tabindex="tabIndex"
    role="button"
    @click="onClick"
    @keydown.enter="onActivate"
    @keydown.space.prevent="onActivate"
  >
    <span v-if="loading" class="yp-btn__loading">
      <slot name="loading" />
    </span>
    <span v-if="$slots.icon && !loading" class="yp-btn__icon">
      <slot name="icon" />
    </span>
    <span v-if="$slots.default" class="yp-btn__content">
      <slot />
    </span>
    <span v-if="$slots.suffix" class="yp-btn__suffix">
      <slot name="suffix" />
    </span>
  </component>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  buttonClassName,
  buttonInlineStyle,
  mergeButtonWithGroup,
  resolveButtonProps,
  type ButtonBaseProps,
  type ButtonGroupContextValue,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpButton',
  props: {
    theme: String,
    type: String,
    variant: String,
    color: String,
    danger: Boolean,
    shape: String,
    round: Boolean,
    circle: Boolean,
    size: { type: String, default: 'md' },
    disabled: Boolean,
    loading: Boolean,
    block: Boolean,
    ghost: Boolean,
    plain: Boolean,
    text: Boolean,
    link: Boolean,
    dashed: Boolean,
    bg: Boolean,
    secondary: Boolean,
    quaternary: Boolean,
    strong: Boolean,
    bordered: { type: Boolean, default: true },
    iconPlacement: { type: String, default: 'left' },
    autoInsertSpace: Boolean,
    focusable: { type: Boolean, default: true },
    keyboard: { type: Boolean, default: true },
    autofocus: Boolean,
    tag: String,
    href: String,
    target: String,
    nativeType: { type: String, default: 'button' },
  },
  inject: {
    ycButtonGroup: { default: null },
  },
  computed: {
    groupCtx(): ButtonGroupContextValue | null {
      const group = this.ycButtonGroup as (Vue & { groupContext?: ButtonGroupContextValue }) | null
      return group?.groupContext ?? null
    },
    mergedProps(): ButtonBaseProps {
      return mergeButtonWithGroup(this.$props as ButtonBaseProps, this.groupCtx)
    },
    resolved(): ReturnType<typeof resolveButtonProps> {
      return resolveButtonProps(this.mergedProps)
    },
    classes(): string {
      return buttonClassName(this.mergedProps)
    },
    inlineStyle(): Record<string, string> | undefined {
      return buttonInlineStyle(this.color)
    },
    tabIndex(): number {
      if (!this.resolved.focusable || this.disabled || this.loading) return -1
      return 0
    },
  },
  methods: {
    onClick(event: MouseEvent) {
      if (this.disabled || this.loading) {
        event.preventDefault()
        return
      }
      this.$emit('click', event)
    },
    onActivate(event: KeyboardEvent) {
      if (!this.resolved.keyboard) return
      if (this.disabled || this.loading) return
      if (this.resolved.tag === 'button') return
      ;(event.currentTarget as HTMLElement).click()
    },
  },
})
</script>
