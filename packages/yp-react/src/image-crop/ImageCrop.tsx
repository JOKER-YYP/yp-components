import React, { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import {
  IMAGE_CROP_HANDLES,
  blobToImageFile,
  createInitialCropRect,
  cropImageByRect,
  getImageDrawRect,
  loadImageFromSrc,
  moveCropRect,
  resizeCropRect,
  resolveImageCropAspect,
  resolveImageCropMinSize,
  resolveImageCropOpen,
  resolveImageCropViewSize,
  resolveImgCropQuality,
  type CropRect,
  type CropResizeHandle,
  type ImageCropBaseProps,
} from 'yp-shared'

export interface ImageCropProps extends ImageCropBaseProps {
  showActions?: boolean
  fileName?: string
  onConfirm?: (payload: { blob: Blob; file: File }) => void
  onCancel?: () => void
  onChange?: (crop: CropRect) => void
  onOpenChange?: (open: boolean) => void
}

type DragMode =
  | { type: 'image'; x: number; y: number; ox: number; oy: number }
  | { type: 'move'; x: number; y: number; start: CropRect }
  | { type: 'resize'; x: number; y: number; start: CropRect; handle: CropResizeHandle }

function Stage(props: {
  src?: string
  viewSize: number
  imageStyle: CSSProperties
  cropBoxStyle: CSSProperties
  resizable: boolean
  onStagePointerDown: (e: React.PointerEvent) => void
  onStagePointerMove: (e: React.PointerEvent) => void
  onStagePointerUp: () => void
  hitHandle: (e: React.PointerEvent, handle: CropResizeHandle) => void
}) {
  return (
    <div
      className="yp-img-crop__stage"
      style={{ width: props.viewSize, height: props.viewSize }}
      onPointerDown={props.onStagePointerDown}
      onPointerMove={props.onStagePointerMove}
      onPointerUp={props.onStagePointerUp}
      onPointerCancel={props.onStagePointerUp}
    >
      {props.src ? (
        <img className="yp-img-crop__image" src={props.src} alt="" draggable={false} style={props.imageStyle} />
      ) : null}
      <div className="yp-img-crop__shade" />
      <div
        className={['yp-img-crop__box', props.resizable ? 'yp-img-crop__box--resizable' : ''].filter(Boolean).join(' ')}
        style={props.cropBoxStyle}
      >
        {props.resizable
          ? IMAGE_CROP_HANDLES.map((handle) => (
              <span
                key={handle}
                className={`yp-img-crop__handle yp-img-crop__handle--${handle}`}
                onPointerDown={(e) => props.hitHandle(e, handle)}
              />
            ))
          : null}
      </div>
    </div>
  )
}

export const ImageCrop = React.forwardRef<
  {
    getCropBlob: () => Promise<Blob | null>
    getCropFile: (name?: string) => Promise<File | null>
    reset: () => void
  },
  ImageCropProps
>(function ImageCrop(props, ref) {
  const {
    src,
    aspect: aspectProp,
    movable = true,
    resizable = true,
    zoomable = true,
    modal = false,
    modalTitle = '编辑图片',
    open,
    visible,
    viewSize: viewSizeProp,
    cropBoxRatio = 0.8,
    minCropSize,
    quality: qualityProp,
    outputType = 'image/jpeg',
    minZoom = 1,
    maxZoom = 3,
    defaultZoom = 1,
    showActions = true,
    fileName = 'cropped.jpg',
    onConfirm,
    onCancel,
    onChange,
    onOpenChange,
  } = props

  const viewSize = resolveImageCropViewSize({ viewSize: viewSizeProp })
  const aspect = resolveImageCropAspect({ aspect: aspectProp })
  const minCrop = resolveImageCropMinSize({ minCropSize })
  const quality = resolveImgCropQuality({ quality: qualityProp })
  const isOpen = modal ? resolveImageCropOpen({ open, visible }) : true

  const [zoom, setZoom] = useState(defaultZoom)
  const [offsetX, setOffsetX] = useState(0)
  const [offsetY, setOffsetY] = useState(0)
  const [crop, setCrop] = useState<CropRect>(() =>
    createInitialCropRect(viewSize, aspect, cropBoxRatio),
  )
  const [natural, setNatural] = useState({ w: 0, h: 0 })
  const sourceImageRef = useRef<HTMLImageElement | null>(null)
  const dragRef = useRef<DragMode | null>(null)

  const resetView = useCallback(() => {
    setZoom(defaultZoom)
    setOffsetX(0)
    setOffsetY(0)
    setCrop(createInitialCropRect(viewSize, aspect, cropBoxRatio))
  }, [aspect, cropBoxRatio, defaultZoom, viewSize])

  useEffect(() => {
    let cancelled = false
    sourceImageRef.current = null
    setNatural({ w: 0, h: 0 })
    if (!src) return
    void loadImageFromSrc(src)
      .then((img) => {
        if (cancelled) return
        sourceImageRef.current = img
        setNatural({ w: img.naturalWidth, h: img.naturalHeight })
        resetView()
      })
      .catch(() => {
        if (!cancelled) sourceImageRef.current = null
      })
    return () => {
      cancelled = true
    }
  }, [src, resetView])

  useEffect(() => {
    setCrop(createInitialCropRect(viewSize, aspect, cropBoxRatio))
  }, [aspect, cropBoxRatio, viewSize])

  const imageStyle = useMemo((): CSSProperties => {
    if (!natural.w || !natural.h) return { display: 'none' }
    const draw = getImageDrawRect(natural.w, natural.h, viewSize, zoom, offsetX, offsetY)
    return { width: draw.width, height: draw.height, left: draw.x, top: draw.y }
  }, [natural.h, natural.w, offsetX, offsetY, viewSize, zoom])

  const cropBoxStyle = useMemo(
    (): CSSProperties => ({
      left: crop.x,
      top: crop.y,
      width: crop.width,
      height: crop.height,
    }),
    [crop],
  )

  const exportCrop = useCallback(async () => {
    const image = sourceImageRef.current
    if (!image) return null
    const blob = await cropImageByRect(image, {
      viewSize,
      crop,
      zoom,
      offsetX,
      offsetY,
      quality,
      outputType,
    })
    return { blob, file: blobToImageFile(blob, fileName, outputType) }
  }, [crop, fileName, offsetX, offsetY, outputType, quality, viewSize, zoom])

  const closeModal = useCallback(() => {
    onOpenChange?.(false)
  }, [onOpenChange])

  const handleConfirm = useCallback(async () => {
    try {
      const result = await exportCrop()
      if (!result) {
        onCancel?.()
        closeModal()
        return
      }
      onConfirm?.(result)
      closeModal()
    } catch {
      onCancel?.()
      closeModal()
    }
  }, [closeModal, exportCrop, onCancel, onConfirm])

  const handleCancel = useCallback(() => {
    onCancel?.()
    closeModal()
  }, [closeModal, onCancel])

  const hitHandle = (e: React.PointerEvent, handle: CropResizeHandle) => {
    if (!resizable) return
    e.stopPropagation()
    e.preventDefault()
    dragRef.current = { type: 'resize', x: e.clientX, y: e.clientY, start: { ...crop }, handle }
    ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
  }

  const onStagePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    const target = e.target as HTMLElement
    if (target.closest?.('.yp-img-crop__handle')) return
    if (target.closest?.('.yp-img-crop__box') && movable) {
      dragRef.current = { type: 'move', x: e.clientX, y: e.clientY, start: { ...crop } }
    } else {
      dragRef.current = { type: 'image', x: e.clientX, y: e.clientY, ox: offsetX, oy: offsetY }
    }
    ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
  }

  const onStagePointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (d.type === 'image') {
      setOffsetX(d.ox + dx)
      setOffsetY(d.oy + dy)
      return
    }
    if (d.type === 'move') {
      const next = moveCropRect(d.start, dx, dy, viewSize)
      setCrop(next)
      onChange?.(next)
      return
    }
    const next = resizeCropRect(d.start, d.handle, dx, dy, viewSize, minCrop, aspect)
    setCrop(next)
    onChange?.(next)
  }

  const onStagePointerUp = () => {
    dragRef.current = null
  }

  React.useImperativeHandle(ref, () => ({
    getCropBlob: async () => (await exportCrop())?.blob ?? null,
    getCropFile: async (name?: string) => {
      const r = await exportCrop()
      if (!r) return null
      if (!name) return r.file
      return blobToImageFile(r.blob, name, outputType)
    },
    reset: resetView,
  }))

  const stage = (
    <Stage
      src={src}
      viewSize={viewSize}
      imageStyle={imageStyle}
      cropBoxStyle={cropBoxStyle}
      resizable={resizable}
      onStagePointerDown={onStagePointerDown}
      onStagePointerMove={onStagePointerMove}
      onStagePointerUp={onStagePointerUp}
      hitHandle={hitHandle}
    />
  )

  const zoomProgress = useMemo(() => {
    const span = Math.max(0.0001, maxZoom - minZoom)
    return `${Math.min(100, Math.max(0, ((zoom - minZoom) / span) * 100))}%`
  }, [maxZoom, minZoom, zoom])

  const zoomEl = zoomable ? (
    <div className="yp-img-crop__zoom">
      <span>缩放</span>
      <input
        type="range"
        min={minZoom}
        max={maxZoom}
        step={0.01}
        value={zoom}
        style={{ ['--yp-zoom-progress' as string]: zoomProgress }}
        onChange={(e) => setZoom(Number(e.target.value))}
      />
    </div>
  ) : null

  if (modal) {
    if (!isOpen || typeof document === 'undefined') return null
    return createPortal(
      <div className="yp-img-crop" role="presentation">
        <div className="yp-img-crop__mask" onClick={handleCancel} />
        <div className="yp-img-crop__dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
          <div className="yp-img-crop__header">
            <span className="yp-img-crop__title">{modalTitle}</span>
            <button type="button" className="yp-img-crop__close" aria-label="关闭" onClick={handleCancel}>
              ×
            </button>
          </div>
          <div className="yp-img-crop__body">
            {stage}
            {zoomEl}
          </div>
          <div className="yp-img-crop__footer">
            <button type="button" className="yp-btn yp-btn--default" onClick={handleCancel}>
              取消
            </button>
            <button type="button" className="yp-btn yp-btn--primary" onClick={handleConfirm}>
              确定
            </button>
          </div>
        </div>
      </div>,
      document.body,
    )
  }

  return (
    <div className="yp-image-crop">
      {stage}
      {zoomEl}
      {showActions ? (
        <div className="yp-image-crop__actions">
          <button type="button" className="yp-btn yp-btn--default" onClick={handleCancel}>
            取消
          </button>
          <button type="button" className="yp-btn yp-btn--primary" onClick={handleConfirm}>
            确定
          </button>
        </div>
      ) : null}
    </div>
  )
})

ImageCrop.displayName = 'YpImageCrop'
