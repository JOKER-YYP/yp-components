import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type RefObject,
} from 'react'
import {
  copyTypographyText,
  resolveCopyableConfig,
  resolveEditableConfig,
  resolveEllipsisConfig,
  typographyEllipsisStyle,
  type TextBaseProps,
  type TypographyCopyable,
  type TypographyEditable,
  type TypographyEllipsis,
} from 'yp-shared'

export type InteractiveProps = {
  ellipsis?: TypographyEllipsis
  truncated?: boolean
  lineClamp?: number | string
  copyable?: TypographyCopyable
  editable?: TypographyEditable
  content?: string
  children?: ReactNode
}

export function useTypographyInteractive(props: InteractiveProps) {
  const contentRef = useRef<HTMLElement | null>(null)
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const [editing, setEditing] = useState(false)
  const [editValue, setEditValue] = useState('')

  const ellipsisConfig = useMemo(
    () => resolveEllipsisConfig(props as Pick<TextBaseProps, 'ellipsis' | 'truncated' | 'lineClamp'>),
    [props.ellipsis, props.truncated, props.lineClamp],
  )
  const copyableConfig = useMemo(() => resolveCopyableConfig(props.copyable), [props.copyable])
  const editableConfig = useMemo(() => resolveEditableConfig(props.editable), [props.editable])

  useEffect(() => {
    if (editableConfig && typeof editableConfig.editing === 'boolean') {
      setEditing(editableConfig.editing)
    }
  }, [editableConfig])

  const ellipsisStyle = useMemo(
    () => typographyEllipsisStyle(ellipsisConfig, expanded) as CSSProperties,
    [ellipsisConfig, expanded],
  )

  const showExpand = Boolean(
    ellipsisConfig &&
      ellipsisConfig.expandable &&
      (expanded ? ellipsisConfig.collapsible !== false : true),
  )
  const expandLabel = expanded ? '收起' : '展开'

  const getPlainText = useCallback(() => {
    if (typeof props.content === 'string' && props.content) return props.content
    if (typeof props.children === 'string') return props.children
    return contentRef.current?.innerText?.trim() ?? ''
  }, [props.children, props.content])

  const toggleExpand = useCallback(() => {
    setExpanded((prev) => {
      const next = !prev
      ellipsisConfig && ellipsisConfig.onExpand?.(next)
      return next
    })
  }, [ellipsisConfig])

  const onCopy = useCallback(
    async (event?: Event) => {
      if (!copyableConfig) return
      const text = copyableConfig.text ?? getPlainText()
      const ok = await copyTypographyText(text)
      if (ok) {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
      }
      copyableConfig.onCopy?.(text, event)
    },
    [copyableConfig, getPlainText],
  )

  const startEdit = useCallback(() => {
    if (!editableConfig) return
    setEditValue(editableConfig.text ?? props.content ?? getPlainText())
    setEditing(true)
    editableConfig.onStart?.()
  }, [editableConfig, getPlainText, props.content])

  const commitEdit = useCallback(() => {
    if (!editableConfig) return
    editableConfig.onChange?.(editValue)
    editableConfig.onEnd?.(editValue)
    setEditing(false)
  }, [editValue, editableConfig])

  const cancelEdit = useCallback(() => {
    if (editableConfig) editableConfig.onCancel?.()
    setEditing(false)
  }, [editableConfig])

  const onEditKeydown = useCallback(
    (e: ReactKeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        commitEdit()
      } else if (e.key === 'Escape') {
        e.preventDefault()
        cancelEdit()
      }
    },
    [cancelEdit, commitEdit],
  )

  return {
    contentRef: contentRef as RefObject<HTMLElement | null>,
    expanded,
    copied,
    editing,
    editValue,
    setEditValue,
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
    onEditKeydown,
  }
}
