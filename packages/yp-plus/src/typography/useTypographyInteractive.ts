import { computed, ref, watch, type Ref } from 'vue'
import {
  copyTypographyText,
  resolveCopyableConfig,
  resolveEditableConfig,
  resolveEllipsisConfig,
  typographyEllipsisStyle,
  type TextBaseProps,
  type TitleBaseProps,
  type TypographyCopyable,
  type TypographyEditable,
  type TypographyEllipsis,
} from 'yp-shared'

type InteractiveProps = {
  ellipsis?: TypographyEllipsis
  truncated?: boolean
  lineClamp?: number | string
  copyable?: TypographyCopyable
  editable?: TypographyEditable
  content?: string
}

export function useTypographyInteractive(
  props: InteractiveProps,
  getPlainText: () => string,
) {
  const expanded = ref(false)
  const copied = ref(false)
  const editing = ref(false)
  const editValue = ref('')

  const ellipsisConfig = computed(() =>
    resolveEllipsisConfig(props as Pick<TextBaseProps, 'ellipsis' | 'truncated' | 'lineClamp'>),
  )
  const copyableConfig = computed(() => resolveCopyableConfig(props.copyable))
  const editableConfig = computed(() => resolveEditableConfig(props.editable))

  watch(
    () => editableConfig.value && editableConfig.value.editing,
    (v) => {
      if (typeof v === 'boolean') editing.value = v
    },
    { immediate: true },
  )

  const ellipsisStyle = computed(() => typographyEllipsisStyle(ellipsisConfig.value, expanded.value))

  const showExpand = computed(() => {
    const cfg = ellipsisConfig.value
    if (!cfg || !cfg.expandable) return false
    if (expanded.value) return cfg.collapsible !== false
    return true
  })

  const expandLabel = computed(() => {
    if (!expanded.value) return ellipsisConfig.value && 'symbol' in ellipsisConfig.value
      ? (ellipsisConfig.value.symbol ?? '展开')
      : '展开'
    return '收起'
  })

  function toggleExpand() {
    const next = !expanded.value
    expanded.value = next
    ellipsisConfig.value && ellipsisConfig.value.onExpand?.(next)
  }

  async function onCopy(event?: Event) {
    const cfg = copyableConfig.value
    if (!cfg) return
    const text = cfg.text ?? getPlainText()
    const ok = await copyTypographyText(text)
    if (ok) {
      copied.value = true
      window.setTimeout(() => {
        copied.value = false
      }, 1500)
    }
    cfg.onCopy?.(text, event)
  }

  function startEdit() {
    const cfg = editableConfig.value
    if (!cfg) return
    editValue.value = cfg.text ?? props.content ?? getPlainText()
    editing.value = true
    cfg.onStart?.()
  }

  function commitEdit() {
    const cfg = editableConfig.value
    if (!cfg) return
    cfg.onChange?.(editValue.value)
    cfg.onEnd?.(editValue.value)
    editing.value = false
  }

  function cancelEdit() {
    const cfg = editableConfig.value
    if (!cfg) return
    cfg.onCancel?.()
    editing.value = false
  }

  function onEditKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      commitEdit()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      cancelEdit()
    }
  }

  return {
    expanded,
    copied,
    editing,
    editValue,
    ellipsisConfig,
    copyableConfig,
    editableConfig,
    ellipsisStyle,
    showExpand,
    expandLabel,
    toggleExpand,
    onCopy,
    startEdit,
    commitEdit,
    cancelEdit,
    onEditKeydown,
  }
}

export type TitleInteractiveProps = TitleBaseProps
export type TextInteractiveProps = TextBaseProps

export function useContentRef(): { contentEl: Ref<HTMLElement | null>; getPlainText: () => string } {
  const contentEl = ref<HTMLElement | null>(null)
  function getPlainText() {
    return contentEl.value?.innerText?.trim() ?? ''
  }
  return { contentEl, getPlainText }
}
