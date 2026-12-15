<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import appSource from './ChatAssistantApp.vue?raw'

type Role = 'user' | 'assistant'

interface ChatThread {
  id: string
  title: string
  ago: string
}

interface ChatMessage {
  id: string
  role: Role
  content: string
}

const appName = 'WorkBuddy'

const discoverOptions = [
  { label: '文档写作助手', value: 'doc' },
  { label: '数据分析助手', value: 'data' },
  { label: '代码审查助手', value: 'code' },
]

const navItems = [
  { key: 'assistant', label: '助理', icon: 'assistant' },
  { key: 'skills', label: '专家 · 技能 · 连接器', icon: 'skills' },
  { key: 'schedule', label: '定时任务', icon: 'schedule' },
  { key: 'library', label: '资料库', icon: 'library' },
  { key: 'discover', label: '发现', icon: 'discover' },
] as const

const categories = [
  '创意写作',
  '数据分析',
  '编码',
  '设计灵感',
  'AI 视频',
  '理财',
  'PPT',
  '深度研究',
]

const suggestions = [
  '最近 7 天「短视频」指标大盘 + 切片分析',
  '对比 10 款主流 AI 模型优劣势后给选型建议',
  '原创一个「三国」视角的短视频剧本',
]

const models = [
  { label: 'Hy-4-flash', value: 'hy-4-flash' },
  { label: 'YP-Mock Turbo', value: 'yp-mock-turbo' },
  { label: 'YP-Local', value: 'yp-local' },
]

const groupOptions = [
  { label: 'yunqu-web', value: 'yunqu-web' },
  { label: '个人', value: 'personal' },
]

const permissionOptions = [
  { label: '默认权限', value: 'default' },
  { label: '仅自己可见', value: 'private' },
  { label: '团队共享', value: 'team' },
]

const mockReplies = [
  '这是本地模拟回复。界面参照 WorkBuddy 深色布局，数据未接真实大模型。',
  '你可以切换左侧「最近」会话，或点击「新建任务」进入空白欢迎页。',
  '接入 API 时，在 `sendMessage` 中替换为 `fetch` / SSE 即可。',
  '分类标签与推荐问题会填入输入框，可直接编辑后发送。',
]

const threads = ref<ChatThread[]>([
  { id: '1', title: '分析玄幻小说市场的现状...', ago: '5 天前' },
  { id: '2', title: '仿照 WorkBuddy 搭 UI', ago: '2 天前' },
  { id: '3', title: 'YP 组件库文档站', ago: '1 天前' },
])

const messagesByThread = ref<Record<string, ChatMessage[]>>({
  '1': [
    {
      id: 'm1',
      role: 'assistant',
      content: '你好，我是 YP 演示助手。本页由 yp-plus 组件拼装，样式参照 WorkBuddy。',
    },
    {
      id: 'm2',
      role: 'user',
      content: '能否用现有组件做出类似的深色对话界面？',
    },
    {
      id: 'm3',
      role: 'assistant',
      content: '可以。侧栏导航 + 欢迎态居中输入 + 会话消息区均可交互。',
    },
  ],
  '2': [
    {
      id: 'm4',
      role: 'assistant',
      content: '新建任务后会进入欢迎页；发送第一条消息后自动切到对话视图。',
    },
  ],
  '3': [],
})

const groupExpanded = ref(true)
const activeNav = ref('assistant')
const activeId = ref('3')
const model = ref('hy-4-flash')
const chatGroup = ref<string | null>(null)
const permission = ref('default')
const draft = ref('')
const codeOpen = ref(false)
const thinking = ref(false)
const streamingMsgId = ref<string | null>(null)
const msgWrapRef = ref<HTMLElement | null>(null)

const activeMessages = computed(
  () => messagesByThread.value[activeId.value] ?? [],
)

const isHome = computed(
  () => activeMessages.value.length === 0 && !thinking.value,
)

const sourceCode = appSource

function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

function scrollMessagesToEnd() {
  nextTick(() => {
    const el = msgWrapRef.value
    if (!el) return
    el.scrollTop = el.scrollHeight
  })
}

watch(activeId, () => scrollMessagesToEnd())
watch(
  () => activeMessages.value.length,
  () => scrollMessagesToEnd(),
)

function pickMockReply(userText: string) {
  const i = userText.length % mockReplies.length
  return mockReplies[i]
}

function sendMessage() {
  const text = draft.value.trim()
  if (!text || thinking.value) return
  const tid = activeId.value
  const list = messagesByThread.value[tid] ?? []
  list.push({ id: uid('u'), role: 'user', content: text })
  messagesByThread.value[tid] = [...list]
  draft.value = ''

  const thread = threads.value.find((t) => t.id === tid)
  if (thread && (thread.title.startsWith('新任务') || thread.title.startsWith('新对话'))) {
    thread.title = text.slice(0, 20) + (text.length > 20 ? '...' : '')
    thread.ago = '刚刚'
  }

  thinking.value = true
  window.setTimeout(() => {
    const reply = pickMockReply(text)
    const msgId = uid('a')
    streamingMsgId.value = msgId
    const next = messagesByThread.value[tid] ?? []
    next.push({ id: msgId, role: 'assistant', content: reply })
    messagesByThread.value[tid] = [...next]
    thinking.value = false
    scrollMessagesToEnd()
  }, 720)
}

function onStreamFinish(msgId: string) {
  if (streamingMsgId.value === msgId) streamingMsgId.value = null
}

function onComposerKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    sendMessage()
  }
}

function selectThread(id: string) {
  activeId.value = id
  streamingMsgId.value = null
}

function createThread() {
  const id = uid('t')
  threads.value.unshift({ id, title: '新任务', ago: '刚刚' })
  messagesByThread.value[id] = []
  activeId.value = id
}

function applyPrompt(text: string) {
  draft.value = text
}

function onCategoryClick(label: string) {
  draft.value = `请帮我做与「${label}」相关的任务：`
}
</script>

<template>
  <div class="wb">
    <svg class="wb-sprite" aria-hidden="true" focusable="false">
      <symbol id="wb-assistant" viewBox="0 0 18 18">
        <path
          d="M9 2.5l1.2 2.4 2.7.4-2 1.9.5 2.7L9 8.6 6.6 9.9l.5-2.7-2-1.9 2.7-.4L9 2.5z"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M5 12.5h8M7 14.5h4"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
        />
      </symbol>
      <symbol id="wb-skills" viewBox="0 0 18 18">
        <path
          d="M3 6l6-3 6 3-6 3-6-3zm0 4.5l6 3 6-3M3 14.5l6 3 6-3"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
      </symbol>
      <symbol id="wb-schedule" viewBox="0 0 18 18">
        <circle cx="9" cy="9" r="6.25" fill="none" stroke="currentColor" stroke-width="1.2" />
        <path d="M9 5.5V9l2.5 1.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
      </symbol>
      <symbol id="wb-library" viewBox="0 0 18 18">
        <path
          d="M4 4h3v10H4a1 1 0 01-1-1V5a1 1 0 011-1zm5 0h5v10H9V4z"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
      </symbol>
      <symbol id="wb-discover" viewBox="0 0 18 18">
        <circle cx="8" cy="8" r="4.5" fill="none" stroke="currentColor" stroke-width="1.2" />
        <path d="M11.5 11.5L15 15" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
      </symbol>
      <symbol id="wb-folder" viewBox="0 0 18 18">
        <path
          d="M3 6.5h4l1.2-1.5H15V14H3V6.5z"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
      </symbol>
      <symbol id="wb-bell" viewBox="0 0 18 18">
        <path
          d="M6.5 13.5h5M4.5 6.8a4.5 4.5 0 019 0c0 3.2 1 4.2 1.5 4.7H3c.5-.5 1.5-1.5 1.5-4.7z"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
        />
      </symbol>
      <symbol id="wb-settings" viewBox="0 0 18 18">
        <circle cx="9" cy="9" r="2" fill="none" stroke="currentColor" stroke-width="1.2" />
        <path
          d="M9 2.5v2M9 13.5v2M2.5 9h2M13.5 9h2M4.6 4.6l1.4 1.4M12 12l1.4 1.4M4.6 13.4l1.4-1.4M12 6l1.4-1.4"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
        />
      </symbol>
      <symbol id="wb-plus" viewBox="0 0 18 18">
        <path d="M9 4.5v9M4.5 9h9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      </symbol>
      <symbol id="wb-mic" viewBox="0 0 18 18">
        <rect x="7" y="3.5" width="4" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.2" />
        <path
          d="M5 9a4 4 0 008 0M9 13v2.5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
        />
      </symbol>
      <symbol id="wb-send" viewBox="0 0 18 18">
        <path
          d="M9 13.5V5M9 5l-3 3M9 5l3 3"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </symbol>
      <symbol id="wb-arrow-ne" viewBox="0 0 18 18">
        <path
          d="M6 12l6-6M7.5 6H12v4.5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </symbol>
      <symbol id="wb-chevron" viewBox="0 0 12 12">
        <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
      </symbol>
      <symbol id="wb-logo" viewBox="0 0 22 22">
        <rect x="3" y="4" width="16" height="14" rx="4" fill="currentColor" opacity="0.12" />
        <path
          d="M7 9h6M7 12h4"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="round"
        />
      </symbol>
      <symbol id="wb-code" viewBox="0 0 24 24">
        <path
          d="M9 8L5 12l4 4M15 8l4 4-4 4"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </symbol>
    </svg>

    <aside class="wb-side">
      <div class="wb-side__brand">
        <div class="wb-side__logo">
          <svg class="wb-side__logo-mark" aria-hidden="true"><use href="#wb-logo" /></svg>
          <span class="wb-side__logo-text">{{ appName }}</span>
          <span class="wb-side__version">v0.0.9</span>
        </div>
        <YpDropdown :options="discoverOptions" trigger="click" placement="bottom-start">
          <button type="button" class="wb-side__discover">
            发现应用
            <svg class="wb-i wb-i--xs" aria-hidden="true"><use href="#wb-chevron" /></svg>
          </button>
        </YpDropdown>
      </div>

      <button type="button" class="wb-side__new-task" @click="createThread">
        新建任务
      </button>

      <nav class="wb-side__nav" aria-label="主导航">
        <button
          v-for="item in navItems"
          :key="item.key"
          type="button"
          class="wb-side__nav-item"
          :class="{ 'is-active': activeNav === item.key }"
          @click="activeNav = item.key"
        >
          <svg class="wb-i wb-i--nav" aria-hidden="true"><use :href="`#wb-${item.icon}`" /></svg>
          <span class="wb-side__nav-label">{{ item.label }}</span>
        </button>
      </nav>

      <div class="wb-side__divider" aria-hidden="true" />

      <YpScrollbar class="wb-side__scroll">
        <p class="wb-side__section-title">最近</p>
        <ul class="wb-side__recent" role="list">
          <li v-for="item in threads" :key="item.id">
            <button
              type="button"
              class="wb-side__recent-item"
              :class="{ 'is-active': item.id === activeId }"
              @click="selectThread(item.id)"
            >
              <span class="wb-side__recent-title">{{ item.title }}</span>
              <span class="wb-side__recent-ago">{{ item.ago }}</span>
            </button>
          </li>
        </ul>

        <p class="wb-side__section-title wb-side__section-title--gap">分组</p>
        <div class="wb-side__group">
          <button
            type="button"
            class="wb-side__group-head"
            @click="groupExpanded = !groupExpanded"
          >
            <svg class="wb-i wb-i--sm" aria-hidden="true"><use href="#wb-folder" /></svg>
            <span>yunqu-web</span>
            <svg
              class="wb-i wb-i--xs wb-side__group-toggle"
              :class="{ 'is-folded': !groupExpanded }"
              aria-hidden="true"
            >
              <use href="#wb-chevron" />
            </svg>
          </button>
          <ul v-show="groupExpanded" class="wb-side__group-list" role="list">
            <li>
              <button type="button" class="wb-side__group-item" @click="createThread">
                新建任务
              </button>
            </li>
          </ul>
        </div>
      </YpScrollbar>

      <footer class="wb-side__foot">
        <div class="wb-side__user">
          <YpAvatar :size="28" class="wb-side__avatar">洋</YpAvatar>
          <span class="wb-side__user-name">赵洋</span>
        </div>
        <div class="wb-side__foot-actions">
          <button type="button" class="wb-icon-btn" title="通知" aria-label="通知">
            <svg class="wb-i" aria-hidden="true"><use href="#wb-bell" /></svg>
          </button>
          <button type="button" class="wb-icon-btn" title="设置" aria-label="设置">
            <svg class="wb-i" aria-hidden="true"><use href="#wb-settings" /></svg>
          </button>
        </div>
      </footer>
    </aside>

    <section class="wb-main">
      <div v-if="isHome" class="wb-home">
        <h1 class="wb-home__title">{{ appName }}，我帮你</h1>

        <div class="wb-home__categories">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="wb-chip"
            @click="onCategoryClick(cat)"
          >
            {{ cat }}
          </button>
        </div>

        <div class="wb-composer wb-composer--home">
          <div class="wb-composer__field">
            <YpInput
              v-model="draft"
              type="textarea"
              :rows="3"
              :autosize="{ minRows: 3, maxRows: 6 }"
              class="wb-composer__input"
              variant="borderless"
              placeholder="今天能帮你做什么？@ 添加上下文，/ 使用技能与命令"
              block
              @keydown="onComposerKeydown"
            />
          </div>
          <div class="wb-composer__toolbar">
            <button type="button" class="wb-icon-btn wb-icon-btn--round" aria-label="添加附件">
              <svg class="wb-i" aria-hidden="true"><use href="#wb-plus" /></svg>
            </button>
            <div class="wb-composer__toolbar-right">
              <YpSelect
                v-model="model"
                :options="models"
                size="sm"
                class="wb-composer__model wb-select--toolbar"
                :clearable="false"
              />
              <button type="button" class="wb-icon-btn wb-icon-btn--round" aria-label="语音输入">
                <svg class="wb-i" aria-hidden="true"><use href="#wb-mic" /></svg>
              </button>
              <button
                type="button"
                class="wb-send"
                :class="{ 'is-ready': draft.trim() && !thinking }"
                :disabled="!draft.trim() || thinking"
                aria-label="发送"
                @click="sendMessage"
              >
                <svg class="wb-i wb-i--send" aria-hidden="true"><use href="#wb-send" /></svg>
              </button>
            </div>
          </div>
          <div class="wb-composer__meta">
            <YpSelect
              v-model="chatGroup"
              :options="groupOptions"
              placeholder="选择分组"
              size="sm"
              class="wb-composer__meta-select wb-select--ghost"
              clearable
            />
            <YpSelect
              v-model="permission"
              :options="permissionOptions"
              placeholder="默认权限"
              size="sm"
              class="wb-composer__meta-select wb-select--ghost"
              :clearable="false"
            />
          </div>
        </div>

        <ul class="wb-suggestions" role="list">
          <li v-for="(line, idx) in suggestions" :key="idx">
            <button type="button" class="wb-suggestion" @click="applyPrompt(line)">
              <span>{{ line }}</span>
              <svg class="wb-i wb-i--hint" aria-hidden="true"><use href="#wb-arrow-ne" /></svg>
            </button>
          </li>
        </ul>
      </div>

      <template v-else>
        <div ref="msgWrapRef" class="wb-chat">
          <ul class="wb-chat__list" role="list">
            <li
              v-for="msg in activeMessages"
              :key="msg.id"
              class="wb-chat__row"
              :class="`wb-chat__row--${msg.role}`"
            >
              <YpAvatar
                :size="30"
                class="wb-chat__avatar"
                :class="`wb-chat__avatar--${msg.role}`"
              >
                {{ msg.role === 'user' ? '我' : 'AI' }}
              </YpAvatar>
              <div class="wb-chat__bubble">
                <YpStreamText
                  v-if="msg.role === 'assistant'"
                  :content="msg.content"
                  block
                  :speed="26"
                  :chunk="2"
                  :instant="msg.id !== streamingMsgId"
                  :cursor="msg.id === streamingMsgId"
                  class="wb-chat__stream"
                  @finish="onStreamFinish(msg.id)"
                />
                <p v-else>{{ msg.content }}</p>
              </div>
            </li>
            <li v-if="thinking" class="wb-chat__row wb-chat__row--assistant">
              <YpAvatar size="30" class="wb-chat__avatar wb-chat__avatar--assistant">AI</YpAvatar>
              <div class="wb-chat__bubble wb-chat__bubble--typing">
                <YpSpin size="sm" />
                <span>正在思考…</span>
              </div>
            </li>
          </ul>
        </div>

        <div class="wb-composer wb-composer--chat">
          <div class="wb-composer__field">
            <YpInput
              v-model="draft"
              type="textarea"
              :rows="2"
              :autosize="{ minRows: 2, maxRows: 5 }"
              class="wb-composer__input"
              variant="borderless"
              placeholder="继续对话… Enter 发送"
              block
              @keydown="onComposerKeydown"
            />
          </div>
          <div class="wb-composer__toolbar">
            <button type="button" class="wb-icon-btn wb-icon-btn--round" aria-label="添加附件">
              <svg class="wb-i" aria-hidden="true"><use href="#wb-plus" /></svg>
            </button>
            <div class="wb-composer__toolbar-right">
              <YpSelect
                v-model="model"
                :options="models"
                size="sm"
                class="wb-composer__model wb-select--toolbar"
                :clearable="false"
              />
              <button
                type="button"
                class="wb-send"
                :class="{ 'is-ready': draft.trim() && !thinking }"
                :disabled="!draft.trim() || thinking"
                aria-label="发送"
                @click="sendMessage"
              >
                <svg class="wb-i wb-i--send" aria-hidden="true"><use href="#wb-send" /></svg>
              </button>
            </div>
          </div>
        </div>
      </template>

      <p class="wb-disclaimer">
        <span>内容由 AI 生成，请仔细甄别</span>
        <button type="button" class="wb-disclaimer__code" @click="codeOpen = true">
          查看示例源码
        </button>
      </p>

      <button
        type="button"
        class="wb-widget"
        title="查看示例源码"
        aria-label="查看示例源码"
        @click="codeOpen = true"
      >
        <svg class="wb-i wb-i--widget" aria-hidden="true"><use href="#wb-code" /></svg>
      </button>
    </section>

    <YpDrawer
      v-model="codeOpen"
      title="ChatAssistantApp.vue 完整示例"
      placement="right"
      size="large"
      :mask-closable="true"
    >
      <YpCode
        :code="sourceCode"
        language="vue"
        :show-header="true"
        header="vue"
        copyable
        word-wrap
      />
    </YpDrawer>
  </div>
</template>

<style scoped>
.wb-sprite {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}
.wb-i {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  color: currentColor;
}
.wb-i--nav {
  width: 16px;
  height: 16px;
  opacity: 0.55;
}
.wb-side__nav-item.is-active .wb-i--nav {
  opacity: 0.92;
}
.wb-i--sm {
  width: 15px;
  height: 15px;
  opacity: 0.55;
}
.wb-i--xs {
  width: 12px;
  height: 12px;
  opacity: 0.65;
}
.wb-i--hint {
  width: 16px;
  height: 16px;
  opacity: 0.35;
}
.wb-i--send {
  width: 16px;
  height: 16px;
}
.wb-i--widget {
  width: 22px;
  height: 22px;
}

.wb {
  --wb-shell: #1c1c1c;
  --wb-bg: #1a1a1a;
  --wb-side: #141414;
  --wb-elevated: #262626;
  --wb-elevated-soft: #2b2b2b;
  --wb-border: rgba(255, 255, 255, 0.06);
  --wb-border-strong: rgba(255, 255, 255, 0.1);
  --wb-text: rgba(255, 255, 255, 0.9);
  --wb-text-secondary: rgba(255, 255, 255, 0.5);
  --wb-text-muted: rgba(255, 255, 255, 0.36);
  --wb-hover: rgba(255, 255, 255, 0.055);
  --wb-active: rgba(255, 255, 255, 0.08);
  --wb-send-ready: #ececec;
  --wb-send-idle: rgba(255, 255, 255, 0.14);
  --wb-side-w: 232px;
  /* 演示内覆盖 yp 主题 token，避免文档站浅色导致输入框白底 */
  --yp-color-bg: var(--wb-elevated);
  --yp-color-bg-container: var(--wb-elevated);
  --yp-color-fill-secondary: rgba(255, 255, 255, 0.06);
  --yp-color-border: var(--wb-border-strong);
  --yp-color-text: var(--wb-text);
  --yp-color-text-secondary: var(--wb-text-secondary);
  --yp-color-text-placeholder: var(--wb-text-muted);
  --yp-color-primary: #6ea8fe;
  --yp-color-primary-hover: #8bb8ff;
  display: grid;
  grid-template-columns: var(--wb-side-w) 1fr;
  height: min(780px, calc(100vh - 188px));
  min-height: 540px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--wb-bg);
  color: var(--wb-text);
  font-size: 13px;
  font-family:
    'Segoe UI',
    'PingFang SC',
    'Hiragino Sans GB',
    'Microsoft YaHei',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  border: 1px solid var(--wb-border-strong);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.35),
    0 24px 64px rgba(0, 0, 0, 0.45);
  position: relative;
}

.wb-side {
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: var(--wb-side);
  border-right: 1px solid var(--wb-border);
}
.wb-side__brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 16px 12px 8px;
}
.wb-side__logo {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.wb-side__logo-mark {
  width: 22px;
  height: 22px;
  color: rgba(255, 255, 255, 0.88);
  flex-shrink: 0;
}
.wb-side__logo-text {
  font-weight: 500;
  font-size: 14px;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.wb-side__version {
  font-size: 11px;
  color: var(--wb-text-muted);
  font-weight: 400;
}
.wb-side__discover {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  border: none;
  background: transparent;
  color: var(--wb-text-secondary);
  font-size: 12px;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
  white-space: nowrap;
}
.wb-side__discover:hover {
  background: var(--wb-hover);
  color: var(--wb-text);
}
.wb-side__new-task {
  margin: 4px 10px 10px;
  padding: 11px 14px;
  border: none;
  border-radius: 12px;
  background: var(--wb-elevated);
  color: var(--wb-text);
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  cursor: pointer;
  transition: background 0.15s ease;
}
.wb-side__new-task:hover {
  background: var(--wb-elevated-soft);
}
.wb-side__divider {
  height: 1px;
  margin: 6px 14px 4px;
  background: var(--wb-border);
  flex-shrink: 0;
}
.wb-side__nav {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 0 8px 6px;
}
.wb-side__nav-item {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  border: none;
  border-radius: 10px;
  padding: 8px 10px;
  background: transparent;
  color: var(--wb-text-secondary);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease;
}
.wb-side__nav-item:hover {
  background: var(--wb-hover);
  color: var(--wb-text);
}
.wb-side__nav-item.is-active {
  background: var(--wb-active);
  color: var(--wb-text);
}
.wb-side__nav-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.wb-side__scroll {
  flex: 1;
  min-height: 0;
  padding: 4px 8px 8px;
}
.wb-side__section-title {
  margin: 6px 10px 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--wb-text-muted);
}
.wb-side__section-title--gap {
  margin-top: 14px;
}
.wb-side__recent {
  list-style: none;
  margin: 0;
  padding: 0;
}
.wb-side__recent-item {
  width: 100%;
  border: none;
  border-radius: 10px;
  padding: 9px 10px;
  background: transparent;
  color: var(--wb-text-secondary);
  text-align: left;
  cursor: pointer;
}
.wb-side__recent-item:hover,
.wb-side__recent-item.is-active {
  background: rgba(255, 255, 255, 0.06);
  color: var(--wb-text);
}
.wb-side__recent-title {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
}
.wb-side__recent-ago {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  color: var(--wb-text-muted);
}
.wb-side__group-head {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  border: none;
  padding: 8px 10px;
  border-radius: 8px;
  background: transparent;
  color: var(--wb-text-secondary);
  cursor: pointer;
  font-size: 13px;
}
.wb-side__group-head:hover {
  background: rgba(255, 255, 255, 0.05);
}
.wb-side__group-toggle {
  margin-left: auto;
  transform: rotate(0deg);
  transition: transform 0.15s ease;
}
.wb-side__group-toggle.is-folded {
  transform: rotate(-90deg);
}
.wb-side__group-list {
  list-style: none;
  margin: 0;
  padding: 0 0 0 24px;
}
.wb-side__group-item {
  border: none;
  background: transparent;
  color: var(--wb-text-muted);
  padding: 6px 8px;
  cursor: pointer;
  font-size: 12px;
}
.wb-side__group-item:hover {
  color: var(--wb-text);
}
.wb-side__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-top: 1px solid var(--wb-border);
  flex-shrink: 0;
}
.wb-side__user {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.wb-side__avatar {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-size: 12px;
}
.wb-side__user-name {
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.wb-side__foot-actions {
  display: flex;
  gap: 4px;
}
.wb-icon-btn {
  border: none;
  background: transparent;
  color: var(--wb-text-secondary);
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1;
}
.wb-icon-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--wb-text);
}
.wb-icon-btn--round {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--wb-text-secondary);
}
.wb-icon-btn--round:hover {
  background: var(--wb-hover);
  color: var(--wb-text);
}
.wb-icon-btn:focus-visible,
.wb-side__nav-item:focus-visible,
.wb-chip:focus-visible,
.wb-suggestion:focus-visible,
.wb-send:focus-visible,
.wb-disclaimer__code:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 2px;
}

.wb-main {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: var(--wb-bg);
}

.wb-home {
  flex: 1;
  min-height: 0;
  overflow: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 52px 28px 8px;
}
.wb-home__title {
  margin: 0 0 28px;
  max-width: 16em;
  font-size: clamp(26px, 3.2vw, 32px);
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.25;
  text-align: center;
  color: rgba(255, 255, 255, 0.94);
}
.wb-home__categories {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 10px;
  max-width: 700px;
  margin-bottom: 22px;
}
.wb-chip {
  border: 1px solid var(--wb-border);
  background: rgba(255, 255, 255, 0.025);
  color: var(--wb-text-secondary);
  border-radius: 999px;
  padding: 5px 13px;
  font-size: 12px;
  line-height: 1.35;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;
}
.wb-chip:hover {
  background: var(--wb-hover);
  color: var(--wb-text);
  border-color: rgba(255, 255, 255, 0.12);
}

.wb-composer {
  width: min(100%, 700px);
  border-radius: 20px;
  border: 1px solid var(--wb-border-strong);
  background: var(--wb-elevated);
  padding: 16px 16px 12px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
}
.wb-composer__field {
  min-height: 72px;
}
.wb-composer__field :deep(.yp-input-wrap) {
  width: 100%;
}
.wb-composer--chat {
  margin: 0 auto 8px;
  width: min(calc(100% - 32px), 760px);
}
.wb-composer__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 6px;
  gap: 8px;
}
.wb-composer__toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
.wb-composer__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 18px;
  margin-top: 10px;
  padding-top: 2px;
}
.wb-composer__model {
  min-width: 108px;
  max-width: 140px;
}
.wb-composer__meta-select {
  min-width: 96px;
}
.wb-send {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: var(--wb-send-idle);
  color: rgba(255, 255, 255, 0.35);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition:
    background 0.15s ease,
    color 0.15s ease;
}
.wb-send.is-ready {
  background: var(--wb-send-ready);
  color: #1a1a1a;
}
.wb-send:disabled {
  cursor: not-allowed;
}

.wb-suggestions {
  list-style: none;
  margin: 20px 0 0;
  padding: 0;
  width: min(100%, 700px);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.wb-suggestion {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 13px 16px;
  border-radius: 14px;
  border: 1px solid var(--wb-border-strong);
  background: rgba(255, 255, 255, 0.018);
  color: var(--wb-text-secondary);
  font-size: 13px;
  line-height: 1.45;
  text-align: left;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;
}
.wb-suggestion:hover {
  background: rgba(255, 255, 255, 0.03);
  color: var(--wb-text);
  border-color: rgba(255, 255, 255, 0.14);
}

.wb-chat {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 48px 20px 16px;
}
.wb-chat__list {
  list-style: none;
  margin: 0 auto;
  padding: 0;
  max-width: 760px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.wb-chat__row {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}
.wb-chat__row--user {
  flex-direction: row-reverse;
}
.wb-chat__avatar--assistant {
  background: var(--wb-elevated-soft);
  color: rgba(255, 255, 255, 0.85);
  font-size: 11px;
  border: 1px solid var(--wb-border);
}
.wb-chat__avatar--user {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  font-size: 11px;
}
.wb-chat__bubble {
  max-width: min(100%, 560px);
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--wb-elevated);
  border: 1px solid var(--wb-border);
  font-size: 14px;
  line-height: 1.65;
}
.wb-chat__bubble p {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
}
.wb-chat__stream :deep(.yp-stream-text__cursor) {
  color: rgba(255, 255, 255, 0.55);
}
.wb-chat__row--user .wb-chat__bubble {
  background: var(--wb-elevated-soft);
  border-color: var(--wb-border-strong);
}
.wb-chat__bubble--typing {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--wb-text-secondary);
  font-size: 13px;
}

.wb-disclaimer {
  flex-shrink: 0;
  margin: 0;
  padding: 10px 56px 16px;
  text-align: center;
  font-size: 11px;
  line-height: 1.5;
  color: var(--wb-text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.wb-disclaimer__code {
  border: none;
  background: none;
  padding: 0;
  font-size: 11px;
  color: var(--wb-text-secondary);
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}
.wb-disclaimer__code:hover {
  color: var(--wb-text);
}

.wb-widget {
  position: absolute;
  right: 18px;
  bottom: 52px;
  z-index: 2;
  width: 44px;
  height: 44px;
  border: 1px solid var(--wb-border-strong);
  border-radius: 50%;
  background: rgba(42, 42, 42, 0.92);
  color: rgba(255, 255, 255, 0.72);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  transition:
    background 0.15s ease,
    color 0.15s ease;
}
.wb-widget:hover {
  background: var(--wb-elevated-soft);
  color: #fff;
}

@media (prefers-reduced-motion: reduce) {
  .wb-side__nav-item,
  .wb-chip,
  .wb-suggestion,
  .wb-send,
  .wb-widget,
  .wb-side__group-toggle {
    transition: none;
  }
}

/* 暗色下 yp 表单控件（仅演示作用域） */
.wb-composer :deep(.yp-input-wrap) {
  background: transparent;
  border: none;
  box-shadow: none;
  gap: 0;
}
.wb-composer :deep(.yp-input.yp-input--textarea),
.wb-composer :deep(.yp-input--borderless) {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  height: auto !important;
  min-height: 0;
  padding: 0 !important;
}
.wb-composer :deep(.yp-input.yp-input--textarea:hover),
.wb-composer :deep(.yp-input.yp-input--textarea:focus-within),
.wb-composer :deep(.yp-input--borderless:hover),
.wb-composer :deep(.yp-input--borderless:focus-within) {
  border-color: transparent !important;
  box-shadow: none !important;
  background: transparent !important;
}
.wb-composer :deep(.yp-input__inner),
.wb-composer :deep(.yp-input__textarea) {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  color: var(--wb-text) !important;
  font-size: 14px;
  line-height: 1.55;
  padding: 0 !important;
  resize: none;
  caret-color: rgba(255, 255, 255, 0.9);
}
.wb-composer :deep(.yp-input__inner::placeholder),
.wb-composer :deep(.yp-input__textarea::placeholder) {
  color: var(--wb-text-muted) !important;
}
.wb :deep(.yp-select) {
  width: 100%;
}
.wb :deep(.yp-select__selector) {
  min-height: 30px;
  border-radius: 999px !important;
  background: transparent !important;
  border: 1px solid transparent !important;
  box-shadow: none !important;
  padding-inline: 8px 6px !important;
}
.wb :deep(.wb-select--toolbar .yp-select__selector) {
  background: rgba(255, 255, 255, 0.9) !important;
  border-color: transparent !important;
  min-height: 28px;
  padding-inline: 10px 8px !important;
}
.wb :deep(.wb-select--toolbar .yp-select__value) {
  color: #1f1f1f !important;
  font-size: 12px !important;
  font-weight: 500;
}
.wb :deep(.wb-select--toolbar .yp-select__arrow) {
  color: #4a4a4a !important;
}
.wb :deep(.yp-select__value),
.wb :deep(.yp-select__placeholder) {
  font-size: 12px !important;
  color: var(--wb-text-secondary) !important;
}
.wb :deep(.wb-select--ghost .yp-select__selector) {
  min-height: 24px;
  width: auto;
  padding-inline: 0 2px !important;
}
.wb :deep(.wb-select--ghost) {
  width: auto;
  flex: 0 0 auto;
}
.wb :deep(.wb-select--ghost .yp-select__value),
.wb :deep(.wb-select--ghost .yp-select__placeholder) {
  color: var(--wb-text-muted) !important;
  font-size: 12px !important;
}
.wb :deep(.wb-select--ghost .yp-select__arrow) {
  margin-left: 2px;
}
.wb :deep(.yp-select__arrow) {
  color: var(--wb-text-muted) !important;
}
.wb :deep(.yp-scrollbar__wrap) {
  scrollbar-color: rgba(255, 255, 255, 0.18) transparent;
}
.wb :deep(.yp-spin) {
  color: var(--wb-text-secondary);
}
</style>