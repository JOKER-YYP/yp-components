import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import {
  createDefaultXhrRequest,
  createUploadFileItem,
  isUploadFileOversize,
  remainingUploadSlots,
  resolveUploadAutoUpload,
  resolveUploadCustomRequest,
  resolveUploadDirectory,
  resolveUploadDrag,
  resolveUploadListIcons,
  resolveUploadListType,
  resolveUploadMaxCount,
  resolveUploadMaxSize,
  resolveUploadMethod,
  resolveUploadName,
  resolveUploadPreviewUrl,
  resolveUploadShowList,
  runBeforeRemove,
  runBeforeUpload,
  uploadClassName,
  uploadListItemClassName,
  type UploadBaseProps,
  type UploadCustomRequest,
  type UploadFileItem,
  type UploadRequestOption,
} from 'yp-shared'
import { useImgCropOpen } from '../img-crop'

export interface UploadProps extends UploadBaseProps {
  fileList?: UploadFileItem[]
  defaultFileList?: UploadFileItem[]
  onChange?: (list: UploadFileItem[], file: UploadFileItem) => void
  onSuccess?: (response: unknown, file: UploadFileItem, list: UploadFileItem[]) => void
  onError?: (error: Error, file: UploadFileItem, list: UploadFileItem[]) => void
  onProgress?: (event: { percent: number }, file: UploadFileItem, list: UploadFileItem[]) => void
  onRemove?: (file: UploadFileItem, list: UploadFileItem[]) => void
  onPreview?: (file: UploadFileItem) => void
  onDownload?: (file: UploadFileItem) => void
  onExceed?: (files: File[], list: UploadFileItem[]) => void
  children?: ReactNode
  className?: string
}

export interface UploadRef {
  clearFiles: (status?: UploadFileItem['status']) => void
  abort: (uid?: string) => void
  submit: () => void
  open: () => void
}

function thumbOf(item: UploadFileItem) {
  return item.thumbUrl || item.url
}

function previewSrc(item: UploadFileItem) {
  return resolveUploadPreviewUrl(item)
}

function EyeIcon() {
  return (
    <svg className="yp-upload__action-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg className="yp-upload__action-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export const Upload = forwardRef<UploadRef, UploadProps>(function Upload(props, ref) {
  const {
    disabled,
    multiple,
    accept,
    listType = 'text',
    fileList: fileListProp,
    defaultFileList = [],
    action,
    name,
    headers,
    data,
    withCredentials,
    method,
    customRequest: customRequestProp,
    httpRequest,
    requestMethod,
    maxCount: maxCountProp,
    limit,
    max,
    maxSize: maxSizeProp,
    sizeLimit,
    drag,
    draggable,
    directory,
    webkitdirectory,
    autoUpload: autoUploadProp,
    showUploadList,
    showFileList,
    beforeUpload,
    beforeRemove,
    onChange,
    onSuccess,
    onError,
    onProgress,
    onRemove,
    onPreview,
    onDownload,
    onExceed,
    children,
    className,
  } = props

  const baseProps: UploadBaseProps = {
    disabled,
    multiple,
    accept,
    listType,
    action,
    name,
    headers,
    data,
    withCredentials,
    method,
    customRequest: customRequestProp,
    httpRequest,
    requestMethod,
    maxCount: maxCountProp,
    limit,
    max,
    maxSize: maxSizeProp,
    sizeLimit,
    drag,
    draggable,
    directory,
    webkitdirectory,
    autoUpload: autoUploadProp,
    showUploadList,
    showFileList,
    beforeUpload,
    beforeRemove,
  }

  const inputRef = useRef<HTMLInputElement>(null)
  const abortMap = useRef(new Map<string, () => void>())
  const [innerList, setInnerList] = useState<UploadFileItem[]>(
    () => fileListProp ?? defaultFileList,
  )
  const [dragOver, setDragOver] = useState(false)
  const [previewVisible, setPreviewVisible] = useState(false)
  const [previewUrl, setPreviewUrl] = useState('')
  const [leavingIds, setLeavingIds] = useState<string[]>([])
  const list = fileListProp ?? innerList
  const listRef = useRef(list)
  listRef.current = list
  const imgCropOpen = useImgCropOpen()

  const listTypeResolved = resolveUploadListType(baseProps)
  const maxCount = resolveUploadMaxCount(baseProps)
  const maxSize = resolveUploadMaxSize(baseProps)
  const customRequest = resolveUploadCustomRequest(baseProps)
  const isDrag = resolveUploadDrag(baseProps)
  const isDirectory = resolveUploadDirectory(baseProps)
  const autoUpload = resolveUploadAutoUpload(baseProps)
  const showList = resolveUploadShowList(baseProps)
  const listIcons = resolveUploadListIcons(baseProps)
  const fieldName = resolveUploadName(baseProps)
  const httpMethod = resolveUploadMethod(baseProps)
  const displayList = useMemo(
    () => list.filter((f) => f.status !== 'removed'),
    [list],
  )
  const hideCardTrigger =
    listTypeResolved === 'picture-card' &&
    maxCount != null &&
    displayList.length >= maxCount

  useEffect(() => {
    if (fileListProp) setInnerList(fileListProp)
  }, [fileListProp])

  const commitList = useCallback(
    (next: UploadFileItem[], changed?: UploadFileItem) => {
      if (fileListProp === undefined) setInnerList(next)
      listRef.current = next
      if (changed) onChange?.(next, changed)
      return next
    },
    [fileListProp, onChange],
  )

  const patchFile = useCallback(
    (uid: string, patch: Partial<UploadFileItem>) => {
      const next = listRef.current.map((f) => (f.uid === uid ? { ...f, ...patch } : f))
      const item = next.find((f) => f.uid === uid)
      commitList(next, item)
      return { item, list: next }
    },
    [commitList],
  )

  const buildRequestOption = useCallback(
    (item: UploadFileItem): UploadRequestOption | null => {
      if (!item.file) return null
      return {
        action: action || '',
        method: httpMethod,
        file: item.file,
        filename: fieldName,
        data,
        headers,
        withCredentials,
        onProgress: ({ percent }) => {
          const { item: updated, list: next } = patchFile(item.uid, {
            status: 'uploading',
            percent,
          })
          if (updated) onProgress?.({ percent }, updated, next)
        },
        onSuccess: (response) => {
          abortMap.current.delete(item.uid)
          const url =
            response && typeof response === 'object' && 'url' in (response as object)
              ? String((response as { url: unknown }).url)
              : item.thumbUrl || item.url
          const { item: updated, list: next } = patchFile(item.uid, {
            status: 'done',
            percent: 100,
            response,
            url,
          })
          if (updated) onSuccess?.(response, updated, next)
        },
        onError: (error) => {
          abortMap.current.delete(item.uid)
          const { item: updated, list: next } = patchFile(item.uid, {
            status: 'error',
            error,
          })
          if (updated) onError?.(error, updated, next)
        },
      }
    },
    [action, data, fieldName, headers, httpMethod, onError, onProgress, onSuccess, patchFile, withCredentials],
  )

  const uploadOne = useCallback(
    (uid: string) => {
      const item = listRef.current.find((f) => f.uid === uid)
      if (!item?.file) return
      if (item.status === 'uploading' || item.status === 'done') return
      const option = buildRequestOption(item)
      if (!option) return
      const request: UploadCustomRequest =
        customRequest ||
        ((opt) => {
          if (!opt.action) {
            opt.onSuccess?.({ name: opt.file.name })
            return
          }
          return createDefaultXhrRequest(opt)
        })
      patchFile(uid, { status: 'uploading', percent: item.percent ?? 0 })
      const ctrl = request(option)
      if (ctrl?.abort) abortMap.current.set(uid, ctrl.abort)
    },
    [buildRequestOption, customRequest, patchFile],
  )

  const handleFiles = useCallback(
    async (files: File[]) => {
      if (!files.length || disabled) return
      const { acceptCount, exceeded } = remainingUploadSlots(
        listRef.current.filter((f) => f.status !== 'removed').length,
        maxCount,
        files.length,
      )
      if (exceeded) onExceed?.(files, listRef.current)
      if (acceptCount <= 0) return

      const selected = files.slice(0, acceptCount)
      const next = [...listRef.current]
      const added: UploadFileItem[] = []

      for (const file of selected) {
        if (isUploadFileOversize(file, maxSize)) {
          const item = createUploadFileItem(file, { status: 'error', error: 'filesize' })
          next.push(item)
          added.push(item)
          continue
        }
        let candidate = file
        if (imgCropOpen) {
          const cropped = await imgCropOpen(file)
          if (!cropped) continue
          candidate = cropped
        }
        const prepared = await runBeforeUpload(beforeUpload, candidate, selected)
        if (!prepared) continue
        const willUpload = autoUpload && Boolean(action || customRequest)
        const item = createUploadFileItem(prepared, {
          status: willUpload ? 'ready' : 'done',
          percent: willUpload ? 0 : 100,
        })
        next.push(item)
        added.push(item)
      }

      for (const item of added) {
        commitList(next, item)
        if (autoUpload) uploadOne(item.uid)
      }
      if (!added.length) commitList(next)
    },
    [
      action,
      autoUpload,
      beforeUpload,
      commitList,
      customRequest,
      disabled,
      imgCropOpen,
      maxCount,
      maxSize,
      onExceed,
      uploadOne,
    ],
  )

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : []
    await handleFiles(files)
    if (inputRef.current) inputRef.current.value = ''
  }

  const remove = async (item: UploadFileItem) => {
    if (disabled) return
    const ok = await runBeforeRemove(beforeRemove, item)
    if (!ok) return
    abortMap.current.get(item.uid)?.()
    abortMap.current.delete(item.uid)
    if (item.thumbUrl?.startsWith('blob:')) {
      try {
        URL.revokeObjectURL(item.thumbUrl)
      } catch {
        /* ignore */
      }
    }
    setLeavingIds((ids) => (ids.includes(item.uid) ? ids : [...ids, item.uid]))
    window.setTimeout(() => {
      const next = listRef.current.filter((f) => f.uid !== item.uid)
      commitList(next)
      onRemove?.(item, next)
      setLeavingIds((ids) => ids.filter((id) => id !== item.uid))
    }, 220)
  }

  useImperativeHandle(ref, () => ({
    clearFiles: (status) => {
      const next = status
        ? listRef.current.filter((f) => f.status !== status)
        : []
      if (!status) {
        abortMap.current.forEach((abort) => abort())
        abortMap.current.clear()
      }
      commitList(next)
    },
    abort: (uid) => {
      if (uid) {
        abortMap.current.get(uid)?.()
        abortMap.current.delete(uid)
        patchFile(uid, { status: 'ready' })
        return
      }
      abortMap.current.forEach((fn, id) => {
        fn()
        patchFile(id, { status: 'ready' })
      })
      abortMap.current.clear()
    },
    submit: () => {
      listRef.current
        .filter((f) => f.status === 'ready' || f.status === 'error')
        .forEach((f) => uploadOne(f.uid))
    },
    open: openPicker,
  }))

  const openPicker = () => {
    if (disabled || hideCardTrigger) return
    const input = inputRef.current
    if (!input) return
    input.value = ''
    input.click()
  }

  const fileInput = (
    <input
      ref={inputRef}
      className="yp-upload__input"
      type="file"
      accept={accept}
      multiple={Boolean(multiple || isDirectory)}
      disabled={disabled}
      {...(isDirectory
        ? ({ webkitdirectory: '', directory: '' } as Record<string, string>)
        : {})}
      onChange={onFileChange}
      onClick={(e) => e.stopPropagation()}
    />
  )

  const PaperclipIcon = (
    <span className="yp-upload__file-icon" aria-hidden>
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M15.5 7.5 8.4 14.6a2.5 2.5 0 1 0 3.5 3.5l8.2-8.2a4 4 0 0 0-5.7-5.7l-8.5 8.5a5.5 5.5 0 0 0 7.8 7.8L20 14"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )

  const renderList = () => {
    if (!showList || !displayList.length) return null
    return (
      <ul className={`yp-upload__list yp-upload__list--${listTypeResolved}`}>
        {displayList.map((item) => (
          <li
            key={item.uid}
            className={uploadListItemClassName(
              item,
              leavingIds.includes(item.uid) ? 'yp-upload__list-item--leaving' : undefined,
            )}
          >
            {listTypeResolved === 'text' ? (
              <>
                {item.status === 'uploading' || item.status === 'ready' ? (
                  <span className="yp-upload__spinner" aria-hidden />
                ) : (
                  PaperclipIcon
                )}
                <span className="yp-upload__list-item-name" title={item.name}>
                  {item.name}
                </span>
                {item.status === 'error' ? (
                  <span className="yp-upload__status-error">失败</span>
                ) : null}
                {listIcons.showRemove ? (
                  <button
                    type="button"
                    className="yp-upload__remove"
                    aria-label="删除"
                    title="删除"
                    disabled={disabled}
                    onClick={() => void remove(item)}
                  >
                    ×
                  </button>
                ) : null}
              </>
            ) : (
              <>
                <div className="yp-upload__thumb-wrap">
                  {thumbOf(item) ? (
                    <img className="yp-upload__thumb" src={thumbOf(item)} alt={item.name} />
                  ) : (
                    <span className="yp-upload__thumb-fallback">{item.name}</span>
                  )}
                  {item.status === 'uploading' ? (
                    <div className="yp-upload__progress">
                      <div
                        className="yp-upload__progress-bar"
                        style={{ width: `${item.percent ?? 0}%` }}
                      />
                    </div>
                  ) : null}
                  <div className="yp-upload__thumb-actions">
                    {listIcons.showPreview && previewSrc(item) ? (
                      <button
                        type="button"
                        className="yp-upload__action"
                        aria-label="预览"
                        title="预览"
                        onClick={() => {
                          onPreview?.(item)
                          const src = previewSrc(item)
                          if (!src) return
                          setPreviewUrl(src)
                          setPreviewVisible(true)
                        }}
                      >
                        <EyeIcon />
                      </button>
                    ) : null}
                    {listIcons.showPreview && previewSrc(item) && listIcons.showRemove ? (
                      <span className="yp-upload__action-divider" aria-hidden />
                    ) : null}
                    {listIcons.showDownload && previewSrc(item) ? (
                      <button
                        type="button"
                        className="yp-upload__action"
                        aria-label="下载"
                        title="下载"
                        onClick={() => {
                          onDownload?.(item)
                          const src = previewSrc(item)
                          if (!src) return
                          const a = document.createElement('a')
                          a.href = src
                          a.download = item.name
                          a.target = '_blank'
                          a.click()
                        }}
                      >
                        下载
                      </button>
                    ) : null}
                    {listIcons.showRemove ? (
                      <button
                        type="button"
                        className="yp-upload__action"
                        aria-label="删除"
                        title="删除"
                        disabled={disabled}
                        onClick={() => void remove(item)}
                      >
                        <TrashIcon />
                      </button>
                    ) : null}
                  </div>
                </div>
                {listTypeResolved === 'picture' ? (
                  <div className="yp-upload__picture-meta">
                    <span className="yp-upload__list-item-name" title={item.name}>
                      {item.name}
                    </span>
                    {item.status === 'error' ? (
                      <span className="yp-upload__status-error">失败</span>
                    ) : null}
                  </div>
                ) : null}
              </>
            )}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div
      className={[uploadClassName(baseProps), className].filter(Boolean).join(' ')}
    >
      {fileInput}
      {isDrag ? (
        <div
          className={[
            'yp-upload__dragger',
            dragOver ? 'yp-upload__dragger--active' : '',
            disabled ? 'yp-upload__dragger--disabled' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          role="button"
          tabIndex={0}
          onClick={openPicker}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              openPicker()
            }
          }}
          onDragOver={(e) => {
            e.preventDefault()
            if (!disabled) setDragOver(true)
          }}
          onDragLeave={(e) => {
            e.preventDefault()
            setDragOver(false)
          }}
          onDrop={(e) => {
            e.preventDefault()
            setDragOver(false)
            if (disabled) return
            void handleFiles(Array.from(e.dataTransfer.files || []))
          }}
        >
          {children ?? (
            <>
              <p className="yp-upload__dragger-text">
                将文件拖到此处，或<em>点击上传</em>
              </p>
              {accept ? <p className="yp-upload__dragger-hint">支持：{accept}</p> : null}
            </>
          )}
        </div>
      ) : listTypeResolved === 'picture-card' ? (
        <div
          className={[
            'yp-upload__card-trigger',
            hideCardTrigger ? 'yp-upload__card-trigger--hidden' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          role="button"
          tabIndex={0}
          onClick={openPicker}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              openPicker()
            }
          }}
        >
          {children ?? <span className="yp-upload__card-plus" aria-hidden>+</span>}
        </div>
      ) : (
        <div
          className="yp-upload__trigger"
          role="button"
          tabIndex={0}
          onClick={openPicker}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              openPicker()
            }
          }}
        >
          {children ?? (
            <button
              type="button"
              className="yp-btn yp-btn--default"
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation()
                openPicker()
              }}
            >
              上传文件
            </button>
          )}
        </div>
      )}
      {renderList()}
      {previewVisible && previewUrl
        ? createPortal(
            <div
              className="yp-upload__preview"
              role="dialog"
              aria-modal="true"
              onClick={() => {
                setPreviewVisible(false)
                setPreviewUrl('')
              }}
            >
              <button
                type="button"
                className="yp-upload__preview-close"
                aria-label="关闭"
                onClick={() => {
                  setPreviewVisible(false)
                  setPreviewUrl('')
                }}
              >
                ×
              </button>
              <img
                className="yp-upload__preview-img"
                src={previewUrl}
                alt=""
                onClick={(e) => e.stopPropagation()}
              />
            </div>,
            document.body,
          )
        : null}
    </div>
  )
})

Upload.displayName = 'YpUpload'

export function UploadDragger(props: UploadProps) {
  return <Upload {...props} drag />
}
UploadDragger.displayName = 'YpUploadDragger'

type UploadComponent = typeof Upload & { Dragger: typeof UploadDragger }
;(Upload as UploadComponent).Dragger = UploadDragger
