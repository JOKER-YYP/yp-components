import { cx, normalizeSize, type ComponentSize, type ComponentStatus } from './common'

export type InputTagTrigger = 'Enter' | 'Space' | 'Enter,Space' | string

/**
 * InputTag / TagInput / DynamicTags 配置并集
 * Element Plus InputTag · TDesign TagInput · Naive DynamicTags · Ant Select tags 相关能力
 */
export interface InputTagBaseProps {
  size?: ComponentSize | 'small' | 'medium' | 'large' | 'default'
  disabled?: boolean
  readonly?: boolean
  placeholder?: string
  block?: boolean
  /** 最大标签数；Ant maxCount / TD max */
  max?: number
  maxCount?: number
  /** EP / TD clearable；Ant allowClear */
  clearable?: boolean
  allowClear?: boolean
  /** Naive：标签是否可关闭，默认 true */
  closable?: boolean
  /** Ant / TD / Naive 校验态 */
  status?: ComponentStatus
  /** EP：触发添加的按键，默认 Enter */
  trigger?: InputTagTrigger
  /** EP delimiter；TD separators：匹配时拆分添加 */
  delimiter?: string | RegExp
  separators?: Array<string | RegExp>
  /** EP：失焦时是否保存输入，默认 true */
  saveOnBlur?: boolean
  /** 是否允许重复标签，默认 false */
  allowDuplicate?: boolean
  duplicate?: boolean
  /** EP collapse-tags；TD minCollapsedNum */
  collapseTags?: boolean
  maxCollapseTags?: number
  minCollapsedNum?: number
  collapseTagsTooltip?: boolean
  /** EP draggable；TD dragSort */
  draggable?: boolean
  dragSort?: boolean
  /** 单标签输入最大长度 */
  maxlength?: number | string
  maxLength?: number | string
  /** 原生 */
  id?: string
  name?: string
  autofocus?: boolean
  autocomplete?: string
}

export function resolveInputTagMax(
  props: Pick<InputTagBaseProps, 'max' | 'maxCount'>,
): number | undefined {
  const n = props.max ?? props.maxCount
  return n != null && n >= 0 ? n : undefined
}

export function resolveInputTagClearable(
  props: Pick<InputTagBaseProps, 'clearable' | 'allowClear'>,
): boolean {
  return Boolean(props.clearable ?? props.allowClear)
}

export function resolveInputTagClosable(
  props: Pick<InputTagBaseProps, 'closable'>,
): boolean {
  return props.closable !== false
}

export function resolveInputTagAllowDuplicate(
  props: Pick<InputTagBaseProps, 'allowDuplicate' | 'duplicate'>,
): boolean {
  return Boolean(props.allowDuplicate ?? props.duplicate)
}

export function resolveInputTagSaveOnBlur(
  props: Pick<InputTagBaseProps, 'saveOnBlur'>,
): boolean {
  return props.saveOnBlur !== false
}

export function resolveInputTagDraggable(
  props: Pick<InputTagBaseProps, 'draggable' | 'dragSort'>,
): boolean {
  return Boolean(props.draggable ?? props.dragSort)
}

export function resolveInputTagCollapseCount(
  props: Pick<InputTagBaseProps, 'collapseTags' | 'maxCollapseTags' | 'minCollapsedNum'>,
): number | false {
  if (!props.collapseTags && props.minCollapsedNum == null) return false
  if (props.minCollapsedNum != null && props.minCollapsedNum >= 0) return props.minCollapsedNum
  if (props.maxCollapseTags != null && props.maxCollapseTags >= 0) return props.maxCollapseTags
  if (props.collapseTags) return 1
  return false
}

export function resolveInputTagMaxLength(
  props: Pick<InputTagBaseProps, 'maxlength' | 'maxLength'>,
): number | undefined {
  const raw = props.maxlength ?? props.maxLength
  if (raw == null || raw === '') return undefined
  const n = Number(raw)
  return Number.isFinite(n) ? n : undefined
}

export function resolveInputTagTriggers(
  props: Pick<InputTagBaseProps, 'trigger'>,
): string[] {
  const raw = props.trigger || 'Enter'
  return String(raw)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

export function isInputTagTriggerKey(key: string, triggers: string[]): boolean {
  const normalized = key === ' ' ? 'Space' : key
  return triggers.some((t) => {
    const x = t.trim()
    if (x === 'Space' || x === ' ') return normalized === 'Space' || key === ' '
    return x.toLowerCase() === normalized.toLowerCase()
  })
}

export function resolveInputTagDelimiters(
  props: Pick<InputTagBaseProps, 'delimiter' | 'separators'>,
): Array<string | RegExp> {
  const list: Array<string | RegExp> = []
  if (props.delimiter != null && props.delimiter !== '') list.push(props.delimiter)
  if (props.separators?.length) list.push(...props.separators)
  return list
}

/** 按分隔符拆分输入；无分隔符时返回单段（若非空） */
export function splitInputTagDraft(
  draft: string,
  delimiters: Array<string | RegExp>,
): string[] {
  const text = draft.trim()
  if (!text) return []
  if (!delimiters.length) return [text]

  let parts: string[] = [draft]
  for (const d of delimiters) {
    const next: string[] = []
    for (const part of parts) {
      if (typeof d === 'string') {
        next.push(...part.split(d))
      } else {
        next.push(...part.split(d))
      }
    }
    parts = next
  }
  return parts.map((p) => p.trim()).filter(Boolean)
}

export function canAddInputTag(
  tags: string[],
  candidate: string,
  options: {
    max?: number
    allowDuplicate?: boolean
  } = {},
): boolean {
  const value = candidate.trim()
  if (!value) return false
  if (options.max != null && tags.length >= options.max) return false
  if (!options.allowDuplicate && tags.includes(value)) return false
  return true
}

export function appendInputTags(
  tags: string[],
  candidates: string[],
  options: {
    max?: number
    allowDuplicate?: boolean
  } = {},
): { next: string[]; added: string[] } {
  const next = [...tags]
  const added: string[] = []
  for (const raw of candidates) {
    const value = raw.trim()
    if (!canAddInputTag(next, value, options)) continue
    next.push(value)
    added.push(value)
  }
  return { next, added }
}

export function moveInputTag(tags: string[], from: number, to: number): string[] {
  if (from < 0 || to < 0 || from >= tags.length || to >= tags.length || from === to) {
    return tags
  }
  const next = [...tags]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

export function collapseInputTags(
  tags: string[],
  keep: number | false,
): { visible: string[]; collapsed: string[]; collapsedCount: number } {
  if (keep === false || keep < 0 || tags.length <= keep) {
    return { visible: tags, collapsed: [], collapsedCount: 0 }
  }
  const visible = tags.slice(0, keep)
  const collapsed = tags.slice(keep)
  return { visible, collapsed, collapsedCount: collapsed.length }
}

export function inputTagClassName(
  props: InputTagBaseProps & { focused?: boolean } = {},
  extra?: string,
): string {
  const size = normalizeSize(props.size === 'default' ? 'md' : props.size)
  return cx(
    'yp-input-tag',
    size !== 'md' && `yp-input-tag--${size}`,
    props.disabled && 'yp-input-tag--disabled',
    props.readonly && 'yp-input-tag--readonly',
    props.block && 'yp-input-tag--block',
    props.status && `yp-input-tag--${props.status}`,
    props.focused && 'yp-input-tag--focused',
    extra,
  )
}
