<template>
  <button
    type="button"
    :class="rootClass"
    :disabled="disabled"
    @click="onCopy"
  >
    <slot :status="status" :copy="onCopy" :label="displayLabel">
      {{ displayLabel }}
    </slot>
  </button>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, useSlots } from 'vue'
import {
  copyClassName,
  copyText,
  resolveCopyLabel,
  resolveCopyText,
  resolveCopyTimeout,
  type CopyStatus,
} from 'yp-shared'

defineOptions({ name: 'YpCopy' })

const props = withDefaults(
  defineProps<{
    text?: string
    timeout?: number
    label?: string
    copiedLabel?: string
    errorLabel?: string
    disabled?: boolean
    block?: boolean
  }>(),
  {
    text: undefined,
    timeout: 2000,
    label: undefined,
    copiedLabel: undefined,
    errorLabel: undefined,
    disabled: false,
    block: false,
  },
)

const emit = defineEmits<{
  copy: [text: string]
  success: [text: string]
  error: [error: unknown]
}>()

const slots = useSlots()
const status = ref<CopyStatus>('idle')
let timer = 0

const disabled = computed(() => props.disabled === true)
const displayLabel = computed(() => resolveCopyLabel(props, status.value))
const rootClass = computed(() =>
  copyClassName({
    disabled: disabled.value,
    status: status.value,
    block: props.block === true,
  }),
)

function slotPlainText(): string {
  const nodes = slots.default?.({ status: status.value, copy: onCopy, label: displayLabel.value })
  if (!nodes?.length) return ''
  return nodes
    .map((n) => {
      if (typeof n.children === 'string') return n.children
      return ''
    })
    .join('')
}

async function onCopy() {
  if (disabled.value) return
  const text = resolveCopyText(props, slotPlainText())
  emit('copy', text)
  try {
    const ok = await copyText(text)
    if (!ok) throw new Error('Copy failed')
    status.value = 'copied'
    emit('success', text)
  } catch (err) {
    status.value = 'error'
    emit('error', err)
  }
  window.clearTimeout(timer)
  timer = window.setTimeout(() => {
    status.value = 'idle'
  }, resolveCopyTimeout(props))
}

onUnmounted(() => {
  window.clearTimeout(timer)
})

defineExpose({
  copy: onCopy,
  status,
})
</script>
