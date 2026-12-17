/**
 * Capture 长图导出工具（基于 modern-screenshot）
 */

import { domToBlob, domToJpeg, domToPng } from 'modern-screenshot'

export type CaptureImageType = 'png' | 'jpeg'
/**
 * - full：截取容器内完整内容（默认）
 * - pick：多选条目后纵向拼接成长图（QQ 聊天多选转发场景）
 */
export type CaptureMode = 'full' | 'pick'

export type CaptureItemKey = string | number

export interface CaptureBaseProps {
  /** 像素比 / 清晰度倍率 @default 2 */
  scale?: number
  /** 导出背景色 @default '#ffffff' */
  backgroundColor?: string
  /** 图片格式 @default 'png' */
  type?: CaptureImageType
  /** JPEG 质量 0~1 @default 0.92 */
  quality?: number
  /** 下载文件名 @default 'capture.png' */
  filename?: string
  /** 是否显示内置导出按钮 @default false */
  showAction?: boolean
  /** 内置按钮文案 @default '导出长图' */
  actionText?: string
  /** 禁用导出 @default false */
  disabled?: boolean
  /**
   * 导出模式
   * @default 'full'
   */
  mode?: CaptureMode
  /**
   * pick 模式下条目选择器
   * @default '[data-yp-capture-item]'
   */
  itemSelector?: string
  /** pick：已选条目 key（配合 data-yp-capture-key） */
  selectedKeys?: CaptureItemKey[]
  /** pick：拼接时条目间距（px） @default 0 */
  itemGap?: number
  /** pick：最小选中数量，导出前校验 @default 1 */
  minSelect?: number
}

export interface CaptureOptions {
  scale?: number
  backgroundColor?: string
  type?: CaptureImageType
  quality?: number
  /** 额外过滤；默认已排除 [data-yp-capture-ignore] */
  filter?: ((node: Node) => boolean) | null
  timeout?: number
}

export interface CaptureStitchOptions extends CaptureOptions {
  /** 拼接间距 px @default 0 */
  gap?: number
  /** 拼接画布宽度；默认取条目 / 头尾最大 offsetWidth */
  width?: number
  /** 拼接头（品牌栏等），夹在条目上方 */
  header?: HTMLElement | null
  /** 拼接尾（二维码 / 广告等），夹在条目下方 */
  footer?: HTMLElement | null
}

export interface CaptureResult {
  dataURL: string
  blob?: Blob
  width: number
  height: number
}

export const CAPTURE_IGNORE_ATTR = 'data-yp-capture-ignore'
/** 可多选拼接的条目标记 */
export const CAPTURE_ITEM_ATTR = 'data-yp-capture-item'
/** 条目稳定 key；缺省时用 DOM 顺序下标 */
export const CAPTURE_ITEM_KEY_ATTR = 'data-yp-capture-key'

export function resolveCaptureScale(props: Pick<CaptureBaseProps, 'scale'>): number {
  const n = Number(props.scale ?? 2)
  return Number.isFinite(n) && n > 0 ? n : 2
}

export function resolveCaptureBackground(
  props: Pick<CaptureBaseProps, 'backgroundColor'>,
): string {
  return props.backgroundColor?.trim() || '#ffffff'
}

export function resolveCaptureType(
  props: Pick<CaptureBaseProps, 'type'>,
): CaptureImageType {
  return props.type === 'jpeg' ? 'jpeg' : 'png'
}

export function resolveCaptureQuality(
  props: Pick<CaptureBaseProps, 'quality'>,
): number {
  const n = Number(props.quality ?? 0.92)
  if (!Number.isFinite(n)) return 0.92
  return Math.min(1, Math.max(0, n))
}

export function resolveCaptureFilename(
  props: Pick<CaptureBaseProps, 'filename' | 'type'>,
): string {
  const type = resolveCaptureType(props)
  const raw = props.filename?.trim()
  if (!raw) return `capture.${type === 'jpeg' ? 'jpg' : 'png'}`
  if (/\.(png|jpe?g|webp)$/i.test(raw)) return raw
  return `${raw}.${type === 'jpeg' ? 'jpg' : 'png'}`
}

export function resolveCaptureMode(
  props: Pick<CaptureBaseProps, 'mode'>,
): CaptureMode {
  return props.mode === 'pick' ? 'pick' : 'full'
}

export function resolveCaptureItemSelector(
  props: Pick<CaptureBaseProps, 'itemSelector'>,
): string {
  const raw = props.itemSelector?.trim()
  return raw || `[${CAPTURE_ITEM_ATTR}]`
}

export function resolveCaptureItemGap(
  props: Pick<CaptureBaseProps, 'itemGap'>,
): number {
  const n = Number(props.itemGap ?? 0)
  return Number.isFinite(n) && n >= 0 ? n : 0
}

export function resolveCaptureMinSelect(
  props: Pick<CaptureBaseProps, 'minSelect'>,
): number {
  const n = Number(props.minSelect ?? 1)
  if (!Number.isFinite(n) || n < 1) return 1
  return Math.floor(n)
}

export function captureClassName(options?: {
  disabled?: boolean
  capturing?: boolean
  pick?: boolean
  className?: string
}): string {
  const parts = ['yp-capture']
  if (options?.disabled) parts.push('yp-capture--disabled')
  if (options?.capturing) parts.push('yp-capture--capturing')
  if (options?.pick) parts.push('yp-capture--pick')
  if (options?.className) parts.push(options.className)
  return parts.filter(Boolean).join(' ')
}

export function listCaptureItemElements(
  root: HTMLElement,
  selector = `[${CAPTURE_ITEM_ATTR}]`,
): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => root.contains(el),
  )
}

export function resolveCaptureItemKey(
  el: HTMLElement,
  index: number,
): CaptureItemKey {
  const raw = el.getAttribute(CAPTURE_ITEM_KEY_ATTR)
  if (raw != null && raw !== '') {
    const asNum = Number(raw)
    if (String(asNum) === raw && Number.isFinite(asNum)) return asNum
    return raw
  }
  return index
}

export function normalizeCaptureKeys(
  keys: CaptureItemKey[] | null | undefined,
): CaptureItemKey[] {
  if (!keys?.length) return []
  const seen = new Set<string>()
  const out: CaptureItemKey[] = []
  for (const key of keys) {
    const id = String(key)
    if (seen.has(id)) continue
    seen.add(id)
    out.push(key)
  }
  return out
}

export function toggleCaptureKey(
  keys: CaptureItemKey[],
  key: CaptureItemKey,
): CaptureItemKey[] {
  const id = String(key)
  const has = keys.some((k) => String(k) === id)
  if (has) return keys.filter((k) => String(k) !== id)
  return [...keys, key]
}

/** 按 DOM 顺序取出已选条目 */
export function resolveSelectedCaptureElements(
  root: HTMLElement,
  selectedKeys: CaptureItemKey[],
  selector = `[${CAPTURE_ITEM_ATTR}]`,
): HTMLElement[] {
  const items = listCaptureItemElements(root, selector)
  if (!selectedKeys.length) return []
  const wanted = new Set(selectedKeys.map(String))
  return items.filter((el, index) =>
    wanted.has(String(resolveCaptureItemKey(el, index))),
  )
}

function defaultCaptureFilter(node: Node, extra?: CaptureOptions['filter']): boolean {
  if (extra && !extra(node)) return false
  if (!(node instanceof Element)) return true
  if (node.hasAttribute(CAPTURE_IGNORE_ATTR)) return false
  if (node.closest(`[${CAPTURE_IGNORE_ATTR}]`)) return false
  return true
}

function buildScreenshotOptions(options: CaptureOptions = {}) {
  const scale = resolveCaptureScale(options)
  const backgroundColor = resolveCaptureBackground(options)
  const quality = resolveCaptureQuality(options)
  const extraFilter = options.filter
  return {
    scale,
    backgroundColor,
    quality,
    timeout: options.timeout ?? 30000,
    filter: (node: Node) => defaultCaptureFilter(node, extraFilter),
  }
}

function readImageSize(dataURL: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      resolve({
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
      })
    }
    img.onerror = () => resolve({ width: 0, height: 0 })
    img.src = dataURL
  })
}

export async function captureElementToDataURL(
  element: HTMLElement,
  options: CaptureOptions = {},
): Promise<CaptureResult> {
  if (!element) throw new Error('Capture target element is required')
  const opts = buildScreenshotOptions(options)
  const type = resolveCaptureType(options)
  const dataURL =
    type === 'jpeg'
      ? await domToJpeg(element, opts)
      : await domToPng(element, opts)
  const size = await readImageSize(dataURL)
  return { dataURL, ...size }
}

export async function captureElementToBlob(
  element: HTMLElement,
  options: CaptureOptions = {},
): Promise<CaptureResult> {
  if (!element) throw new Error('Capture target element is required')
  const opts = buildScreenshotOptions(options)
  const type = resolveCaptureType(options)
  const mime = type === 'jpeg' ? 'image/jpeg' : 'image/png'
  const blob = await domToBlob(element, { ...opts, type: mime })
  const dataURL = await blobToDataURL(blob)
  const size = await readImageSize(dataURL)
  return { dataURL, blob, ...size }
}

export function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(reader.error || new Error('Failed to read blob'))
    reader.readAsDataURL(blob)
  })
}

export function downloadDataURL(dataURL: string, filename: string): void {
  const link = document.createElement('a')
  link.href = dataURL
  link.download = filename
  link.rel = 'noopener'
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

export async function captureAndDownload(
  element: HTMLElement,
  options: CaptureOptions & { filename?: string } = {},
): Promise<CaptureResult> {
  const result = await captureElementToDataURL(element, options)
  downloadDataURL(
    result.dataURL,
    resolveCaptureFilename({
      filename: options.filename,
      type: resolveCaptureType(options),
    }),
  )
  return result
}

function prepareStitchClone(source: HTMLElement): HTMLElement {
  const clone = source.cloneNode(true) as HTMLElement
  clone.querySelectorAll(`[${CAPTURE_IGNORE_ATTR}]`).forEach((node) => {
    node.parentElement?.removeChild(node)
  })
  clone.classList.remove('yp-capture-item--selected')
  clone.removeAttribute('data-yp-capture-selected')
  return clone
}

function measureCaptureWidth(el: HTMLElement | null | undefined): number {
  if (!el) return 0
  return el.offsetWidth || el.clientWidth || 0
}

function appendStitchPart(host: HTMLElement, source: HTMLElement) {
  const clone = prepareStitchClone(source)
  clone.style.boxSizing = 'border-box'
  clone.style.width = '100%'
  clone.style.flexShrink = '0'
  host.appendChild(clone)
}

function createStitchHost(
  elements: HTMLElement[],
  options: CaptureStitchOptions,
): HTMLElement {
  const backgroundColor = resolveCaptureBackground(options)
  const gap = Number.isFinite(Number(options.gap)) ? Math.max(0, Number(options.gap)) : 0
  const header = options.header ?? null
  const footer = options.footer ?? null
  const width =
    options.width && options.width > 0
      ? options.width
      : Math.max(
          ...elements.map((el) => measureCaptureWidth(el)),
          measureCaptureWidth(header),
          measureCaptureWidth(footer),
          320,
        )

  const host = document.createElement('div')
  host.className = 'yp-capture-stitch'
  host.style.cssText = [
    'position:fixed',
    'left:-99999px',
    'top:0',
    'z-index:-1',
    'box-sizing:border-box',
    `width:${width}px`,
    `background:${backgroundColor}`,
    'display:flex',
    'flex-direction:column',
    `gap:${gap}px`,
    'pointer-events:none',
  ].join(';')

  if (header) appendStitchPart(host, header)
  for (const el of elements) appendStitchPart(host, el)
  if (footer) appendStitchPart(host, footer)
  return host
}

function assertStitchPayload(
  elements: HTMLElement[],
  options: CaptureStitchOptions,
) {
  if (elements.length) return
  if (options.header || options.footer) return
  throw new Error('No capture items to stitch')
}

/**
 * 将多个 DOM 节点按顺序克隆到离屏容器，再导出为一张长图
 *（用于聊天多选消息拼接等场景；可带 header/footer）
 */
export async function captureElementsStitchedToDataURL(
  elements: HTMLElement[],
  options: CaptureStitchOptions = {},
): Promise<CaptureResult> {
  assertStitchPayload(elements, options)
  const host = createStitchHost(elements, options)
  document.body.appendChild(host)
  try {
    // 等一帧让布局与图片资源生效
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve())
    })
    return await captureElementToDataURL(host, options)
  } finally {
    host.remove()
  }
}

export async function captureElementsStitchedToBlob(
  elements: HTMLElement[],
  options: CaptureStitchOptions = {},
): Promise<CaptureResult> {
  assertStitchPayload(elements, options)
  const host = createStitchHost(elements, options)
  document.body.appendChild(host)
  try {
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve())
    })
    return await captureElementToBlob(host, options)
  } finally {
    host.remove()
  }
}

export async function captureElementsStitchedAndDownload(
  elements: HTMLElement[],
  options: CaptureStitchOptions & { filename?: string } = {},
): Promise<CaptureResult> {
  const result = await captureElementsStitchedToDataURL(elements, options)
  downloadDataURL(
    result.dataURL,
    resolveCaptureFilename({
      filename: options.filename,
      type: resolveCaptureType(options),
    }),
  )
  return result
}
