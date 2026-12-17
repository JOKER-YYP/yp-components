<template>
  <div :class="rootClass">
    <template v-if="mode === 'split'">
      <div class="yp-diff__split">
        <div class="yp-diff__pane">
          <div
            v-for="(line, i) in lines"
            :key="`l-${i}`"
            :class="diffLineClassName(line.type === 'add' ? 'equal' : line.type)"
          >
            <span class="yp-diff__no">{{ line.oldNo ?? '' }}</span>
            <span class="yp-diff__code">{{
              line.type === 'add' ? '' : line.oldText ?? ''
            }}</span>
          </div>
        </div>
        <div class="yp-diff__pane">
          <div
            v-for="(line, i) in lines"
            :key="`r-${i}`"
            :class="diffLineClassName(line.type === 'remove' ? 'equal' : line.type)"
          >
            <span class="yp-diff__no">{{ line.newNo ?? '' }}</span>
            <span class="yp-diff__code">{{
              line.type === 'remove' ? '' : line.newText ?? line.oldText ?? ''
            }}</span>
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div
        v-for="(line, i) in lines"
        :key="i"
        :class="diffLineClassName(line.type)"
      >
        <span class="yp-diff__sign">{{
          line.type === 'add' ? '+' : line.type === 'remove' ? '-' : ' '
        }}</span>
        <span class="yp-diff__no">{{ line.oldNo ?? line.newNo ?? '' }}</span>
        <span class="yp-diff__code">{{
          line.newText ?? line.oldText ?? ''
        }}</span>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  computeLineDiff,
  diffClassName,
  diffLineClassName,
  resolveDiffMode,
  resolveDiffText,
} from 'yp-shared'

defineOptions({ name: 'YpDiff' })

const props = withDefaults(
  defineProps<{
    oldValue?: string
    newValue?: string
    mode?: 'unified' | 'split'
  }>(),
  {
    oldValue: '',
    newValue: '',
    mode: 'unified',
  },
)

const mode = computed(() => resolveDiffMode(props))
const lines = computed(() =>
  computeLineDiff(resolveDiffText(props.oldValue), resolveDiffText(props.newValue)),
)
const rootClass = computed(() => diffClassName({ mode: mode.value }))
</script>
