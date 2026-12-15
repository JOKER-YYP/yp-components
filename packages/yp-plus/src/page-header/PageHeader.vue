<template>
  <div :class="rootClass">
    <div v-if="$slots.header" class="yp-page-header__header">
      <slot name="header" />
    </div>

    <div v-if="$slots.breadcrumb" class="yp-page-header__breadcrumb">
      <slot name="breadcrumb" />
    </div>

    <div class="yp-page-header__heading">
      <button
        v-if="showBack"
        type="button"
        class="yp-page-header__back"
        aria-label="back"
        @click="onBack"
      >
        <span class="yp-page-header__back-icon">
          <slot name="back">
            <slot name="icon">{{ backIconText }}</slot>
          </slot>
        </span>
        <span v-if="backLabel" class="yp-page-header__back-text">{{ backLabel }}</span>
      </button>

      <div v-if="$slots.avatar" class="yp-page-header__avatar">
        <slot name="avatar" />
      </div>

      <div class="yp-page-header__main">
        <div class="yp-page-header__title-row">
          <h1 v-if="headingTitle || $slots.title || $slots.content" class="yp-page-header__title">
            <slot name="title">
              <slot name="content">{{ headingTitle }}</slot>
            </slot>
          </h1>
          <div v-if="$slots.tags" class="yp-page-header__tags">
            <slot name="tags" />
          </div>
        </div>
        <div
          v-if="headingSubtitle || $slots.subtitle"
          class="yp-page-header__subtitle"
        >
          <slot name="subtitle">{{ headingSubtitle }}</slot>
        </div>
      </div>

      <div v-if="extraText || $slots.extra" class="yp-page-header__extra">
        <slot name="extra">{{ extraText }}</slot>
      </div>
    </div>

    <div v-if="$slots.default" class="yp-page-header__content">
      <slot />
    </div>

    <div v-if="$slots.footer" class="yp-page-header__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, useSlots } from 'vue'
import {
  pageHeaderClassName,
  resolvePageHeaderBackText,
  resolvePageHeaderShowBack,
  resolvePageHeaderSubtitle,
  resolvePageHeaderTitle,
} from 'yp-shared'

defineOptions({ name: 'YpPageHeader' })

const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    subTitle?: string
    content?: string
    extra?: string
    back?: boolean
    backIcon?: boolean | string | null
    backText?: string
    ghost?: boolean
    bordered?: boolean
  }>(),
  {
    ghost: false,
    bordered: true,
  },
)

const emit = defineEmits<{
  back: [e: MouseEvent]
}>()

const slots = useSlots()
const instance = getCurrentInstance()

const hasBackHandler = computed(() => {
  const p = instance?.vnode.props as Record<string, unknown> | undefined
  return !!(p && ('onBack' in p || 'on-back' in p))
})

const showBack = computed(() =>
  resolvePageHeaderShowBack(props, hasBackHandler.value),
)

const headingTitle = computed(() => resolvePageHeaderTitle(props))
const headingSubtitle = computed(() => resolvePageHeaderSubtitle(props))
const extraText = computed(() => props.extra)
const backLabel = computed(() => {
  // EP：title 作返回文案；若同时有 content/title 作页面标题，则用 backText
  if (props.backText != null) return resolvePageHeaderBackText(props.backText)
  if (props.content && props.title) return props.title
  if (props.content && !props.title) return resolvePageHeaderBackText(undefined)
  return ''
})

const backIconText = computed(() => {
  if (typeof props.backIcon === 'string') return props.backIcon
  return '←'
})

const rootClass = computed(() =>
  pageHeaderClassName(props, {
    hasFooter: !!slots.footer,
    hasContent: !!slots.default,
  }),
)

function onBack(e: MouseEvent) {
  emit('back', e)
}
</script>
