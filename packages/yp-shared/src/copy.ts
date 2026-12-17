import { cx } from './common'
import { copyTypographyText } from './typography'

/**
 * Copy 一键复制
 * - Ant Typography.copyable / Naive 复制按钮
 */

export type CopyStatus = 'idle' | 'copied' | 'error'

export interface CopyBaseProps {
  /** 要复制的文本；缺省取默认插槽纯文本 */
  text?: string
  /** 复制成功后展示文案的时长 ms @default 2000 */
  timeout?: number
  /** 按钮文案 */
  label?: string
  /** 复制成功文案 @default '已复制' */
  copiedLabel?: string
  /** 失败文案 @default '复制失败' */
  errorLabel?: string
  /** 禁用 */
  disabled?: boolean
  /** 块级按钮 @default false */
  block?: boolean
  className?: string
  customClass?: string
}

export function resolveCopyText(props: Pick<CopyBaseProps, 'text'>, slotText?: string): string {
  if (props.text != null) return String(props.text)
  return String(slotText ?? '')
}

export function resolveCopyTimeout(props: Pick<CopyBaseProps, 'timeout'>): number {
  const n = Number(props.timeout ?? 2000)
  return Number.isFinite(n) && n >= 0 ? n : 2000
}

export function resolveCopyLabel(
  props: Pick<CopyBaseProps, 'label' | 'copiedLabel' | 'errorLabel'>,
  status: CopyStatus,
): string {
  if (status === 'copied') return props.copiedLabel?.trim() || '已复制'
  if (status === 'error') return props.errorLabel?.trim() || '复制失败'
  return props.label?.trim() || '复制'
}

export function copyClassName(
  options?: {
    disabled?: boolean
    status?: CopyStatus
    block?: boolean
    className?: string
  },
  extra?: string,
): string {
  return cx(
    'yp-copy',
    options?.block && 'yp-copy--block',
    options?.disabled && 'yp-copy--disabled',
    options?.status === 'copied' && 'yp-copy--copied',
    options?.status === 'error' && 'yp-copy--error',
    options?.className,
    extra,
  )
}

export async function copyText(text: string): Promise<boolean> {
  return copyTypographyText(text)
}
