<template>
  <component
    :is="rootTag"
    v-if="rootTag"
    :class="classes"
    v-bind="rootAttrs"
  >
    <MessageProvider>
      <slot />
    </MessageProvider>
  </component>
  <MessageProvider v-else>
    <slot />
  </MessageProvider>
</template>

<script>
import {
  appClassName,
  applyAppFeedbackConfig,
  resolveAppComponent,
} from 'yp-shared'
import { Message, MessageProvider } from '../message'
import { Notification } from '../notification'
import { modalConfirm } from '../modal'

export default {
  name: 'YpApp',
  components: { MessageProvider },
  inheritAttrs: false,
  props: {
    component: { type: [String, Boolean], default: 'div' },
    rootClass: String,
    rootClassName: String,
    message: Object,
    notification: Object,
    modal: Object,
  },
  provide() {
    return {
      ypApp: this.appApi,
    }
  },
  computed: {
    rootTag() {
      return resolveAppComponent(this)
    },
    classes() {
      return appClassName(
        {
          rootClass: this.rootClass,
          rootClassName: this.rootClassName,
        },
        typeof this.$attrs.class === 'string' ? this.$attrs.class : undefined,
      )
    },
    rootAttrs() {
      const { class: _c, ...rest } = this.$attrs
      return rest
    },
    appApi() {
      const self = this
      return {
        message: Message,
        notification: Notification,
        modal: {
          confirm(options) {
            modalConfirm({
              ...(self.modal || {}),
              ...options,
            })
          },
        },
      }
    },
  },
  watch: {
    message: {
      deep: true,
      handler() {
        this.syncFeedbackConfig()
      },
    },
    notification: {
      deep: true,
      handler() {
        this.syncFeedbackConfig()
      },
    },
  },
  mounted() {
    this.syncFeedbackConfig()
  },
  methods: {
    syncFeedbackConfig() {
      applyAppFeedbackConfig({
        message: this.message,
        notification: this.notification,
      })
    },
  },
}
</script>
