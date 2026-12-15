<template>
  <div
    :class="rootClass"
    :style="rootStyle"
    :dir="direction"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  inject,
  onMounted,
  onUnmounted,
  provide,
  watch,
  type CSSProperties,
  type ComputedRef,
} from 'vue'
import {
  applyConfigProviderFeedback,
  configProviderClassName,
  configThemeCssVars,
  DEFAULT_CONFIG,
  mergeConfigProviderValue,
  resolveConfigDirection,
  resolveConfigThemeMode,
  type ConfigButtonConfig,
  type ConfigDirection,
  type ConfigProviderValue,
  type ConfigThemeConfig,
  type ConfigThemeToken,
  type ConfigVariant,
  type ThemeMode,
} from 'yp-shared'
import type { AppMessageConfig, AppNotificationConfig } from 'yp-shared'
import type { LocaleInput } from 'yp-shared'
import { YC_CONFIG_KEY } from '../constants'

defineOptions({ name: 'YpConfigProvider' })

const props = withDefaults(
  defineProps<{
    size?: ConfigProviderValue['size']
    componentSize?: ConfigProviderValue['componentSize']
    theme?: ThemeMode | ConfigThemeConfig
    themeOverrides?: ConfigThemeToken
    locale?: LocaleInput
    direction?: ConfigDirection
    zIndex?: number
    prefixCls?: string
    namespace?: string
    classPrefix?: string
    getPopupContainer?: ConfigProviderValue['getPopupContainer']
    getTargetContainer?: ConfigProviderValue['getTargetContainer']
    componentDisabled?: boolean
    disabled?: boolean
    variant?: ConfigVariant
    message?: AppMessageConfig
    notification?: AppNotificationConfig
    button?: ConfigButtonConfig
    renderEmpty?: ConfigProviderValue['renderEmpty']
    globalConfig?: ConfigProviderValue['globalConfig']
  }>(),
  {
    size: undefined,
    componentSize: undefined,
    theme: undefined,
    themeOverrides: undefined,
    locale: undefined,
    direction: undefined,
    zIndex: undefined,
    prefixCls: undefined,
    namespace: undefined,
    classPrefix: undefined,
    getPopupContainer: undefined,
    getTargetContainer: undefined,
    componentDisabled: undefined,
    disabled: undefined,
    variant: undefined,
    message: undefined,
    notification: undefined,
    button: undefined,
    renderEmpty: undefined,
    globalConfig: undefined,
  },
)

const parent = inject<ComputedRef<ConfigProviderValue> | undefined>(
  YC_CONFIG_KEY,
  undefined,
)

const config = computed<ConfigProviderValue>(() =>
  mergeConfigProviderValue(
    {
      ...DEFAULT_CONFIG,
      ...(parent?.value ?? {}),
    },
    { ...props },
  ),
)

provide(YC_CONFIG_KEY, config)

const direction = computed(() => resolveConfigDirection(config.value))
const themeMode = computed(() => resolveConfigThemeMode(config.value.theme))

const rootClass = computed(() =>
  configProviderClassName({
    direction: direction.value,
    theme: themeMode.value,
  }),
)

const rootStyle = computed(() => {
  const vars = configThemeCssVars(config.value)
  return vars as CSSProperties
})

let prevTheme: string | null = null

function applyDocumentTheme(theme?: ThemeMode) {
  if (typeof document === 'undefined') return
  // 仅最外层（无 parent）改 document，避免嵌套暗色污染整页
  if (parent?.value) return
  if (theme === 'dark') {
    prevTheme = document.documentElement.getAttribute('data-theme')
    document.documentElement.setAttribute('data-theme', 'dark')
  } else if (prevTheme != null) {
    if (prevTheme) document.documentElement.setAttribute('data-theme', prevTheme)
    else document.documentElement.removeAttribute('data-theme')
    prevTheme = null
  } else {
    document.documentElement.removeAttribute('data-theme')
  }
}

function syncFeedback() {
  if (config.value.message || config.value.notification) {
    applyConfigProviderFeedback({
      message: config.value.message,
      notification: config.value.notification,
    })
  }
}

onMounted(() => {
  applyDocumentTheme(themeMode.value)
  syncFeedback()
})

onUnmounted(() => {
  if (!parent?.value) applyDocumentTheme('light')
})

watch(themeMode, (theme) => applyDocumentTheme(theme))
watch(
  () => [config.value.message, config.value.notification] as const,
  () => syncFeedback(),
  { deep: true },
)

defineExpose({
  config,
})
</script>
