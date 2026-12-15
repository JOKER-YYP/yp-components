<template>
  <component :is="tag" :class="classes" :style="rootStyle">
    <template v-if="editing">
      <input
        v-model="editValue"
        class="yp-typography__input"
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
  normalizeTitleLevel,
  titleClassName,
  typographyMarkStyle,
  type TitleBaseProps,
} from 'yp-shared'
import { useContentRef, useTypographyInteractive } from './useTypographyInteractive'

defineOptions({ name: 'YpTitle' })

const props = withDefaults(defineProps<TitleBaseProps>(), {
  level: 1,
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

const tag = computed(() => `h${normalizeTitleLevel(props.level)}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6')
const classes = computed(() => titleClassName(props))
const rootStyle = computed(() => ({
  ...ellipsisStyle.value,
  ...typographyMarkStyle(props.mark),
}))
</script>
