<template>
  <div :class="wrapClasses" @click="onWrapClick">
    <span
      v-if="!inlinePrompt && hasInactiveContent"
      class="yp-switch-wrap__label yp-switch-wrap__label--inactive"
    >
      <slot name="inactive">
        <slot name="unchecked">{{ resolvedInactiveText }}</slot>
      </slot>
    </span>

    <button
      type="button"
      role="switch"
      :id="id"
      :name="name"
      :class="classes"
      :style="railStyle"
      :aria-checked="isChecked"
      :disabled="nativeDisabled"
      :tabindex="resolvedTabindex"
      @click.stop="onToggle"
    >
      <span v-if="inlinePrompt && hasInnerText" class="yp-switch__inner" aria-hidden="true">
        <span class="yp-switch__inner-on">{{ resolvedActiveText }}</span>
        <span class="yp-switch__inner-off">{{ resolvedInactiveText }}</span>
      </span>
      <span class="yp-switch__handle">
        <slot v-if="isChecked" name="active-action" />
        <slot v-else name="inactive-action" />
      </span>
    </button>

    <span v-if="!inlinePrompt && hasActiveContent" class="yp-switch-wrap__label">
      <slot name="active">
        <slot name="checked">{{ resolvedActiveText }}</slot>
      </slot>
    </span>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  isSwitchChecked,
  resolveSwitchActiveText,
  resolveSwitchActiveValue,
  resolveSwitchInactiveText,
  resolveSwitchInactiveValue,
  resolveSwitchWidth,
  runSwitchBeforeChange,
  switchClassName,
  type SwitchValue,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpSwitch',
  props: {
    // default: undefined —— 避免 Vue 把未传的 Boolean 联合类型铸成 false
    value: { type: [String, Number, Boolean], default: undefined },
    modelValue: { type: [String, Number, Boolean], default: undefined },
    checked: Boolean,
    size: String,
    disabled: Boolean,
    readonly: Boolean,
    loading: Boolean,
    round: { type: Boolean, default: true },
    activeValue: { type: [String, Number, Boolean], default: undefined },
    checkedValue: { type: [String, Number, Boolean], default: undefined },
    trueValue: { type: [String, Number, Boolean], default: undefined },
    inactiveValue: { type: [String, Number, Boolean], default: undefined },
    uncheckedValue: { type: [String, Number, Boolean], default: undefined },
    falseValue: { type: [String, Number, Boolean], default: undefined },
    customValue: { type: Array, default: undefined },
    activeText: String,
    checkedChildren: String,
    inactiveText: String,
    unCheckedChildren: String,
    inlinePrompt: Boolean,
    activeColor: String,
    inactiveColor: String,
    width: [Number, String],
    name: String,
    id: String,
    tabindex: [Number, String],
    beforeChange: Function,
  },
  data() {
    return { pending: false }
  },
  computed: {
    activeVal(): SwitchValue {
      return resolveSwitchActiveValue(this.$props as never)
    },
    inactiveVal(): SwitchValue {
      return resolveSwitchInactiveValue(this.$props as never)
    },
    resolvedActiveText(): string | undefined {
      return resolveSwitchActiveText(this.$props as never)
    },
    resolvedInactiveText(): string | undefined {
      return resolveSwitchInactiveText(this.$props as never)
    },
    boundValue(): SwitchValue | undefined {
      if (this.modelValue !== undefined) return this.modelValue as SwitchValue
      if (this.value !== undefined) return this.value as SwitchValue
      return undefined
    },
    isChecked(): boolean {
      return isSwitchChecked(this.boundValue, this.activeVal, this.checked)
    },
    nativeDisabled(): boolean {
      return !!(this.disabled || this.loading)
    },
    hasActiveContent(): boolean {
      return !!(this.resolvedActiveText || this.$slots.active || this.$slots.checked)
    },
    hasInactiveContent(): boolean {
      return !!(this.resolvedInactiveText || this.$slots.inactive || this.$slots.unchecked)
    },
    hasInnerText(): boolean {
      return !!(this.resolvedActiveText || this.resolvedInactiveText)
    },
    classes(): string {
      return switchClassName({
        ...(this.$props as never),
        checked: this.isChecked,
        loading: this.loading || this.pending,
      })
    },
    wrapClasses(): string {
      return [
        'yp-switch-wrap',
        (this.disabled || this.loading) && 'yp-switch-wrap--disabled',
        this.readonly && 'yp-switch-wrap--readonly',
      ]
        .filter(Boolean)
        .join(' ')
    },
    railStyle(): Record<string, string> {
      const style: Record<string, string> = {}
      const w = resolveSwitchWidth(this.width)
      if (w) style['--yp-switch-width'] = w
      if (this.activeColor) style['--yp-switch-on-color'] = this.activeColor
      if (this.inactiveColor) style['--yp-switch-off-color'] = this.inactiveColor
      return style
    },
    resolvedTabindex(): number {
      if (this.disabled) return -1
      if (this.tabindex !== undefined) return Number(this.tabindex)
      return 0
    },
  },
  methods: {
    async onToggle() {
      if (this.disabled || this.loading || this.readonly || this.pending) return

      if (!this.beforeChange) {
        const next = this.isChecked ? this.inactiveVal : this.activeVal
        this.$emit('input', next)
        this.$emit('update:modelValue', next)
        this.$emit('change', next)
        return
      }

      this.pending = true
      try {
        const ok = await runSwitchBeforeChange(this.beforeChange as never)
        if (!ok) return
        const next = this.isChecked ? this.inactiveVal : this.activeVal
        this.$emit('input', next)
        this.$emit('update:modelValue', next)
        this.$emit('change', next)
      } finally {
        this.pending = false
      }
    },
    onWrapClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null
      if (target && target.closest && target.closest('button.yp-switch')) return
      void this.onToggle()
    },
  },
})
</script>
