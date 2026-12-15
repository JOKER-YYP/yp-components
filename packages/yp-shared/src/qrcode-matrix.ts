import { encode } from 'uqr'

/**
 * @deprecated 非标准图案；请使用 encodeQRCodeMatrix / drawQRCodeToCanvas
 * 保留以免破坏旧引用。
 */
export function hashToQrMatrix(text: string, size = 21): boolean[][] {
  const n = size % 2 === 0 ? size + 1 : size
  const matrix: boolean[][] = Array.from({ length: n }, () => Array(n).fill(false))
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const seed = h ^ (x * 374761393) ^ (y * 668265263)
      const v = Math.imul(seed ^ (seed >>> 13), 1274126177)
      matrix[y]![x] = ((v ^ (v >>> 16)) >>> 0) % 3 === 0
    }
  }
  const mark = (ox: number, oy: number) => {
    for (let dy = 0; dy < 7; dy++) {
      for (let dx = 0; dx < 7; dx++) {
        const on =
          dx === 0 ||
          dx === 6 ||
          dy === 0 ||
          dy === 6 ||
          (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4)
        if (oy + dy < n && ox + dx < n) matrix[oy + dy]![ox + dx] = on
      }
    }
  }
  mark(0, 0)
  mark(n - 7, 0)
  mark(0, n - 7)
  return matrix
}

/** 标准 QR 矩阵转 DataURL（PNG） */
export function matrixToDataUrl(
  matrix: boolean[][],
  moduleSize = 4,
  color = '#000',
  bgColor = '#fff',
): string {
  if (typeof document === 'undefined') return ''
  const rows = matrix.length
  const cols = matrix[0]?.length ?? rows
  const canvas = document.createElement('canvas')
  canvas.width = cols * moduleSize
  canvas.height = rows * moduleSize
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  ctx.fillStyle = bgColor
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = color
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (matrix[y]![x])
        ctx.fillRect(x * moduleSize, y * moduleSize, moduleSize, moduleSize)
    }
  }
  return canvas.toDataURL('image/png')
}

/** 便捷：文本 → 标准 QR DataURL */
export function textToQRCodeDataUrl(
  text: string,
  options?: {
    size?: number
    color?: string
    bgColor?: string
    errorLevel?: 'L' | 'M' | 'Q' | 'H'
    marginSize?: number
  },
): string {
  if (typeof document === 'undefined') return ''
  const size = options?.size ?? 160
  const border =
    typeof options?.marginSize === 'number' ? options.marginSize : 1
  const { data, size: modules } = encode(text || ' ', {
    ecc: options?.errorLevel ?? 'M',
    border,
  })
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  const bg = options?.bgColor ?? '#fff'
  const fg = options?.color ?? '#000'
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, size, size)
  const mod = size / modules
  ctx.fillStyle = fg
  for (let y = 0; y < modules; y++) {
    for (let x = 0; x < modules; x++) {
      if (data[y]![x]) ctx.fillRect(x * mod, y * mod, mod + 0.5, mod + 0.5)
    }
  }
  return canvas.toDataURL('image/png')
}
