<template>
  <div ref="rootRef" :class="rootClass">
    <slot>
      <YpBubble
        v-for="(item, index) in items"
        :key="item.key ?? index"
        :placement="item.placement"
        :role="item.role"
        :content="item.content"
        :loading="item.loading"
        :typing="item.typing"
        :variant="item.variant"
        :shape="item.shape"
        :header="item.header"
        :footer="item.footer"
        :avatar="item.avatar"
      />
    </slot>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { bubbleListClassName, type BubbleItemBase } from 'yp-shared'
import YpBubble from './Bubble.vue'

defineOptions({ name: 'YpBubbleList' })

const props = withDefaults(
  defineProps<{
    items?: BubbleItemBase[]
    autoScroll?: boolean
  }>(),
  {
    items: () => [],
    autoScroll: true,
  },
)

const rootRef = ref<HTMLElement | null>(null)
const items = computed(() => props.items ?? [])
const rootClass = computed(() => bubbleListClassName())

async function scrollToBottom() {
  await nextTick()
  const el = rootRef.value
  if (!el) return
  el.scrollTop = el.scrollHeight
}

watch(
  () => items.value.length,
  () => {
    if (props.autoScroll !== false) scrollToBottom()
  },
)

watch(
  () => items.value.map((it) => it.content).join('\0'),
  () => {
    if (props.autoScroll !== false) scrollToBottom()
  },
)

defineExpose({
  scrollToBottom,
  getScrollElement: () => rootRef.value,
})
</script>
