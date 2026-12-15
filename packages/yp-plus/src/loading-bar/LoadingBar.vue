<template>
  <Teleport v-if="teleportEnabled" :to="teleportTo">
    <div v-show="visible || keepMounted" :class="rootClass" :style="rootStyle">
      <div class="yp-loading-bar__inner" :style="innerStyle">
        <div class="yp-loading-bar__peg" />
      </div>
      <div v-if="showSpinner && statusResolved === 'loading'" class="yp-loading-bar__spinner">
        <div class="yp-loading-bar__spinner-icon" />
      </div>
    </div>
  </Teleport>
  <div v-else v-show="visible || keepMounted" :class="rootClass" :style="rootStyle">
    <div class="yp-loading-bar__inner" :style="innerStyle">
      <div class="yp-loading-bar__peg" />
    </div>
    <div v-if="showSpinner && statusResolved === 'loading'" class="yp-loading-bar__spinner">
      <div class="yp-loading-bar__spinner-icon" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  loadingBarClassName,
  resolveLoadingBarHeight,
  resolveLoadingBarPercent,
  styleValueToObject,
  type LoadingBarBaseProps,
  type LoadingBarStatus,
  type LoadingBarStyleMap,
  type LoadingBarStyleValue,
} from 'yp-shared'

defineOptions({ name: 'YpLoadingBar' })

const props = withDefaults(
  defineProps<
    LoadingBarBaseProps & {
      /** 声明式模式下始终占位（便于局部容器 demo） */
      keepMounted?: boolean
      status?: LoadingBarStatus | 'loading' | 'success' | 'error'
      containerStyle?: LoadingBarStyleValue
      loadingBarStyle?: LoadingBarStyleMap
    }
  >(),
  {
    status: undefined,
    percent: undefined,
    progress: undefined,
    height: undefined,
    color: undefined,
    successColor: undefined,
    errorColor: undefined,
    zIndex: 2000,
    showSpinner: false,
    containerClass: undefined,
    containerStyle: undefined,
    loadingBarStyle: undefined,
    parent: undefined,
    to: undefined,
    className: undefined,
    customClass: undefined,
    keepMounted: false,
  },
)

const statusResolved = computed(() => props.status || 'idle')
const percentResolved = computed(() => resolveLoadingBarPercent(props))
const visible = computed(() => {
  const s = statusResolved.value
  return s === 'loading' || s === 'success' || s === 'error' || s === 'finishing'
})

const teleportTarget = computed(() => {
  const t = props.to !== undefined ? props.to : props.parent
  return t
})
const teleportEnabled = computed(() => teleportTarget.value !== false && teleportTarget.value != null)
const teleportTo = computed(() => {
  const t = teleportTarget.value
  if (t === false || t == null) return 'body'
  return t as string | HTMLElement
})

const rootClass = computed(() =>
  loadingBarClassName({
    status: statusResolved.value === 'idle' ? undefined : statusResolved.value,
    className: props.className,
    customClass: props.customClass,
    containerClass: props.containerClass,
  }),
)

const rootStyle = computed(() => {
  const style: Record<string, string> = {
    ...styleValueToObject(props.containerStyle),
    opacity: visible.value ? '1' : '0',
    zIndex: String(props.zIndex ?? 2000),
    height: resolveLoadingBarHeight(props.height),
  }
  if (props.color) style['--yp-loading-bar-color'] = props.color
  if (props.successColor) style['--yp-loading-bar-success'] = props.successColor
  if (props.errorColor) style['--yp-loading-bar-error'] = props.errorColor
  // 局部容器时用 absolute
  if (teleportTarget.value === false || (typeof teleportTarget.value === 'string' && teleportTarget.value !== 'body')) {
    // parent 容器 demo：由 CSS --position 控制；这里不强制
  }
  return style
})

const innerStyle = computed(() => {
  const s = statusResolved.value
  const map = props.loadingBarStyle
  const statusStyle =
    s === 'error' ? map?.error : s === 'success' || s === 'finishing' ? map?.success : map?.loading
  return {
    ...styleValueToObject(statusStyle),
    width: `${percentResolved.value}%`,
  }
})

const showSpinner = computed(() => props.showSpinner === true)

// 声明式组件不占用全局 DOM id，避免与命令式冲突
</script>
