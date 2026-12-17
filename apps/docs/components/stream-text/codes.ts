import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { ref } from 'vue'

const text =
  'YpStreamText 按固定间隔逐字展示内容，适合 AI 回复、引导语等场景。'
const streamRef = ref<{ restart: () => void } | null>(null)

function replay() {
  streamRef.value?.restart()
}
</script>

<template>
  <div class="demo-col">
    <p class="demo-stream-text">
      <YpStreamText ref="streamRef" :content="text" :speed="40" />
    </p>
    <YpButton size="sm" @click="replay">重新播放</YpButton>
  </div>
</template>

<style scoped>
.demo-stream-text {
  max-width: 420px;
  margin: 0 0 12px;
  line-height: 1.65;
}
</style>`,

  vue2: `<script>
import { StreamText, Button } from 'yp-ui'

export default {
  components: { StreamText, Button },
  data() {
    return {
      text: 'YpStreamText 按固定间隔逐字展示内容，适合 AI 回复、引导语等场景。',
    }
  },
  methods: {
    replay() {
      this.$refs.streamRef && this.$refs.streamRef.restart()
    },
  },
}
</script>

<template>
  <div class="demo-col">
    <p class="demo-stream-text">
      <yp-stream-text ref="streamRef" :content="text" :speed="40" />
    </p>
    <yp-button size="sm" @click="replay">重新播放</yp-button>
  </div>
</template>

<style scoped>
.demo-stream-text {
  max-width: 420px;
  margin: 0 0 12px;
  line-height: 1.65;
}
</style>`,

  react: `import { useRef } from 'react'
import { StreamText, Button } from 'yp-react'

export function Demo() {
  const streamRef = useRef<{ restart: () => void } | null>(null)
  const text =
    'YpStreamText 按固定间隔逐字展示内容，适合 AI 回复、引导语等场景。'

  return (
    <div>
      <p style={{ maxWidth: 420, margin: '0 0 12px', lineHeight: 1.65 }}>
        <StreamText ref={streamRef} content={text} speed={40} />
      </p>
      <Button size="sm" onClick={() => streamRef.current?.restart()}>
        重新播放
      </Button>
    </div>
  )
}`,
}

export const appendCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { computed, ref } from 'vue'

const chunks = [
  '正在连接模型…',
  '正在连接模型…已收到首包。',
  '正在连接模型…已收到首包。分析结果如下：',
  '正在连接模型…已收到首包。分析结果如下：近 7 日短视频完播率略升，建议继续观察。',
]
const step = ref(0)
const text = computed(() => chunks[Math.min(step.value, chunks.length - 1)] ?? '')
const done = computed(() => step.value >= chunks.length - 1)

function tick() {
  if (done.value) return
  step.value += 1
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-stream-box">
      <YpStreamText :content="text" block :speed="25" :chunk="2" />
    </div>
    <YpButton size="sm" variant="primary" :disabled="done" @click="tick">
      模拟 SSE 追加
    </YpButton>
  </div>
</template>

<style scoped>
.demo-stream-box {
  max-width: 480px;
  min-height: 4.5em;
  margin-bottom: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--yp-color-border, #e7e7e7);
  background: var(--yp-color-fill-secondary, #fafafa);
  line-height: 1.65;
}
</style>`,

  vue2: `<script>
import { StreamText, Button } from 'yp-ui'

const chunks = [
  '正在连接模型…',
  '正在连接模型…已收到首包。',
  '正在连接模型…已收到首包。分析结果如下：',
  '正在连接模型…已收到首包。分析结果如下：近 7 日短视频完播率略升，建议继续观察。',
]

export default {
  components: { StreamText, Button },
  data() {
    return { step: 0 }
  },
  computed: {
    text() {
      return chunks[Math.min(this.step, chunks.length - 1)] || ''
    },
    done() {
      return this.step >= chunks.length - 1
    },
  },
  methods: {
    tick() {
      if (this.done) return
      this.step += 1
    },
  },
}
</script>

<template>
  <div class="demo-col">
    <div class="demo-stream-box">
      <yp-stream-text :content="text" block :speed="25" :chunk="2" />
    </div>
    <yp-button size="sm" variant="primary" :disabled="done" @click="tick">
      模拟 SSE 追加
    </yp-button>
  </div>
</template>

<style scoped>
.demo-stream-box {
  max-width: 480px;
  min-height: 4.5em;
  margin-bottom: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--yp-color-border, #e7e7e7);
  background: var(--yp-color-fill-secondary, #fafafa);
  line-height: 1.65;
}
</style>`,

  react: `import { useMemo, useState } from 'react'
import { StreamText, Button } from 'yp-react'

const chunks = [
  '正在连接模型…',
  '正在连接模型…已收到首包。',
  '正在连接模型…已收到首包。分析结果如下：',
  '正在连接模型…已收到首包。分析结果如下：近 7 日短视频完播率略升，建议继续观察。',
]

export function Demo() {
  const [step, setStep] = useState(0)
  const text = useMemo(
    () => chunks[Math.min(step, chunks.length - 1)] ?? '',
    [step],
  )
  const done = step >= chunks.length - 1

  return (
    <div>
      <div
        style={{
          maxWidth: 480,
          minHeight: '4.5em',
          marginBottom: 12,
          padding: '12px 14px',
          borderRadius: 10,
          border: '1px solid #e7e7e7',
          background: '#fafafa',
          lineHeight: 1.65,
        }}
      >
        <StreamText content={text} block speed={25} chunk={2} />
      </div>
      <Button
        size="sm"
        variant="primary"
        disabled={done}
        onClick={() => !done && setStep((s) => s + 1)}
      >
        模拟 SSE 追加
      </Button>
    </div>
  )
}`,
}

export const controlCodes: DemoCodes = {
  vue3: `<script setup lang="ts">
import { ref } from 'vue'

const text = '支持 start / pause / resume / skip，便于对接真实流式接口。'
const streamRef = ref<{
  start: () => void
  pause: () => void
  resume: () => void
  skip: () => void
} | null>(null)
</script>

<template>
  <div class="demo-col">
    <p class="demo-stream-text">
      <YpStreamText
        ref="streamRef"
        :content="text"
        :active="false"
        :speed="35"
      />
    </p>
    <div class="demo-row">
      <YpButton size="sm" @click="streamRef?.start()">开始</YpButton>
      <YpButton size="sm" @click="streamRef?.pause()">暂停</YpButton>
      <YpButton size="sm" @click="streamRef?.resume()">继续</YpButton>
      <YpButton size="sm" @click="streamRef?.skip()">跳过</YpButton>
    </div>
  </div>
</template>

<style scoped>
.demo-stream-text {
  max-width: 400px;
  min-height: 1.65em;
  margin: 0 0 12px;
  line-height: 1.65;
}
</style>`,

  vue2: `<script>
import { StreamText, Button } from 'yp-ui'

export default {
  components: { StreamText, Button },
  data() {
    return {
      text: '支持 start / pause / resume / skip，便于对接真实流式接口。',
    }
  },
  methods: {
    onStart() {
      this.$refs.streamRef && this.$refs.streamRef.start()
    },
    onPause() {
      this.$refs.streamRef && this.$refs.streamRef.pause()
    },
    onResume() {
      this.$refs.streamRef && this.$refs.streamRef.resume()
    },
    onSkip() {
      this.$refs.streamRef && this.$refs.streamRef.skip()
    },
  },
}
</script>

<template>
  <div class="demo-col">
    <p class="demo-stream-text">
      <yp-stream-text
        ref="streamRef"
        :content="text"
        :active="false"
        :speed="35"
      />
    </p>
    <div class="demo-row">
      <yp-button size="sm" @click="onStart">开始</yp-button>
      <yp-button size="sm" @click="onPause">暂停</yp-button>
      <yp-button size="sm" @click="onResume">继续</yp-button>
      <yp-button size="sm" @click="onSkip">跳过</yp-button>
    </div>
  </div>
</template>

<style scoped>
.demo-stream-text {
  max-width: 400px;
  min-height: 1.65em;
  margin: 0 0 12px;
  line-height: 1.65;
}
</style>`,

  react: `import { useRef } from 'react'
import { StreamText, Button } from 'yp-react'

type StreamExpose = {
  start: () => void
  pause: () => void
  resume: () => void
  skip: () => void
}

export function Demo() {
  const streamRef = useRef<StreamExpose | null>(null)
  const text = '支持 start / pause / resume / skip，便于对接真实流式接口。'

  return (
    <div>
      <p style={{ maxWidth: 400, minHeight: '1.65em', margin: '0 0 12px', lineHeight: 1.65 }}>
        <StreamText ref={streamRef} content={text} active={false} speed={35} />
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Button size="sm" onClick={() => streamRef.current?.start()}>开始</Button>
        <Button size="sm" onClick={() => streamRef.current?.pause()}>暂停</Button>
        <Button size="sm" onClick={() => streamRef.current?.resume()}>继续</Button>
        <Button size="sm" onClick={() => streamRef.current?.skip()}>跳过</Button>
      </div>
    </div>
  )
}`,
}
