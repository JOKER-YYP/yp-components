<script setup lang="ts">
import { ref } from 'vue'
import type { CaptureItemKey } from 'yp-shared'

interface ChatMsg {
  id: string
  text: string
  time?: string
}

const selected = ref<CaptureItemKey[]>([])
const cap = ref<{
  download: () => Promise<unknown>
  selectAll: () => void
  clearSelection: () => void
} | null>(null)

const messages: ChatMsg[] = [
  { id: '1', text: '热门景点' },
  { id: '2', text: '夫子庙千万别去' },
  { id: '3', text: '晚上梧桐大道拍照比较好' },
  { id: '4', text: '玄武湖也还行' },
  { id: '5', text: '六朝博物馆也还行，就是太小了' },
  { id: '6', text: '南京博物院人有点多' },
  { id: '7', text: '中山陵建议走小路' },
  { id: '8', text: '下午12:22', time: 'divider' },
  { id: '9', text: '老门东现在全是店' },
  { id: '10', text: '可以去看看总统府' },
  { id: '11', text: '雨花台人相对少一点' },
]

async function exportSelected() {
  await cap.value?.download()
}
</script>

<template>
  <div class="chat-demo">
    <div class="chat-demo__toolbar" data-yp-capture-ignore>
      <span class="chat-demo__hint">
        已选 {{ selected.length }} 条 · 点击消息多选后拼接长图
      </span>
      <div class="chat-demo__ops">
        <button type="button" class="chat-demo__btn" @click="cap?.selectAll()">
          全选
        </button>
        <button type="button" class="chat-demo__btn" @click="cap?.clearSelection()">
          清空
        </button>
        <button
          type="button"
          class="chat-demo__btn chat-demo__btn--primary"
          :disabled="selected.length < 1"
          @click="exportSelected"
        >
          导出所选
        </button>
      </div>
    </div>

    <YpCapture
      ref="cap"
      mode="pick"
      v-model:selected-keys="selected"
      :scale="2"
      background-color="#ededed"
      :item-gap="10"
      filename="chat-selected.png"
      action-text="导出所选"
    >
      <div class="chat">
        <template v-for="msg in messages" :key="msg.id">
          <div v-if="msg.time === 'divider'" class="chat__time">
            {{ msg.text }}
          </div>
          <div
            v-else
            class="chat__row"
            data-yp-capture-item
            :data-yp-capture-key="msg.id"
          >
            <div class="chat__avatar" aria-hidden="true" />
            <div class="chat__bubble">{{ msg.text }}</div>
          </div>
        </template>
      </div>
    </YpCapture>
  </div>
</template>

<style scoped>
.chat-demo__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}
.chat-demo__hint {
  font-size: 13px;
  color: var(--yp-color-text-secondary, #5c6778);
}
.chat-demo__ops {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.chat-demo__btn {
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--yp-color-border, #d9d9d9);
  border-radius: 6px;
  background: #fff;
  font-size: 13px;
  cursor: pointer;
}
.chat-demo__btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.chat-demo__btn--primary {
  border-color: var(--yp-color-primary, #1677ff);
  background: var(--yp-color-primary, #1677ff);
  color: #fff;
}
.chat {
  max-width: 420px;
  margin: 0 auto;
  padding: 16px 12px 20px;
  background: #ededed;
  border-radius: 8px;
  box-sizing: border-box;
}
.chat__time {
  margin: 10px 0;
  text-align: center;
  font-size: 12px;
  color: #999;
}
.chat__row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 8px 12px 8px 36px;
  margin: 0 -4px;
  border-radius: 8px;
  box-sizing: border-box;
}
.chat__avatar {
  flex: 0 0 36px;
  width: 36px;
  height: 36px;
  border-radius: 6px;
  background:
    linear-gradient(145deg, #9aa4b2 0%, #6b7280 55%, #4b5563 100%);
}
.chat__bubble {
  max-width: calc(100% - 46px);
  padding: 10px 12px;
  border-radius: 6px;
  background: #fff;
  color: #1f2329;
  font-size: 14px;
  line-height: 1.5;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04);
  word-break: break-word;
}
</style>
