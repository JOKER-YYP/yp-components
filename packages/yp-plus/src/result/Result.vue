<template>
  <div :class="rootClass" role="status">
    <div v-if="iconState.mode !== 'none'" class="yp-result__icon">
      <slot name="icon">
        <slot name="image">
          <img
            v-if="iconState.mode === 'url'"
            :src="iconState.url"
            alt=""
            draggable="false"
          />
          <span
            v-else-if="iconState.mode === 'preset'"
            class="yp-result__preset"
            v-html="presetSvg"
          />
          <component :is="iconState.value" v-else-if="isComponentIcon" />
          <template v-else-if="iconState.mode === 'custom'">{{ iconState.value }}</template>
        </slot>
      </slot>
    </div>

    <div v-if="titleText || $slots.title" class="yp-result__title">
      <slot name="title">{{ titleText }}</slot>
    </div>

    <div
      v-if="subText || $slots.subTitle || $slots.subtitle || $slots.description"
      class="yp-result__subtitle"
    >
      <slot name="subTitle">
        <slot name="subtitle">
          <slot name="description">{{ subText }}</slot>
        </slot>
      </slot>
    </div>

    <div v-if="$slots.default" class="yp-result__content">
      <slot />
    </div>

    <div v-if="$slots.extra || $slots.footer || $slots.action" class="yp-result__extra">
      <slot name="extra">
        <slot name="footer">
          <slot name="action" />
        </slot>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  resolveResultClassName,
  resolveResultIcon,
  resolveResultSize,
  resolveResultStatus,
  resolveResultSubTitle,
  resolveResultTitle,
  resultClassName,
  resultPresetSvg,
  type ResultBaseProps,
  type ResultSizeInput,
  type ResultStatusInput,
} from 'yp-shared'

defineOptions({ name: 'YpResult' })

const props = withDefaults(
  defineProps<
    ResultBaseProps & {
      status?: ResultStatusInput
      theme?: ResultStatusInput
      size?: ResultSizeInput
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      icon?: ResultStatusInput | false | string | any
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      image?: string | false | any
    }
  >(),
  {
    status: undefined,
    theme: undefined,
    icon: undefined,
    image: undefined,
    title: undefined,
    subTitle: undefined,
    subtitle: undefined,
    description: undefined,
    size: undefined,
    showIcon: undefined,
    className: undefined,
    customClass: undefined,
  },
)

const status = computed(() => resolveResultStatus(props))
const sizeToken = computed(() => resolveResultSize(props.size))
const titleText = computed(() => resolveResultTitle(props))
const subText = computed(() => resolveResultSubTitle(props))
const iconState = computed(() => resolveResultIcon(props))
const presetSvg = computed(() => resultPresetSvg(iconState.value.status))
const isComponentIcon = computed(() => {
  if (iconState.value.mode !== 'custom') return false
  const v = iconState.value.value
  return typeof v === 'object' || typeof v === 'function'
})

const rootClass = computed(() =>
  resultClassName(
    { status: status.value, size: sizeToken.value },
    resolveResultClassName(props),
  ),
)
</script>
