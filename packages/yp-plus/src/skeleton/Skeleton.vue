<template>
  <template v-if="!showSkeleton">
    <slot />
  </template>
  <template v-else>
    <div
      v-for="n in control.count"
      :key="n"
      :class="rootClass"
    >
      <!-- 自定义 template 插槽（EP） -->
      <template v-if="$slots.template">
        <slot name="template" />
      </template>

      <!-- Naive 单块 -->
      <div
        v-else-if="structure.mode === 'block'"
        class="yp-skeleton__block"
        :class="{
          'yp-skeleton__block--circle': structure.block?.circle,
          'yp-skeleton__block--round': structure.block?.round,
          'yp-skeleton__block--text': structure.block?.text,
        }"
        :style="blockInnerStyle"
      />

      <!-- TD theme / rowCol -->
      <template v-else-if="rowCol">
        <div
          v-for="(row, ri) in rowCol"
          :key="ri"
          class="yp-skeleton__row"
        >
          <div
            v-for="(col, ci) in normalizeSkeletonCols(row)"
            :key="ci"
            class="yp-skeleton__col"
            :class="`yp-skeleton__col--${col.type || 'text'}`"
            :style="skeletonColStyle(col)"
          >
            {{ col.content || '' }}
          </div>
        </div>
      </template>

      <!-- Classic：avatar + title + paragraph -->
      <template v-else>
        <div v-if="structure.avatar" class="yp-skeleton__header">
          <div
            class="yp-skeleton__avatar"
            :class="structure.avatar.shape === 'square' ? 'yp-skeleton__avatar--square' : undefined"
            :style="{ width: structure.avatar.size, height: structure.avatar.size }"
          />
        </div>
        <div class="yp-skeleton__content">
          <div
            v-if="structure.title"
            class="yp-skeleton__title"
            :style="{ width: structure.title.width }"
          />
          <ul v-if="structure.paragraph" class="yp-skeleton__paragraph">
            <li
              v-for="(w, i) in structure.paragraph.widths"
              :key="i"
              :style="{ width: w }"
            />
          </ul>
        </div>
      </template>
    </div>
  </template>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  normalizeSkeletonCols,
  resolveSkeletonControl,
  resolveSkeletonStructure,
  resolveThrottleOptions,
  skeletonClassName,
  skeletonColStyle,
  type SkeletonAnimation,
  type SkeletonAvatarConfig,
  type SkeletonBaseProps,
  type SkeletonParagraphConfig,
  type SkeletonRowCol,
  type SkeletonSizeInput,
  type SkeletonTheme,
  type SkeletonThrottleOptions,
  type SkeletonTitleConfig,
} from 'yp-shared'

defineOptions({ name: 'YpSkeleton' })

const props = withDefaults(
  defineProps<
    SkeletonBaseProps & {
      avatar?: boolean | SkeletonAvatarConfig
      title?: boolean | SkeletonTitleConfig
      paragraph?: boolean | SkeletonParagraphConfig
      theme?: SkeletonTheme
      animation?: SkeletonAnimation
      throttle?: number | SkeletonThrottleOptions
      rowCol?: SkeletonRowCol
      size?: SkeletonSizeInput
    }
  >(),
  {
    active: true,
    animated: undefined,
    animation: undefined,
    avatar: false,
    title: true,
    paragraph: true,
    rows: 3,
    round: false,
    sharp: false,
    theme: undefined,
    loading: true,
    throttle: undefined,
    delay: undefined,
    count: 1,
    repeat: undefined,
    rowCol: undefined,
    text: false,
    circle: false,
    width: undefined,
    height: undefined,
    size: undefined,
    className: undefined,
    customClass: undefined,
  },
)

const structure = computed(() => resolveSkeletonStructure(props))
const control = computed(() => resolveSkeletonControl(props))
const animProps = computed(() => props)
const rootClass = computed(() => skeletonClassName(animProps.value))

const rowCol = computed(() => {
  if (structure.value.mode === 'rowCol' || structure.value.mode === 'preset') {
    return structure.value.rowCol || null
  }
  return null
})

const blockInnerStyle = computed(() => {
  const b = structure.value.block
  if (!b) return undefined
  const style: Record<string, string> = {}
  if (b.width) style.width = b.width
  if (b.height) style.height = b.height
  if (!b.width && typeof b.size === 'number') {
    style.width = `${b.size}px`
  }
  if (b.circle) {
    if (!style.height && style.width) style.height = style.width
    else if (!style.height && typeof b.size === 'number') style.height = `${b.size}px`
  }
  return style
})

/** throttle / delay 控制显示 */
const showSkeleton = ref(props.loading !== false)
let leadTimer: ReturnType<typeof setTimeout> | null = null
let trailTimer: ReturnType<typeof setTimeout> | null = null
let initialized = false

function clearTimers() {
  if (leadTimer) {
    clearTimeout(leadTimer)
    leadTimer = null
  }
  if (trailTimer) {
    clearTimeout(trailTimer)
    trailTimer = null
  }
}

function syncLoading(next: boolean, isInit = false) {
  clearTimers()
  const opts = resolveThrottleOptions(props)

  if (next) {
    if (isInit && opts.initVal) {
      showSkeleton.value = true
      return
    }
    if (opts.leading > 0) {
      // 先保持当前（通常为 false），延迟后再显示
      if (!isInit) showSkeleton.value = false
      leadTimer = setTimeout(() => {
        showSkeleton.value = true
        leadTimer = null
      }, opts.leading)
    } else {
      showSkeleton.value = true
    }
  } else {
    if (opts.trailing > 0) {
      trailTimer = setTimeout(() => {
        showSkeleton.value = false
        trailTimer = null
      }, opts.trailing)
    } else {
      showSkeleton.value = false
    }
  }
}

watch(
  () => [props.loading, props.throttle, props.delay] as const,
  () => {
    const next = props.loading !== false
    if (!initialized) {
      initialized = true
      const opts = resolveThrottleOptions(props)
      if (next && opts.leading > 0 && !opts.initVal) {
        showSkeleton.value = false
        leadTimer = setTimeout(() => {
          showSkeleton.value = true
          leadTimer = null
        }, opts.leading)
      } else {
        showSkeleton.value = next
      }
      return
    }
    syncLoading(next)
  },
  { immediate: true },
)

onBeforeUnmount(clearTimers)

// re-export helpers for template
defineExpose({})
</script>
