import { cx } from './common'

/**
 * Watermark 水印能力并集（对齐 Ant Design / Element Plus / TDesign / Naive UI）
 * @see https://ant.design/components/watermark
 * @see https://element-plus.org/zh-CN/component/watermark.html
 * @see https://tdesign.tencent.com/vue-next/components/watermark
 * @see https://www.naiveui.com/zh-CN/os-theme/components/watermark
 */

export interface WatermarkFont {
  color?: string
  fontSize?: number | string
  fontWeight?: 'normal' | 'lighter' | 'bold' | 'bolder' | 'light' | 'weight' | number
  fontFamily?: string
  fontStyle?: 'none' | 'normal' | 'italic' | 'oblique'
  textAlign?: CanvasTextAlign
  /** EP */
  textBaseline?: CanvasTextBaseline
  /** EP：多行文字间距 */
  fontGap?: number
}

export interface WatermarkTextItem {
  text: string
  font?: WatermarkFont
}

export type WatermarkContent = string | WatermarkTextItem

/** TD watermarkContent 单项 */
export interface WatermarkContentConfig {
  text?: string | string[]
  url?: string
  /** TD 内联字体色等 */
  fontColor?: string
  fontSize?: number
  fontFamily?: string
  fontWeight?: WatermarkFont['fontWeight']
  lineSpace?: number
}

export interface WatermarkBaseProps {
  /** 文字内容；Ant 支持 WatermarkText；Naive 可用 \\n 多行 */
  content?: WatermarkContent | WatermarkContent[]
  /** TD：对象/混排内容 */
  watermarkContent?: WatermarkContentConfig | WatermarkContentConfig[]
  /** 图片水印（优先）；TD 亦可用 watermarkContent.url */
  image?: string
  /** 单元宽高；Ant/EP 文字默认约 120×64 */
  width?: number
  height?: number
  /** 间距 [x,y]；别名 x/y（TD）、xGap/yGap（Naive） */
  gap?: [number, number]
  x?: number
  y?: number
  xGap?: number
  yGap?: number
  /** 相对左上角偏移，默认 gap/2；别名 xOffset/yOffset（Naive） */
  offset?: [number, number]
  xOffset?: number
  yOffset?: number
  rotate?: number
  /** Naive：整层额外旋转 */
  globalRotate?: number
  font?: WatermarkFont
  /** 扁平字体别名（Naive） */
  fontSize?: number
  fontColor?: string
  fontFamily?: string
  fontStyle?: WatermarkFont['fontStyle']
  fontWeight?: WatermarkFont['fontWeight']
  textAlign?: CanvasTextAlign
  lineHeight?: number
  /** TD：多行间距 */
  lineSpace?: number
  /** TD：整体透明度 0–1 */
  alpha?: number
  /** Naive：图片透明度 */
  imageOpacity?: number
  zIndex?: number
  /** Ant：透传给弹层（文档能力；实现为 CSS 变量标记） */
  inherit?: boolean
  /** Naive：全屏固定水印 */
  fullscreen?: boolean
  /** Naive：交错铺满（双份半格偏移） */
  cross?: boolean
  /** TD：是否允许重复（false 则仅画一次） */
  isRepeat?: boolean
  /** TD：是否可被删；false 时 MutationObserver 自动恢复 */
  removable?: boolean
  /** Naive：下层内容是否可选中 */
  selectable?: boolean
}

export interface WatermarkResolvedGap {
  x: number
  y: number
}

export interface WatermarkResolvedOffset {
  x: number
  y: number
}

export interface WatermarkResolvedFont {
  color: string
  fontSize: number
  fontWeight: string | number
  fontFamily: string
  fontStyle: string
  textAlign: CanvasTextAlign
  textBaseline: CanvasTextBaseline
  lineGap: number
}

export interface WatermarkResolvedLine {
  text: string
  font: WatermarkResolvedFont
}

export function resolveWatermarkGap(
  props: Pick<WatermarkBaseProps, 'gap' | 'x' | 'y' | 'xGap' | 'yGap'>,
): WatermarkResolvedGap {
  const g = props.gap
  const x = props.xGap ?? props.x ?? g?.[0] ?? 100
  const y = props.yGap ?? props.y ?? g?.[1] ?? 100
  return { x: Math.max(0, Number(x) || 0), y: Math.max(0, Number(y) || 0) }
}

export function resolveWatermarkOffset(
  props: Pick<WatermarkBaseProps, 'offset' | 'xOffset' | 'yOffset'>,
  gap: WatermarkResolvedGap,
): WatermarkResolvedOffset {
  const ox = props.xOffset ?? props.offset?.[0]
  const oy = props.yOffset ?? props.offset?.[1]
  return {
    x: typeof ox === 'number' ? ox : gap.x / 2,
    y: typeof oy === 'number' ? oy : gap.y / 2,
  }
}

export function resolveWatermarkFont(
  props: Pick<
    WatermarkBaseProps,
    | 'font'
    | 'fontSize'
    | 'fontColor'
    | 'fontFamily'
    | 'fontStyle'
    | 'fontWeight'
    | 'textAlign'
    | 'lineHeight'
    | 'lineSpace'
    | 'alpha'
  >,
  override?: WatermarkFont & { fontColor?: string; lineSpace?: number },
): WatermarkResolvedFont {
  const f = { ...props.font, ...override }
  const fontSize = Number(
    f.fontSize ?? props.fontSize ?? 16,
  )
  let color =
    f.color ??
    override?.fontColor ??
    props.fontColor ??
    props.font?.color ??
    'rgba(0,0,0,0.15)'
  const alpha = props.alpha
  if (typeof alpha === 'number' && alpha >= 0 && alpha <= 1) {
    color = applyAlphaToColor(color, alpha)
  }
  const lineGap =
    override?.lineSpace ??
    f.fontGap ??
    props.lineSpace ??
    props.lineHeight ??
    Math.round(fontSize * 0.3)
  return {
    color,
    fontSize: Number.isFinite(fontSize) ? fontSize : 16,
    fontWeight: normalizeFontWeight(f.fontWeight ?? props.fontWeight ?? 'normal'),
    fontFamily: f.fontFamily ?? props.fontFamily ?? 'sans-serif',
    fontStyle: (f.fontStyle ?? props.fontStyle ?? 'normal') as string,
    textAlign: (f.textAlign ?? props.textAlign ?? 'center') as CanvasTextAlign,
    textBaseline: (f.textBaseline ?? 'middle') as CanvasTextBaseline,
    lineGap: Math.max(0, Number(lineGap) || 0),
  }
}

function normalizeFontWeight(
  w: WatermarkFont['fontWeight'] | undefined,
): string | number {
  if (w === 'light' || w === 'lighter') return 'lighter'
  if (w === 'weight' || w === 'bold' || w === 'bolder') return w === 'weight' ? 'bold' : w
  return w ?? 'normal'
}

function applyAlphaToColor(color: string, alpha: number): string {
  const a = Math.max(0, Math.min(1, alpha))
  const rgba = color.match(
    /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i,
  )
  if (rgba) {
    return `rgba(${rgba[1]}, ${rgba[2]}, ${rgba[3]}, ${a})`
  }
  if (color.startsWith('#') && (color.length === 7 || color.length === 4)) {
    let hex = color.slice(1)
    if (hex.length === 3) {
      hex = hex
        .split('')
        .map((c) => c + c)
        .join('')
    }
    const r = parseInt(hex.slice(0, 2), 16)
    const g = parseInt(hex.slice(2, 4), 16)
    const b = parseInt(hex.slice(4, 6), 16)
    return `rgba(${r}, ${g}, ${b}, ${a})`
  }
  return color
}

export function resolveWatermarkLines(
  props: Pick<
    WatermarkBaseProps,
    | 'content'
    | 'watermarkContent'
    | 'font'
    | 'fontSize'
    | 'fontColor'
    | 'fontFamily'
    | 'fontStyle'
    | 'fontWeight'
    | 'textAlign'
    | 'lineHeight'
    | 'lineSpace'
    | 'alpha'
  >,
): WatermarkResolvedLine[] {
  const lines: WatermarkResolvedLine[] = []

  const pushText = (text: string, fontOverride?: WatermarkFont & { fontColor?: string; lineSpace?: number }) => {
    const parts = String(text).split('\n')
    for (const part of parts) {
      if (part === '' && parts.length === 1) {
        lines.push({ text: '', font: resolveWatermarkFont(props, fontOverride) })
      } else if (part !== '' || parts.length > 1) {
        lines.push({ text: part, font: resolveWatermarkFont(props, fontOverride) })
      }
    }
  }

  const wc = props.watermarkContent
  if (wc) {
    const list = Array.isArray(wc) ? wc : [wc]
    for (const item of list) {
      if (item.text != null) {
        const texts = Array.isArray(item.text) ? item.text : [item.text]
        for (const t of texts) {
          pushText(t, {
            color: item.fontColor,
            fontColor: item.fontColor,
            fontSize: item.fontSize,
            fontFamily: item.fontFamily,
            fontWeight: item.fontWeight,
            lineSpace: item.lineSpace,
          })
        }
      }
    }
  }

  const content = props.content
  if (content != null) {
    const list = Array.isArray(content) ? content : [content]
    for (const item of list) {
      if (typeof item === 'string') pushText(item)
      else if (item && typeof item === 'object' && 'text' in item) {
        pushText(item.text, item.font)
      }
    }
  }

  return lines.filter((l) => l.text !== '' || lines.length === 1)
}

export function resolveWatermarkImage(
  props: Pick<WatermarkBaseProps, 'image' | 'watermarkContent'>,
): string {
  if (props.image) return props.image
  const wc = props.watermarkContent
  if (!wc) return ''
  const list = Array.isArray(wc) ? wc : [wc]
  for (const item of list) {
    if (item.url) return item.url
  }
  return ''
}

function fontCss(font: WatermarkResolvedFont): string {
  const style = font.fontStyle === 'none' ? 'normal' : font.fontStyle
  return `${style} ${font.fontWeight} ${font.fontSize}px ${font.fontFamily}`
}

function measureLines(
  ctx: CanvasRenderingContext2D,
  lines: WatermarkResolvedLine[],
): { width: number; height: number } {
  let maxW = 0
  let h = 0
  lines.forEach((line, i) => {
    ctx.font = fontCss(line.font)
    const m = ctx.measureText(line.text || ' ')
    maxW = Math.max(maxW, m.width)
    h += line.font.fontSize
    if (i < lines.length - 1) h += line.font.lineGap
  })
  return { width: maxW, height: h || 16 }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.referrerPolicy = 'no-referrer'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('watermark image load failed'))
    img.src = src
  })
}

export interface WatermarkPaintResult {
  url: string
  /** background-size */
  size: [number, number]
}

export interface WatermarkPaintOptions extends WatermarkBaseProps {
  /** 覆盖默认内容（内部用） */
}

export async function buildWatermarkDataUrl(
  props: WatermarkPaintOptions,
): Promise<WatermarkPaintResult | null> {
  if (typeof document === 'undefined') return null
  const gap = resolveWatermarkGap(props)
  const lines = resolveWatermarkLines(props)
  const imageSrc = resolveWatermarkImage(props)
  const rotate = props.rotate ?? -22
  const cross = props.cross === true
  const ratio = Math.max(1, window.devicePixelRatio || 1)

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  let markW = props.width
  let markH = props.height
  let img: HTMLImageElement | null = null

  if (imageSrc) {
    try {
      img = await loadImage(imageSrc)
      markW = markW ?? (img.naturalWidth || 120)
      markH = markH ?? (img.naturalHeight || 64)
    } catch {
      img = null
    }
  }

  if (!img) {
    if (!lines.length || (lines.length === 1 && !lines[0]!.text)) {
      if (!imageSrc) return null
    }
    const measured = measureLines(ctx, lines.length ? lines : [{ text: ' ', font: resolveWatermarkFont(props) }])
    markW = markW ?? Math.ceil(measured.width)
    markH = markH ?? Math.ceil(measured.height)
  }

  markW = Math.max(1, markW ?? 120)
  markH = Math.max(1, markH ?? 64)

  // 旋转后的轴对齐包围盒，避免单元画布把斜向文字裁掉一角
  const rad = (Math.abs(rotate) * Math.PI) / 180
  const cos = Math.abs(Math.cos(rad))
  const sin = Math.abs(Math.sin(rad))
  const boxW = Math.max(1, Math.ceil(markW * cos + markH * sin))
  const boxH = Math.max(1, Math.ceil(markW * sin + markH * cos))

  const tileW = boxW + gap.x
  const tileH = boxH + gap.y
  // cross：画布放大一倍，交错绘制第二份
  const canvasW = (cross ? tileW * 2 : tileW) * ratio
  const canvasH = (cross ? tileH * 2 : tileH) * ratio
  canvas.width = canvasW
  canvas.height = canvasH
  ctx.scale(ratio, ratio)

  const drawMark = (ox: number, oy: number) => {
    ctx.save()
    ctx.translate(ox + boxW / 2, oy + boxH / 2)
    ctx.rotate((rotate * Math.PI) / 180)
    if (img) {
      const opacity =
        typeof props.imageOpacity === 'number'
          ? props.imageOpacity
          : typeof props.alpha === 'number'
            ? props.alpha
            : 1
      ctx.globalAlpha = Math.max(0, Math.min(1, opacity))
      ctx.drawImage(img, -markW / 2, -markH / 2, markW, markH)
      ctx.globalAlpha = 1
    } else if (lines.length) {
      const totalH = lines.reduce((sum, line, i) => {
        return sum + line.font.fontSize + (i < lines.length - 1 ? line.font.lineGap : 0)
      }, 0)
      let y = -totalH / 2
      for (const line of lines) {
        ctx.font = fontCss(line.font)
        ctx.fillStyle = line.font.color
        ctx.textAlign = line.font.textAlign
        ctx.textBaseline = 'top'
        const x =
          line.font.textAlign === 'left' || line.font.textAlign === 'start'
            ? -markW / 2
            : line.font.textAlign === 'right' || line.font.textAlign === 'end'
              ? markW / 2
              : 0
        ctx.fillText(line.text, x, y)
        y += line.font.fontSize + line.font.lineGap
      }
    }
    ctx.restore()
  }

  drawMark(0, 0)
  if (cross) {
    drawMark(tileW, tileH)
  }

  return {
    url: canvas.toDataURL(),
    size: cross ? [tileW * 2, tileH * 2] : [tileW, tileH],
  }
}

export function applyWatermarkLayerStyle(
  el: HTMLElement,
  paint: WatermarkPaintResult,
  props: Pick<
    WatermarkBaseProps,
    | 'offset'
    | 'xOffset'
    | 'yOffset'
    | 'gap'
    | 'x'
    | 'y'
    | 'xGap'
    | 'yGap'
    | 'zIndex'
    | 'isRepeat'
    | 'globalRotate'
    | 'fullscreen'
  >,
) {
  const gap = resolveWatermarkGap(props)
  const offset = resolveWatermarkOffset(props, gap)
  el.style.zIndex = String(props.zIndex ?? 9)
  el.style.backgroundImage = `url('${paint.url}')`
  el.style.backgroundSize = `${paint.size[0]}px ${paint.size[1]}px`
  el.style.backgroundRepeat = props.isRepeat === false ? 'no-repeat' : 'repeat'
  el.style.backgroundPosition = `${offset.x}px ${offset.y}px`
  el.style.pointerEvents = 'none'
  el.style.position = props.fullscreen ? 'fixed' : 'absolute'
  if (props.fullscreen) {
    el.style.inset = '0'
    el.style.width = '100vw'
    el.style.height = '100vh'
  } else {
    el.style.inset = '0'
    el.style.width = '100%'
    el.style.height = '100%'
  }
  if (props.globalRotate) {
    el.style.transform = `rotate(${props.globalRotate}deg)`
    el.style.transformOrigin = 'center center'
  } else {
    el.style.transform = ''
  }
}

export function watermarkClassName(
  props?: Partial<WatermarkBaseProps> & { fullscreen?: boolean },
  extra?: string,
): string {
  return cx(
    'yp-watermark',
    props?.fullscreen && 'yp-watermark--fullscreen',
    props?.selectable === false && 'yp-watermark--unselectable',
    props?.inherit && 'yp-watermark--inherit',
    extra,
  )
}
