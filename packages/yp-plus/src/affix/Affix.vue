<template>
  <div ref="rootRef" :class="rootClass" :style="rootStyle">
    <div ref="contentRef" :class="contentClass" :style="contentStyle">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type CSSProperties,
} from 'vue'
import {
  affixClassName,
  affixFixedStyle,
  affixPlaceholderStyle,
  computeAffixLayout,
  getScrollTop,
  prepareAffixScrollContainer,
  resolveAffixOffsets,
  resolveAffixTargets,
  type AffixEdge,
  type AffixLayoutState,
  type AffixPositionType,
  type AffixScrollTarget,
} from 'yp-shared'

defineOptions({ name: 'YpAffix' })

const props = withDefaults(
  defineProps<{
    offsetTop?: number
    offsetBottom?: number
    offset?: number
    position?: AffixEdge
    top?: number
    bottom?: number
    triggerTop?: number
    triggerBottom?: number
    target?: AffixScrollTarget
    container?: AffixScrollTarget
    listenTo?: AffixScrollTarget
    boundary?: AffixScrollTarget
    zIndex?: number | string
    positionType?: AffixPositionType
  }>(),
  {
    position: 'top',
    positionType: 'fixed',
  },
)

const emit = defineEmits<{
  change: [fixed: boolean]
  'fixed-change': [fixed: boolean, context: { top: number }]
  scroll: [payload: { scrollTop: number; fixed: boolean }]
}>()

const rootRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const affixed = ref(false)
const layout = ref<AffixLayoutState>({
  affixed: false,
  edge: 'top',
  inset: 0,
  left: 0,
  width: 0,
  height: 0,
  transformY: 0,
  positionType: 'fixed',
})

let scrollTarget: Window | HTMLElement | Document = window
let listeningNode: Window | HTMLElement | Document = window
let raf = 0

const rootClass = computed(() => affixClassName(false))
const contentClass = computed(() => affixClassName(affixed.value))
const rootStyle = computed(
  () => affixPlaceholderStyle(layout.value) as CSSProperties | undefined,
)
const contentStyle = computed(
  () => affixFixedStyle(layout.value) as CSSProperties | undefined,
)

function measurePlaceholderRect(): DOMRect | null {
  const root = rootRef.value
  const content = contentRef.value
  if (!root || !content) return null
  if (affixed.value) return root.getBoundingClientRect()
  return content.getBoundingClientRect()
}

function updatePosition() {
  const rect = measurePlaceholderRect()
  if (!rect) return

  const offsets = resolveAffixOffsets(props)
  const targets = resolveAffixTargets(props)
  scrollTarget = targets.scroll
  prepareAffixScrollContainer(scrollTarget)

  const next = computeAffixLayout({
    placeholderRect: rect,
    scrollTarget,
    offsets,
    zIndex: props.zIndex,
    positionType: props.positionType,
    boundaryRect: targets.boundary?.getBoundingClientRect() ?? null,
  })

  const prev = affixed.value
  layout.value = next
  affixed.value = next.affixed

  if (prev !== next.affixed) {
    emit('change', next.affixed)
    emit('fixed-change', next.affixed, { top: next.edge === 'top' ? next.inset : 0 })
  }
}

function onScroll() {
  if (raf) cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    raf = 0
    updatePosition()
    emit('scroll', {
      scrollTop: getScrollTop(scrollTarget),
      fixed: affixed.value,
    })
  })
}

function bindListeners() {
  unbindListeners()
  const targets = resolveAffixTargets(props)
  scrollTarget = targets.scroll
  prepareAffixScrollContainer(scrollTarget)
  listeningNode = scrollTarget === document ? window : scrollTarget

  listeningNode.addEventListener('scroll', onScroll, { passive: true })
  // 自定义容器时同步监听页面滚动，使固钉随容器移出视口
  if (listeningNode !== window) {
    window.addEventListener('scroll', onScroll, { passive: true })
  }
  window.addEventListener('resize', onScroll, { passive: true })
}

function unbindListeners() {
  listeningNode.removeEventListener('scroll', onScroll)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
}

watch(
  () =>
    [
      props.offsetTop,
      props.offsetBottom,
      props.offset,
      props.position,
      props.top,
      props.bottom,
      props.triggerTop,
      props.triggerBottom,
      props.target,
      props.container,
      props.listenTo,
      props.boundary,
      props.zIndex,
      props.positionType,
    ] as const,
  () => {
    bindListeners()
    updatePosition()
  },
)

onMounted(() => {
  bindListeners()
  updatePosition()
})

onBeforeUnmount(() => {
  unbindListeners()
})

defineExpose({
  update: updatePosition,
  updatePosition,
  updateRoot: updatePosition,
})
</script>
