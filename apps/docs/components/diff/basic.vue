<script setup lang="ts">
import { ref } from 'vue'

const mode = ref<'unified' | 'split'>('unified')
const oldValue = `name: yp-ui
version: 0.1.0
features:
  - bubble
  - conversations
`
const newValue = `name: yp-ui
version: 0.2.0
features:
  - bubble
  - conversations
  - context-menu
  - check-card
`
</script>

<template>
  <div class="demo-col">
    <div class="demo-row" style="margin-bottom: 12px">
      <YpButton
        size="sm"
        :variant="mode === 'unified' ? 'base' : 'outline'"
        @click="mode = 'unified'"
      >
        统一
      </YpButton>
      <YpButton
        size="sm"
        :variant="mode === 'split' ? 'base' : 'outline'"
        @click="mode = 'split'"
      >
        并排
      </YpButton>
    </div>
    <YpDiff :old-value="oldValue" :new-value="newValue" :mode="mode" />
  </div>
</template>
