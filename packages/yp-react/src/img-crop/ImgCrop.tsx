import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import type { ImgCropBaseProps, ImgCropOpenFn } from 'yp-shared'
import { ImageCrop } from '../image-crop'

export const ImgCropContext = createContext<ImgCropOpenFn | null>(null)

export function useImgCropOpen(): ImgCropOpenFn | null {
  return useContext(ImgCropContext)
}

export interface ImgCropProps extends ImgCropBaseProps {
  children?: ReactNode
}

export function ImgCrop(props: ImgCropProps) {
  const {
    children,
    skipNonImage = true,
    aspect = 1,
    movable = true,
    resizable = true,
    zoomable = true,
    modalTitle = '编辑图片',
    viewSize,
    cropBoxRatio = 0.8,
    minCropSize,
    quality,
    outputType = 'image/jpeg',
    minZoom = 1,
    maxZoom = 3,
  } = props

  const [open, setOpen] = useState(false)
  const [previewUrl, setPreviewUrl] = useState('')
  const [fileName, setFileName] = useState('cropped.jpg')
  const resolveRef = useRef<((file: File | false) => void) | null>(null)

  const revokePreview = useCallback((url: string) => {
    if (url) URL.revokeObjectURL(url)
  }, [])

  const finish = useCallback(
    (result: File | false) => {
      setOpen(false)
      resolveRef.current?.(result)
      resolveRef.current = null
      setPreviewUrl((prev) => {
        revokePreview(prev)
        return ''
      })
    },
    [revokePreview],
  )

  const openCrop = useCallback<ImgCropOpenFn>(
    async (file) => {
      if (skipNonImage && !file.type.startsWith('image/')) return file
      setPreviewUrl((prev) => {
        revokePreview(prev)
        return URL.createObjectURL(file)
      })
      setFileName(file.name || 'cropped.jpg')
      setOpen(true)
      return new Promise((resolve) => {
        resolveRef.current = resolve
      })
    },
    [revokePreview, skipNonImage],
  )

  const cropProps = useMemo(
    () => ({
      aspect,
      movable,
      resizable,
      zoomable,
      modalTitle,
      viewSize,
      cropBoxRatio,
      minCropSize,
      quality,
      outputType,
      minZoom,
      maxZoom,
      fileName,
    }),
    [
      aspect,
      cropBoxRatio,
      fileName,
      maxZoom,
      minCropSize,
      minZoom,
      modalTitle,
      movable,
      outputType,
      quality,
      resizable,
      viewSize,
      zoomable,
    ],
  )

  return (
    <ImgCropContext.Provider value={openCrop}>
      {children}
      <ImageCrop
        modal
        src={previewUrl || undefined}
        open={open}
        {...cropProps}
        onOpenChange={(v) => {
          if (!v && resolveRef.current) finish(false)
        }}
        onConfirm={({ file }) => finish(file)}
        onCancel={() => finish(false)}
      />
    </ImgCropContext.Provider>
  )
}

ImgCrop.displayName = 'YpImgCrop'
