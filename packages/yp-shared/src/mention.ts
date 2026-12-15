import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'

export interface MentionOption {
  /** Ant / EP / Naive value：选中后插入的文本 */
  value?: string
  /** 展示文案 */
  label?: string
  disabled?: boolean
  [key: string]: unknown
}

export type MentionRawOption = MentionOption | string

export interface MentionFieldNames {
  value?: string
  label?: string
  disabled?: string
}

export type MentionFilterOption =
  | false
  | ((pattern: string, option: MentionOption) => boolean)

export type MentionPlacement = 'top' | 'bottom'

export type MentionInputType = 'text' | 'textarea'

export interface MentionMatch {
  prefix: string
  query: string
  start: number
  end: number
}

/**
 * Mention 配置并集：Element Plus / Ant Design Mentions / Naive UI
 *（TDesign 无独立 Mention，对齐其输入类 keys/filter/status/clearable 别名）
 */
export interface MentionBaseProps {
  disabled?: boolean
  readonly?: boolean
  readOnly?: boolean
  placeholder?: string
  /** Naive / EP type；默认 textarea（对齐 Ant Mentions） */
  type?: MentionInputType
  /** Ant autoSize；Naive autosize */
  autosize?: boolean | { minRows?: number; maxRows?: number }
  autoSize?: boolean | { minRows?: number; maxRows?: number }
  rows?: number
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  status?: ComponentStatus | 'error' | 'warning' | 'success' | 'validating'
  /** EP / Naive / TD；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  loading?: boolean
  /** 触发字符；EP / Ant / Naive prefix，默认 '@' */
  prefix?: string | string[]
  /** EP / Ant split；Naive separator */
  split?: string
  separator?: string
  /** 候选项 */
  options?: MentionRawOption[]
  /** EP props；TD keys；通用 fieldNames */
  fieldNames?: MentionFieldNames
  props?: MentionFieldNames
  keys?: MentionFieldNames
  /** EP filterOption；Naive filter；Ant filterOption；false 关闭本地过滤（远程） */
  filterOption?: MentionFilterOption
  filter?: MentionFilterOption
  placement?: MentionPlacement
  /**
   * Backspace 时对 @ 补全串整段处理：
   * 首次选中整串，再次 Backspace 一并删除
   */
  whole?: boolean
  checkIsWhole?: (pattern: string, prefix: string) => boolean
  /** 高亮已通过 @ 补全的 mention 片段 */
  highlight?: boolean
  /** 同 highlight（别名） */
  highlightMentions?: boolean
  /** 高亮背景色，默认用主色浅透 */
  highlightColor?: string
  /** Ant notFoundContent；TD empty */
  notFoundContent?: string
  empty?: string
  /** 下拉 class */
  popperClass?: string
  popupClassName?: string
  overlayClassName?: string
  dropdownClassName?: string
}

export interface MentionRange {
  start: number
  /** 不含终点；若补全后带 split，则 end 包含 trailing split */
  end: number
  prefix: string
  value: string
}

export function resolveMentionPrefixes(
  prefix: string | string[] | undefined,
): string[] {
  const raw = prefix ?? '@'
  const list = Array.isArray(raw) ? raw : [raw]
  return list.filter((p) => typeof p === 'string' && p.length === 1)
}

export function resolveMentionSplit(
  props: Pick<MentionBaseProps, 'split' | 'separator'>,
): string {
  const s = props.split ?? props.separator ?? ' '
  return s.length === 1 ? s : ' '
}

export function resolveMentionFieldNames(
  props: Pick<MentionBaseProps, 'fieldNames' | 'props' | 'keys'>,
): Required<MentionFieldNames> {
  const merged = {
    ...props.keys,
    ...props.props,
    ...props.fieldNames,
  }
  return {
    value: merged.value ?? 'value',
    label: merged.label ?? 'label',
    disabled: merged.disabled ?? 'disabled',
  }
}

export function normalizeMentionOptions(
  options: MentionRawOption[] | undefined,
  props: Pick<MentionBaseProps, 'fieldNames' | 'props' | 'keys'> = {},
): MentionOption[] {
  const names = resolveMentionFieldNames(props)
  return (options ?? []).map((raw) => {
    if (typeof raw === 'string') {
      return { value: raw, label: raw, disabled: false, raw }
    }
    const value = String(raw[names.value] ?? raw.value ?? raw.label ?? '')
    const label = String(raw[names.label] ?? raw.label ?? value)
    const disabled = Boolean(raw[names.disabled] ?? raw.disabled)
    return { ...raw, value, label, disabled }
  })
}

export function resolveMentionFilterOption(
  props: Pick<MentionBaseProps, 'filterOption' | 'filter'>,
): MentionFilterOption {
  if (props.filterOption !== undefined && props.filterOption !== null) {
    return props.filterOption
  }
  if (props.filter !== undefined && props.filter !== null) return props.filter
  return (pattern, option) => {
    const q = pattern.toLowerCase()
    if (!q) return true
    return (
      String(option.label ?? '')
        .toLowerCase()
        .includes(q) ||
      String(option.value ?? '')
        .toLowerCase()
        .includes(q)
    )
  }
}

export function filterMentionOptions(
  options: MentionOption[],
  pattern: string,
  filterOption: MentionFilterOption,
): MentionOption[] {
  if (filterOption === false) return options.filter((o) => !o.disabled)
  return options.filter((o) => !o.disabled && filterOption(pattern, o))
}

/**
 * 根据光标位置解析当前触发的 mention 片段
 */
export function getMentionMatch(
  value: string,
  cursor: number,
  prefixes: string[],
  split = ' ',
): MentionMatch | null {
  if (cursor < 0 || cursor > value.length || !prefixes.length) return null
  const before = value.slice(0, cursor)
  let start = before.length - 1
  while (start >= 0) {
    const ch = before[start]
    if (ch === split || ch === '\n' || ch === '\r') {
      start += 1
      break
    }
    start -= 1
  }
  if (start < 0) start = 0
  const segment = before.slice(start)
  for (const p of prefixes) {
    if (!segment.startsWith(p)) continue
    const query = segment.slice(p.length)
    if (query.includes(split) || query.includes('\n')) continue
    return { prefix: p, query, start, end: cursor }
  }
  return null
}

export function applyMentionInsert(options: {
  value: string
  start: number
  end: number
  prefix: string
  mentionValue: string
  split: string
}): { next: string; cursor: number } {
  const insert = `${options.prefix}${options.mentionValue}${options.split}`
  const next =
    options.value.slice(0, options.start) + insert + options.value.slice(options.end)
  return { next, cursor: options.start + insert.length }
}

/**
 * 扫描文本中已补全的 mention 区间（按 options 的 value 匹配，最长优先）
 */
export function findMentionRanges(
  text: string,
  prefixes: string[],
  knownValues: string[],
  split = ' ',
  checkIsWhole?: (pattern: string, prefix: string) => boolean,
): MentionRange[] {
  const values = [...new Set(knownValues.filter(Boolean))].sort(
    (a, b) => b.length - a.length,
  )
  if (!text || !prefixes.length || !values.length) return []

  const ranges: MentionRange[] = []
  let i = 0
  while (i < text.length) {
    let matched = false
    const atBoundary =
      i === 0 || text[i - 1] === split || text[i - 1] === '\n' || text[i - 1] === '\r'

    if (atBoundary) {
      for (const p of prefixes) {
        if (!text.startsWith(p, i)) continue
        for (const v of values) {
          const token = `${p}${v}`
          if (!text.startsWith(token, i)) continue
          if (typeof checkIsWhole === 'function' && !checkIsWhole(v, p)) continue
          const after = i + token.length
          const end = text[after] === split ? after + 1 : after
          ranges.push({ start: i, end, prefix: p, value: v })
          i = end
          matched = true
          break
        }
        if (matched) break
      }
    }
    if (!matched) i += 1
  }
  return ranges
}

/** 光标处（或紧邻）可整段处理的 mention */
export function findMentionRangeAtCursor(
  ranges: MentionRange[],
  cursor: number,
  selectionStart: number,
  selectionEnd: number,
): { range: MentionRange; alreadySelected: boolean } | null {
  for (const range of ranges) {
    const alreadySelected =
      selectionStart === range.start && selectionEnd === range.end
    // 光标在 mention 尾部或内部
    if (cursor > range.start && cursor <= range.end) {
      return { range, alreadySelected }
    }
  }
  return null
}

/**
 * whole 删除：光标前若是 `prefix+value+split`（或无 trailing split），整段删掉
 *（保留兼容；组件侧优先走「先选中再删除」）
 */
export function applyMentionWholeDelete(options: {
  value: string
  cursor: number
  prefixes: string[]
  split: string
  knownValues: string[]
  checkIsWhole?: (pattern: string, prefix: string) => boolean
}): { next: string; cursor: number; removed?: { prefix: string; value: string } } | null {
  const { value, cursor, prefixes, split, knownValues, checkIsWhole } = options
  const ranges = findMentionRanges(value, prefixes, knownValues, split, checkIsWhole)
  const hit = findMentionRangeAtCursor(ranges, cursor, cursor, cursor)
  if (!hit) return null
  const { range } = hit
  const next = value.slice(0, range.start) + value.slice(range.end)
  return {
    next,
    cursor: range.start,
    removed: { prefix: range.prefix, value: range.value },
  }
}

function escapeMentionHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** 生成高亮层 HTML（与 textarea 叠字） */
export function buildMentionHighlightHtml(
  text: string,
  ranges: MentionRange[],
  highlightColor?: string,
): string {
  if (!text) return ''
  if (!ranges.length) return escapeMentionHtml(text)

  const styleAttr = highlightColor
    ? ` style="background:${escapeMentionHtml(highlightColor)}"`
    : ''
  let html = ''
  let last = 0
  for (const range of ranges) {
    html += escapeMentionHtml(text.slice(last, range.start))
    html += `<mark class="yp-mention__tag"${styleAttr}>${escapeMentionHtml(
      text.slice(range.start, range.end),
    )}</mark>`
    last = range.end
  }
  html += escapeMentionHtml(text.slice(last))
  return html
}

export function resolveMentionHighlight(
  props: Pick<MentionBaseProps, 'highlight' | 'highlightMentions'>,
): boolean {
  return Boolean(props.highlight ?? props.highlightMentions)
}

export function resolveMentionHighlightColor(
  props: Pick<MentionBaseProps, 'highlightColor'>,
): string | undefined {
  return props.highlightColor || undefined
}

export function resolveMentionClearable(
  props: Pick<MentionBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveMentionReadonly(
  props: Pick<MentionBaseProps, 'readonly' | 'readOnly'>,
): boolean {
  return Boolean(props.readonly ?? props.readOnly)
}

export function resolveMentionType(
  props: Pick<MentionBaseProps, 'type'>,
): MentionInputType {
  return props.type === 'text' ? 'text' : 'textarea'
}

export function resolveMentionAutosize(
  props: Pick<MentionBaseProps, 'autosize' | 'autoSize'>,
): boolean | { minRows?: number; maxRows?: number } {
  return props.autosize ?? props.autoSize ?? false
}

export function resolveMentionEmptyText(
  props: Pick<MentionBaseProps, 'notFoundContent' | 'empty'>,
): string {
  return String(props.notFoundContent ?? props.empty ?? '暂无数据')
}

export function resolveMentionPopupClass(
  props: Pick<
    MentionBaseProps,
    'popperClass' | 'popupClassName' | 'overlayClassName' | 'dropdownClassName'
  >,
): string {
  return (
    props.popperClass ??
    props.popupClassName ??
    props.overlayClassName ??
    props.dropdownClassName ??
    ''
  )
}

export function resolveMentionPlacement(
  props: Pick<MentionBaseProps, 'placement'>,
): MentionPlacement {
  return props.placement === 'top' ? 'top' : 'bottom'
}

export function mentionClassName(
  props: MentionBaseProps & { focused?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size)
  return cx(
    'yp-mention',
    size && `yp-mention--${size}`,
    props.type === 'text' && 'yp-mention--text',
    props.disabled && 'yp-mention--disabled',
    resolveMentionReadonly(props) && 'yp-mention--readonly',
    props.status && props.status !== 'default' && `yp-mention--${props.status}`,
    props.focused && 'yp-mention--focused',
    resolveMentionClearable(props) && 'yp-mention--clearable',
    resolveMentionHighlight(props) && 'yp-mention--highlight',
    extra,
  )
}

export function mentionDropdownClassName(
  props: MentionBaseProps = {},
  extra?: string,
): string {
  return cx(
    'yp-mention__dropdown',
    resolveMentionPlacement(props) === 'top' && 'yp-mention__dropdown--top',
    resolveMentionPopupClass(props),
    extra,
  )
}

export function mentionOptionClassName(
  option: MentionOption,
  active?: boolean,
  extra?: string,
): string {
  return cx(
    'yp-mention__option',
    option.disabled && 'yp-mention__option--disabled',
    active && 'yp-mention__option--active',
    extra,
  )
}

const CARET_MIRROR_PROPS = [
  'direction',
  'boxSizing',
  'width',
  'height',
  'overflowX',
  'overflowY',
  'borderTopWidth',
  'borderRightWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'borderStyle',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'fontStyle',
  'fontVariant',
  'fontWeight',
  'fontStretch',
  'fontSize',
  'fontSizeAdjust',
  'lineHeight',
  'fontFamily',
  'textAlign',
  'textTransform',
  'textIndent',
  'textDecoration',
  'letterSpacing',
  'wordSpacing',
  'tabSize',
  'MozTabSize',
] as const

export interface InputCaretCoordinates {
  top: number
  left: number
  height: number
}

/**
 * 计算 input/textarea 内指定字符位置相对输入框内容区的坐标（镜像法）。
 * 用于将 Mention 下拉锚定到 `@` 旁。
 */
export function getInputCaretCoordinates(
  element: HTMLTextAreaElement | HTMLInputElement,
  position: number,
): InputCaretCoordinates {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { top: 0, left: 0, height: 0 }
  }

  const isInput = element.nodeName === 'INPUT'
  const div = document.createElement('div')
  div.id = 'yp-mention-caret-mirror'
  document.body.appendChild(div)

  const style = div.style
  const computed = window.getComputedStyle(element)

  style.whiteSpace = 'pre-wrap'
  if (!isInput) style.wordWrap = 'break-word'
  style.position = 'absolute'
  style.visibility = 'hidden'
  style.top = '0'
  style.left = '-9999px'

  for (const prop of CARET_MIRROR_PROPS) {
    // @ts-expect-error CSSStyleDeclaration index
    style[prop] = computed[prop]
  }

  if (isInput) style.whiteSpace = 'nowrap'
  style.overflow = 'hidden'

  div.textContent = element.value.substring(0, position)
  if (isInput && div.textContent) {
    div.textContent = div.textContent.replace(/\s/g, '\u00a0')
  }

  const span = document.createElement('span')
  span.textContent = element.value.substring(position) || '.'
  div.appendChild(span)

  const coordinates: InputCaretCoordinates = {
    top: span.offsetTop + Number.parseInt(computed.borderTopWidth, 10),
    left: span.offsetLeft + Number.parseInt(computed.borderLeftWidth, 10),
    height: Number.parseInt(computed.lineHeight, 10) || span.offsetHeight,
  }

  document.body.removeChild(div)
  return coordinates
}

/**
 * 相对 `.yp-mention` 根节点，计算下拉应放置的 left/top（px）。
 * position 一般取 mention 触发符起始下标（`match.start`）。
 */
export function getMentionDropdownOffset(options: {
  root: HTMLElement
  input: HTMLTextAreaElement | HTMLInputElement
  caretIndex: number
  placement?: MentionPlacement
  gap?: number
}): { left: number; top: number } {
  const { root, input, caretIndex, placement = 'bottom', gap = 6 } = options
  const caret = getInputCaretCoordinates(input, caretIndex)
  const rootRect = root.getBoundingClientRect()
  const inputRect = input.getBoundingClientRect()

  const left =
    inputRect.left -
    rootRect.left +
    caret.left -
    input.scrollLeft +
    root.scrollLeft
  const caretBottom =
    inputRect.top -
    rootRect.top +
    caret.top -
    input.scrollTop +
    caret.height +
    root.scrollTop
  const caretTop =
    inputRect.top - rootRect.top + caret.top - input.scrollTop + root.scrollTop

  return {
    left: Math.max(0, left),
    top: placement === 'top' ? Math.max(0, caretTop - gap) : caretBottom + gap,
  }
}
