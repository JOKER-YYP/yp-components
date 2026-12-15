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
          <div v-if="subtitle || $slots.subtitle" class="yp-card__subtitle">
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
      :class="[bodyClass, loading ? 'yp-card__body--loading' : null]"
      :style="bodyStyle"
    >
      <div class="yp-card__body-inner" :aria-hidden="loading ? 'true' : null">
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

<script lang="ts">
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
} from 'yp-shared'

export default {
  name: 'YpCard',
  props: {
    title: String,
    header: String,
    subtitle: String,
    description: String,
    footer: String,
    bordered: { type: Boolean, default: true },
    hoverable: { type: Boolean, default: undefined },
    hoverShadow: { type: Boolean, default: undefined },
    shadow: { type: [String, Boolean], default: undefined },
    size: String,
    loading: Boolean,
    type: String,
    embedded: Boolean,
    closable: Boolean,
    headerBordered: { type: Boolean, default: true },
    segmented: { type: [Boolean, Object], default: false },
    bodyStyle: { type: [String, Object, Array], default: undefined },
    contentStyle: { type: [String, Object, Array], default: undefined },
    headerStyle: { type: [String, Object, Array], default: undefined },
    headStyle: { type: [String, Object, Array], default: undefined },
    footerStyle: { type: [String, Object, Array], default: undefined },
    headerClass: String,
    bodyClass: String,
    contentClass: String,
    footerClass: String,
    cover: String,
    className: String,
    customClass: String,
  },
  emits: ['close'],
  computed: {
    titleText(): string | undefined {
      return resolveCardTitle(this.$props)
    },
    footerText(): string | undefined {
      return this.footer
    },
    coverSrc(): string | undefined {
      return typeof this.cover === 'string' && this.cover ? this.cover : undefined
    },
    shadowResolved() {
      return resolveCardShadow(this.$props)
    },
    hoverableResolved() {
      return resolveCardHoverable(this.$props)
    },
    headerBorderedResolved() {
      return resolveCardHeaderBordered(this.$props)
    },
    segmentedResolved() {
      return resolveCardSegmented(this.segmented)
    },
    sizeToken() {
      return resolveCardSize(this.size)
    },
    headerStyle() {
      return resolveCardHeaderStyle(this.$props)
    },
    bodyStyle() {
      return resolveCardBodyStyle(this.$props)
    },
    bodyClass() {
      return resolveCardBodyClass(this.$props)
    },
    showHead(): boolean {
      return Boolean(
        this.titleText ||
          this.subtitle ||
          this.description ||
          this.closable ||
          this.$slots.header ||
          this.$slots.title ||
          this.$slots.subtitle ||
          this.$slots.description ||
          this.$slots.avatar ||
          this.$slots.extra ||
          this.$slots['header-extra'] ||
          this.$slots.headerExtra,
      )
    },
    showCover(): boolean {
      return Boolean(this.$slots.cover || this.coverSrc)
    },
    rootClass(): string {
      return cardClassName({
        bordered: this.bordered,
        size: this.sizeToken,
        loading: this.loading,
        type: this.type,
        embedded: this.embedded,
        className: this.className,
        customClass: this.customClass,
        shadowResolved: this.shadowResolved,
        hoverableResolved: this.hoverableResolved,
        headerBorderedResolved: this.headerBorderedResolved,
        segmentedResolved: this.segmentedResolved,
      })
    },
  },
  methods: {
    onClose() {
      this.$emit('close')
    },
  },
}
</script>
