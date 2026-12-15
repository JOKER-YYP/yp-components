<template>
  <!-- 仅用于向父级注册；内容由 Descriptions 统一渲染 -->
  <span class="yp-descriptions-item" hidden>
    <span ref="labelRef"><slot name="label">{{ label }}</slot></span>
    <span ref="contentRef"><slot>{{ content ?? value }}</slot></span>
  </span>
</template>

<script setup lang="ts">
import { inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type {
  DescriptionItemBase,
  DescriptionsLabelAlign,
  DescriptionsStyleValue,
} from 'yp-shared'

defineOptions({ name: 'YpDescriptionsItem' })

const props = withDefaults(
  defineProps<{
    label?: string
    value?: string | number | boolean | null
    content?: string | number | boolean | null
    span?: number
    rowspan?: number
    labelAlign?: DescriptionsLabelAlign
    align?: DescriptionsLabelAlign
    labelClassName?: string
    contentClassName?: string
    labelStyle?: DescriptionsStyleValue
    contentStyle?: DescriptionsStyleValue
  }>(),
  {
    span: 1,
    rowspan: 1,
  },
)

type RegisterFn = (id: symbol, item: DescriptionItemBase) => void
type UnregisterFn = (id: symbol) => void

const register = inject<RegisterFn | null>('yp-descriptions-add-item', null)
const unregister = inject<UnregisterFn | null>(
  'yp-descriptions-remove-item',
  null,
)

const id = Symbol('yp-descriptions-item')
const labelRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)

function readText(el: HTMLElement | null) {
  return (el?.textContent ?? '').trim()
}

function sync() {
  if (!register) return
  const labelText = readText(labelRef.value) || props.label || ''
  const slotContent = readText(contentRef.value)
  const resolvedContent =
    slotContent ||
    (props.content !== undefined ? props.content : props.value)
  register(id, {
    label: labelText,
    content: resolvedContent,
    value: props.value,
    span: props.span,
    rowspan: props.rowspan,
    labelAlign: props.labelAlign,
    align: props.align,
    labelClassName: props.labelClassName,
    contentClassName: props.contentClassName,
    labelStyle: props.labelStyle,
    contentStyle: props.contentStyle,
  })
}

onMounted(() => sync())
watch(
  () =>
    [
      props.label,
      props.value,
      props.content,
      props.span,
      props.rowspan,
      props.labelAlign,
      props.align,
      props.labelClassName,
      props.contentClassName,
    ] as const,
  () => sync(),
)

onBeforeUnmount(() => {
  unregister?.(id)
})
</script>
