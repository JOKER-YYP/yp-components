import type { DemoCodes } from '../button/codes'

export const basicCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'
import { Capture } from 'yp-plus'

const cap = ref()

async function exportImage() {
  await cap.value?.download()
}
</script>

<template>
  <div>
    <button @click="exportImage">导出长图</button>
    <YpCapture ref="cap" :scale="2" background-color="#fff" filename="poster.png">
      <div class="poster">任意长内容...</div>
    </YpCapture>
  </div>
</template>`,
  vue2: `<script>
import { Capture } from 'yp-ui'
export default {
  components: { Capture },
  methods: {
    async exportImage() {
      await this.$refs.cap.download()
    },
  },
}
</script>

<template>
  <div>
    <button @click="exportImage">导出长图</button>
    <yp-capture ref="cap" :scale="2" background-color="#fff">
      <div class="poster">任意长内容...</div>
    </yp-capture>
  </div>
</template>`,
  react: `// React 版可后续对齐；当前优先 Vue Capture
export function Demo() {
  return <pre>YpCapture</pre>
}`,
}

export const actionCodes: DemoCodes = {
  vue3: `<template>
  <YpCapture show-action action-text="导出长图" :scale="2">
    <div class="card">内置按钮会自动忽略导出</div>
  </YpCapture>
</template>`,
  vue2: `<template>
  <yp-capture show-action action-text="导出长图" :scale="2">
    <div class="card">内置按钮会自动忽略导出</div>
  </yp-capture>
</template>`,
  react: '',
}

export const brandedCodes: DemoCodes = {
  vue3: `<template>
  <YpCapture mode="pick" v-model:selected-keys="selected" background-color="#f4f6f8">
    <template #header>
      <div class="share-header">YP Assistant · AI 对话分享</div>
    </template>

    <div
      v-for="msg in messages"
      :key="msg.id"
      data-yp-capture-item
      :data-yp-capture-key="msg.id"
    >
      {{ msg.text }}
    </div>

    <template #footer>
      <div class="share-footer">
        <span>扫码体验</span>
        <div class="qr">QR</div>
      </div>
    </template>
  </YpCapture>
</template>`,
  vue2: `<template>
  <yp-capture mode="pick" :selected-keys="selected">
    <template #header>
      <div class="share-header">品牌头</div>
    </template>
    <!-- 消息列表 -->
    <template #footer>
      <div class="share-footer">二维码尾</div>
    </template>
  </yp-capture>
</template>`,
  react: '',
}

export const pickCodes: DemoCodes = {
  vue3: `<script setup>
import { ref } from 'vue'

const selected = ref([])
const cap = ref()
</script>

<template>
  <YpCapture
    ref="cap"
    mode="pick"
    v-model:selected-keys="selected"
    background-color="#ededed"
    :item-gap="10"
    filename="chat-selected.png"
  >
    <div
      v-for="msg in messages"
      :key="msg.id"
      data-yp-capture-item
      :data-yp-capture-key="msg.id"
      class="chat-row"
    >
      <div class="avatar" />
      <div class="bubble">{{ msg.text }}</div>
    </div>
  </YpCapture>
  <button :disabled="!selected.length" @click="cap.download()">
    导出所选（{{ selected.length }}）
  </button>
</template>`,
  vue2: `<template>
  <yp-capture
    ref="cap"
    mode="pick"
    :selected-keys="selected"
    background-color="#ededed"
    @update:selectedKeys="selected = $event"
  >
    <div
      v-for="msg in messages"
      :key="msg.id"
      data-yp-capture-item
      :data-yp-capture-key="msg.id"
    >
      {{ msg.text }}
    </div>
  </yp-capture>
</template>`,
  react: '',
}
