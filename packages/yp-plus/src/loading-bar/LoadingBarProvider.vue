<template>
  <slot />
</template>

<script setup lang="ts">
import { onMounted, provide, watch } from 'vue'
import type { LoadingBarConfig, LoadingBarStyleMap, LoadingBarStyleValue } from 'yp-shared'
import { loadingBar } from './loading-bar'
import { loadingBarApiKey } from './context'

defineOptions({ name: 'YpLoadingBarProvider' })

const props = withDefaults(
  defineProps<{
    to?: string | HTMLElement | false
    parent?: string | HTMLElement | false
    containerClass?: string
    containerStyle?: LoadingBarStyleValue
    loadingBarStyle?: LoadingBarStyleMap
    color?: string
    errorColor?: string
    successColor?: string
    height?: number | string
    showSpinner?: boolean
    trickle?: boolean
    trickleSpeed?: number
    speed?: number
    zIndex?: number
  }>(),
  {
    to: undefined,
    parent: undefined,
    containerClass: undefined,
    containerStyle: undefined,
    loadingBarStyle: undefined,
    color: undefined,
    errorColor: undefined,
    successColor: undefined,
    height: undefined,
    showSpinner: false,
    trickle: true,
    trickleSpeed: 800,
    speed: 200,
    zIndex: 2000,
  },
)

function syncConfig() {
  const cfg: Partial<LoadingBarConfig> = {
    to: props.to,
    parent: props.parent,
    containerClass: props.containerClass,
    containerStyle: props.containerStyle,
    loadingBarStyle: props.loadingBarStyle,
    color: props.color,
    errorColor: props.errorColor,
    successColor: props.successColor,
    height: props.height,
    showSpinner: props.showSpinner,
    trickle: props.trickle,
    trickleSpeed: props.trickleSpeed,
    speed: props.speed,
    zIndex: props.zIndex,
  }
  loadingBar.configure(cfg)
}

provide(loadingBarApiKey, loadingBar)

onMounted(syncConfig)
watch(
  () => ({ ...props }),
  () => syncConfig(),
  { deep: true },
)

defineExpose({
  start: loadingBar.start,
  finish: loadingBar.finish,
  error: loadingBar.error,
  done: loadingBar.done,
  set: loadingBar.set,
  inc: loadingBar.inc,
})
</script>
