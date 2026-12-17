import { cx } from './common'

/**
 * Markdown 轻量渲染（常用子集，无外部依赖）
 * 支持：标题、段落、加粗/斜体/行内代码、围栏代码、列表、引用、链接、换行
 */

export interface MarkdownBaseProps {
  /** Markdown 源文；也可用默认插槽 */
  content?: string
  source?: string
  /** 是否允许原始 HTML（默认关闭，仅转义后渲染 md） @default false */
  allowHtml?: boolean
  className?: string
  customClass?: string
}

export function resolveMarkdownContent(
  props: Pick<MarkdownBaseProps, 'content' | 'source'>,
  slotText?: string,
): string {
  if (props.content != null) return String(props.content)
  if (props.source != null) return String(props.source)
  return String(slotText ?? '')
}

export function markdownClassName(
  options?: { className?: string },
  extra?: string,
): string {
  return cx('yp-markdown', options?.className, extra)
}

export function escapeHtml(text: string): string {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderInline(text: string): string {
  let s = escapeHtml(text)
  // code
  s = s.replace(/`([^`]+)`/g, '<code class="yp-markdown__code">$1</code>')
  // bold
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>')
  // italic（避开已替换的 ** / __）
  s = s.replace(/(^|[^*])\*([^*]+)\*([^*]|$)/g, '$1<em>$2</em>$3')
  s = s.replace(/(^|[^_])_([^_]+)_([^_]|$)/g, '$1<em>$2</em>$3')
  // links [text](url)
  s = s.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
    '<a class="yp-markdown__a" href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  )
  return s
}

/**
 * 将 Markdown 转为安全 HTML（默认转义，不执行原始 HTML）
 */
export function markdownToHtml(source: string): string {
  const raw = String(source ?? '').replace(/\r\n?/g, '\n')
  if (!raw.trim()) return ''

  const lines = raw.split('\n')
  const html: string[] = []
  let i = 0
  let inCode = false
  let codeLang = ''
  let codeBuf: string[] = []
  let listType: 'ul' | 'ol' | null = null
  let para: string[] = []

  const flushPara = () => {
    if (!para.length) return
    html.push(`<p class="yp-markdown__p">${renderInline(para.join(' '))}</p>`)
    para = []
  }

  const closeList = () => {
    if (!listType) return
    html.push(listType === 'ol' ? '</ol>' : '</ul>')
    listType = null
  }

  const openList = (type: 'ul' | 'ol') => {
    if (listType === type) return
    closeList()
    listType = type
    html.push(
      type === 'ol'
        ? '<ol class="yp-markdown__ol">'
        : '<ul class="yp-markdown__ul">',
    )
  }

  while (i < lines.length) {
    const line = lines[i]

    const fence = line.match(/^```\s*([\w-]*)\s*$/)
    if (fence) {
      flushPara()
      closeList()
      if (inCode) {
        const lang = codeLang ? escapeHtml(codeLang) : ''
        html.push(
          `<div class="yp-markdown__codeblock"${lang ? ` data-lang="${lang}"` : ''}>` +
            (lang
              ? `<div class="yp-markdown__codeblock-head"><span class="yp-markdown__codeblock-lang">${lang}</span></div>`
              : '') +
            `<pre class="yp-markdown__pre"><code>${escapeHtml(codeBuf.join('\n'))}</code></pre></div>`,
        )
        inCode = false
        codeBuf = []
        codeLang = ''
      } else {
        inCode = true
        codeLang = fence[1] || ''
        codeBuf = []
      }
      i += 1
      continue
    }

    if (inCode) {
      codeBuf.push(line)
      i += 1
      continue
    }

    if (!line.trim()) {
      flushPara()
      closeList()
      i += 1
      continue
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/)
    if (heading) {
      flushPara()
      closeList()
      const level = heading[1].length
      html.push(
        `<h${level} class="yp-markdown__h yp-markdown__h${level}">${renderInline(heading[2])}</h${level}>`,
      )
      i += 1
      continue
    }

    const quote = line.match(/^>\s?(.*)$/)
    if (quote) {
      flushPara()
      closeList()
      html.push(
        `<blockquote class="yp-markdown__blockquote">${renderInline(quote[1])}</blockquote>`,
      )
      i += 1
      continue
    }

    const ul = line.match(/^[-*+]\s+(.+)$/)
    if (ul) {
      flushPara()
      openList('ul')
      html.push(`<li class="yp-markdown__li">${renderInline(ul[1])}</li>`)
      i += 1
      continue
    }

    const ol = line.match(/^\d+\.\s+(.+)$/)
    if (ol) {
      flushPara()
      openList('ol')
      html.push(`<li class="yp-markdown__li">${renderInline(ol[1])}</li>`)
      i += 1
      continue
    }

    closeList()
    para.push(line.trim())
    i += 1
  }

  if (inCode) {
    html.push(
      `<div class="yp-markdown__codeblock"><pre class="yp-markdown__pre"><code>${escapeHtml(codeBuf.join('\n'))}</code></pre></div>`,
    )
  }
  flushPara()
  closeList()
  return html.join('\n')
}
