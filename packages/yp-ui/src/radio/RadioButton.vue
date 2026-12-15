<template>
  <Radio v-bind="$attrs" :button="true">
    <slot />
  </Radio>
</template>

<script lang="ts">
import Vue from 'vue'
import Radio from './Radio.vue'

export default Vue.extend({
  name: 'YpRadioButton',
  components: { Radio },
  inheritAttrs: false,
})
</script>
