export type ComponentSize = 'sm' | 'md' | 'lg'
export type ComponentTheme = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type ComponentStatus = 'default' | 'error' | 'warning' | 'success'

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function normalizeSize(
  size?: ComponentSize | 'small' | 'medium' | 'middle' | 'large' | 'default' | number | string,
): ComponentSize {
  if (size === 'small' || size === 'sm') return 'sm'
  if (size === 'large' || size === 'lg') return 'lg'
  if (size === 'medium' || size === 'middle' || size === 'md' || size === 'default') return 'md'
  if (typeof size === 'number') return 'md'
  return 'md'
}

export function sizeToGap(size: ComponentSize | number | [number, number] = 'md'): string {
  if (Array.isArray(size)) return `${size[0]}px ${size[1]}px`
  if (typeof size === 'number') return `${size}px`
  if (size === 'sm') return 'var(--yp-space-2)'
  if (size === 'lg') return 'var(--yp-space-4)'
  return 'var(--yp-space-3)'
}
