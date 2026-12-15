<template>
  <p :class="classes" :style="rootStyle">
    <template v-if="editing">
      <textarea
        v-model="editValue"
        class="yp-typography__input"
        rows="3"
        @keydown="onEditKeydown"
        @blur="commitEdit"
      />
    </template>
    <template v-else>
      <span ref="contentEl" class="yp-typography__content">
        <slot>{{ content }}</slot>
      </span>
      <span v-if="showExpand || copyableConfig || editableConfig" class="yp-typography__ops">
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
  </p>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  paragraphClassName,
  typographyMarkStyle,
  type ParagraphBaseProps,
} from 'yp-shared'
import { useContentRef, useTypographyInteractive } from './useTypographyInteractive'

defineOptions({ name: 'YpParagraph' })

const props = withDefaults(defineProps<ParagraphBaseProps>(), {
  truncated: false,
})

const { contentEl, getPlainText } = useContentRef()
const {
  copied,
  editing,
  editValue,
  copyableConfig,
  editableConfig,
  ellipsisStyle,
  showExpand,
  expandLabel,
  toggleExpand,
  onCopy,
  startEdit,
  commitEdit,
  onEditKeydown,
} = useTypographyInteractive(props, getPlainText)

const classes = computed(() => paragraphClassName(props))
const rootStyle = computed(() => ({
  ...ellipsisStyle.value,
  ...typographyMarkStyle(props.mark),
}))
</script>
