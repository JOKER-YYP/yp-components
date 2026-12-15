<template>
  <div :class="wrapperClass">
    <!-- 单一 file input：避免 label+button / pointer-events:none 导致无法弹出选文件 -->
    <input
      ref="inputRef"
      class="yp-upload__input"
      type="file"
      :accept="accept"
      :multiple="multiple || isDirectory"
      :disabled="mergedDisabled"
      v-bind="directoryAttrs"
      @change="onFileChange"
      @click.stop
    />

    <div
      v-if="isDrag"
      class="yp-upload__dragger"
      :class="{ 'yp-upload__dragger--active': dragOver, 'yp-upload__dragger--disabled': mergedDisabled }"
      role="button"
      tabindex="0"
      @click="openPicker"
      @keydown.enter.prevent="openPicker"
      @keydown.space.prevent="openPicker"
      @dragover.prevent="onDragOver"
      @dragleave.prevent="onDragLeave"
      @drop.prevent="onDrop"
    >
      <slot>
        <p class="yp-upload__dragger-text">将文件拖到此处，或<em>点击上传</em></p>
        <p v-if="accept" class="yp-upload__dragger-hint">支持：{{ accept }}</p>
      </slot>
    </div>

    <div
      v-else-if="listTypeResolved === 'picture-card'"
      class="yp-upload__card-trigger"
      :class="{ 'yp-upload__card-trigger--hidden': hideCardTrigger }"
      role="button"
      tabindex="0"
      @click="openPicker"
      @keydown.enter.prevent="openPicker"
      @keydown.space.prevent="openPicker"
    >
      <slot>
        <span class="yp-upload__card-plus" aria-hidden="true">+</span>
      </slot>
    </div>

    <div
      v-else
      class="yp-upload__trigger"
      role="button"
      tabindex="0"
      @click="openPicker"
      @keydown.enter.prevent="openPicker"
      @keydown.space.prevent="openPicker"
    >
      <slot>
        <button
          type="button"
          class="yp-btn yp-btn--default"
          :disabled="mergedDisabled"
          @click.stop="openPicker"
        >
          上传文件
        </button>
      </slot>
    </div>

    <TransitionGroup
      v-if="showList && displayList.length"
      name="yp-upload-list"
      tag="ul"
      class="yp-upload__list"
      :class="`yp-upload__list--${listTypeResolved}`"
    >
      <li
        v-for="item in displayList"
        :key="item.uid"
        :class="uploadListItemClassName(item)"
      >
        <template v-if="listTypeResolved === 'text'">
          <span
            v-if="item.status === 'uploading' || item.status === 'ready'"
            class="yp-upload__spinner"
            aria-hidden="true"
          />
          <span v-else class="yp-upload__file-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M15.5 7.5 8.4 14.6a2.5 2.5 0 1 0 3.5 3.5l8.2-8.2a4 4 0 0 0-5.7-5.7l-8.5 8.5a5.5 5.5 0 0 0 7.8 7.8L20 14"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
          <span class="yp-upload__list-item-name" :title="item.name">{{ item.name }}</span>
          <span v-if="item.status === 'error'" class="yp-upload__status-error">失败</span>
          <button
            v-if="listIcons.showRemove"
            type="button"
            class="yp-upload__remove"
            aria-label="删除"
            title="删除"
            :disabled="mergedDisabled"
            @click="remove(item)"
          >
            ×
          </button>
        </template>

        <template v-else>
          <div class="yp-upload__thumb-wrap">
            <img
              v-if="thumbOf(item)"
              class="yp-upload__thumb"
              :src="thumbOf(item)"
              :alt="item.name"
            />
            <span v-else class="yp-upload__thumb-fallback">{{ item.name }}</span>
            <div v-if="item.status === 'uploading'" class="yp-upload__progress">
              <div class="yp-upload__progress-bar" :style="{ width: `${item.percent ?? 0}%` }" />
            </div>
            <div class="yp-upload__thumb-actions">
              <button
                v-if="listIcons.showPreview && previewSrc(item)"
                type="button"
                class="yp-upload__action"
                aria-label="预览"
                title="预览"
                @click.stop="onPreview(item)"
              >
                <svg class="yp-upload__action-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8" />
                </svg>
              </button>
              <span
                v-if="listIcons.showPreview && previewSrc(item) && listIcons.showRemove"
                class="yp-upload__action-divider"
                aria-hidden="true"
              />
              <button
                v-if="listIcons.showDownload && previewSrc(item)"
                type="button"
                class="yp-upload__action"
                aria-label="下载"
                title="下载"
                @click.stop="onDownload(item)"
              >
                下载
              </button>
              <button
                v-if="listIcons.showRemove"
                type="button"
                class="yp-upload__action"
                aria-label="删除"
                title="删除"
                :disabled="mergedDisabled"
                @click.stop="remove(item)"
              >
                <svg class="yp-upload__action-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div v-if="listTypeResolved === 'picture'" class="yp-upload__picture-meta">
            <span class="yp-upload__list-item-name" :title="item.name">{{ item.name }}</span>
            <span v-if="item.status === 'error'" class="yp-upload__status-error">失败</span>
          </div>
        </template>
      </li>
    </TransitionGroup>

    <Teleport to="body">
      <div
        v-if="previewVisible && previewUrl"
        class="yp-upload__preview"
        role="dialog"
        aria-modal="true"
        @click.self="closePreview"
      >
        <button type="button" class="yp-upload__preview-close" aria-label="关闭" @click="closePreview">
          ×
        </button>
        <img class="yp-upload__preview-img" :src="previewUrl" alt="" @click.stop />
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import {
  YC_IMG_CROP_KEY,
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
  type ImgCropOpenFn,
  type UploadBaseProps,
  type UploadCustomRequest,
  type UploadFileItem,
  type UploadRequestOption,
} from 'yp-shared'
import { useFormContext } from '../form/context'

defineOptions({ name: 'YpUpload' })

const props = withDefaults(
  defineProps<
    UploadBaseProps & {
      fileList?: UploadFileItem[]
    }
  >(),
  {
    multiple: false,
    listType: 'text',
    disabled: undefined,
    drag: undefined,
    draggable: undefined,
    directory: undefined,
    webkitdirectory: undefined,
    autoUpload: undefined,
    showUploadList: undefined,
    showFileList: undefined,
  },
)

const emit = defineEmits<{
  'update:fileList': [list: UploadFileItem[]]
  change: [list: UploadFileItem[], file: UploadFileItem]
  success: [response: unknown, file: UploadFileItem, list: UploadFileItem[]]
  error: [error: Error, file: UploadFileItem, list: UploadFileItem[]]
  progress: [event: { percent: number }, file: UploadFileItem, list: UploadFileItem[]]
  remove: [file: UploadFileItem, list: UploadFileItem[]]
  preview: [file: UploadFileItem]
  download: [file: UploadFileItem]
  exceed: [files: File[], list: UploadFileItem[]]
}>()

const form = useFormContext()
const imgCropOpen = inject<ImgCropOpenFn | null>(YC_IMG_CROP_KEY, null)
const inputRef = ref<HTMLInputElement | null>(null)
const innerList = ref<UploadFileItem[]>([...(props.defaultFileList ?? props.fileList ?? [])])
const dragOver = ref(false)
const previewVisible = ref(false)
const previewUrl = ref('')
const abortMap = new Map<string, () => void>()

// 内部列表为上传过程中的真相源；props.fileList 通过 watch 回写，避免 v-model 未刷新时 uploadOne 找不到文件
const fileList = computed(() => innerList.value)
const displayList = computed(() => fileList.value.filter((f) => f.status !== 'removed'))

const mergedDisabled = computed(() => Boolean(props.disabled || form?.disabled.value))
const listTypeResolved = computed(() => resolveUploadListType(props))
const maxCount = computed(() => resolveUploadMaxCount(props))
const maxSize = computed(() => resolveUploadMaxSize(props))
const customRequest = computed(() => resolveUploadCustomRequest(props))
const isDrag = computed(() => resolveUploadDrag(props))
const isDirectory = computed(() => resolveUploadDirectory(props))
const directoryAttrs = computed(() =>
  isDirectory.value ? ({ webkitdirectory: '', directory: '' } as Record<string, string>) : {},
)
const autoUpload = computed(() => resolveUploadAutoUpload(props))
const showList = computed(() => resolveUploadShowList(props))
const listIcons = computed(() => resolveUploadListIcons(props))
const fieldName = computed(() => resolveUploadName(props))
const httpMethod = computed(() => resolveUploadMethod(props))

const hideCardTrigger = computed(() => {
  if (listTypeResolved.value !== 'picture-card') return false
  if (maxCount.value == null) return false
  return displayList.value.length >= maxCount.value
})

const wrapperClass = computed(() => uploadClassName(props))

watch(
  () => props.fileList,
  (v) => {
    if (!v) return
    // 仅在外部列表与内部引用不一致时同步，避免打断进行中的上传状态
    if (v === innerList.value) return
    const same =
      v.length === innerList.value.length &&
      v.every((f, i) => f.uid === innerList.value[i]?.uid && f.status === innerList.value[i]?.status && f.percent === innerList.value[i]?.percent)
    if (!same) innerList.value = v.map((f) => ({ ...f }))
  },
)

function commitList(next: UploadFileItem[]) {
  innerList.value = next
  emit('update:fileList', next)
}

function patchFile(uid: string, patch: Partial<UploadFileItem>) {
  const next = fileList.value.map((f) => (f.uid === uid ? { ...f, ...patch } : f))
  commitList(next)
  return { item: next.find((f) => f.uid === uid), list: next }
}

function thumbOf(item: UploadFileItem) {
  return item.thumbUrl || item.url
}

function previewSrc(item: UploadFileItem) {
  return resolveUploadPreviewUrl(item)
}

function openPicker() {
  if (mergedDisabled.value) return
  if (hideCardTrigger.value) return
  const input = inputRef.value
  if (!input) return
  // 允许重复选择同一文件
  input.value = ''
  input.click()
}

function onDragOver() {
  if (mergedDisabled.value) return
  dragOver.value = true
}
function onDragLeave() {
  dragOver.value = false
}
function onDrop(e: DragEvent) {
  dragOver.value = false
  if (mergedDisabled.value) return
  const files = e.dataTransfer?.files ? Array.from(e.dataTransfer.files) : []
  void handleFiles(files)
}

async function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  const files = input.files ? Array.from(input.files) : []
  await handleFiles(files)
  if (inputRef.value) inputRef.value.value = ''
}

async function handleFiles(files: File[]) {
  if (!files.length || mergedDisabled.value) return

  const { acceptCount, exceeded } = remainingUploadSlots(
    displayList.value.length,
    maxCount.value,
    files.length,
  )
  if (exceeded) emit('exceed', files, fileList.value)
  if (acceptCount <= 0) return

  const selected = files.slice(0, acceptCount)
  const next = [...fileList.value]
  const added: UploadFileItem[] = []

  for (const file of selected) {
    if (isUploadFileOversize(file, maxSize.value)) {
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
    const prepared = await runBeforeUpload(props.beforeUpload, candidate, selected)
    if (!prepared) continue
    const item = createUploadFileItem(prepared, {
      status: autoUpload.value && (props.action || customRequest.value) ? 'ready' : 'done',
      percent: autoUpload.value && (props.action || customRequest.value) ? 0 : 100,
    })
    next.push(item)
    added.push(item)
  }

  commitList(next)
  for (const item of added) {
    emit('change', next, item)
    if (autoUpload.value) uploadOne(item.uid)
  }
}

function buildRequestOption(item: UploadFileItem): UploadRequestOption | null {
  if (!item.file) return null
  return {
    action: props.action || '',
    method: httpMethod.value,
    file: item.file,
    filename: fieldName.value,
    data: props.data,
    headers: props.headers,
    withCredentials: props.withCredentials,
    onProgress: ({ percent }) => {
      const { item: updated, list } = patchFile(item.uid, { status: 'uploading', percent })
      if (updated) emit('progress', { percent }, updated, list)
    },
    onSuccess: (response) => {
      abortMap.delete(item.uid)
      const url =
        response && typeof response === 'object' && 'url' in (response as object)
          ? String((response as { url: unknown }).url)
          : item.thumbUrl || item.url
      const { item: updated, list } = patchFile(item.uid, {
        status: 'done',
        percent: 100,
        response,
        url,
      })
      if (updated) emit('success', response, updated, list)
    },
    onError: (error) => {
      abortMap.delete(item.uid)
      const { item: updated, list } = patchFile(item.uid, { status: 'error', error })
      if (updated) emit('error', error, updated, list)
    },
  }
}

function uploadOne(uid: string) {
  const item = fileList.value.find((f) => f.uid === uid)
  if (!item?.file) return
  if (item.status === 'uploading' || item.status === 'done') return

  const option = buildRequestOption(item)
  if (!option) return

  const request: UploadCustomRequest =
    customRequest.value ||
    ((opt) => {
      if (!opt.action) {
        opt.onSuccess?.({ name: opt.file.name })
        return
      }
      return createDefaultXhrRequest(opt)
    })

  patchFile(uid, { status: 'uploading', percent: item.percent ?? 0 })
  const ctrl = request(option)
  if (ctrl?.abort) abortMap.set(uid, ctrl.abort)
}

async function remove(item: UploadFileItem) {
  if (mergedDisabled.value) return
  const ok = await runBeforeRemove(props.beforeRemove, item)
  if (!ok) return
  abortMap.get(item.uid)?.()
  abortMap.delete(item.uid)
  if (item.thumbUrl?.startsWith('blob:')) {
    try {
      URL.revokeObjectURL(item.thumbUrl)
    } catch {
      /* ignore */
    }
  }
  const next = fileList.value.filter((f) => f.uid !== item.uid)
  commitList(next)
  emit('remove', item, next)
}

function onPreview(item: UploadFileItem) {
  emit('preview', item)
  const src = previewSrc(item)
  if (!src) return
  previewUrl.value = src
  previewVisible.value = true
}

function closePreview() {
  previewVisible.value = false
  previewUrl.value = ''
}

function onDownload(item: UploadFileItem) {
  emit('download', item)
  const src = previewSrc(item)
  if (!src) return
  const a = document.createElement('a')
  a.href = src
  a.download = item.name
  a.target = '_blank'
  a.click()
}

function clearFiles(status?: UploadFileItem['status']) {
  const next = status
    ? fileList.value.filter((f) => f.status !== status)
    : []
  if (!status) {
    abortMap.forEach((abort) => abort())
    abortMap.clear()
  }
  commitList(next)
}

function abort(uid?: string) {
  if (uid) {
    abortMap.get(uid)?.()
    abortMap.delete(uid)
    patchFile(uid, { status: 'ready' })
    return
  }
  abortMap.forEach((fn, id) => {
    fn()
    patchFile(id, { status: 'ready' })
  })
  abortMap.clear()
}

function submit() {
  fileList.value
    .filter((f) => f.status === 'ready' || f.status === 'error')
    .forEach((f) => uploadOne(f.uid))
}

defineExpose({
  clearFiles,
  abort,
  submit,
  open: openPicker,
})
</script>
