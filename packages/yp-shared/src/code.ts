import { cx } from './common'
import { copyTypographyText } from './typography'

/**
 * Code 代码展示能力并集
 * - 主对齐 Naive UI NCode：code / language / inline / wordWrap /
 *   showLineNumbers / trim / uri / hljs（外置 highlight.js）
 * - Ant Typography.copyable + @ant-design/x CodeHighlighter：lang / header / 复制
 * - TDesign TypographyText：code 行内样式 + copyable
 * - Element Plus 无独立 Code；文档站可用块级展示
 *
 * @see https://www.naiveui.com/zh-CN/os-theme/components/code
 * @see https://x.ant.design/components/code-highlighter-cn
 */

export interface CodeHljsLike {
  getLanguage?: (lang: string) => unknown
  highlight: (
    code: string,
    options: { language: string },
  ) => { value: string } | string
}

export interface CodeCopyableConfig {
  /** 复制到剪贴板的文本；默认取代码内容 */
  text?: string
  /** [复制, 已复制]；false 不切换文案 */
  tooltips?: false | [string, string]
  onCopy?: () => void
}

/** 代码块外观主题 */
export type CodeTheme = 'light' | 'dark'

export interface CodeBaseProps {
  /** 代码字符串（Naive）；也可用默认插槽 / children */
  code?: string
  /**
   * 语言（Naive）；别名 lang（Ant CodeHighlighter）
   */
  language?: string
  lang?: string
  /**
   * 行内代码（Naive）；为 true 时优先于 block
   * @default false
   */
  inline?: boolean
  /**
   * 块级代码；默认 true（历史 API）
   * @default true
   */
  block?: boolean
  /**
   * 是否 trim 代码（Naive）
   * @default true
   */
  trim?: boolean
  /**
   * 过长自动换行（Naive）
   * @default false
   */
  wordWrap?: boolean
  /**
   * 显示行号；inline / wordWrap 时不生效（Naive）
   * @default false
   */
  showLineNumbers?: boolean
  /** code 是否为 URI 编码，需 decodeURIComponent（Naive） */
  uri?: boolean
  /** 局部传入 highlight.js 实例（Naive） */
  hljs?: CodeHljsLike
  /** 自定义高亮，返回 HTML 字符串 */
  highlighter?: (code: string, language?: string) => string
  /**
   * 是否可复制（Ant / TD）；对象可配置文案与回调
   * @default false
   */
  copyable?: boolean | CodeCopyableConfig
  /**
   * 是否显示头部（语言 + 复制）；Ant CodeHighlighter header
   * @default false
   */
  showHeader?: boolean
  /** false 隐藏；true/缺省随 showHeader；string 自定义标题 */
  header?: boolean | string
  /**
   * 外观主题：`light`（默认）/ `dark`（黑底）
   * @default 'light'
   */
  theme?: CodeTheme
  /** 等价于 theme="dark" */
  dark?: boolean
  /**
   * 块级可编辑（textarea）；行内模式忽略
   * @default false
   */
  editable?: boolean
}

export function resolveCodeLanguage(
  props: Pick<CodeBaseProps, 'language' | 'lang'>,
): string | undefined {
  const lang = props.language ?? props.lang
  if (lang == null || lang === '') return undefined
  return String(lang)
}

export function resolveCodeInline(
  props: Pick<CodeBaseProps, 'inline' | 'block'>,
): boolean {
  if (props.inline === true) return true
  if (props.block === false) return true
  return false
}

export function resolveCodeTrim(
  props: Pick<CodeBaseProps, 'trim'>,
): boolean {
  return props.trim !== false
}

export function resolveCodeWordWrap(
  props: Pick<CodeBaseProps, 'wordWrap'>,
): boolean {
  return props.wordWrap === true
}

export function resolveCodeShowLineNumbers(
  props: Pick<CodeBaseProps, 'showLineNumbers' | 'inline' | 'block' | 'wordWrap'>,
): boolean {
  if (resolveCodeInline(props) || resolveCodeWordWrap(props)) return false
  return props.showLineNumbers === true
}

export function resolveCodeUri(
  props: Pick<CodeBaseProps, 'uri'>,
): boolean {
  return props.uri === true
}

export function resolveCodeRawContent(
  props: Pick<CodeBaseProps, 'code' | 'uri' | 'trim'>,
  slotText?: string,
): string {
  const fromProp = props.code
  let raw =
    fromProp != null && fromProp !== ''
      ? fromProp
      : (slotText ?? fromProp ?? '')
  if (resolveCodeUri(props)) {
    try {
      raw = decodeURIComponent(raw)
    } catch {
      /* keep raw */
    }
  }
  return resolveCodeTrim(props) ? raw.trim() : raw
}

export function resolveCodeCopyable(
  props: Pick<CodeBaseProps, 'copyable' | 'showHeader' | 'header'>,
): false | CodeCopyableConfig {
  if (props.copyable === false) return false
  if (typeof props.copyable === 'object' && props.copyable) return props.copyable
  if (props.copyable === true) return {}
  // 显示 header 时默认带复制
  if (resolveCodeShowHeader(props)) return {}
  return false
}

export function resolveCodeShowHeader(
  props: Pick<CodeBaseProps, 'showHeader' | 'header' | 'inline' | 'block'>,
): boolean {
  if (resolveCodeInline(props)) return false
  if (props.header === false) return false
  if (props.showHeader === false) return false
  if (props.header === true || typeof props.header === 'string') return true
  return props.showHeader === true
}

export function resolveCodeHeaderLabel(
  props: Pick<CodeBaseProps, 'header' | 'language' | 'lang'>,
): string {
  if (typeof props.header === 'string' && props.header) return props.header
  return resolveCodeLanguage(props) ?? 'code'
}

export function resolveCodeTheme(
  props: Pick<CodeBaseProps, 'theme' | 'dark'>,
): CodeTheme {
  if (props.theme === 'dark' || props.theme === 'light') return props.theme
  if (props.dark === true) return 'dark'
  return 'light'
}

export function resolveCodeEditable(
  props: Pick<CodeBaseProps, 'editable' | 'inline' | 'block'>,
): boolean {
  if (resolveCodeInline(props)) return false
  return props.editable === true
}

export function computeCodeLineNumbers(code: string): string {
  if (!code) return '1'
  const numbers: number[] = []
  let n = 1
  let lastIsWrap = false
  for (const char of code) {
    if (char === '\n') {
      lastIsWrap = true
      numbers.push(n++)
    } else {
      lastIsWrap = false
    }
  }
  if (!lastIsWrap) numbers.push(n)
  return numbers.join('\n')
}

export function escapeCodeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** 尝试用 hljs / highlighter 生成 HTML；失败则转义纯文本 */
export function highlightCodeHtml(
  code: string,
  language: string | undefined,
  options?: {
    hljs?: CodeHljsLike
    highlighter?: (code: string, language?: string) => string
  },
): { html: string; highlighted: boolean } {
  if (options?.highlighter) {
    try {
      return { html: options.highlighter(code, language), highlighted: true }
    } catch {
      /* fall through */
    }
  }
  const hljs = options?.hljs
  if (hljs && language) {
    try {
      if (hljs.getLanguage && !hljs.getLanguage(language)) {
        return { html: escapeCodeHtml(code), highlighted: false }
      }
      const result = hljs.highlight(code, { language })
      const html = typeof result === 'string' ? result : result.value
      return { html, highlighted: true }
    } catch {
      /* fall through */
    }
  }
  return { html: escapeCodeHtml(code), highlighted: false }
}

export async function copyCodeText(text: string): Promise<boolean> {
  return copyTypographyText(text)
}

export function codeClassName(
  options?: {
    inline?: boolean
    block?: boolean
    wordWrap?: boolean
    showLineNumbers?: boolean
    showHeader?: boolean
    highlighted?: boolean
    theme?: CodeTheme
    editable?: boolean
  },
  extra?: string,
): string {
  const inline = options?.inline === true
  const theme = options?.theme === 'dark' ? 'dark' : 'light'
  return cx(
    'yp-code',
    inline ? 'yp-code--inline' : 'yp-code--block',
    `yp-code--${theme}`,
    options?.wordWrap && 'yp-code--word-wrap',
    options?.showLineNumbers && 'yp-code--show-line-numbers',
    options?.showHeader && 'yp-code--with-header',
    options?.highlighted && 'yp-code--highlighted',
    options?.editable && 'yp-code--editable',
    extra,
  )
}
