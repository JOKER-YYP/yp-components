<template>
  <component
    :is="tagName"
    :class="classes"
    :style="inlineStyle"
    :href="href || undefined"
    :target="target"
    :title="nativeTitle"
    @click="onClick"
  >
    <span v-if="$slots.icon" class="yp-tag__icon"><slot name="icon" /></span>
    <span class="yp-tag__text"><slot>{{ content }}</slot></span>
    <button
      v-if="closable"
      type="button"
      class="yp-tag__close"
      :disabled="disabled"
      aria-label="Close"
      @click.stop="onClose"
    >
      <slot name="closeIcon">×</slot>
    </button>
  </component>
</template>
<script lang="ts">
import Vue from 'vue'
import { resolveTagTitle, tagClassName, tagInlineStyle } from 'yp-shared'

export default Vue.extend({
  name: 'YpTag',
  props: {
    theme: String,
    type: String,
    variant: String,
    effect: String,
    size: String,
    closable: Boolean,
    disabled: Boolean,
    round: Boolean,
    shape: String,
    bordered: { type: Boolean, default: undefined },
    hit: Boolean,
    strong: Boolean,
    checkable: Boolean,
    checked: Boolean,
    defaultChecked: Boolean,
    color: [String, Object],
    maxWidth: [Number, String],
    content: String,
    title: [String, Boolean],
    href: String,
    target: String,
  },
  data() {
    return {
      innerChecked: this.checked != null ? this.checked : this.defaultChecked,
    }
  },
  computed: {
    mergedChecked(): boolean | undefined {
      if (!this.checkable) return this.checked
      return this.checked != null ? this.checked : this.innerChecked
    },
    classes(): string {
      return tagClassName({ ...this.$props, checked: this.mergedChecked } as never)
    },
    inlineStyle(): Record<string, string> | undefined {
      return tagInlineStyle(this.$props as never)
    },
    tagName(): string {
      return this.href ? 'a' : 'span'
    },
    nativeTitle(): string | undefined {
      return resolveTagTitle(this.$props as never, this.content)
    },
  },
  watch: {
    checked(v: boolean | undefined) {
      if (typeof v === 'boolean') this.innerChecked = v
    },
  },
  methods: {
    onClose(e: MouseEvent) {
      if (this.disabled) return
      this.$emit('close', e)
    },
    onClick(e: MouseEvent) {
      if (this.disabled) return
      this.$emit('click', e)
      if (!this.checkable) return
      const next = !this.mergedChecked
      if (this.checked == null) this.innerChecked = next
      this.$emit('input', next)
      this.$emit('update:checked', next)
      this.$emit('change', next)
    },
  },
})
</script>
