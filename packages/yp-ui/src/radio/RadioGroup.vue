<template>
  <div :class="classes" :style="groupStyle" role="radiogroup">
    <component
      :is="resolvedOptionType === 'button' ? 'RadioButton' : 'Radio'"
      v-for="opt in normalizedOptions"
      :key="String(opt.value)"
      :value="opt.value"
      :label="opt.label"
      :disabled="opt.disabled"
    />
    <slot />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  normalizeRadioOptions,
  radioGroupClassName,
  resolveRadioGroupOptionType,
  type RadioValue,
} from 'yp-shared'
import Radio from './Radio.vue'
import RadioButton from './RadioButton.vue'

export default Vue.extend({
  name: 'YpRadioGroup',
  components: { Radio, RadioButton },
  props: {
    value: { type: [String, Number, Boolean], default: undefined },
    disabled: Boolean,
    readonly: Boolean,
    name: String,
    size: String,
    optionType: String,
    type: String,
    buttonStyle: { type: String, default: 'outline' },
    fill: String,
    textColor: String,
    options: Array,
    direction: String,
    vertical: Boolean,
    orientation: String,
    block: Boolean,
    allowUncheck: Boolean,
  },
  computed: {
    normalizedOptions(): Array<{
      value: RadioValue
      label?: string
      disabled?: boolean
    }> {
      return normalizeRadioOptions(this.options as never)
    },
    resolvedOptionType(): string {
      return resolveRadioGroupOptionType(this.$props as never)
    },
    classes(): string {
      return radioGroupClassName(this.$props as never)
    },
    groupStyle(): Record<string, string> {
      const style: Record<string, string> = {}
      if (this.fill) style['--yp-radio-button-fill'] = this.fill
      if (this.textColor) style['--yp-radio-button-text'] = this.textColor
      return style
    },
  },
  provide() {
    return { ycRadioGroup: this }
  },
  methods: {
    select(v: RadioValue | undefined) {
      if (this.disabled || this.readonly) return
      this.$emit('input', v)
      this.$emit('change', v)
    },
  },
})
</script>
