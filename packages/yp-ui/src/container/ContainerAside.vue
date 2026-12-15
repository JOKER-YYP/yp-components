<template>
  <component :is="tag" :class="classes" :style="inlineStyle">
    <div class="yp-container__aside-body">
      <slot />
    </div>
    <button
      v-if="showTrigger"
      type="button"
      class="yp-container__aside-trigger"
      :aria-expanded="!collapsedInner"
      @click="toggle"
    >
      <slot name="trigger">{{ collapsedInner ? '»' : '«' }}</slot>
    </button>
  </component>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, ref, watch, type CSSProperties } from 'vue'
import {
  containerAsideClassName,
  containerAsideInlineStyle,
  shouldShowContainerAsideTrigger,
  type ContainerSiderTheme,
} from 'yp-shared'

defineOptions({ name: 'YpContainerAside' })

const props = withDefaults(
  defineProps<{
    width?: number | string
    collapsed?: boolean
    collapsedWidth?: number | string
    collapsible?: boolean
    defaultCollapsed?: boolean
    theme?: ContainerSiderTheme
    bordered?: boolean
    inverted?: boolean
    showTrigger?: boolean
    tag?: string
  }>(),
  {
    width: '300px',
    collapsedWidth: 64,
    collapsible: false,
    defaultCollapsed: false,
    theme: 'light',
    bordered: false,
    inverted: false,
    tag: 'aside',
  },
)

const emit = defineEmits<{
  'update:collapsed': [collapsed: boolean]
  collapse: [collapsed: boolean, type: 'clickTrigger']
}>()

const instance = getCurrentInstance()
const uncontrolled = ref(props.defaultCollapsed)
const collapsedControlled =
  !!instance?.vnode.props &&
  ('collapsed' in instance.vnode.props ||
    'onUpdate:collapsed' in instance.vnode.props)

const collapsedInner = computed(() =>
  collapsedControlled && props.collapsed !== undefined
    ? props.collapsed
    : uncontrolled.value,
)

watch(
  () => props.collapsed,
  (v) => {
    if (v !== undefined) uncontrolled.value = v
  },
)

function toggle() {
  const next = !collapsedInner.value
  uncontrolled.value = next
  emit('update:collapsed', next)
  emit('collapse', next, 'clickTrigger')
}

const showTrigger = computed(() => shouldShowContainerAsideTrigger(props))
const classes = computed(() =>
  containerAsideClassName(props, collapsedInner.value),
)
const inlineStyle = computed(
  () => containerAsideInlineStyle(props, collapsedInner.value) as CSSProperties,
)
</script>
