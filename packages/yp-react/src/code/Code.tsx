import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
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
  type CodeBaseProps,
} from 'yp-shared'

export interface CodeProps
  extends CodeBaseProps,
    Omit<HTMLAttributes<HTMLElement>, 'children'> {
  children?: ReactNode
  onCopy?: (text: string) => void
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
    className,
    children,
    onCopy,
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
  }

  const [copied, setCopied] = useState(false)

  const isInline = resolveCodeInline(props)
  const languageName = resolveCodeLanguage(props)
  const wrap = resolveCodeWordWrap(props)
  const lineNums = resolveCodeShowLineNumbers(props)
  const withHeader = resolveCodeShowHeader(props)
  const headerLabel = resolveCodeHeaderLabel(props)
  const copyConfig = resolveCodeCopyable(props)

  const content = useMemo(
    () =>
      resolveCodeRawContent(
        props,
        code ? undefined : childrenToText(children) || undefined,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [code, uri, trim, children],
  )

  const { html, highlighted } = useMemo(
    () =>
      highlightCodeHtml(content, languageName, {
        hljs,
        highlighter,
      }),
    [content, languageName, hljs, highlighter],
  )

  const lineNumberText = useMemo(
    () => computeCodeLineNumbers(content),
    [content],
  )

  const copyLabel = useMemo(() => {
    if (!copyConfig) return '复制'
    const tips = copyConfig.tooltips
    if (tips === false) return copied ? '已复制' : '复制'
    if (Array.isArray(tips)) return copied ? tips[1] : tips[0]
    return copied ? '已复制' : '复制'
  }, [copyConfig, copied])

  const doCopy = useCallback(async () => {
    if (!copyConfig) return
    const text = copyConfig.text ?? content
    const ok = await copyCodeText(text)
    if (!ok) return
    setCopied(true)
    copyConfig.onCopy?.()
    onCopy?.(text)
    window.setTimeout(() => setCopied(false), 1600)
  }, [copyConfig, content, onCopy])

  useImperativeHandle(ref, () => ({ copy: doCopy }), [doCopy])

  const rootClass = codeClassName(
    {
      inline: isInline,
      block: !isInline,
      wordWrap: wrap,
      showLineNumbers: lineNums,
      showHeader: withHeader,
      highlighted,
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
        <pre className="yp-code__content">
          {highlighted ? (
            <code dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <code>{content}</code>
          )}
        </pre>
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
