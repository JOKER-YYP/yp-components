<template>
  <div :class="rootClass" :style="rootStyle" role="status">
    <div v-if="imageState.mode !== 'none'" class="yp-empty__image" :style="mergedImageStyle">
      <slot name="image">
        <slot name="icon">
          <img
            v-if="imageState.mode === 'url'"
            :src="imageState.url"
            alt=""
            draggable="false"
          />
          <span
            v-else-if="imageState.mode === 'preset'"
            class="yp-empty__preset"
            v-html="presetSvg"
          />
          <component :is="imageState.value" v-else-if="isComponentImage" />
          <template v-else-if="imageState.mode === 'custom'">{{ imageState.value }}</template>
        </slot>
      </slot>
    </div>
    <div v-if="titleText || $slots.title" class="yp-empty__title">
      <slot name="title">{{ titleText }}</slot>
    </div>
    <div v-if="showDesc && (descriptionText || $slots.description)" class="yp-empty__description">
      <slot name="description">{{ descriptionText }}</slot>
    </div>
    <div
      v-if="$slots.default || $slots.extra || $slots.action || $slots.footer"
      class="yp-empty__footer"
    >
      <slot name="extra">
        <slot name="action">
          <slot name="footer">
            <slot />
          </slot>
        </slot>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import {
  emptyClassName,
  emptyPresetSvg,
  resolveEmptyClassName,
  resolveEmptyDescription,
  resolveEmptyImage,
  resolveEmptyImageSize,
  resolveEmptySceneType,
  resolveEmptyShowDescription,
  resolveEmptySize,
  type EmptyImagePreset,
  type EmptySceneTypeInput,
  type EmptySizeInput,
} from 'yp-shared'

defineOptions({ name: 'YpEmpty' })

const props = withDefaults(
  defineProps<{
    description?: string
    title?: string
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    image?: EmptyImagePreset | false | string | any
    imageSize?: number
    imageStyle?: Record<string, string | number>
    showIcon?: boolean
    showImage?: boolean
    showDescription?: boolean
    size?: EmptySizeInput
    type?: EmptySceneTypeInput
    className?: string
    customClass?: string
  }>(),
  {
    image: undefined,
    showIcon: undefined,
    showImage: undefined,
    showDescription: undefined,
  },
)

const sizeToken = computed(() => resolveEmptySize(props.size))
const scene = computed(() => resolveEmptySceneType(props.type))
const imageState = computed(() =>
  resolveEmptyImage({
    image: props.image,
    showIcon: props.showIcon,
    showImage: props.showImage,
    type: props.type,
  }),
)
const isComponentImage = computed(() => {
  if (imageState.value.mode !== 'custom') return false
  const v = imageState.value.value
  return typeof v === 'object' || typeof v === 'function'
})
const presetSvg = computed(() =>
  imageState.value.mode === 'preset' ? emptyPresetSvg(imageState.value.preset) : '',
)
const descriptionText = computed(() => resolveEmptyDescription({ description: props.description }))
const titleText = computed(() => props.title ?? '')
const showDesc = computed(() =>
  resolveEmptyShowDescription({
    showDescription: props.showDescription,
    description: props.description,
  }),
)
const imageWidth = computed(() =>
  resolveEmptyImageSize({ imageSize: props.imageSize, size: props.size }),
)
const extraClass = computed(() =>
  resolveEmptyClassName({ className: props.className, customClass: props.customClass }),
)

const rootClass = computed(() =>
  emptyClassName({ size: sizeToken.value, scene: scene.value }, extraClass.value),
)

const rootStyle = computed(() => {
  if (imageWidth.value == null) return undefined
  return { '--yp-empty-image-width': `${imageWidth.value}px` } as CSSProperties
})

const mergedImageStyle = computed(() => {
  const style: CSSProperties = { ...(props.imageStyle as CSSProperties) }
  if (imageWidth.value != null) style.width = `${imageWidth.value}px`
  return style
})
</script>
