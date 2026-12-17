import { cx } from './common'

export type JsonViewerValue =
  | null
  | boolean
  | number
  | string
  | JsonViewerValue[]
  | { [key: string]: JsonViewerValue }

export interface JsonViewerBaseProps {
  /** 对象或 JSON 字符串 */
  value?: unknown
  data?: unknown
  source?: unknown
  /** 默认展开层数 @default 2 */
  defaultExpandDepth?: number
  /** 根是否默认展开 @default true */
  defaultExpandAll?: boolean
  className?: string
  customClass?: string
}

export function resolveJsonViewerSource(
  props: Pick<JsonViewerBaseProps, 'value' | 'data' | 'source'>,
): unknown {
  if (props.value !== undefined) return props.value
  if (props.data !== undefined) return props.data
  if (props.source !== undefined) return props.source
  return undefined
}

export function parseJsonViewerValue(raw: unknown): unknown {
  if (typeof raw === 'string') {
    const s = raw.trim()
    if (!s) return undefined
    try {
      return JSON.parse(s)
    } catch {
      return raw
    }
  }
  return raw
}

export function resolveJsonViewerExpandDepth(
  props: Pick<JsonViewerBaseProps, 'defaultExpandDepth' | 'defaultExpandAll'>,
): number {
  if (props.defaultExpandAll === true) return Number.POSITIVE_INFINITY
  const n = Number(props.defaultExpandDepth ?? 2)
  return Number.isFinite(n) && n >= 0 ? n : 2
}

export function jsonValueType(
  value: unknown,
): 'null' | 'boolean' | 'number' | 'string' | 'array' | 'object' {
  if (value === null) return 'null'
  if (Array.isArray(value)) return 'array'
  const t = typeof value
  if (t === 'boolean' || t === 'number' || t === 'string') return t
  return 'object'
}

export function jsonViewerClassName(
  options?: { className?: string },
  extra?: string,
): string {
  return cx('yp-json-viewer', options?.className, extra)
}

export function formatJsonPrimitive(value: unknown): string {
  if (value === null) return 'null'
  if (typeof value === 'string') return JSON.stringify(value)
  return String(value)
}
