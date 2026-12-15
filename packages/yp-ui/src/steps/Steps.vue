<template>
  <ol :class="rootClass" :style="rootStyle">
    <li
      v-for="(entry, visualIndex) in displayItems"
      :key="entry.item.key || entry.item.value || entry.index"
      :class="
        stepItemClassName(
          statusOf(entry),
          isClickable(entry),
          entry.item.disabled,
        )
      "
      :style="itemStyle"
      @click="onItemClick(entry, $event)"
    >
      <div class="yp-steps__head">
        <div class="yp-steps__icon" aria-hidden="true">
          <template v-if="themeResolved === 'dot'">
            <span class="yp-steps__dot" />
          </template>
          <template v-else-if="entry.item.icon === false" />
          <span
            v-else-if="entry.item.icon && isSvg(entry.item.icon)"
            class="yp-steps__icon-custom"
            v-html="entry.item.icon"
          />
          <span
            v-else-if="entry.item.icon"
            class="yp-steps__icon-custom"
            >{{ entry.item.icon }}</span
          >
          <svg
            v-else-if="statusOf(entry) === 'finish'"
            class="yp-steps__status-icon"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.5 8.2L6.6 11.3 12.5 4.7"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <svg
            v-else-if="statusOf(entry) === 'error'"
            class="yp-steps__status-icon"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 5l6 6M11 5l-6 6"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
          <span v-else class="yp-steps__index">{{ entry.index + 1 }}</span>
        </div>
        <div
          v-if="
            directionResolved === 'vertical' &&
            visualIndex < displayItems.length - 1
          "
          class="yp-steps__rail"
          aria-hidden="true"
        />
      </div>

      <div class="yp-steps__content">
        <div class="yp-steps__title-row">
          <div class="yp-steps__title">
            {{ resolveStepItemTitle(entry.item) }}
          </div>
          <div v-if="entry.item.subTitle" class="yp-steps__subtitle">
            {{ entry.item.subTitle }}
          </div>
        </div>
        <div
          v-if="resolveStepItemDescription(entry.item)"
          class="yp-steps__description"
        >
          {{ resolveStepItemDescription(entry.item) }}
        </div>
        <div v-if="entry.item.extra" class="yp-steps__extra">
          {{ entry.item.extra }}
        </div>
      </div>

      <div
        v-if="
          directionResolved === 'horizontal' &&
          separatorResolved !== 'arrow' &&
          visualIndex < displayItems.length - 1
        "
        class="yp-steps__rail"
        aria-hidden="true"
      />

      <div
        v-if="
          separatorResolved === 'arrow' &&
          directionResolved === 'horizontal' &&
          visualIndex < displayItems.length - 1
        "
        class="yp-steps__arrow"
        aria-hidden="true"
      >
        ›
      </div>
    </li>
  </ol>
</template>

<script>
import {
  isStepsSvgIcon,
  normalizeStepStatus,
  resolveStepItemDescription,
  resolveStepItemTitle,
  resolveStepsCurrent,
  resolveStepsDirection,
  resolveStepsDisplayItems,
  resolveStepsItems,
  resolveStepsLabelPlacement,
  resolveStepsTheme,
  stepItemClassName,
  stepItemStatus,
  stepsClassName,
  toStepsCssSize,
} from 'yp-shared'

export default {
  name: 'YpSteps',
  props: {
    current: { type: [Number, String], default: undefined },
    active: { type: Number, default: undefined },
    defaultCurrent: { type: [Number, String], default: 0 },
    items: { type: Array, default: undefined },
    options: { type: Array, default: undefined },
    direction: { type: String, default: undefined },
    layout: { type: String, default: undefined },
    vertical: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false },
    separator: { type: String, default: 'line' },
    sequence: { type: String, default: 'positive' },
    theme: { type: String, default: undefined },
    type: { type: String, default: undefined },
    progressDot: { type: Boolean, default: false },
    status: { type: String, default: undefined },
    processStatus: { type: String, default: undefined },
    finishStatus: { type: String, default: 'finish' },
    size: { type: String, default: 'medium' },
    labelPlacement: { type: String, default: undefined },
    titlePlacement: { type: String, default: undefined },
    contentPlacement: { type: String, default: undefined },
    alignCenter: { type: Boolean, default: false },
    simple: { type: Boolean, default: false },
    space: { type: [Number, String], default: undefined },
  },
  data: function () {
    return {
      innerCurrent: resolveStepsCurrent(this, resolveStepsItems(this)),
    }
  },
  computed: {
    resolvedItems: function () {
      return resolveStepsItems(this)
    },
    directionResolved: function () {
      return resolveStepsDirection(this)
    },
    themeResolved: function () {
      return resolveStepsTheme(this)
    },
    labelPlacementResolved: function () {
      return resolveStepsLabelPlacement(this)
    },
    separatorResolved: function () {
      return this.separator || 'line'
    },
    currentResolved: function () {
      if (this.current != null || this.active != null) {
        return resolveStepsCurrent(this, this.resolvedItems)
      }
      return this.innerCurrent
    },
    processStatusResolved: function () {
      return normalizeStepStatus(
        this.status || this.processStatus || 'process',
      )
    },
    finishStatusResolved: function () {
      return normalizeStepStatus(this.finishStatus || 'finish')
    },
    displayItems: function () {
      return resolveStepsDisplayItems(
        this.resolvedItems,
        this.sequence || 'positive',
      )
    },
    rootClass: function () {
      return stepsClassName({
        direction: this.directionResolved,
        theme: this.themeResolved,
        size: this.size,
        labelPlacement: this.labelPlacementResolved,
        separator: this.separatorResolved,
        simple: this.simple,
        readonly: this.readonly,
      })
    },
    rootStyle: function () {
      if (this.space == null) return undefined
      var style = {}
      style['--yp-steps-item-width'] = toStepsCssSize(this.space)
      return style
    },
    itemStyle: function () {
      if (this.space == null) return undefined
      return { flex: '0 0 ' + toStepsCssSize(this.space) }
    },
  },
  watch: {
    current: function () {
      if (this.current != null || this.active != null) {
        this.innerCurrent = resolveStepsCurrent(this, this.resolvedItems)
      }
    },
    active: function () {
      if (this.current != null || this.active != null) {
        this.innerCurrent = resolveStepsCurrent(this, this.resolvedItems)
      }
    },
  },
  methods: {
    stepItemClassName: stepItemClassName,
    resolveStepItemTitle: resolveStepItemTitle,
    resolveStepItemDescription: resolveStepItemDescription,
    isSvg: isStepsSvgIcon,
    statusOf: function (entry) {
      return stepItemStatus(
        entry.item,
        entry.index,
        this.currentResolved,
        this.processStatusResolved,
        this.finishStatusResolved,
      )
    },
    isClickable: function (entry) {
      return !this.readonly && !entry.item.disabled
    },
    onItemClick: function (entry, e) {
      if (!this.isClickable(entry)) return
      if (entry.index === this.currentResolved) return
      var nextValue =
        entry.item.value != null ? entry.item.value : entry.index
      var prevItem = this.resolvedItems[this.currentResolved]
      var previousValue =
        prevItem && prevItem.value != null
          ? prevItem.value
          : this.currentResolved
      this.innerCurrent = entry.index
      this.$emit('update:current', nextValue)
      this.$emit('update:active', entry.index)
      this.$emit('change', nextValue, previousValue, {
        e: e,
        item: entry.item,
      })
    },
  },
}
</script>
