<template>
  <div
    :class="rootClass"
    :style="rootStyle"
    role="img"
    :aria-label="ariaLabel"
  >
    <div class="yp-qrcode__canvas-wrap" :style="wrapStyle">
      <canvas
        v-show="renderType === 'canvas'"
        ref="canvasRef"
        class="yp-qrcode__canvas"
        :width="size"
        :height="size"
      />
      <div
        v-if="renderType === 'svg'"
        class="yp-qrcode__svg"
        :style="{ width: `${size}px`, height: `${size}px` }"
        v-html="svgHtml"
      />

      <div
        v-if="statusResolved !== 'active'"
        class="yp-qrcode__mask"
        :class="`yp-qrcode__mask--${statusResolved}`"
      >
        <slot
          name="status"
          :status="statusResolved"
          :on-refresh="onRefreshClick"
        >
          <StatusCustom
            v-if="statusRender"
            :render="statusRender"
            :status="statusResolved"
            :on-refresh="onRefreshClick"
          />
          <template v-else>
            <span
              v-if="statusResolved === 'loading'"
              class="yp-qrcode__spinner"
              aria-hidden="true"
            />
            <template v-else-if="statusResolved === 'expired'">
              <span class="yp-qrcode__mask-text">{{ statusLabel }}</span>
              <button
                type="button"
                class="yp-qrcode__refresh"
                @click="onRefreshClick"
              >
                点击刷新
              </button>
            </template>
            <span v-else class="yp-qrcode__mask-text">{{ statusLabel }}</span>
          </template>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  defineComponent,
  onMounted,
  ref,
  watch,
  type CSSProperties,
  type PropType,
  type VNodeChild,
} from 'vue'
import {
  buildQRCodeSVG,
  drawQRCodeToCanvas,
  qrcodeClassName,
  qrcodeStatusLabel,
  resolveQRCodeBgColor,
  resolveQRCodeBordered,
  resolveQRCodeErrorLevel,
  resolveQRCodeIcon,
  resolveQRCodeIconSize,
  resolveQRCodeValue,
  type QRCodeErrorLevel,
  type QRCodeIconSize,
  type QRCodeRenderType,
  type QRCodeStatus,
  type QRCodeStatusRenderInfo,
} from 'yp-shared'

defineOptions({ name: 'YpQRCode' })

const StatusCustom = defineComponent({
  name: 'YpQRCodeStatusCustom',
  props: {
    render: {
      type: Function as PropType<(info: QRCodeStatusRenderInfo) => VNodeChild>,
      required: true,
    },
    status: {
      type: String as PropType<Exclude<QRCodeStatus, 'active'>>,
      required: true,
    },
    onRefresh: {
      type: Function as PropType<() => void>,
      required: true,
    },
  },
  setup(p) {
    return () =>
      p.render({
        status: p.status,
        onRefresh: p.onRefresh,
      })
  },
})

const props = withDefaults(
  defineProps<{
    value?: string | string[]
    size?: number
    color?: string
    bgColor?: string
    backgroundColor?: string
    errorLevel?: QRCodeErrorLevel
    level?: QRCodeErrorLevel
    errorCorrectionLevel?: QRCodeErrorLevel
    boostLevel?: boolean
    type?: QRCodeRenderType
    icon?: string
    iconSrc?: string
    iconSize?: QRCodeIconSize
    iconBackgroundColor?: string
    iconBorderRadius?: number
    bordered?: boolean
    borderless?: boolean
    marginSize?: number
    padding?: number
    status?: QRCodeStatus
    statusRender?: (info: QRCodeStatusRenderInfo) => VNodeChild
  }>(),
  {
    value: '',
    size: 160,
    color: '#000',
    boostLevel: true,
    type: 'canvas',
    bordered: true,
    borderless: false,
    marginSize: 1,
    padding: 0,
    status: 'active',
    iconBackgroundColor: '#fff',
    iconBorderRadius: 4,
  },
)

const emit = defineEmits<{
  refresh: []
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const svgHtml = ref('')

const size = computed(() => Math.max(48, Number(props.size) || 160))
const renderType = computed(() => (props.type === 'svg' ? 'svg' : 'canvas'))
const statusResolved = computed(() => props.status ?? 'active')
const statusLabel = computed(() => qrcodeStatusLabel(statusResolved.value))
const errorLevel = computed(() => resolveQRCodeErrorLevel(props))
const bgColor = computed(() => resolveQRCodeBgColor(props))
const iconUrl = computed(() => resolveQRCodeIcon(props))
const bordered = computed(() => resolveQRCodeBordered(props))
const iconSizeResolved = computed(() =>
  resolveQRCodeIconSize(props.iconSize, size.value),
)

const rootClass = computed(() =>
  qrcodeClassName({
    bordered: bordered.value,
    status: statusResolved.value,
    type: renderType.value,
  }),
)

const rootStyle = computed((): CSSProperties => {
  const pad = Math.max(0, Number(props.padding) || 0)
  return {
    padding: pad ? `${pad}px` : undefined,
    width: 'fit-content',
  }
})

const wrapStyle = computed(
  (): CSSProperties => ({
    width: `${size.value}px`,
    height: `${size.value}px`,
  }),
)

const ariaLabel = computed(() => {
  const v = resolveQRCodeValue(props.value)
  if (statusResolved.value !== 'active') {
    return `${statusLabel.value}${v ? `：${v}` : ''}`
  }
  return v ? `二维码：${v}` : '二维码'
})

function onRefreshClick() {
  emit('refresh')
}

async function paint() {
  const common = {
    value: props.value ?? '',
    size: size.value,
    color: props.color ?? '#000',
    bgColor: bgColor.value,
    errorLevel: errorLevel.value,
    boostLevel: props.boostLevel !== false,
    marginSize: props.marginSize,
    icon: iconUrl.value || undefined,
    iconSize: iconSizeResolved.value,
    iconBackgroundColor: props.iconBackgroundColor,
    iconBorderRadius: props.iconBorderRadius,
  }
  if (renderType.value === 'svg') {
    svgHtml.value = buildQRCodeSVG(common)
    return
  }
  const canvas = canvasRef.value
  if (!canvas) return
  await drawQRCodeToCanvas(canvas, common)
}

function toDataURL(type = 'image/png', quality?: number): string {
  if (renderType.value === 'svg') {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgHtml.value)}`
  }
  return canvasRef.value?.toDataURL(type, quality) ?? ''
}

function download(fileName = 'qrcode.png') {
  if (renderType.value === 'svg') {
    const blob = new Blob([svgHtml.value], {
      type: 'image/svg+xml;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName.endsWith('.svg')
      ? fileName
      : fileName.replace(/\.png$/i, '.svg')
    a.click()
    URL.revokeObjectURL(url)
    return
  }
  const url = canvasRef.value?.toDataURL('image/png')
  if (!url) return
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  a.click()
}

onMounted(() => {
  void paint()
})

watch(
  () =>
    [
      props.value,
      props.size,
      props.color,
      props.bgColor,
      props.backgroundColor,
      props.errorLevel,
      props.level,
      props.errorCorrectionLevel,
      props.boostLevel,
      props.type,
      props.icon,
      props.iconSrc,
      props.iconSize,
      props.iconBackgroundColor,
      props.iconBorderRadius,
      props.marginSize,
    ] as const,
  () => {
    void paint()
  },
)

defineExpose({
  toDataURL,
  download,
  canvasRef,
})
</script>
