import { cx, type ComponentTheme } from './common'

/** Ant type / TD theme / Naive type / EP type */
export type TypographyType =
  | ComponentTheme
  | 'secondary'
  | 'error'
  | ''

export type TypographySize = 'large' | 'default' | 'small' | 'lg' | 'md' | 'sm'
export type TypographyDepth = 1 | 2 | 3 | '1' | '2' | '3'
export type TitleLevel = 1 | 2 | 3 | 4 | 5 | 6

export interface TypographyEllipsisConfig {
  /** Ant rows / TD row */
  rows?: number
  row?: number
  expandable?: boolean
  /** TD：展开后可否收起，默认 true */
  collapsible?: boolean
  symbol?: string
  onExpand?: (expanded: boolean) => void
}

export type TypographyEllipsis = boolean | TypographyEllipsisConfig

export interface TypographyCopyableConfig {
  text?: string
  tooltips?: boolean | [string, string]
  onCopy?: (text: string, event?: Event) => void
}

export type TypographyCopyable = boolean | TypographyCopyableConfig

export interface TypographyEditableConfig {
  editing?: boolean
  text?: string
  maxlength?: number
  triggerType?: Array<'icon' | 'text'>
  onStart?: () => void
  onChange?: (value: string) => void
  onEnd?: (value: string) => void
  onCancel?: () => void
}

export type TypographyEditable = boolean | TypographyEditableConfig

export interface TypographyDecorationProps {
  type?: TypographyType
  /** TDesign theme ≡ type */
  theme?: TypographyType
  deleted?: boolean
  /** Ant / TD / Naive delete ≡ deleted */
  delete?: boolean
  disabled?: boolean
  mark?: boolean | string
  underline?: boolean
  strong?: boolean
  italic?: boolean
  code?: boolean
  /** Ant / TD keyboard 样式 */
  keyboard?: boolean
}

export interface TitleBaseProps extends TypographyDecorationProps {
  /** Ant 1-5 / TD h1-h6，默认 1 */
  level?: TitleLevel | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  ellipsis?: TypographyEllipsis
  copyable?: TypographyCopyable
  editable?: TypographyEditable
  /** TD content */
  content?: string
}

export interface TextBaseProps extends TypographyDecorationProps {
  /** EP size */
  size?: TypographySize
  /** Naive depth */
  depth?: TypographyDepth
  /** Naive / EP tag */
  tag?: string
  /** Naive as（弃用别名，等同 tag） */
  as?: string
  ellipsis?: TypographyEllipsis
  /** EP truncated ≡ ellipsis=true */
  truncated?: boolean
  /** EP line-clamp ≡ ellipsis.rows */
  lineClamp?: number | string
  copyable?: TypographyCopyable
  editable?: TypographyEditable
  content?: string
}

export interface ParagraphBaseProps extends TextBaseProps {}

export interface LinkBaseProps {
  href?: string
  target?: string
  type?: TypographyType
  theme?: TypographyType
  disabled?: boolean
  underline?: boolean
  /** Naive / Ant：hover 才显示下划线；false=永不；true=始终（兼容旧默认 hover） */
  hoverable?: boolean
  content?: string
}

export function normalizeTitleLevel(level?: TitleBaseProps['level']): TitleLevel {
  if (level == null) return 1
  if (typeof level === 'number') {
    return Math.min(6, Math.max(1, level)) as TitleLevel
  }
  const n = Number(String(level).replace(/^h/i, ''))
  if (!Number.isFinite(n)) return 1
  return Math.min(6, Math.max(1, n)) as TitleLevel
}

export function resolveTypographyType(
  props: Pick<TypographyDecorationProps, 'type' | 'theme'> = {},
): string | undefined {
  const raw = props.type ?? props.theme
  if (!raw || raw === 'default') return undefined
  if (raw === 'error') return 'danger'
  return raw
}

export function resolveDeleted(
  props: Pick<TypographyDecorationProps, 'deleted' | 'delete'> = {},
): boolean {
  return Boolean(props.deleted ?? props.delete)
}

export function resolveTextTag(props: Pick<TextBaseProps, 'tag' | 'as' | 'code' | 'deleted' | 'delete'> = {}): string {
  if (props.code) return 'code'
  if (resolveDeleted(props)) return 'del'
  return props.tag || props.as || 'span'
}

export function normalizeTypographySize(size?: TypographySize): 'large' | 'default' | 'small' | undefined {
  if (!size) return undefined
  if (size === 'lg') return 'large'
  if (size === 'md') return 'default'
  if (size === 'sm') return 'small'
  return size
}

export function resolveEllipsisConfig(
  props: Pick<TextBaseProps, 'ellipsis' | 'truncated' | 'lineClamp'> = {},
): false | Required<Pick<TypographyEllipsisConfig, 'rows' | 'expandable' | 'collapsible'>> & TypographyEllipsisConfig {
  if (props.ellipsis === false || props.ellipsis == null) {
    if (props.truncated) {
      return { rows: 1, expandable: false, collapsible: true }
    }
    if (props.lineClamp != null) {
      const rows = Number(props.lineClamp) || 1
      return { rows, expandable: false, collapsible: true }
    }
    return false
  }
  if (props.ellipsis === true) {
    const rows = props.lineClamp != null ? Number(props.lineClamp) || 1 : 1
    return { rows, expandable: false, collapsible: true }
  }
  const cfg = props.ellipsis
  const rows = Number(cfg.rows ?? cfg.row ?? props.lineClamp ?? 1) || 1
  return {
    ...cfg,
    rows,
    expandable: cfg.expandable ?? false,
    collapsible: cfg.collapsible ?? true,
  }
}

export function resolveCopyableConfig(
  copyable?: TypographyCopyable,
): false | TypographyCopyableConfig {
  if (!copyable) return false
  if (copyable === true) return {}
  return copyable
}

export function resolveEditableConfig(
  editable?: TypographyEditable,
): false | TypographyEditableConfig {
  if (!editable) return false
  if (editable === true) return {}
  return editable
}

export function typographyEllipsisStyle(
  config: false | TypographyEllipsisConfig,
  expanded = false,
): Record<string, string> {
  if (!config || expanded) return {}
  const rows = Number(config.rows ?? config.row ?? 1) || 1
  if (rows <= 1) {
    return {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    }
  }
  return {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: String(rows),
    overflow: 'hidden',
  }
}

export async function copyTypographyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fallback below */
  }
  if (typeof document === 'undefined') return false
  const el = document.createElement('textarea')
  el.value = text
  el.setAttribute('readonly', '')
  el.style.position = 'fixed'
  el.style.left = '-9999px'
  document.body.appendChild(el)
  el.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(el)
  return ok
}

function decorationClassNames(
  props: TypographyDecorationProps = {},
  extras: {
    size?: TypographySize
    depth?: TypographyDepth
    ellipsisSingle?: boolean
  } = {},
): Array<string | false | null | undefined> {
  const type = resolveTypographyType(props)
  const size = normalizeTypographySize(extras.size)
  const depth = extras.depth != null ? String(extras.depth) : undefined
  const markColor = typeof props.mark === 'string' ? props.mark : undefined
  return [
    'yp-typography',
    type && `yp-typography--${type}`,
    props.disabled && 'yp-typography--disabled',
    resolveDeleted(props) && 'yp-typography--delete',
    props.underline && 'yp-typography--underline',
    props.strong && 'yp-typography--strong',
    props.italic && 'yp-typography--italic',
    props.mark && 'yp-typography--mark',
    markColor && 'yp-typography--mark-custom',
    props.code && 'yp-typography--code',
    props.keyboard && 'yp-typography--keyboard',
    size && `yp-typography--size-${size}`,
    depth && `yp-typography--depth-${depth}`,
    extras.ellipsisSingle && 'yp-typography--ellipsis',
  ]
}

export function titleClassName(props: TitleBaseProps = {}, extra?: string): string {
  const level = normalizeTitleLevel(props.level)
  const ellipsis = resolveEllipsisConfig(props)
  return cx(
    ...decorationClassNames(props, { ellipsisSingle: Boolean(ellipsis && (ellipsis.rows ?? 1) <= 1) }),
    'yp-title',
    `yp-title--h${level}`,
    ellipsis && (ellipsis.rows ?? 1) > 1 && 'yp-typography--ellipsis-multi',
    extra,
  )
}

export function textClassName(props: TextBaseProps = {}, extra?: string): string {
  const ellipsis = resolveEllipsisConfig(props)
  return cx(
    ...decorationClassNames(props, {
      size: props.size,
      depth: props.depth,
      ellipsisSingle: Boolean(ellipsis && (ellipsis.rows ?? 1) <= 1),
    }),
    'yp-text',
    ellipsis && (ellipsis.rows ?? 1) > 1 && 'yp-typography--ellipsis-multi',
    extra,
  )
}

export function paragraphClassName(props: ParagraphBaseProps = {}, extra?: string): string {
  return cx(textClassName(props), 'yp-paragraph', extra)
}

export function linkClassName(props: LinkBaseProps = {}, extra?: string): string {
  const type = resolveTypographyType(props)
  const underline = props.underline
  return cx(
    'yp-typography',
    'yp-link',
    type && `yp-typography--${type}`,
    props.disabled && 'yp-typography--disabled',
    underline === true && 'yp-link--underline-always',
    underline !== false && underline !== true && 'yp-link--underline',
    props.hoverable === false && 'yp-link--no-hover',
    extra,
  )
}

export function typographyMarkStyle(mark?: boolean | string): Record<string, string> | undefined {
  if (typeof mark !== 'string' || !mark) return undefined
  return { backgroundColor: mark }
}
