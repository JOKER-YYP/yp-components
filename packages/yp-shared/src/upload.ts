import { cx } from './common'

export type UploadFileStatus = 'ready' | 'uploading' | 'done' | 'error' | 'removed'

export type UploadListType = 'text' | 'picture' | 'picture-card' | 'image' | 'image-card'

export interface UploadFileItem {
  uid: string
  name: string
  file?: File
  status?: UploadFileStatus
  percent?: number
  url?: string
  thumbUrl?: string
  size?: number
  type?: string
  response?: unknown
  error?: unknown
}

export interface UploadRequestOption {
  action: string
  method?: string
  file: File
  filename: string
  data?: Record<string, unknown> | ((file: File) => Record<string, unknown>)
  headers?: Record<string, string>
  withCredentials?: boolean
  onProgress?: (event: { percent: number }) => void
  onSuccess?: (response: unknown, xhr?: XMLHttpRequest) => void
  onError?: (error: Error, response?: unknown) => void
}

export type UploadCustomRequest = (option: UploadRequestOption) => { abort: () => void } | void

export interface UploadBaseProps {
  disabled?: boolean
  multiple?: boolean
  accept?: string
  /** EP/Ant list-type；Naive list-type；TD theme≈listType */
  listType?: UploadListType
  /** Ant action；四库均有 */
  action?: string
  /** 表单字段名，默认 file */
  name?: string
  headers?: Record<string, string>
  data?: Record<string, unknown> | ((file: File) => Record<string, unknown>)
  withCredentials?: boolean
  method?: string
  /** Ant customRequest；EP http-request；TD requestMethod；Naive custom-request */
  customRequest?: UploadCustomRequest
  httpRequest?: UploadCustomRequest
  requestMethod?: UploadCustomRequest
  /** Ant maxCount；EP limit；Naive/TD max */
  maxCount?: number
  limit?: number
  max?: number
  /** TD sizeLimit（字节）；亦可配合 beforeUpload */
  maxSize?: number
  sizeLimit?: number
  /** EP drag；Ant Upload.Dragger；Naive n-upload-dragger */
  drag?: boolean
  draggable?: boolean
  /** 目录上传 webkitdirectory */
  directory?: boolean
  webkitdirectory?: boolean
  /** 默认 true；false 时需手动 submit */
  autoUpload?: boolean
  /** Ant showUploadList；EP/Naive show-file-list */
  showUploadList?: boolean | { showRemoveIcon?: boolean; showPreviewIcon?: boolean; showDownloadIcon?: boolean }
  showFileList?: boolean
  /**
   * 上传前钩子；可返回 false 拦截，或返回 File/Blob 替换原文件（用于裁切）
   */
  beforeUpload?: (
    file: File,
    fileList: File[],
  ) => boolean | File | Blob | Promise<boolean | File | Blob>
  beforeRemove?: (file: UploadFileItem) => boolean | Promise<boolean>
  defaultFileList?: UploadFileItem[]
}

export type BeforeUploadResult = boolean | File | Blob

export function createUploadUid(): string {
  return `yp-upload-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function resolveUploadListType(
  props: Pick<UploadBaseProps, 'listType'>,
): 'text' | 'picture' | 'picture-card' {
  const t = props.listType
  if (t === 'picture' || t === 'image') return 'picture'
  if (t === 'picture-card' || t === 'image-card') return 'picture-card'
  return 'text'
}

export function resolveUploadMaxCount(
  props: Pick<UploadBaseProps, 'maxCount' | 'limit' | 'max'>,
): number | undefined {
  const n = props.maxCount ?? props.limit ?? props.max
  return n != null && n > 0 ? n : undefined
}

export function resolveUploadMaxSize(
  props: Pick<UploadBaseProps, 'maxSize' | 'sizeLimit'>,
): number | undefined {
  const n = props.maxSize ?? props.sizeLimit
  return n != null && n > 0 ? n : undefined
}

export function resolveUploadCustomRequest(
  props: Pick<UploadBaseProps, 'customRequest' | 'httpRequest' | 'requestMethod'>,
): UploadCustomRequest | undefined {
  return props.customRequest ?? props.httpRequest ?? props.requestMethod
}

export function resolveUploadDrag(
  props: Pick<UploadBaseProps, 'drag' | 'draggable'>,
): boolean {
  return Boolean(props.drag ?? props.draggable)
}

export function resolveUploadDirectory(
  props: Pick<UploadBaseProps, 'directory' | 'webkitdirectory'>,
): boolean {
  return Boolean(props.directory ?? props.webkitdirectory)
}

export function resolveUploadAutoUpload(props: Pick<UploadBaseProps, 'autoUpload'>): boolean {
  return props.autoUpload !== false
}

export function resolveUploadShowList(
  props: Pick<UploadBaseProps, 'showUploadList' | 'showFileList'>,
): boolean {
  if (props.showUploadList === false || props.showFileList === false) return false
  return true
}

export function resolveUploadListIcons(
  props: Pick<UploadBaseProps, 'showUploadList'>,
): { showRemove: boolean; showPreview: boolean; showDownload: boolean } {
  const cfg = props.showUploadList
  if (cfg === false) return { showRemove: false, showPreview: false, showDownload: false }
  if (cfg && typeof cfg === 'object') {
    return {
      showRemove: cfg.showRemoveIcon !== false,
      showPreview: cfg.showPreviewIcon !== false,
      showDownload: Boolean(cfg.showDownloadIcon),
    }
  }
  return { showRemove: true, showPreview: true, showDownload: false }
}

export function resolveUploadName(props: Pick<UploadBaseProps, 'name'>): string {
  return props.name || 'file'
}

export function resolveUploadMethod(props: Pick<UploadBaseProps, 'method'>): string {
  return (props.method || 'POST').toUpperCase()
}

export function createUploadFileItem(file: File, partial?: Partial<UploadFileItem>): UploadFileItem {
  const isImage = file.type.startsWith('image/')
  let thumbUrl: string | undefined
  if (isImage && typeof URL !== 'undefined') {
    try {
      thumbUrl = URL.createObjectURL(file)
    } catch {
      thumbUrl = undefined
    }
  }
  const relative =
    typeof (file as File & { webkitRelativePath?: string }).webkitRelativePath === 'string'
      ? (file as File & { webkitRelativePath?: string }).webkitRelativePath
      : ''
  return {
    uid: createUploadUid(),
    name: relative || file.name,
    file,
    size: file.size,
    type: file.type,
    status: 'ready',
    percent: 0,
    thumbUrl,
    ...partial,
  }
}

export function uploadClassName(props: UploadBaseProps = {}, extra?: string): string {
  const listType = resolveUploadListType(props)
  const drag = resolveUploadDrag(props)
  return cx(
    'yp-upload',
    listType === 'picture' && 'yp-upload--picture',
    listType === 'picture-card' && 'yp-upload--picture-card',
    drag && 'yp-upload--drag',
    props.disabled && 'yp-upload--disabled',
    extra,
  )
}

export function uploadListItemClassName(file: UploadFileItem, extra?: string): string {
  return cx(
    'yp-upload__list-item',
    file.status && `yp-upload__list-item--${file.status}`,
    extra,
  )
}

function getError(option: UploadRequestOption, xhr: XMLHttpRequest): Error {
  const msg = `cannot ${option.method || 'POST'} ${option.action} ${xhr.status}`
  const err = new Error(msg) as Error & { status?: number; method?: string; url?: string }
  err.status = xhr.status
  err.method = option.method || 'POST'
  err.url = option.action
  return err
}

function getBody(xhr: XMLHttpRequest): unknown {
  const text = xhr.responseText || xhr.response
  if (!text) return text
  try {
    return JSON.parse(text as string)
  } catch {
    return text
  }
}

/** 默认 XHR 上传（对齐 Ant/EP 行为），返回 abort */
export function createDefaultXhrRequest(option: UploadRequestOption): { abort: () => void } {
  const xhr = new XMLHttpRequest()
  if (option.onProgress && xhr.upload) {
    xhr.upload.onprogress = (e) => {
      if (e.total > 0) {
        option.onProgress?.({ percent: Math.round((e.loaded / e.total) * 100) })
      }
    }
  }
  xhr.onerror = () => option.onError?.(getError(option, xhr))
  xhr.onload = () => {
    if (xhr.status < 200 || xhr.status >= 300) {
      option.onError?.(getError(option, xhr), getBody(xhr))
      return
    }
    option.onSuccess?.(getBody(xhr), xhr)
  }

  const formData = new FormData()
  const data =
    typeof option.data === 'function' ? option.data(option.file) : option.data
  if (data) {
    Object.keys(data).forEach((key) => {
      const value = data[key]
      if (Array.isArray(value)) {
        value.forEach((item) => formData.append(`${key}[]`, item as Blob | string))
      } else if (value != null) {
        formData.append(key, value as Blob | string)
      }
    })
  }
  formData.append(option.filename, option.file, option.file.name)

  xhr.open(option.method || 'POST', option.action, true)
  if (option.withCredentials && 'withCredentials' in xhr) {
    xhr.withCredentials = true
  }
  const headers = option.headers || {}
  Object.keys(headers).forEach((key) => {
    const v = headers[key]
    if (v != null) xhr.setRequestHeader(key, String(v))
  })
  xhr.send(formData)
  return {
    abort() {
      xhr.abort()
    },
  }
}

export function normalizeBeforeUploadFile(
  result: BeforeUploadResult,
  original: File,
): File | false {
  if (result === false) return false
  if (result === true) return original
  if (result instanceof File) return result
  if (result instanceof Blob) {
    return new File([result], original.name, {
      type: result.type || original.type,
      lastModified: Date.now(),
    })
  }
  return original
}

/** 执行 beforeUpload；返回 false 表示拦截，否则返回最终要上传的 File */
export async function runBeforeUpload(
  beforeUpload: UploadBaseProps['beforeUpload'],
  file: File,
  fileList: File[],
): Promise<File | false> {
  if (!beforeUpload) return file
  try {
    const result = await beforeUpload(file, fileList)
    return normalizeBeforeUploadFile(result as BeforeUploadResult, file)
  } catch {
    return false
  }
}

export async function runBeforeRemove(
  beforeRemove: UploadBaseProps['beforeRemove'],
  file: UploadFileItem,
): Promise<boolean> {
  if (!beforeRemove) return true
  try {
    const result = await beforeRemove(file)
    return result !== false
  } catch {
    return false
  }
}

/** 校验数量上限；返回可继续加入的数量（0 表示已满） */
export function remainingUploadSlots(
  currentCount: number,
  maxCount: number | undefined,
  incomingCount: number,
): { acceptCount: number; exceeded: boolean } {
  if (maxCount == null) return { acceptCount: incomingCount, exceeded: false }
  const left = Math.max(0, maxCount - currentCount)
  if (incomingCount <= left) return { acceptCount: incomingCount, exceeded: false }
  return { acceptCount: left, exceeded: true }
}

export function isUploadFileOversize(file: File, maxSize: number | undefined): boolean {
  if (maxSize == null) return false
  return file.size > maxSize
}

/** 取可预览地址（优先 blob / http） */
export function resolveUploadPreviewUrl(file: UploadFileItem): string {
  const candidates = [file.thumbUrl, file.url].filter(Boolean) as string[]
  for (const src of candidates) {
    if (
      src.startsWith('blob:') ||
      src.startsWith('http://') ||
      src.startsWith('https://') ||
      src.startsWith('data:') ||
      src.startsWith('/')
    ) {
      return src
    }
  }
  return candidates[0] || ''
}

/** 模拟上传（文档演示用）；图片会回传可预览 blob url */
export function createMockUploadRequest(
  delay = 800,
): UploadCustomRequest {
  return (option) => {
    let percent = 0
    let aborted = false
    const timer = window.setInterval(() => {
      if (aborted) return
      percent = Math.min(100, percent + 20)
      option.onProgress?.({ percent })
      if (percent >= 100) {
        window.clearInterval(timer)
        let url = option.file.name
        try {
          if (option.file.type.startsWith('image/')) {
            url = URL.createObjectURL(option.file)
          }
        } catch {
          /* ignore */
        }
        option.onSuccess?.({ url, name: option.file.name })
      }
    }, Math.max(80, delay / 5))
    return {
      abort() {
        aborted = true
        window.clearInterval(timer)
      },
    }
  }
}
