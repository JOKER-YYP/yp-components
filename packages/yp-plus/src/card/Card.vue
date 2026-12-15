<template>
  <div :class="rootClass">
    <div
      v-if="showHead"
      class="yp-card__head"
      :class="headerClass"
      :style="headerStyle"
    >
      <div class="yp-card__head-main">
        <div v-if="$slots.avatar" class="yp-card__avatar">
          <slot name="avatar" />
        </div>
        <div class="yp-card__head-content">
          <div
            v-if="titleText || $slots.header || $slots.title"
            class="yp-card__title"
          >
            <slot name="header">
              <slot name="title">{{ titleText }}</slot>
            </slot>
          </div>
          <div
            v-if="subtitle || $slots.subtitle"
            class="yp-card__subtitle"
          >
            <slot name="subtitle">{{ subtitle }}</slot>
          </div>
          <div
            v-if="description || $slots.description"
            class="yp-card__description"
          >
            <slot name="description">{{ description }}</slot>
          </div>
        </div>
      </div>
      <div
        v-if="$slots.extra || $slots['header-extra'] || $slots.headerExtra"
        class="yp-card__extra"
      >
        <slot name="extra">
          <slot name="header-extra">
            <slot name="headerExtra" />
          </slot>
        </slot>
      </div>
      <button
        v-if="closable"
        type="button"
        class="yp-card__close"
        aria-label="Close"
        @click="onClose"
      >
        ×
      </button>
    </div>

    <div v-if="showCover" class="yp-card__cover">
      <slot name="cover">
        <img v-if="coverSrc" :src="coverSrc" alt="" draggable="false" />
      </slot>
    </div>

    <div
      class="yp-card__body"
      :class="[bodyClass, loading && 'yp-card__body--loading']"
      :style="bodyStyle"
    >
      <!-- 内容始终占位，loading 时仅隐藏可视，避免骨架与正文高度跳动 -->
      <div class="yp-card__body-inner" :aria-hidden="loading || undefined">
        <slot />
      </div>
      <div
        v-if="loading"
        class="yp-card__skeleton"
        aria-busy="true"
        aria-live="polite"
      >
        <div class="yp-card__skeleton-line yp-card__skeleton-line--title" />
        <div class="yp-card__skeleton-line" />
        <div class="yp-card__skeleton-line" />
        <div class="yp-card__skeleton-line yp-card__skeleton-line--short" />
      </div>
    </div>

    <div
      v-if="footerText || $slots.footer"
      class="yp-card__footer"
      :class="footerClass"
      :style="footerStyle"
    >
      <slot name="footer">{{ footerText }}</slot>
    </div>

    <div v-if="$slots.actions || $slots.action" class="yp-card__actions">
      <slot name="actions">
        <slot name="action" />
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import {
  cardClassName,
  resolveCardBodyClass,
  resolveCardBodyStyle,
  resolveCardHeaderBordered,
  resolveCardHeaderStyle,
  resolveCardHoverable,
  resolveCardSegmented,
  resolveCardShadow,
  resolveCardSize,
  resolveCardTitle,
  type CardBaseProps,
  type CardSegmented,
  type CardShadowInput,
  type CardSizeInput,
  type CardStyleValue,
  type CardType,
} from 'yp-shared'

defineOptions({ name: 'YpCard' })

const props = withDefaults(
  defineProps<
    CardBaseProps & {
      size?: CardSizeInput
      shadow?: CardShadowInput
      type?: CardType | string
      segmented?: CardSegmented
      bodyStyle?: CardStyleValue
      contentStyle?: CardStyleValue
      headerStyle?: CardStyleValue
      headStyle?: CardStyleValue
      footerStyle?: CardStyleValue
    }
  >(),
  {
    bordered: true,
    hoverable: undefined,
    hoverShadow: undefined,
    shadow: undefined,
    loading: false,
    embedded: false,
    closable: false,
    headerBordered: true,
    segmented: false,
  },
)

const emit = defineEmits<{
  close: []
}>()

const slots = useSlots()

const titleText = computed(() => resolveCardTitle(props))
const footerText = computed(() => props.footer)
const coverSrc = computed(() =>
  typeof props.cover === 'string' && props.cover ? props.cover : undefined,
)

const shadowResolved = computed(() => resolveCardShadow(props))
const hoverableResolved = computed(() => resolveCardHoverable(props))
const headerBorderedResolved = computed(() => resolveCardHeaderBordered(props))
const segmentedResolved = computed(() => resolveCardSegmented(props.segmented))
const sizeToken = computed(() => resolveCardSize(props.size))

const headerStyle = computed(() => resolveCardHeaderStyle(props))
const bodyStyle = computed(() => resolveCardBodyStyle(props))
const bodyClass = computed(() => resolveCardBodyClass(props))
const footerClass = computed(() => props.footerClass)
const footerStyle = computed(() => props.footerStyle)
const headerClass = computed(() => props.headerClass)

const showHead = computed(() =>
  Boolean(
    titleText.value ||
      props.subtitle ||
      props.description ||
      props.closable ||
      slots.header ||
      slots.title ||
      slots.subtitle ||
      slots.description ||
      slots.avatar ||
      slots.extra ||
      slots['header-extra'] ||
      slots.headerExtra,
  ),
)

const showCover = computed(() => Boolean(slots.cover || coverSrc.value))

const rootClass = computed(() =>
  cardClassName({
    bordered: props.bordered,
    size: sizeToken.value,
    loading: props.loading,
    type: props.type,
    embedded: props.embedded,
    className: props.className,
    customClass: props.customClass,
    shadowResolved: shadowResolved.value,
    hoverableResolved: hoverableResolved.value,
    headerBorderedResolved: headerBorderedResolved.value,
    segmentedResolved: segmentedResolved.value,
  }),
)

function onClose() {
  emit('close')
}
</script>
