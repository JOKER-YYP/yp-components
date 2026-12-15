<template>
  <component :is="tagName" :class="classes" :style="rootStyle">
    <template v-if="editing">
      <textarea
        :value="editValue"
        class="yp-typography__input"
        rows="2"
        @input="editValue = $event.target.value"
        @keydown="onEditKeydown"
        @blur="commitEdit"
      />
    </template>
    <template v-else>
      <span ref="contentEl" class="yp-typography__content">
        <slot>{{ content }}</slot>
      </span>
      <span v-if="showOps" class="yp-typography__ops">
        <button v-if="showExpand" type="button" class="yp-typography__btn" @click="toggleExpand">
          {{ expandLabel }}
        </button>
        <button
          v-if="copyableConfig"
          type="button"
          class="yp-typography__btn"
          :title="copied ? '已复制' : '复制'"
          @click="onCopy"
        >
          {{ copied ? '已复制' : '复制' }}
        </button>
        <button v-if="editableConfig" type="button" class="yp-typography__btn" @click="startEdit">
          编辑
        </button>
      </span>
    </template>
  </component>
</template>
<script lang="ts">
import Vue from 'vue'
import {
  copyTypographyText,
  resolveCopyableConfig,
  resolveEditableConfig,
  resolveEllipsisConfig,
  resolveTextTag,
  textClassName,
  typographyEllipsisStyle,
  typographyMarkStyle,
} from 'yp-shared'

export default Vue.extend({
  name: 'YpText',
  props: {
    type: String,
    theme: String,
    deleted: Boolean,
    delete: Boolean,
    disabled: Boolean,
    mark: [Boolean, String],
    underline: Boolean,
    strong: Boolean,
    italic: Boolean,
    code: Boolean,
    keyboard: Boolean,
    size: String,
    depth: [Number, String],
    tag: String,
    as: String,
    ellipsis: [Boolean, Object],
    truncated: Boolean,
    lineClamp: [Number, String],
    copyable: [Boolean, Object],
    editable: [Boolean, Object],
    content: String,
  },
  data() {
    return {
      expanded: false,
      copied: false,
      editing: false,
      editValue: '',
    }
  },
  computed: {
    tagName(): string {
      return resolveTextTag(this.$props as never)
    },
    classes(): string {
      return textClassName(this.$props as never)
    },
    ellipsisConfig() {
      return resolveEllipsisConfig(this.$props as never)
    },
    copyableConfig() {
      return resolveCopyableConfig(this.copyable as never)
    },
    editableConfig() {
      return resolveEditableConfig(this.editable as never)
    },
    rootStyle(): Record<string, string> {
      return {
        ...typographyEllipsisStyle(this.ellipsisConfig, this.expanded),
        ...(typographyMarkStyle(this.mark as never) ?? {}),
      }
    },
    showExpand(): boolean {
      const cfg = this.ellipsisConfig
      if (!cfg || !cfg.expandable) return false
      if (this.expanded) return cfg.collapsible !== false
      return true
    },
    expandLabel(): string {
      return this.expanded ? '收起' : '展开'
    },
    showOps(): boolean {
      return Boolean(this.showExpand || this.copyableConfig || this.editableConfig)
    },
  },
  watch: {
    editable: {
      immediate: true,
      handler(v) {
        const cfg = resolveEditableConfig(v as never)
        if (cfg && typeof cfg.editing === 'boolean') this.editing = cfg.editing
      },
    },
  },
  methods: {
    getPlainText(): string {
      const el = this.$refs.contentEl as HTMLElement | undefined
      return el?.innerText?.trim() ?? ''
    },
    toggleExpand() {
      this.expanded = !this.expanded
      this.ellipsisConfig && this.ellipsisConfig.onExpand?.(this.expanded)
    },
    async onCopy(event: Event) {
      const cfg = this.copyableConfig
      if (!cfg) return
      const text = cfg.text ?? this.getPlainText()
      const ok = await copyTypographyText(text)
      if (ok) {
        this.copied = true
        window.setTimeout(() => {
          this.copied = false
        }, 1500)
      }
      cfg.onCopy?.(text, event)
    },
    startEdit() {
      const cfg = this.editableConfig
      if (!cfg) return
      this.editValue = cfg.text ?? this.content ?? this.getPlainText()
      this.editing = true
      cfg.onStart?.()
    },
    commitEdit() {
      const cfg = this.editableConfig
      if (!cfg) return
      cfg.onChange?.(this.editValue)
      cfg.onEnd?.(this.editValue)
      this.editing = false
    },
    cancelEdit() {
      this.editableConfig && this.editableConfig.onCancel?.()
      this.editing = false
    },
    onEditKeydown(e: KeyboardEvent) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        this.commitEdit()
      } else if (e.key === 'Escape') {
        e.preventDefault()
        this.cancelEdit()
      }
    },
  },
})
</script>
