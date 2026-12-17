<template>
  <div :class="rootClass">
    <div
      v-if="showAction"
      class="yp-capture__action"
      data-yp-capture-ignore
    >
      <slot
        name="action"
        :capturing="capturing"
        :disabled="isDisabled"
        :download="download"
        :selected-keys="innerSelected"
        :selected-count="innerSelected.length"
        :mode="modeResolved"
        :select-all="selectAll"
        :clear-selection="clearSelection"
      >
        <button
          type="button"
          class="yp-capture__btn"
          :disabled="isDisabled || (isPick && innerSelected.length < minSelectResolved)"
          @click="download"
        >
          {{ actionLabel }}
        </button>
      </slot>
    </div>
    <div ref="targetRef" class="yp-capture__body">
      <div
        v-if="hasHeader"
        ref="headerRef"
        class="yp-capture__header"
      >
        <slot
          name="header"
          :capturing="capturing"
          :mode="modeResolved"
          :selected-keys="innerSelected"
          :selected-count="innerSelected.length"
        />
      </div>
      <div class="yp-capture__content" @click="onBodyClick">
        <slot
          :capturing="capturing"
          :mode="modeResolved"
          :selected-keys="innerSelected"
          :selected-count="innerSelected.length"
        />
      </div>
      <div
        v-if="hasFooter"
        ref="footerRef"
        class="yp-capture__footer"
      >
        <slot
          name="footer"
          :capturing="capturing"
          :mode="modeResolved"
          :selected-keys="innerSelected"
          :selected-count="innerSelected.length"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useSlots, watch } from 'vue'
import {
  CAPTURE_IGNORE_ATTR,
  captureAndDownload,
  captureClassName,
  captureElementToBlob,
  captureElementToDataURL,
  captureElementsStitchedAndDownload,
  captureElementsStitchedToBlob,
  captureElementsStitchedToDataURL,
  listCaptureItemElements,
  normalizeCaptureKeys,
  resolveCaptureBackground,
  resolveCaptureFilename,
  resolveCaptureItemGap,
  resolveCaptureItemKey,
  resolveCaptureItemSelector,
  resolveCaptureMinSelect,
  resolveCaptureMode,
  resolveCaptureQuality,
  resolveCaptureScale,
  resolveCaptureType,
  resolveSelectedCaptureElements,
  toggleCaptureKey,
  type CaptureImageType,
  type CaptureItemKey,
  type CaptureMode,
  type CaptureResult,
} from 'yp-shared'

defineOptions({ name: 'YpCapture' })

const props = withDefaults(
  defineProps<{
    scale?: number
    backgroundColor?: string
    type?: CaptureImageType
    quality?: number
    filename?: string
    showAction?: boolean
    actionText?: string
    disabled?: boolean
    /** full=整容器；pick=多选条目拼接 */
    mode?: CaptureMode
    itemSelector?: string
    selectedKeys?: CaptureItemKey[]
    itemGap?: number
    minSelect?: number
  }>(),
  {
    scale: 2,
    backgroundColor: '#ffffff',
    type: 'png',
    quality: 0.92,
    filename: 'capture.png',
    showAction: false,
    actionText: undefined,
    disabled: false,
    mode: 'full',
    itemSelector: undefined,
    selectedKeys: undefined,
    itemGap: 0,
    minSelect: 1,
  },
)

const emit = defineEmits<{
  start: []
  success: [result: CaptureResult]
  error: [error: unknown]
  'update:selectedKeys': [keys: CaptureItemKey[]]
  selectChange: [keys: CaptureItemKey[]]
}>()

const slots = useSlots()
const targetRef = ref<HTMLElement | null>(null)
const headerRef = ref<HTMLElement | null>(null)
const footerRef = ref<HTMLElement | null>(null)
const capturing = ref(false)
const innerSelected = ref<CaptureItemKey[]>(
  normalizeCaptureKeys(props.selectedKeys),
)

const hasHeader = computed(() => Boolean(slots.header))
const hasFooter = computed(() => Boolean(slots.footer))

watch(
  () => props.selectedKeys,
  (keys) => {
    if (keys === undefined) return
    const next = normalizeCaptureKeys(keys)
    if (
      next.length === innerSelected.value.length &&
      next.every((k, i) => String(k) === String(innerSelected.value[i]))
    ) {
      return
    }
    innerSelected.value = next
    syncItemSelectedClass()
  },
)

const modeResolved = computed(() => resolveCaptureMode(props))
const isPick = computed(() => modeResolved.value === 'pick')
const itemSelectorResolved = computed(() => resolveCaptureItemSelector(props))
const minSelectResolved = computed(() => resolveCaptureMinSelect(props))
const isDisabled = computed(() => props.disabled === true || capturing.value)
const showAction = computed(() => props.showAction === true)
const actionLabel = computed(() => {
  if (props.actionText) return props.actionText
  return isPick.value ? '导出所选' : '导出长图'
})

const rootClass = computed(() =>
  captureClassName({
    disabled: props.disabled === true,
    capturing: capturing.value,
    pick: isPick.value,
  }),
)

function getItemRoot() {
  return (
    (targetRef.value?.querySelector('.yp-capture__content') as HTMLElement | null) ||
    targetRef.value
  )
}

function getCaptureOptions() {
  return {
    scale: resolveCaptureScale(props),
    backgroundColor: resolveCaptureBackground(props),
    type: resolveCaptureType(props),
    quality: resolveCaptureQuality(props),
    filename: resolveCaptureFilename(props),
    gap: resolveCaptureItemGap(props),
    header: headerRef.value,
    footer: footerRef.value,
  }
}

function getTarget() {
  return targetRef.value
}

function setSelected(keys: CaptureItemKey[]) {
  const next = normalizeCaptureKeys(keys)
  innerSelected.value = next
  emit('update:selectedKeys', next)
  emit('selectChange', next)
  syncItemSelectedClass()
}

function syncItemSelectedClass() {
  const root = getItemRoot()
  if (!root || !isPick.value) return
  const wanted = new Set(innerSelected.value.map(String))
  listCaptureItemElements(root, itemSelectorResolved.value).forEach((el, index) => {
    const key = resolveCaptureItemKey(el, index)
    const on = wanted.has(String(key))
    el.classList.toggle('yp-capture-item--selected', on)
    if (on) el.setAttribute('data-yp-capture-selected', '')
    else el.removeAttribute('data-yp-capture-selected')
  })
}

function onBodyClick(e: MouseEvent) {
  if (!isPick.value || props.disabled || capturing.value) return
  const root = getItemRoot()
  if (!root) return
  const target = e.target as Element | null
  if (!target) return
  if (target.closest(`[${CAPTURE_IGNORE_ATTR}]`)) return
  const item = target.closest(itemSelectorResolved.value) as HTMLElement | null
  if (!item || !root.contains(item)) return
  const items = listCaptureItemElements(root, itemSelectorResolved.value)
  const index = items.indexOf(item)
  if (index < 0) return
  const key = resolveCaptureItemKey(item, index)
  setSelected(toggleCaptureKey(innerSelected.value, key))
}

function selectAll() {
  const root = getItemRoot()
  if (!root) return
  const keys = listCaptureItemElements(root, itemSelectorResolved.value).map(
    (el, index) => resolveCaptureItemKey(el, index),
  )
  setSelected(keys)
}

function clearSelection() {
  setSelected([])
}

function getSelectedElements(): HTMLElement[] {
  const root = getItemRoot()
  if (!root) return []
  return resolveSelectedCaptureElements(
    root,
    innerSelected.value,
    itemSelectorResolved.value,
  )
}

async function runCapture<T>(
  runner: () => Promise<T>,
): Promise<T> {
  if (!targetRef.value) throw new Error('Capture target is not ready')
  if (props.disabled) throw new Error('Capture is disabled')
  if (capturing.value) throw new Error('Capture is already running')

  if (isPick.value) {
    const selected = getSelectedElements()
    if (selected.length < minSelectResolved.value) {
      throw new Error(
        `Select at least ${minSelectResolved.value} item(s) before capture`,
      )
    }
  }

  capturing.value = true
  emit('start')
  try {
    const result = await runner()
    if (result && typeof result === 'object' && 'dataURL' in (result as object)) {
      emit('success', result as CaptureResult)
    }
    return result
  } catch (err) {
    emit('error', err)
    throw err
  } finally {
    capturing.value = false
  }
}

async function toDataURL(): Promise<CaptureResult> {
  return runCapture(async () => {
    const opts = getCaptureOptions()
    if (isPick.value) {
      return captureElementsStitchedToDataURL(getSelectedElements(), opts)
    }
    return captureElementToDataURL(targetRef.value!, opts)
  })
}

async function toBlob(): Promise<CaptureResult> {
  return runCapture(async () => {
    const opts = getCaptureOptions()
    if (isPick.value) {
      return captureElementsStitchedToBlob(getSelectedElements(), opts)
    }
    return captureElementToBlob(targetRef.value!, opts)
  })
}

async function download(): Promise<CaptureResult> {
  return runCapture(async () => {
    const opts = getCaptureOptions()
    if (isPick.value) {
      return captureElementsStitchedAndDownload(getSelectedElements(), opts)
    }
    return captureAndDownload(targetRef.value!, opts)
  })
}

watch(
  [isPick, () => targetRef.value, innerSelected],
  () => {
    syncItemSelectedClass()
  },
  { flush: 'post' },
)

defineExpose({
  toDataURL,
  toBlob,
  download,
  getTarget,
  capturing,
  selectedKeys: innerSelected,
  selectAll,
  clearSelection,
  getSelectedElements,
})
</script>
