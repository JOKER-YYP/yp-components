<template>
  <div :class="classes" role="group">
    <Checkbox
      v-for="opt in normalizedOptions"
      :key="String(opt.value)"
      :value="opt.value"
      :label="opt.label"
      :disabled="opt.disabled"
      :indeterminate="opt.indeterminate"
    />
    <slot />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import {
  checkboxGroupClassName,
  normalizeCheckboxOptions,
  toggleCheckboxGroupValue,
} from 'yp-shared'
import Checkbox from './Checkbox.vue'

export default Vue.extend({
  name: 'YpCheckboxGroup',
  components: { Checkbox },
  props: {
    value: { type: Array, default: () => [] },
    disabled: Boolean,
    readonly: Boolean,
    name: String,
    size: String,
    min: Number,
    max: Number,
    options: Array,
    direction: String,
    vertical: Boolean,
  },
  computed: {
    normalizedOptions(): Array<{
      value: string | number | boolean
      label?: string
      disabled?: boolean
      indeterminate?: boolean
    }> {
      return normalizeCheckboxOptions(this.options as never)
    },
    classes(): string {
      return checkboxGroupClassName(this.$props as never)
    },
  },
  provide() {
    return {
      ycCheckboxGroup: this,
    }
  },
  methods: {
    toggle(option: string | number | boolean, checked: boolean) {
      if (this.disabled || this.readonly) return
      const current = (this.value as Array<string | number | boolean>) || []
      if (checked && this.max != null && current.length >= this.max) return
      if (!checked && this.min != null && current.length <= this.min) return
      const next = toggleCheckboxGroupValue(current, option, checked)
      this.$emit('input', next)
      this.$emit('change', next, { value: option, checked })
    },
  },
})
</script>
