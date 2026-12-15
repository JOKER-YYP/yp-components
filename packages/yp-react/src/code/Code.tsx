import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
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
  type CodeBaseProps,
} from 'yp-shared'

export interface CodeProps
  extends CodeBaseProps,
    Omit<HTMLAttributes<HTMLElement>, 'children' | 'onChange'> {
  children?: ReactNode
  onCopy?: (text: string) => void
  onChange?: (value: string) => void
  onCodeChange?: (value: string) => void
}

export interface CodeRef {
  copy: () => Promise<void>
}

function childrenToText(children: ReactNode): string {
  if (children == null || typeof children === 'boolean') return ''
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children)
  }
  if (Array.isArray(children)) {
    return children.map(childrenToText).join('')
  }
  return ''
}

export const Code = forwardRef<CodeRef, CodeProps>(function Code(
  {
    code = '',
    language,
    lang,
    inline = false,
    block = true,
    trim = true,
    wordWrap = false,
    showLineNumbers = false,
    uri = false,
    hljs,
    highlighter,
    copyable,
    showHeader = false,
    header,
    theme,
    dark = false,
    editable = false,
    className,
    children,
    onCopy,
    onChange,
    onCodeChange,
    ...rest
  },
  ref,
) {
  const props = {
    code,
    language,
    lang,
    inline,
    block,
    trim,
    wordWrap,
    showLineNumbers,
    uri,
    hljs,
    highlighter,
    copyable,
    showHeader,
    header,
    theme,
    dark,
    editable,
  }

  const [copied, setCopied] = useState(false)
  const [draft, setDraft] = useState(code)
  const editorRef = useRef<HTMLTextAreaElement | null>(null)

  useEffect(() => {
    if (code !== draft) setDraft(code)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code])

  const isInline = resolveCodeInline(props)
  const languageName = resolveCodeLanguage(props)
  const wrap = resolveCodeWordWrap(props)
  const lineNums = resolveCodeShowLineNumbers(props)
  const withHeader = resolveCodeShowHeader(props)
  const headerLabel = resolveCodeHeaderLabel(props)
  const copyConfig = resolveCodeCopyable(props)
  const resolvedTheme = resolveCodeTheme(props)
  const isEditable = resolveCodeEditable(props)

  const content = useMemo(
    () =>
      resolveCodeRawContent(
        props,
        code ? undefined : childrenToText(children) || undefined,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [code, uri, trim, children],
  )

  const displayText = isEditable ? draft : content

  const { html, highlighted } = useMemo(() => {
    if (isEditable) return { html: '', highlighted: false }
    return highlightCodeHtml(displayText, languageName, {
      hljs,
      highlighter,
    })
  }, [displayText, languageName, hljs, highlighter, isEditable])

  const lineNumberText = useMemo(
    () => computeCodeLineNumbers(displayText),
    [displayText],
  )

  const copyLabel = useMemo(() => {
    if (!copyConfig) return '复制'
    const tips = copyConfig.tooltips
    if (tips === false) return copied ? '已复制' : '复制'
    if (Array.isArray(tips)) return copied ? tips[1] : tips[0]
    return copied ? '已复制' : '复制'
  }, [copyConfig, copied])

  const emitCode = useCallback(
    (value: string) => {
      onChange?.(value)
      onCodeChange?.(value)
    },
    [onChange, onCodeChange],
  )

  const syncEditorSize = useCallback(() => {
    const el = editorRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.max(el.scrollHeight, 48)}px`
  }, [])

  useEffect(() => {
    if (isEditable) syncEditorSize()
  }, [isEditable, draft, syncEditorSize])

  const onEditorChange = useCallback(
    (e: ChangeEvent<HTMLTextAreaElement>) => {
      const value = e.target.value
      setDraft(value)
      emitCode(value)
    },
    [emitCode],
  )

  const onEditorKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key !== 'Tab') return
      e.preventDefault()
      const el = e.currentTarget
      const start = el.selectionStart
      const end = el.selectionEnd
      const insert = '  '
      const next = draft.slice(0, start) + insert + draft.slice(end)
      setDraft(next)
      emitCode(next)
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + insert.length
        syncEditorSize()
      })
    },
    [draft, emitCode, syncEditorSize],
  )

  const doCopy = useCallback(async () => {
    if (!copyConfig) return
    const text = copyConfig.text ?? displayText
    const ok = await copyCodeText(text)
    if (!ok) return
    setCopied(true)
    copyConfig.onCopy?.()
    onCopy?.(text)
    window.setTimeout(() => setCopied(false), 1600)
  }, [copyConfig, displayText, onCopy])

  useImperativeHandle(ref, () => ({ copy: doCopy }), [doCopy])

  const rootClass = codeClassName(
    {
      inline: isInline,
      block: !isInline,
      wordWrap: wrap,
      showLineNumbers: lineNums,
      showHeader: withHeader,
      highlighted,
      theme: resolvedTheme,
      editable: isEditable,
    },
    className,
  )

  if (isInline) {
    if (highlighted) {
      return (
        <code
          {...rest}
          className={rootClass}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )
    }
    return (
      <code {...rest} className={rootClass}>
        {content}
      </code>
    )
  }

  return (
    <div {...rest} className={rootClass}>
      {withHeader ? (
        <div className="yp-code__header">
          <span className="yp-code__lang">{headerLabel}</span>
          {copyConfig ? (
            <button
              type="button"
              className="yp-code__copy"
              onClick={() => void doCopy()}
            >
              {copyLabel}
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="yp-code__body">
        {lineNums ? (
          <pre className="yp-code__line-numbers" aria-hidden>
            {lineNumberText}
          </pre>
        ) : null}
        {isEditable ? (
          <textarea
            ref={editorRef}
            className="yp-code__editor"
            value={draft}
            spellCheck={false}
            wrap={wrap ? 'soft' : 'off'}
            aria-label="可编辑代码"
            onChange={onEditorChange}
            onKeyDown={onEditorKeyDown}
          />
        ) : (
          <pre className="yp-code__content">
            {highlighted ? (
              <code dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
              <code>{content}</code>
            )}
          </pre>
        )}
      </div>

      {copyConfig && !withHeader ? (
        <button
          type="button"
          className="yp-code__copy yp-code__copy--float"
          onClick={() => void doCopy()}
        >
          {copyLabel}
        </button>
      ) : null}
    </div>
  )
})

Code.displayName = 'YpCode'
export default Code
