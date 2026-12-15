import { cx } from './common'

/**
 * StreamText 流式吐字
 * - 按 chunk / speed 逐字展示全文，适用于 AI 回复、打字机效果
 * - content 尾部追加时从当前已显示位置继续（模拟 SSE）
 */

export type StreamTextCursor = boolean | string

export interface StreamTextBaseProps {
  /** 完整文本（Naive / 通用） */
  content?: string
  /** 别名 */
  text?: string
  /** 每次前进字符数 @default 1 */
  chunk?: number
  chunkSize?: number
  /** 步进间隔，毫秒 @default 35 */
  speed?: number
  interval?: number
  /** 打字中光标；false 关闭；string 自定义字符 @default true */
  cursor?: StreamTextCursor
  /** 内容变化时自动播放 @default true */
  active?: boolean
  /** 为 true 时立即展示全文 */
  instant?: boolean
  /** false 暂停步进 */
  playing?: boolean
  /** 块级容器（多行对话气泡） */
  block?: boolean
}

export function resolveStreamTextContent(
  props: Pick<StreamTextBaseProps, 'content' | 'text'>,
): string {
  return props.content ?? props.text ?? ''
}

export function resolveStreamTextChunk(props: Pick<StreamTextBaseProps, 'chunk' | 'chunkSize'>): number {
  const raw = props.chunk ?? props.chunkSize ?? 1
  const n = Math.floor(Number(raw))
  return Number.isFinite(n) && n > 0 ? n : 1
}

export function resolveStreamTextSpeed(
  props: Pick<StreamTextBaseProps, 'speed' | 'interval'>,
): number {
  const raw = props.speed ?? props.interval ?? 35
  const n = Number(raw)
  return Number.isFinite(n) && n >= 0 ? n : 35
}

export function resolveStreamTextCursor(
  props: Pick<StreamTextBaseProps, 'cursor'>,
): { show: boolean; char: string } {
  const c = props.cursor
  if (c === false) return { show: false, char: '' }
  if (typeof c === 'string' && c.length > 0) return { show: true, char: c }
  return { show: true, char: '▍' }
}

export function resolveStreamTextActive(props: Pick<StreamTextBaseProps, 'active'>): boolean {
  return props.active !== false
}

export function resolveStreamTextInstant(props: Pick<StreamTextBaseProps, 'instant'>): boolean {
  return props.instant === true
}

export function resolveStreamTextPlaying(props: Pick<StreamTextBaseProps, 'playing'>): boolean {
  return props.playing !== false
}

export function streamTextClassName(options?: {
  typing?: boolean
  block?: boolean
  className?: string
}): string {
  return cx(
    'yp-stream-text',
    options?.block && 'yp-stream-text--block',
    options?.typing && 'yp-stream-text--typing',
    options?.className,
  )
}

/** content 变更时计算应保留的已显示长度（流式追加） */
export function resolveStreamTextResumeIndex(
  prevFull: string,
  prevIndex: number,
  nextFull: string,
): number {
  if (!nextFull) return 0
  const displayed = prevFull.slice(0, Math.min(prevIndex, prevFull.length))
  if (displayed && nextFull.startsWith(displayed)) {
    return displayed.length
  }
  if (prevFull && nextFull.startsWith(prevFull) && prevIndex >= prevFull.length) {
    return prevFull.length
  }
  return 0
}

export function sliceStreamTextVisible(full: string, index: number): string {
  if (!full) return ''
  const i = Math.max(0, Math.min(index, full.length))
  return full.slice(0, i)
}