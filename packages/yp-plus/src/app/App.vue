<template>
  <component
    :is="rootTag"
    v-if="rootTag"
    :class="classes"
    v-bind="rootAttrs"
  >
    <MessageProvider>
      <LoadingBarProvider>
        <slot />
      </LoadingBarProvider>
    </MessageProvider>
  </component>
  <MessageProvider v-else>
    <LoadingBarProvider>
      <slot />
    </LoadingBarProvider>
  </MessageProvider>
</template>

<script setup lang="ts">
import {
  computed,
  getCurrentInstance,
  onMounted,
  provide,
  useAttrs,
  watch,
} from 'vue'
import {
  appClassName,
  applyAppFeedbackConfig,
  resolveAppComponent,
  type AppMessageConfig,
  type AppModalConfig,
  type AppNotificationConfig,
} from 'yp-shared'
import { Message, MessageProvider } from '../message'
import { Notification } from '../notification'
import { LoadingBarProvider } from '../loading-bar'
import { modalConfirm, setModalConfirmContext } from '../modal/confirm'
import { appContextKey, type AppContextValue } from './useApp'

defineOptions({ name: 'YpApp', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    component?: string | false
    rootClass?: string
    rootClassName?: string
    message?: AppMessageConfig
    notification?: AppNotificationConfig
    modal?: AppModalConfig
  }>(),
  {
    component: 'div',
    rootClass: undefined,
    rootClassName: undefined,
    message: undefined,
    notification: undefined,
    modal: undefined,
  },
)

const attrs = useAttrs()

const rootTag = computed(() => resolveAppComponent(props))

const classes = computed(() =>
  appClassName(
    {
      rootClass: props.rootClass,
      rootClassName: props.rootClassName,
    },
    typeof attrs.class === 'string' ? attrs.class : undefined,
  ),
)

const rootAttrs = computed(() => {
  const { class: _c, ...rest } = attrs
  return rest
})

const appApi: AppContextValue = {
  message: Message,
  notification: Notification,
  modal: {
    confirm: (options) => {
      modalConfirm({
        ...props.modal,
        ...options,
      })
    },
  },
}

provide(appContextKey, appApi)

function syncFeedbackConfig() {
  applyAppFeedbackConfig({
    message: props.message,
    notification: props.notification,
  })
}

const instance = getCurrentInstance()

onMounted(() => {
  syncFeedbackConfig()
  if (instance?.appContext) {
    setModalConfirmContext(instance.appContext)
  }
})

watch(
  () => [props.message, props.notification] as const,
  () => syncFeedbackConfig(),
  { deep: true },
)

defineExpose({
  message: Message,
  notification: Notification,
  modal: appApi.modal,
})
</script>
