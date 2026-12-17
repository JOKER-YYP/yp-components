import { cx } from './common'

export type DiffViewMode = 'unified' | 'split'
export type DiffLineType = 'equal' | 'add' | 'remove'

export interface DiffLine {
  type: DiffLineType
  oldText?: string
  newText?: string
  oldNo?: number | null
  newNo?: number | null
}

export interface DiffBaseProps {
  oldValue?: string
  newValue?: string
  /** unified | split @default unified */
  mode?: DiffViewMode
  className?: string
  customClass?: string
}

export function resolveDiffMode(
  props: Pick<DiffBaseProps, 'mode'>,
): DiffViewMode {
  return props.mode === 'split' ? 'split' : 'unified'
}

export function resolveDiffText(value?: string): string {
  return value == null ? '' : String(value)
}

/**
 * 简易 LCS 行 diff（适合中小文本；无外部依赖）
 */
export function computeLineDiff(oldText: string, newText: string): DiffLine[] {
  const a = oldText.replace(/\r\n?/g, '\n').split('\n')
  const b = newText.replace(/\r\n?/g, '\n').split('\n')
  const n = a.length
  const m = b.length
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    Array.from({ length: m + 1 }, () => 0),
  )
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[i][j] =
        a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }

  const lines: DiffLine[] = []
  let i = 0
  let j = 0
  let oldNo = 1
  let newNo = 1
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      lines.push({
        type: 'equal',
        oldText: a[i],
        newText: b[j],
        oldNo: oldNo++,
        newNo: newNo++,
      })
      i += 1
      j += 1
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      lines.push({
        type: 'remove',
        oldText: a[i],
        oldNo: oldNo++,
        newNo: null,
      })
      i += 1
    } else {
      lines.push({
        type: 'add',
        newText: b[j],
        oldNo: null,
        newNo: newNo++,
      })
      j += 1
    }
  }
  while (i < n) {
    lines.push({
      type: 'remove',
      oldText: a[i++],
      oldNo: oldNo++,
      newNo: null,
    })
  }
  while (j < m) {
    lines.push({
      type: 'add',
      newText: b[j++],
      oldNo: null,
      newNo: newNo++,
    })
  }
  return lines
}

export function diffClassName(
  options?: { mode?: DiffViewMode; className?: string },
  extra?: string,
): string {
  return cx(
    'yp-diff',
    options?.mode && `yp-diff--${options.mode}`,
    options?.className,
    extra,
  )
}

export function diffLineClassName(type: DiffLineType): string {
  return cx('yp-diff__line', `yp-diff__line--${type}`)
}
