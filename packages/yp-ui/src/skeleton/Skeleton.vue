<template>
  <div v-if="!showSkeleton">
    <slot />
  </div>
  <template v-else>
    <div
      v-for="n in control.count"
      :key="n"
      :class="rootClass"
    >
      <template v-if="$slots.template">
        <slot name="template" />
      </template>

      <div
        v-else-if="structure.mode === 'block'"
        class="yp-skeleton__block"
        :class="{
          'yp-skeleton__block--circle': structure.block && structure.block.circle,
          'yp-skeleton__block--round': structure.block && structure.block.round,
          'yp-skeleton__block--text': structure.block && structure.block.text,
        }"
        :style="blockInnerStyle"
      />

      <template v-else-if="rowColList">
        <div
          v-for="(row, ri) in rowColList"
          :key="ri"
          class="yp-skeleton__row"
        >
          <div
            v-for="(col, ci) in normalizeCols(row)"
            :key="ci"
            class="yp-skeleton__col"
            :class="'yp-skeleton__col--' + (col.type || 'text')"
            :style="colStyle(col)"
          >
            {{ col.content || '' }}
          </div>
        </div>
      </template>

      <template v-else>
        <div v-if="structure.avatar" class="yp-skeleton__header">
          <div
            class="yp-skeleton__avatar"
            :class="structure.avatar.shape === 'square' ? 'yp-skeleton__avatar--square' : undefined"
            :style="{ width: structure.avatar.size, height: structure.avatar.size }"
          />
        </div>
        <div class="yp-skeleton__content">
          <div
            v-if="structure.title"
            class="yp-skeleton__title"
            :style="{ width: structure.title.width }"
          />
          <ul v-if="structure.paragraph" class="yp-skeleton__paragraph">
            <li
              v-for="(w, i) in structure.paragraph.widths"
              :key="i"
              :style="{ width: w }"
            />
          </ul>
        </div>
      </template>
    </div>
  </template>
</template>

<script>
import {
  normalizeSkeletonCols,
  resolveSkeletonControl,
  resolveSkeletonStructure,
  resolveThrottleOptions,
  skeletonClassName,
  skeletonColStyle,
} from 'yp-shared'

export default {
  name: 'YpSkeleton',
  props: {
    active: { type: Boolean, default: true },
    animated: { type: Boolean, default: undefined },
    animation: { type: String, default: undefined },
    avatar: { type: [Boolean, Object], default: false },
    title: { type: [Boolean, Object], default: true },
    paragraph: { type: [Boolean, Object], default: true },
    rows: { type: Number, default: 3 },
    round: Boolean,
    sharp: Boolean,
    theme: String,
    loading: { type: Boolean, default: true },
    throttle: [Number, Object],
    delay: Number,
    count: { type: Number, default: 1 },
    repeat: Number,
    rowCol: Array,
    text: Boolean,
    circle: Boolean,
    width: [Number, String],
    height: [Number, String],
    size: [Number, String],
    className: String,
    customClass: String,
  },
  data() {
    return {
      showSkeleton: this.loading !== false,
      leadTimer: null,
      trailTimer: null,
      initialized: false,
    }
  },
  computed: {
    structure() {
      return resolveSkeletonStructure(this.$props)
    },
    control() {
      return resolveSkeletonControl(this.$props)
    },
    rootClass() {
      return skeletonClassName(this.$props)
    },
    rowColList() {
      if (this.structure.mode === 'rowCol' || this.structure.mode === 'preset') {
        return this.structure.rowCol || null
      }
      return null
    },
    blockInnerStyle() {
      const b = this.structure.block
      if (!b) return undefined
      const style = {}
      if (b.width) style.width = b.width
      if (b.height) style.height = b.height
      if (!b.width && typeof b.size === 'number') style.width = b.size + 'px'
      if (b.circle) {
        if (!style.height && style.width) style.height = style.width
        else if (!style.height && typeof b.size === 'number') style.height = b.size + 'px'
      }
      return style
    },
  },
  watch: {
    loading() {
      this.applyLoading()
    },
    throttle() {
      this.applyLoading()
    },
    delay() {
      this.applyLoading()
    },
  },
  created() {
    this.initLoading()
  },
  beforeDestroy() {
    this.clearTimers()
  },
  // Vue 3 compat
  beforeUnmount() {
    this.clearTimers()
  },
  methods: {
    normalizeCols: normalizeSkeletonCols,
    colStyle: skeletonColStyle,
    clearTimers() {
      if (this.leadTimer) {
        clearTimeout(this.leadTimer)
        this.leadTimer = null
      }
      if (this.trailTimer) {
        clearTimeout(this.trailTimer)
        this.trailTimer = null
      }
    },
    initLoading() {
      const next = this.loading !== false
      const opts = resolveThrottleOptions(this.$props)
      this.initialized = true
      if (next && opts.leading > 0 && !opts.initVal) {
        this.showSkeleton = false
        this.leadTimer = setTimeout(() => {
          this.showSkeleton = true
          this.leadTimer = null
        }, opts.leading)
      } else {
        this.showSkeleton = next
      }
    },
    applyLoading() {
      if (!this.initialized) {
        this.initLoading()
        return
      }
      this.clearTimers()
      const next = this.loading !== false
      const opts = resolveThrottleOptions(this.$props)
      if (next) {
        if (opts.leading > 0) {
          this.showSkeleton = false
          this.leadTimer = setTimeout(() => {
            this.showSkeleton = true
            this.leadTimer = null
          }, opts.leading)
        } else {
          this.showSkeleton = true
        }
      } else if (opts.trailing > 0) {
        this.trailTimer = setTimeout(() => {
          this.showSkeleton = false
          this.trailTimer = null
        }, opts.trailing)
      } else {
        this.showSkeleton = false
      }
    },
  },
}
</script>
