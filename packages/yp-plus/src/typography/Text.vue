<template>
  <component :is="tag" :class="classes" :style="rootStyle">
    <template v-if="editing">
      <textarea
        v-model="editValue"
        class="yp-typography__input"
        rows="2"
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
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  resolveTextTag,
  textClassName,
  typographyMarkStyle,
  type TextBaseProps,
} from 'yp-shared'
import { useContentRef, useTypographyInteractive } from './useTypographyInteractive'

defineOptions({ name: 'YpText' })

const props = withDefaults(defineProps<TextBaseProps>(), {
  underline: undefined,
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

const tag = computed(() => resolveTextTag(props))
const classes = computed(() => textClassName(props))
const rootStyle = computed(() => ({
  ...ellipsisStyle.value,
  ...typographyMarkStyle(props.mark),
}))
</script>
