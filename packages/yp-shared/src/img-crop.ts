/** 图片裁切：独立 ImageCrop + 上传前 ImgCrop 共用 */

/** ImgCrop → Upload 注入键（三端共用） */
export const YC_IMG_CROP_KEY = 'ycImgCrop'

export type ImgCropOpenFn = (file: File) => Promise<File | false>

/** 裁切框矩形（预览区画布坐标） */
export interface CropRect {
  x: number
  y: number
  width: number
  height: number
}

export interface CropImageRect {
  x: number
  y: number
  width: number
  height: number
}

/**
 * 独立裁切组件配置
 * - aspect 为 number：等比例（锁定宽高比）
 * - aspect 为 false / null：自由调整裁剪形状
 */
export interface ImageCropBaseProps {
  /** 图片地址（File 场景由上层转 objectURL） */
  src?: string
  /** 宽高比；false/null 表示自由比例 */
  aspect?: number | false | null
  /** 是否允许拖动裁切框，默认 true */
  movable?: boolean
  /** 是否允许拖拽手柄调整裁切框，默认 true */
  resizable?: boolean
  /** 是否显示缩放，默认 true */
  zoomable?: boolean
  /** 是否以弹层展示，默认 false（内联） */
  modal?: boolean
  /** 弹层标题 */
  modalTitle?: string
  /** 弹层是否可见（modal 模式） */
  open?: boolean
  visible?: boolean
  /** 预览区边长，默认 320 */
  viewSize?: number
  /** 初始裁切框相对预览区比例 0-1，默认 0.8 */
  cropBoxRatio?: number
  /** 裁切框最小边长（px），默认 40 */
  minCropSize?: number
  /** 输出质量 0-1，默认 0.9 */
  quality?: number
  /** 输出 mime，默认 image/jpeg */
  outputType?: string
  minZoom?: number
  maxZoom?: number
  /** 默认缩放 */
  defaultZoom?: number
}

/** 上传前裁切包装（antd-img-crop 对齐） */
export interface ImgCropBaseProps
  extends Pick<
    ImageCropBaseProps,
    | 'aspect'
    | 'movable'
    | 'resizable'
    | 'zoomable'
    | 'modalTitle'
    | 'viewSize'
    | 'cropBoxRatio'
    | 'minCropSize'
    | 'quality'
    | 'outputType'
    | 'minZoom'
    | 'maxZoom'
  > {
  /** 非图片是否直接跳过裁切，默认 true */
  skipNonImage?: boolean
  /** @deprecated 请用 aspect；保留兼容 */
  rotationSlider?: boolean
}

export interface CropViewState {
  zoom: number
  offsetX: number
  offsetY: number
  crop: CropRect
}

export function resolveImageCropAspect(
  props: Pick<ImageCropBaseProps, 'aspect'>,
): number | false {
  const a = props.aspect
  if (a === false || a === null || a === undefined) return false
  return a > 0 ? a : false
}

/** @deprecated 兼容旧调用；自由比例时回退为 1 */
export function resolveImgCropAspect(props: Pick<ImgCropBaseProps, 'aspect'>): number {
  const a = resolveImageCropAspect(props)
  return a === false ? 1 : a
}

export function resolveImgCropQuality(
  props: Pick<ImageCropBaseProps, 'quality'>,
): number {
  const q = props.quality
  if (q == null) return 0.9
  return Math.min(1, Math.max(0.1, q))
}

export function resolveImageCropViewSize(
  props: Pick<ImageCropBaseProps, 'viewSize'>,
): number {
  const v = props.viewSize
  return v != null && v > 0 ? v : 320
}

export function resolveImageCropMinSize(
  props: Pick<ImageCropBaseProps, 'minCropSize'>,
): number {
  const v = props.minCropSize
  return v != null && v > 0 ? v : 40
}

export function resolveImageCropOpen(
  props: Pick<ImageCropBaseProps, 'open' | 'visible'>,
): boolean {
  if (props.open != null) return Boolean(props.open)
  if (props.visible != null) return Boolean(props.visible)
  return false
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('image load failed'))
    }
    img.src = url
  })
}

export function loadImageFromSrc(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('image load failed'))
    img.src = src
  })
}

export function getContainSize(
  imgW: number,
  imgH: number,
  boxW: number,
  boxH: number,
): { width: number; height: number } {
  const r = Math.min(boxW / imgW, boxH / imgH)
  return { width: imgW * r, height: imgH * r }
}

export function createInitialCropRect(
  viewSize: number,
  aspect: number | false,
  cropBoxRatio = 0.8,
): CropRect {
  const max = viewSize * Math.min(1, Math.max(0.1, cropBoxRatio))
  let width: number
  let height: number
  if (aspect === false) {
    width = max
    height = max
  } else {
    width = max
    height = width / aspect
    if (height > max) {
      height = max
      width = height * aspect
    }
  }
  return {
    x: (viewSize - width) / 2,
    y: (viewSize - height) / 2,
    width,
    height,
  }
}

export function clampCropRect(
  rect: CropRect,
  viewSize: number,
  minSize: number,
): CropRect {
  let { x, y, width, height } = rect
  width = Math.max(minSize, Math.min(width, viewSize))
  height = Math.max(minSize, Math.min(height, viewSize))
  x = Math.min(Math.max(0, x), viewSize - width)
  y = Math.min(Math.max(0, y), viewSize - height)
  return { x, y, width, height }
}

export type CropResizeHandle = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'

/** 按手柄调整裁切框；aspect 为 number 时等比例 */
export function resizeCropRect(
  start: CropRect,
  handle: CropResizeHandle,
  dx: number,
  dy: number,
  viewSize: number,
  minSize: number,
  aspect: number | false,
): CropRect {
  let { x, y, width, height } = start
  const right = x + width
  const bottom = y + height

  const applyFree = () => {
    if (handle.includes('e')) width = right - x + dx
    if (handle.includes('s')) height = bottom - y + dy
    if (handle.includes('w')) {
      const nextX = x + dx
      width = right - nextX
      x = nextX
    }
    if (handle.includes('n')) {
      const nextY = y + dy
      height = bottom - nextY
      y = nextY
    }
  }

  if (aspect === false) {
    applyFree()
  } else {
    // 等比例：以对角/单边主轴驱动
    const ratio = aspect
    if (handle === 'e' || handle === 'w') {
      const nextW = handle === 'e' ? width + dx : width - dx
      width = nextW
      height = width / ratio
      if (handle === 'w') x = right - width
      y = start.y + (start.height - height) / 2
    } else if (handle === 'n' || handle === 's') {
      const nextH = handle === 's' ? height + dy : height - dy
      height = nextH
      width = height * ratio
      if (handle === 'n') y = bottom - height
      x = start.x + (start.width - width) / 2
    } else {
      // 角点：以水平变化为主，纵向按比例
      const nextW =
        handle.includes('e') ? width + dx : width - dx
      width = nextW
      height = width / ratio
      if (handle.includes('w')) x = right - width
      if (handle.includes('n')) y = bottom - height
      // se/sw：y 不变；ne/nw：已用 bottom 锚定
      if (handle === 'se' || handle === 'sw') {
        y = start.y
      }
    }
  }

  return clampCropRect({ x, y, width, height }, viewSize, minSize)
}

export function moveCropRect(
  start: CropRect,
  dx: number,
  dy: number,
  viewSize: number,
): CropRect {
  return clampCropRect(
    { ...start, x: start.x + dx, y: start.y + dy },
    viewSize,
    Math.min(start.width, start.height),
  )
}

export function getImageDrawRect(
  naturalW: number,
  naturalH: number,
  viewSize: number,
  zoom: number,
  offsetX: number,
  offsetY: number,
): CropImageRect {
  const base = getContainSize(naturalW, naturalH, viewSize, viewSize)
  const width = base.width * zoom
  const height = base.height * zoom
  return {
    width,
    height,
    x: (viewSize - width) / 2 + offsetX,
    y: (viewSize - height) / 2 + offsetY,
  }
}

/** 按裁切框 + 图片绘制矩形输出 Blob */
export async function cropImageByRect(
  img: HTMLImageElement,
  options: {
    viewSize: number
    crop: CropRect
    zoom: number
    offsetX: number
    offsetY: number
    quality?: number
    outputType?: string
  },
): Promise<Blob> {
  const { viewSize, crop, zoom, offsetX, offsetY } = options
  const draw = getImageDrawRect(
    img.naturalWidth,
    img.naturalHeight,
    viewSize,
    zoom,
    offsetX,
    offsetY,
  )

  const scaleX = img.naturalWidth / draw.width
  const scaleY = img.naturalHeight / draw.height
  const sx = (crop.x - draw.x) * scaleX
  const sy = (crop.y - draw.y) * scaleY
  const sw = crop.width * scaleX
  const sh = crop.height * scaleY

  const outW = Math.max(1, Math.round(sw))
  const outH = Math.max(1, Math.round(sh))
  const canvas = document.createElement('canvas')
  canvas.width = outW
  canvas.height = outH
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas unsupported')
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH)

  const type = options.outputType || 'image/jpeg'
  const quality = options.quality ?? 0.9
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error('crop failed'))
        else resolve(blob)
      },
      type,
      quality,
    )
  })
}

/** @deprecated 兼容旧居中固定框算法 */
export async function cropImageToBlob(
  img: HTMLImageElement,
  options: {
    aspect: number
    viewSize: number
    cropBoxRatio?: number
    zoom: number
    offsetX: number
    offsetY: number
    quality?: number
    outputType?: string
  },
): Promise<Blob> {
  const crop = createInitialCropRect(
    options.viewSize,
    options.aspect > 0 ? options.aspect : 1,
    options.cropBoxRatio ?? 0.8,
  )
  return cropImageByRect(img, {
    viewSize: options.viewSize,
    crop,
    zoom: options.zoom,
    offsetX: options.offsetX,
    offsetY: options.offsetY,
    quality: options.quality,
    outputType: options.outputType,
  })
}

export function blobToImageFile(blob: Blob, originalName: string, outputType?: string): File {
  const type = outputType || blob.type || 'image/jpeg'
  const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg'
  const base = originalName.replace(/\.[^.]+$/, '') || 'cropped'
  return new File([blob], `${base}.${ext}`, { type, lastModified: Date.now() })
}

export async function cropFileToImageFile(
  file: File,
  state: CropViewState,
  options: {
    viewSize?: number
    quality?: number
    outputType?: string
  } = {},
): Promise<File> {
  const img = await loadImageFromFile(file)
  const viewSize = options.viewSize ?? 320
  const blob = await cropImageByRect(img, {
    viewSize,
    crop: state.crop,
    zoom: state.zoom,
    offsetX: state.offsetX,
    offsetY: state.offsetY,
    quality: options.quality,
    outputType: options.outputType,
  })
  return blobToImageFile(blob, file.name, options.outputType)
}

export const IMAGE_CROP_HANDLES: CropResizeHandle[] = [
  'nw',
  'n',
  'ne',
  'e',
  'se',
  's',
  'sw',
  'w',
]
