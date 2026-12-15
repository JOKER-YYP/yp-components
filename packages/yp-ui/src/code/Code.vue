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
      <pre class="yp-code__content"><code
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
import { computed, ref, useSlots, watch } from 'vue'
import {
  codeClassName,
  computeCodeLineNumbers,
  copyCodeText,
  highlightCodeHtml,
  resolveCodeCopyable,
  resolveCodeHeaderLabel,
  resolveCodeInline,
  resolveCodeLanguage,
  resolveCodeRawContent,
  resolveCodeShowHeader,
  resolveCodeShowLineNumbers,
  resolveCodeWordWrap,
  type CodeCopyableConfig,
  type CodeHljsLike,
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
    // undefined：与 showHeader 组合时默认可复制；显式 false 可关闭
    copyable: undefined,
    showHeader: false,
    header: undefined,
  },
)

const emit = defineEmits<{
  copy: [text: string]
}>()

const slots = useSlots()
const copied = ref(false)
let copiedTimer = 0

const isInline = computed(() => resolveCodeInline(props))
const language = computed(() => resolveCodeLanguage(props))
const wordWrap = computed(() => resolveCodeWordWrap(props))
const showLineNumbers = computed(() => resolveCodeShowLineNumbers(props))
const showHeader = computed(() => resolveCodeShowHeader(props))
const headerLabel = computed(() => resolveCodeHeaderLabel(props))
const copyConfig = computed(() => resolveCodeCopyable(props))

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

const content = computed(() =>
  resolveCodeRawContent(props, props.code ? undefined : slotText.value || undefined),
)

const highlightResult = computed(() =>
  highlightCodeHtml(content.value, language.value, {
    hljs: props.hljs,
    highlighter: props.highlighter,
  }),
)

const highlighted = computed(() => highlightResult.value.highlighted)
const highlightedHtml = computed(() => highlightResult.value.html)
const lineNumbers = computed(() => computeCodeLineNumbers(content.value))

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
  }),
)

async function onCopy() {
  const cfg = copyConfig.value
  if (!cfg) return
  const text = cfg.text ?? content.value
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

watch(
  () => props.code,
  () => {
    copied.value = false
  },
)

defineExpose({
  copy: onCopy,
})
</script>
