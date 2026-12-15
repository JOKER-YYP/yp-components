import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { ref } from 'vue'

const text = 'YpStreamText 按固定间隔逐字展示内容，适合 AI 回复等场景。'
const streamRef = ref()
function replay() {
  streamRef.value?.restart()
}
</script>

<template>
  <YpStreamText ref="streamRef" :content="text" :speed="40" />
  <YpButton size="sm" @click="replay">重新播放</YpButton>
</template>`,
  vue2: '',
  react: '',
}

export const appendCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { computed, ref } from 'vue'

const chunks = ['首包…', '首包…追加片段', '首包…追加片段，完整回复。']
const step = ref(0)
const text = computed(() => chunks[step.value] ?? '')
</script>

<template>
  <YpStreamText :content="text" block :speed="25" :chunk="2" />
  <YpButton @click="step++">模拟 SSE 追加</YpButton>
</template>`,
  vue2: '',
  react: '',
}

export const controlCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { ref } from 'vue'

const text = '支持 start / pause / resume / skip。'
const streamRef = ref()
</script>

<template>
  <YpStreamText ref="streamRef" :content="text" :active="false" />
  <YpButton @click="streamRef?.start()">开始</YpButton>
  <YpButton @click="streamRef?.skip()">跳过</YpButton>
</template>`,
  vue2: '',
  react: '',
}