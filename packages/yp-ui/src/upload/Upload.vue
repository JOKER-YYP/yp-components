<template>
  <div :class="wrapperClass">
    <input
      ref="fileInput"
      class="yp-upload__input"
      type="file"
      :accept="accept"
      :multiple="multiple || isDirectory"
      :disabled="disabled"
      v-bind="directoryAttrs"
      @change="onFileChange"
      @click.stop
    />

    <div
      v-if="isDrag"
      class="yp-upload__dragger"
      :class="{ 'yp-upload__dragger--active': dragOver, 'yp-upload__dragger--disabled': disabled }"
      @click="openPicker"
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
      @click="openPicker"
    >
        <slot>
          <span class="yp-upload__card-plus" aria-hidden="true">+</span>
        </slot>
      </div>

    <div v-else class="yp-upload__trigger" @click="openPicker">
      <slot>
        <button
          type="button"
          class="yp-btn yp-btn--default"
          :disabled="disabled"
          @click.stop="openPicker"
        >
          上传文件
        </button>
      </slot>
    </div>

    <transition-group
      v-if="showList && displayList.length"
      name="yp-upload-list"
      tag="ul"
      :class="['yp-upload__list', 'yp-upload__list--' + listTypeResolved]"
    >
      <li
        v-for="item in displayList"
        :key="item.uid"
        :class="itemClass(item)"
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
            :disabled="disabled"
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
              <div class="yp-upload__progress-bar" :style="{ width: (item.percent || 0) + '%' }" />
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
                v-if="listIcons.showRemove"
                type="button"
                class="yp-upload__action"
                aria-label="删除"
                title="删除"
                :disabled="disabled"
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
    </transition-group>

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

<script lang="ts">
import Vue from 'vue'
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
  YC_IMG_CROP_KEY,
  type ImgCropOpenFn,
  type UploadCustomRequest,
  type UploadFileItem,
  type UploadRequestOption,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpUpload',
  inject: {
    imgCropOpen: { from: YC_IMG_CROP_KEY, default: null },
  },
  props: {
    value: { type: Array, default: undefined },
    fileList: { type: Array, default: undefined },
    defaultFileList: { type: Array, default: () => [] },
    disabled: Boolean,
    multiple: Boolean,
    accept: String,
    listType: { type: String, default: 'text' },
    action: String,
    name: String,
    headers: Object,
    data: [Object, Function],
    withCredentials: Boolean,
    method: String,
    customRequest: Function,
    httpRequest: Function,
    requestMethod: Function,
    maxCount: Number,
    limit: Number,
    max: Number,
    maxSize: Number,
    sizeLimit: Number,
    drag: { type: Boolean, default: undefined },
    draggable: { type: Boolean, default: undefined },
    directory: { type: Boolean, default: undefined },
    webkitdirectory: { type: Boolean, default: undefined },
    autoUpload: { type: Boolean, default: undefined },
    showUploadList: { type: [Boolean, Object], default: undefined },
    showFileList: { type: Boolean, default: undefined },
    beforeUpload: Function,
    beforeRemove: Function,
  },
  data() {
    return {
      innerList: [] as UploadFileItem[],
      dragOver: false,
      previewVisible: false,
      previewUrl: '',
      abortMap: {} as Record<string, () => void>,
    }
  },
  computed: {
    wrapperClass(): string {
      return uploadClassName(this.$props as never)
    },
    currentList(): UploadFileItem[] {
      return this.innerList
    },
    displayList(): UploadFileItem[] {
      return this.currentList.filter((f) => f.status !== 'removed')
    },
    listTypeResolved(): 'text' | 'picture' | 'picture-card' {
      return resolveUploadListType(this.$props as never)
    },
    maxCountResolved(): number | undefined {
      return resolveUploadMaxCount(this.$props as never)
    },
    maxSizeResolved(): number | undefined {
      return resolveUploadMaxSize(this.$props as never)
    },
    customRequestResolved(): UploadCustomRequest | undefined {
      return resolveUploadCustomRequest(this.$props as never)
    },
    isDrag(): boolean {
      return resolveUploadDrag(this.$props as never)
    },
    isDirectory(): boolean {
      return resolveUploadDirectory(this.$props as never)
    },
    directoryAttrs(): Record<string, string> {
      return this.isDirectory ? { webkitdirectory: '', directory: '' } : {}
    },
    autoUploadResolved(): boolean {
      return resolveUploadAutoUpload(this.$props as never)
    },
    showList(): boolean {
      return resolveUploadShowList(this.$props as never)
    },
    listIcons(): { showRemove: boolean; showPreview: boolean; showDownload: boolean } {
      return resolveUploadListIcons(this.$props as never)
    },
    fieldName(): string {
      return resolveUploadName(this.$props as never)
    },
    httpMethod(): string {
      return resolveUploadMethod(this.$props as never)
    },
    hideCardTrigger(): boolean {
      if (this.listTypeResolved !== 'picture-card') return false
      if (this.maxCountResolved == null) return false
      return this.displayList.length >= this.maxCountResolved
    },
  },
  created() {
    const initial =
      (this.fileList as UploadFileItem[] | undefined) ||
      (this.value as UploadFileItem[] | undefined) ||
      (this.defaultFileList as UploadFileItem[]) ||
      []
    this.innerList = [...initial]
  },
  watch: {
    fileList(v: UploadFileItem[] | undefined) {
      if (!v) return
      this.syncFromExternal(v)
    },
    value(v: UploadFileItem[] | undefined) {
      if (!v) return
      this.syncFromExternal(v)
    },
  },
  methods: {
    syncFromExternal(v: UploadFileItem[]) {
      const same =
        v.length === this.innerList.length &&
        v.every(
          (f, i) =>
            f.uid === this.innerList[i]?.uid &&
            f.status === this.innerList[i]?.status &&
            f.percent === this.innerList[i]?.percent,
        )
      if (!same) this.innerList = v.map((f) => ({ ...f }))
    },
    itemClass(item: UploadFileItem) {
      return uploadListItemClassName(item)
    },
    thumbOf(item: UploadFileItem) {
      return item.thumbUrl || item.url
    },
    previewSrc(item: UploadFileItem) {
      return resolveUploadPreviewUrl(item)
    },
    openPicker() {
      if (this.disabled || this.hideCardTrigger) return
      const input = this.$refs.fileInput as HTMLInputElement | undefined
      if (!input) return
      input.value = ''
      input.click()
    },
    onDragOver() {
      if (!this.disabled) this.dragOver = true
    },
    onDragLeave() {
      this.dragOver = false
    },
    onDrop(e: DragEvent) {
      this.dragOver = false
      if (this.disabled) return
      const files = e.dataTransfer?.files ? Array.from(e.dataTransfer.files) : []
      void this.handleFiles(files)
    },
    commitList(next: UploadFileItem[]) {
      this.innerList = next
      this.$emit('input', next)
      this.$emit('update:fileList', next)
      this.$emit('update:file-list', next)
      return next
    },
    patchFile(uid: string, patch: Partial<UploadFileItem>) {
      const next = this.currentList.map((f) => (f.uid === uid ? { ...f, ...patch } : f))
      this.commitList(next)
      return { item: next.find((f) => f.uid === uid), list: next }
    },
    async onFileChange(e: Event) {
      const input = e.target as HTMLInputElement
      const files = input.files ? Array.from(input.files) : []
      await this.handleFiles(files)
      if (this.$refs.fileInput) (this.$refs.fileInput as HTMLInputElement).value = ''
    },
    async handleFiles(files: File[]) {
      if (!files.length || this.disabled) return
      const { acceptCount, exceeded } = remainingUploadSlots(
        this.displayList.length,
        this.maxCountResolved,
        files.length,
      )
      if (exceeded) this.$emit('exceed', files, this.currentList)
      if (acceptCount <= 0) return

      const selected = files.slice(0, acceptCount)
      const next = [...this.currentList]
      const added: UploadFileItem[] = []

      for (const file of selected) {
        if (isUploadFileOversize(file, this.maxSizeResolved)) {
          const item = createUploadFileItem(file, { status: 'error', error: 'filesize' })
          next.push(item)
          added.push(item)
          continue
        }
        let candidate = file
        const crop = this.imgCropOpen as ImgCropOpenFn | null
        if (crop) {
          const cropped = await crop(file)
          if (!cropped) continue
          candidate = cropped
        }
        const prepared = await runBeforeUpload(this.beforeUpload as never, candidate, selected)
        if (!prepared) continue
        const willUpload = this.autoUploadResolved && Boolean(this.action || this.customRequestResolved)
        const item = createUploadFileItem(prepared, {
          status: willUpload ? 'ready' : 'done',
          percent: willUpload ? 0 : 100,
        })
        next.push(item)
        added.push(item)
      }

      this.commitList(next)
      for (const item of added) {
        this.$emit('change', next, item)
        if (this.autoUploadResolved) this.uploadOne(item.uid)
      }
    },
    buildRequestOption(item: UploadFileItem): UploadRequestOption | null {
      if (!item.file) return null
      return {
        action: this.action || '',
        method: this.httpMethod,
        file: item.file,
        filename: this.fieldName,
        data: this.data as never,
        headers: this.headers as never,
        withCredentials: this.withCredentials,
        onProgress: ({ percent }) => {
          const { item: updated, list } = this.patchFile(item.uid, {
            status: 'uploading',
            percent,
          })
          if (updated) this.$emit('progress', { percent }, updated, list)
        },
        onSuccess: (response) => {
          delete this.abortMap[item.uid]
          const url =
            response && typeof response === 'object' && response !== null && 'url' in response
              ? String((response as { url: unknown }).url)
              : item.thumbUrl || item.url
          const { item: updated, list } = this.patchFile(item.uid, {
            status: 'done',
            percent: 100,
            response,
            url,
          })
          if (updated) this.$emit('success', response, updated, list)
        },
        onError: (error) => {
          delete this.abortMap[item.uid]
          const { item: updated, list } = this.patchFile(item.uid, {
            status: 'error',
            error,
          })
          if (updated) this.$emit('error', error, updated, list)
        },
      }
    },
    uploadOne(uid: string) {
      const item = this.currentList.find((f) => f.uid === uid)
      if (!item || !item.file) return
      if (item.status === 'uploading' || item.status === 'done') return
      const option = this.buildRequestOption(item)
      if (!option) return
      const request: UploadCustomRequest =
        this.customRequestResolved ||
        ((opt) => {
          if (!opt.action) {
            opt.onSuccess?.({ name: opt.file.name })
            return
          }
          return createDefaultXhrRequest(opt)
        })
      this.patchFile(uid, { status: 'uploading', percent: item.percent || 0 })
      const ctrl = request(option)
      if (ctrl && ctrl.abort) this.abortMap[uid] = ctrl.abort
    },
    async remove(item: UploadFileItem) {
      if (this.disabled) return
      const ok = await runBeforeRemove(this.beforeRemove as never, item)
      if (!ok) return
      if (this.abortMap[item.uid]) {
        this.abortMap[item.uid]()
        delete this.abortMap[item.uid]
      }
      if (item.thumbUrl && item.thumbUrl.indexOf('blob:') === 0) {
        try {
          URL.revokeObjectURL(item.thumbUrl)
        } catch (e) {
          /* ignore */
        }
      }
      const next = this.currentList.filter((f) => f.uid !== item.uid)
      this.commitList(next)
      this.$emit('remove', item, next)
    },
    onPreview(item: UploadFileItem) {
      this.$emit('preview', item)
      const src = this.previewSrc(item)
      if (!src) return
      this.previewUrl = src
      this.previewVisible = true
    },
    closePreview() {
      this.previewVisible = false
      this.previewUrl = ''
    },
    clearFiles(status?: UploadFileItem['status']) {
      const next = status
        ? this.currentList.filter((f) => f.status !== status)
        : []
      if (!status) {
        Object.keys(this.abortMap).forEach((uid) => this.abortMap[uid]())
        this.abortMap = {}
      }
      this.commitList(next)
    },
    abort(uid?: string) {
      if (uid) {
        if (this.abortMap[uid]) {
          this.abortMap[uid]()
          delete this.abortMap[uid]
        }
        this.patchFile(uid, { status: 'ready' })
        return
      }
      Object.keys(this.abortMap).forEach((id) => {
        this.abortMap[id]()
        this.patchFile(id, { status: 'ready' })
      })
      this.abortMap = {}
    },
    submit() {
      this.currentList
        .filter((f) => f.status === 'ready' || f.status === 'error')
        .forEach((f) => this.uploadOne(f.uid))
    },
  },
})
</script>
