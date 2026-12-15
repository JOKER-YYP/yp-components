import { encode, renderSVG } from 'uqr'
import { cx } from './common'

/**
 * QRCode 二维码能力并集（对齐 Ant Design / TDesign / Naive UI；Element Plus 无官方组件）
 * @see https://ant.design/components/qr-code
 * @see https://tdesign.tencent.com/vue-next/components/qrcode
 * @see https://www.naiveui.com/zh-CN/os-theme/components/qr-code
 */

export type QRCodeErrorLevel = 'L' | 'M' | 'Q' | 'H'
export type QRCodeRenderType = 'canvas' | 'svg'
export type QRCodeStatus = 'active' | 'expired' | 'loading' | 'scanned'

export type QRCodeIconSize = number | { width: number; height: number }

export interface QRCodeStatusRenderInfo {
  status: Exclude<QRCodeStatus, 'active'>
  onRefresh?: () => void
}

export interface QRCodeBaseProps {
  /** 扫码内容；Ant 支持 string[] */
  value?: string | string[]
  /** 边长 px；Ant/TD 默认 160，Naive 默认 100 */
  size?: number
  /** 前景色 */
  color?: string
  /** 背景色；Ant 默认 transparent；别名 backgroundColor（Naive） */
  bgColor?: string
  backgroundColor?: string
  /** 纠错等级；别名 level（TD）/ errorCorrectionLevel（Naive） */
  errorLevel?: QRCodeErrorLevel
  level?: QRCodeErrorLevel
  errorCorrectionLevel?: QRCodeErrorLevel
  /** Ant：允许抬升纠错等级 */
  boostLevel?: boolean
  /** canvas | svg */
  type?: QRCodeRenderType
  /** 中心 Logo；别名 iconSrc（Naive） */
  icon?: string
  iconSrc?: string
  iconSize?: QRCodeIconSize
  /** Naive：Logo 底板色 / 圆角 */
  iconBackgroundColor?: string
  iconBorderRadius?: number
  /** Ant：是否有边框，默认 true；TD borderless 为反义 */
  bordered?: boolean
  borderless?: boolean
  /** Ant：静区模块数（quiet zone） */
  marginSize?: number
  /** Naive：外层 padding(px) */
  padding?: number
  /** Ant/TD：状态 */
  status?: QRCodeStatus
}

export interface QRCodeResolvedIconSize {
  width: number
  height: number
}

export function resolveQRCodeValue(value?: string | string[]): string {
  if (Array.isArray(value)) return value.filter(Boolean).join('')
  return value ?? ''
}

export function resolveQRCodeErrorLevel(
  props: Pick<
    QRCodeBaseProps,
    'errorLevel' | 'level' | 'errorCorrectionLevel'
  >,
): QRCodeErrorLevel {
  const raw =
    props.errorLevel ?? props.level ?? props.errorCorrectionLevel ?? 'M'
  if (raw === 'L' || raw === 'Q' || raw === 'H' || raw === 'M') return raw
  return 'M'
}

export function resolveQRCodeBgColor(
  props: Pick<QRCodeBaseProps, 'bgColor' | 'backgroundColor'>,
): string {
  return props.bgColor ?? props.backgroundColor ?? '#fff'
}

export function resolveQRCodeIcon(
  props: Pick<QRCodeBaseProps, 'icon' | 'iconSrc'>,
): string {
  return props.icon || props.iconSrc || ''
}

export function resolveQRCodeBordered(
  props: Pick<QRCodeBaseProps, 'bordered' | 'borderless'>,
): boolean {
  if (props.borderless === true) return false
  if (props.bordered === false) return false
  return true
}

export function resolveQRCodeIconSize(
  iconSize: QRCodeIconSize | undefined,
  qrSize: number,
): QRCodeResolvedIconSize {
  if (typeof iconSize === 'number' && Number.isFinite(iconSize)) {
    return { width: iconSize, height: iconSize }
  }
  if (iconSize && typeof iconSize === 'object') {
    return {
      width: iconSize.width ?? 40,
      height: iconSize.height ?? 40,
    }
  }
  const fallback = Math.max(24, Math.round(qrSize * 0.25))
  return { width: fallback, height: fallback }
}

export interface QRCodeEncodeResult {
  matrix: boolean[][]
  modules: number
  version: number
}

export function encodeQRCodeMatrix(
  value: string | string[],
  options?: {
    errorLevel?: QRCodeErrorLevel
    boostLevel?: boolean
    marginSize?: number
  },
): QRCodeEncodeResult {
  const text = resolveQRCodeValue(value)
  const ecc = options?.errorLevel ?? 'M'
  const border =
    typeof options?.marginSize === 'number' && options.marginSize >= 0
      ? Math.floor(options.marginSize)
      : 1
  const result = encode(text || ' ', {
    ecc,
    boostEcc: options?.boostLevel !== false,
    border,
  })
  return {
    matrix: result.data,
    modules: result.size,
    version: result.version,
  }
}

export function buildQRCodeSVG(options: {
  value: string | string[]
  size?: number
  color?: string
  bgColor?: string
  errorLevel?: QRCodeErrorLevel
  boostLevel?: boolean
  marginSize?: number
  icon?: string
  iconSize?: QRCodeResolvedIconSize
  iconBackgroundColor?: string
  iconBorderRadius?: number
}): string {
  const size = options.size ?? 160
  const color = options.color ?? '#000'
  const bgColor = options.bgColor ?? '#fff'
  const text = resolveQRCodeValue(options.value) || ' '
  const border =
    typeof options.marginSize === 'number' && options.marginSize >= 0
      ? Math.floor(options.marginSize)
      : 1
  const encoded = encode(text, {
    ecc: options.errorLevel ?? 'M',
    boostEcc: options.boostLevel !== false,
    border,
  })
  const modules = encoded.size
  const pixelSize = size / modules
  let svg = renderSVG(text, {
    ecc: options.errorLevel ?? 'M',
    boostEcc: options.boostLevel !== false,
    border,
    pixelSize,
    blackColor: color,
    whiteColor: bgColor,
  })
  // 统一输出宽高为 size
  svg = svg.replace(
    /<svg([^>]*)width="[^"]*"([^>]*)height="[^"]*"/,
    `<svg$1width="${size}"$2height="${size}"`,
  )
  if (!svg.includes(`width="${size}"`)) {
    svg = svg.replace('<svg', `<svg width="${size}" height="${size}"`)
  }

  if (options.icon) {
    const iw = options.iconSize?.width ?? Math.round(size * 0.25)
    const ih = options.iconSize?.height ?? iw
    const x = (size - iw) / 2
    const y = (size - ih) / 2
    const pad = Math.max(2, Math.round(Math.min(iw, ih) * 0.12))
    const rx = options.iconBorderRadius ?? Math.round(pad)
    const iconBg = options.iconBackgroundColor ?? bgColor
    const overlay = [
      `<rect x="${x - pad}" y="${y - pad}" width="${iw + pad * 2}" height="${ih + pad * 2}" rx="${rx}" fill="${iconBg}"/>`,
      `<image href="${escapeXmlAttr(options.icon)}" x="${x}" y="${y}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid meet"/>`,
    ].join('')
    svg = svg.replace('</svg>', `${overlay}</svg>`)
  }
  return svg
}

function escapeXmlAttr(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export async function drawQRCodeToCanvas(
  canvas: HTMLCanvasElement,
  options: {
    value: string | string[]
    size?: number
    color?: string
    bgColor?: string
    errorLevel?: QRCodeErrorLevel
    boostLevel?: boolean
    marginSize?: number
    icon?: string
    iconSize?: QRCodeResolvedIconSize
    iconBackgroundColor?: string
    iconBorderRadius?: number
  },
): Promise<void> {
  const size = options.size ?? 160
  const color = options.color ?? '#000'
  const bgColor = options.bgColor ?? '#fff'
  const { matrix, modules } = encodeQRCodeMatrix(options.value, {
    errorLevel: options.errorLevel,
    boostLevel: options.boostLevel,
    marginSize: options.marginSize,
  })
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.fillStyle = bgColor
  ctx.fillRect(0, 0, size, size)
  const mod = size / modules
  ctx.fillStyle = color
  for (let y = 0; y < modules; y++) {
    for (let x = 0; x < modules; x++) {
      if (matrix[y]![x]) ctx.fillRect(x * mod, y * mod, mod + 0.5, mod + 0.5)
    }
  }

  if (!options.icon) return
  const iw = options.iconSize?.width ?? Math.round(size * 0.25)
  const ih = options.iconSize?.height ?? iw
  const x = (size - iw) / 2
  const y = (size - ih) / 2
  const pad = Math.max(2, Math.round(Math.min(iw, ih) * 0.12))
  const rx = options.iconBorderRadius ?? Math.round(pad)
  const iconBg = options.iconBackgroundColor ?? bgColor
  roundRect(ctx, x - pad, y - pad, iw + pad * 2, ih + pad * 2, rx)
  ctx.fillStyle = iconBg
  ctx.fill()
  try {
    const img = await loadImage(options.icon)
    ctx.drawImage(img, x, y, iw, ih)
  } catch {
    // icon 加载失败时保留底板，不影响二维码主体
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('QRCode icon load failed'))
    img.src = src
  })
}

export function qrcodeClassName(
  props?: Partial<QRCodeBaseProps> & {
    bordered?: boolean
    status?: QRCodeStatus
    type?: QRCodeRenderType
  },
  extra?: string,
): string {
  const bordered = resolveQRCodeBordered(props ?? {})
  const status = props?.status ?? 'active'
  const type = props?.type ?? 'canvas'
  return cx(
    'yp-qrcode',
    bordered && 'yp-qrcode--bordered',
    !bordered && 'yp-qrcode--borderless',
    status !== 'active' && `yp-qrcode--${status}`,
    type === 'svg' && 'yp-qrcode--svg',
    extra,
  )
}

export function qrcodeStatusLabel(status: QRCodeStatus): string {
  if (status === 'expired') return '二维码已过期'
  if (status === 'loading') return '加载中'
  if (status === 'scanned') return '已扫描'
  return ''
}

/** @deprecated 使用 encodeQRCodeMatrix；保留兼容旧调用 */
export { hashToQrMatrix, matrixToDataUrl } from './qrcode-matrix'
