<template>
  <!-- 行内 -->
  <code
    v-if="isInline && highlighted"
    :class="rootClass"
    v-html="highlightedHtml"
  />
  <code v-else-if="isInline" :class="rootClass">{{ content }}</code>

  <!-- 块级 -->
  <div v-else :class="rootClass">
    <div v-if="showHeader" class="yp-code__header">
      <span class="yp-code__lang">{{ headerLabel }}</span>
      <button
        v-if="copyConfig"
        type="button"
        class="yp-code__copy"
        @click="onCopy"
      >
        {{ copyLabel }}
      </button>
    </div>

    <div class="yp-code__body">
      <pre
        v-if="showLineNumbers"
        class="yp-code__line-numbers"
        aria-hidden="true"
      >{{ lineNumbers }}</pre>
      <textarea
        v-if="editable"
        ref="editorRef"
        class="yp-code__editor"
        :value="draft"
        :spellcheck="false"
        :wrap="wordWrap ? 'soft' : 'off'"
        aria-label="可编辑代码"
        @input="onEditorInput"
        @keydown="onEditorKeydown"
      />
      <pre v-else class="yp-code__content"><code
        v-if="highlighted"
        v-html="highlightedHtml"
      /><code v-else>{{ content }}</code></pre>
    </div>

    <button
      v-if="copyConfig && !showHeader"
      type="button"
      class="yp-code__copy yp-code__copy--float"
      @click="onCopy"
    >
      {{ copyLabel }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useSlots, watch } from 'vue'
import {
  codeClassName,
  computeCodeLineNumbers,
  copyCodeText,
  highlightCodeHtml,
  resolveCodeCopyable,
  resolveCodeEditable,
  resolveCodeHeaderLabel,
  resolveCodeInline,
  resolveCodeLanguage,
  resolveCodeRawContent,
  resolveCodeShowHeader,
  resolveCodeShowLineNumbers,
  resolveCodeTheme,
  resolveCodeWordWrap,
  type CodeCopyableConfig,
  type CodeHljsLike,
  type CodeTheme,
} from 'yp-shared'

defineOptions({ name: 'YpCode' })

const props = withDefaults(
  defineProps<{
    code?: string
    language?: string
    lang?: string
    inline?: boolean
    block?: boolean
    trim?: boolean
    wordWrap?: boolean
    showLineNumbers?: boolean
    uri?: boolean
    hljs?: CodeHljsLike
    highlighter?: (code: string, language?: string) => string
    copyable?: boolean | CodeCopyableConfig
    showHeader?: boolean
    header?: boolean | string
    theme?: CodeTheme
    dark?: boolean
    editable?: boolean
  }>(),
  {
    code: '',
    language: undefined,
    lang: undefined,
    inline: false,
    block: true,
    trim: true,
    wordWrap: false,
    showLineNumbers: false,
    uri: false,
    hljs: undefined,
    highlighter: undefined,
    copyable: undefined,
    showHeader: false,
    header: undefined,
    theme: undefined,
    dark: false,
    editable: false,
  },
)

const emit = defineEmits<{
  copy: [text: string]
  'update:code': [value: string]
  change: [value: string]
}>()

const slots = useSlots()
const copied = ref(false)
const editorRef = ref<HTMLTextAreaElement | null>(null)
let copiedTimer = 0

const isInline = computed(() => resolveCodeInline(props))
const language = computed(() => resolveCodeLanguage(props))
const wordWrap = computed(() => resolveCodeWordWrap(props))
const showLineNumbers = computed(() => resolveCodeShowLineNumbers(props))
const showHeader = computed(() => resolveCodeShowHeader(props))
const headerLabel = computed(() => resolveCodeHeaderLabel(props))
const copyConfig = computed(() => resolveCodeCopyable(props))
const theme = computed(() => resolveCodeTheme(props))
const editable = computed(() => resolveCodeEditable(props))

const slotText = computed(() => {
  const nodes = slots.default?.()
  if (!nodes?.length) return ''
  return nodes
    .map((n) => {
      if (typeof n.children === 'string') return n.children
      return ''
    })
    .join('')
})

/** 只读展示用（可 trim） */
const content = computed(() =>
  resolveCodeRawContent(props, props.code ? undefined : slotText.value || undefined),
)

/** 编辑态草稿：不强制 trim，避免输入时空格被吃掉 */
const draft = ref(props.code ?? '')

watch(
  () => props.code,
  (next) => {
    const value = next ?? ''
    if (value !== draft.value) draft.value = value
    copied.value = false
  },
)

const displayText = computed(() => (editable.value ? draft.value : content.value))

const highlightResult = computed(() =>
  highlightCodeHtml(displayText.value, language.value, {
    hljs: props.hljs,
    highlighter: props.highlighter,
  }),
)

const highlighted = computed(() => !editable.value && highlightResult.value.highlighted)
const highlightedHtml = computed(() => highlightResult.value.html)
const lineNumbers = computed(() => computeCodeLineNumbers(displayText.value))

const copyLabel = computed(() => {
  const tips = copyConfig.value && copyConfig.value.tooltips
  if (tips === false) return copied.value ? '已复制' : '复制'
  if (Array.isArray(tips)) return copied.value ? tips[1] : tips[0]
  return copied.value ? '已复制' : '复制'
})

const rootClass = computed(() =>
  codeClassName({
    inline: isInline.value,
    block: !isInline.value,
    wordWrap: wordWrap.value,
    showLineNumbers: showLineNumbers.value,
    showHeader: showHeader.value,
    highlighted: highlighted.value,
    theme: theme.value,
    editable: editable.value,
  }),
)

function emitCode(value: string) {
  emit('update:code', value)
  emit('change', value)
}

function onEditorInput(e: Event) {
  const value = (e.target as HTMLTextAreaElement).value
  draft.value = value
  emitCode(value)
  nextTick(syncEditorSize)
}

function onEditorKeydown(e: KeyboardEvent) {
  if (e.key !== 'Tab') return
  e.preventDefault()
  const el = e.target as HTMLTextAreaElement
  const start = el.selectionStart
  const end = el.selectionEnd
  const insert = '  '
  const next = draft.value.slice(0, start) + insert + draft.value.slice(end)
  draft.value = next
  emitCode(next)
  nextTick(() => {
    el.selectionStart = el.selectionEnd = start + insert.length
    syncEditorSize()
  })
}

function syncEditorSize() {
  const el = editorRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = `${Math.max(el.scrollHeight, 48)}px`
}

watch(
  [editable, draft],
  () => {
    if (editable.value) nextTick(syncEditorSize)
  },
  { flush: 'post' },
)

async function onCopy() {
  const cfg = copyConfig.value
  if (!cfg) return
  const text = cfg.text ?? displayText.value
  const ok = await copyCodeText(text)
  if (!ok) return
  copied.value = true
  cfg.onCopy?.()
  emit('copy', text)
  window.clearTimeout(copiedTimer)
  copiedTimer = window.setTimeout(() => {
    copied.value = false
  }, 1600)
}

defineExpose({
  copy: onCopy,
})
</script>
