<template>
  <span class="yp-descriptions-item" hidden>
    <span ref="labelRef"><slot name="label">{{ label }}</slot></span>
    <span ref="contentRef"><slot>{{ content != null ? content : value }}</slot></span>
  </span>
</template>

<script>
let itemUid = 0

export default {
  name: 'YpDescriptionsItem',
  inject: {
    addItem: { from: 'yp-descriptions-add-item', default: null },
    removeItem: { from: 'yp-descriptions-remove-item', default: null },
  },
  props: {
    label: String,
    value: [String, Number, Boolean],
    content: [String, Number, Boolean],
    span: { type: Number, default: 1 },
    rowspan: { type: Number, default: 1 },
    labelAlign: String,
    align: String,
    labelClassName: String,
    contentClassName: String,
    labelStyle: [Object, String],
    contentStyle: [Object, String],
  },
  created() {
    this._itemId = `yp-desc-item-${++itemUid}`
  },
  mounted() {
    this.sync()
  },
  updated() {
    this.sync()
  },
  beforeDestroy() {
    if (this.removeItem) this.removeItem(this._itemId)
  },
  methods: {
    readText(el) {
      return ((el && el.textContent) || '').trim()
    },
    sync() {
      if (!this.addItem) return
      const labelEl = this.$refs.labelRef
      const contentEl = this.$refs.contentRef
      const labelText = this.readText(labelEl) || this.label || ''
      const slotContent = this.readText(contentEl)
      const resolved =
        slotContent ||
        (this.content !== undefined ? this.content : this.value)
      this.addItem(this._itemId, {
        label: labelText,
        content: resolved,
        value: this.value,
        span: this.span,
        rowspan: this.rowspan,
        labelAlign: this.labelAlign,
        align: this.align,
        labelClassName: this.labelClassName,
        contentClassName: this.contentClassName,
        labelStyle: this.labelStyle,
        contentStyle: this.contentStyle,
      })
    },
  },
}
</script>
