<template>
  <span v-show="false" />
</template>
<script lang="ts">
import Vue from 'vue'
export default Vue.extend({
  name: 'YpOption',
  props: {
    value: [String, Number],
    label: String,
    disabled: Boolean,
  },
})
</script>