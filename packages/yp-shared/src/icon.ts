import { cx, normalizeSize, type ComponentSize } from './common'

/** Naive depth：1 最深（接近正文色）→ 5 最浅 */
export type IconDepth = 1 | 2 | 3 | 4 | 5 | '1' | '2' | '3' | '4' | '5'

/**
 * Icon 为样式容器，不内置图标库（对齐 Naive / Element el-icon）。
 * 图标内容通过 default 插槽 / children，或 component 传入。
 */
export interface IconBaseProps {
  /** 尺寸：数字默认 px；也可传 'sm'/'md'/'lg'、'small'/'medium'/'large'、'1em' 等 */
  size?: number | string | ComponentSize | 'small' | 'medium' | 'large'
  /** 颜色，默认继承父级 currentColor */
  color?: string
  /** 旋转动画（Element is-loading / Ant spin） */
  spin?: boolean
  /** 静态旋转角度（度，Ant rotate） */
  rotate?: number
  /** 色阶深度（Naive depth） */
  depth?: IconDepth
}

const SIZE_TOKEN: Record<'sm' | 'md' | 'lg', string> = {
  sm: '14px',
  md: '16px',
  lg: '20px',
}

export function resolveIconSize(
  size?: IconBaseProps['size'],
): string | undefined {
  if (size == null || size === '') return undefined
  if (typeof size === 'number') return `${size}px`
  const raw = String(size).trim()
  if (raw === 'small' || raw === 'sm' || raw === 'medium' || raw === 'md' || raw === 'large' || raw === 'lg') {
    return SIZE_TOKEN[normalizeSize(raw)]
  }
  // 纯数字字符串 → px
  if (/^\d+(\.\d+)?$/.test(raw)) return `${raw}px`
  return raw
}

export function resolveIconDepth(depth?: IconDepth): number | undefined {
  if (depth == null) return undefined
  const n = typeof depth === 'string' ? Number(depth) : depth
  if (n >= 1 && n <= 5) return n
  return undefined
}

export function iconClassName(props: IconBaseProps = {}, extra?: string): string {
  const depth = resolveIconDepth(props.depth)
  return cx(
    'yp-icon',
    props.spin && 'yp-icon--spin',
    depth != null && `yp-icon--depth-${depth}`,
    extra,
  )
}

export function iconInlineStyle(props: IconBaseProps = {}): Record<string, string> {
  const style: Record<string, string> = {}
  const size = resolveIconSize(props.size)
  if (size) {
    style.fontSize = size
    style.width = size
    style.height = size
  }
  if (props.color) style.color = props.color
  // spin 时用 CSS animation，避免与 rotate transform 冲突
  if (props.rotate != null && !props.spin) {
    style.transform = `rotate(${props.rotate}deg)`
  }
  return style
}
