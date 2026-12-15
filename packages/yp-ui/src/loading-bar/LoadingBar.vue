<template>
  <div v-show="visible || keepMounted" :class="rootClass" :style="rootStyle">
    <div class="yp-loading-bar__inner" :style="innerStyle">
      <div class="yp-loading-bar__peg" />
    </div>
    <div v-if="showSpinner && statusResolved === 'loading'" class="yp-loading-bar__spinner">
      <div class="yp-loading-bar__spinner-icon" />
    </div>
  </div>
</template>

<script>
import {
  loadingBarClassName,
  resolveLoadingBarHeight,
  resolveLoadingBarPercent,
  styleValueToObject,
} from 'yp-shared'

export default {
  name: 'YpLoadingBar',
  props: {
    status: { type: String, default: undefined },
    percent: Number,
    progress: Number,
    height: [Number, String],
    color: String,
    successColor: String,
    errorColor: String,
    zIndex: { type: Number, default: 2000 },
    showSpinner: Boolean,
    containerClass: String,
    containerStyle: [String, Object],
    loadingBarStyle: Object,
    parent: [String, Object, Boolean],
    to: [String, Object, Boolean],
    className: String,
    customClass: String,
    keepMounted: Boolean,
  },
  computed: {
    statusResolved() {
      return this.status || 'idle'
    },
    percentResolved() {
      return resolveLoadingBarPercent(this.$props)
    },
    visible() {
      const s = this.statusResolved
      return s === 'loading' || s === 'success' || s === 'error' || s === 'finishing'
    },
    rootClass() {
      return loadingBarClassName({
        status: this.statusResolved === 'idle' ? undefined : this.statusResolved,
        className: this.className,
        customClass: this.customClass,
        containerClass: this.containerClass,
      })
    },
    rootStyle() {
      const style = {
        ...styleValueToObject(this.containerStyle),
        opacity: this.visible ? '1' : '0',
        zIndex: String(this.zIndex || 2000),
        height: resolveLoadingBarHeight(this.height),
      }
      if (this.color) style['--yp-loading-bar-color'] = this.color
      if (this.successColor) style['--yp-loading-bar-success'] = this.successColor
      if (this.errorColor) style['--yp-loading-bar-error'] = this.errorColor
      return style
    },
    innerStyle() {
      const s = this.statusResolved
      const map = this.loadingBarStyle || {}
      const statusStyle =
        s === 'error' ? map.error : s === 'success' || s === 'finishing' ? map.success : map.loading
      return {
        ...styleValueToObject(statusStyle),
        width: this.percentResolved + '%',
      }
    },
  },
}
</script>
