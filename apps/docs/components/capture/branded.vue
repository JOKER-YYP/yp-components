<script setup lang="ts">
import { ref } from 'vue'
import type { CaptureItemKey } from 'yp-shared'

const selected = ref<CaptureItemKey[]>(['1', '2', '3'])
const cap = ref<{ download: () => Promise<unknown> } | null>(null)

const messages = [
  { id: '1', role: 'user' as const, text: '帮我总结一下南京两日游怎么安排？' },
  {
    id: '2',
    role: 'ai' as const,
    text: '可以按「老城文化 + 夜景」来排：D1 夫子庙→老门东→梧桐大道日落；D2 中山陵→博物院，避开高峰。',
  },
  { id: '3', role: 'user' as const, text: '夫子庙人会不会很多？' },
  {
    id: '4',
    role: 'ai' as const,
    text: '白天偏挤，建议傍晚去，或者改走梧桐大道 / 总统府周边拍照。',
  },
]

async function exportShare() {
  await cap.value?.download()
}
</script>

<template>
  <div class="brand-demo">
    <div class="brand-demo__bar" data-yp-capture-ignore>
      <span>导出时会自动带上 header / footer（广告与二维码区）</span>
      <button type="button" class="brand-demo__btn" @click="exportShare">
        导出分享图
      </button>
    </div>

    <YpCapture
      ref="cap"
      mode="pick"
      v-model:selected-keys="selected"
      :scale="2"
      background-color="#f4f6f8"
      :item-gap="12"
      filename="ai-share.png"
    >
      <template #header>
        <div class="share-header">
          <div class="share-header__brand">YP Assistant</div>
          <div class="share-header__sub">AI 对话分享 · 来自组件库演示</div>
        </div>
      </template>

      <div class="share-chat">
        <div
          v-for="msg in messages"
          :key="msg.id"
          class="share-row"
          :class="`share-row--${msg.role}`"
          data-yp-capture-item
          :data-yp-capture-key="msg.id"
        >
          <div class="share-bubble">{{ msg.text }}</div>
        </div>
      </div>

      <template #footer>
        <div class="share-footer">
          <div class="share-footer__text">
            <strong>扫码体验 YP AI</strong>
            <span>长图由 Capture 组件一键生成</span>
          </div>
          <div class="share-footer__qr" aria-hidden="true">
            <span>QR</span>
          </div>
        </div>
      </template>
    </YpCapture>
  </div>
</template>

<style scoped>
.brand-demo__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
.brand-demo__btn {
  height: 32px;
  padding: 0 14px;
  border: 0;
  border-radius: 6px;
  background: var(--yp-color-primary, #1677ff);
  color: #fff;
  font-size: 13px;
  cursor: pointer;
}
.share-header {
  padding: 18px 16px 14px;
  background: linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 100%);
  color: #fff;
}
.share-header__brand {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.share-header__sub {
  margin-top: 4px;
  font-size: 12px;
  opacity: 0.9;
}
.share-chat {
  max-width: 420px;
  margin: 0 auto;
  padding: 14px 12px;
  box-sizing: border-box;
}
.share-row {
  display: flex;
  padding: 6px 10px 6px 34px;
  margin: 0 -4px;
  border-radius: 8px;
  box-sizing: border-box;
}
.share-row--user {
  justify-content: flex-end;
}
.share-row--ai {
  justify-content: flex-start;
}
.share-bubble {
  max-width: 88%;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.55;
  word-break: break-word;
}
.share-row--user .share-bubble {
  background: #1677ff;
  color: #fff;
  border-bottom-right-radius: 4px;
}
.share-row--ai .share-bubble {
  background: #fff;
  color: #1f2329;
  border-bottom-left-radius: 4px;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04);
}
.share-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  background: #111827;
  color: #fff;
}
.share-footer__text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  opacity: 0.92;
}
.share-footer__text strong {
  font-size: 14px;
}
.share-footer__qr {
  flex: 0 0 64px;
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: #fff;
  color: #111827;
  font-size: 12px;
  font-weight: 700;
}
</style>
