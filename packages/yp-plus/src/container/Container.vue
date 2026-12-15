<template>
  <component :is="tag" :class="classes" :style="mergedStyle">
    <slot />
  </component>
</template>

<script setup lang="ts">
import {
  Comment,
  Fragment,
  Text,
  computed,
  useSlots,
  type CSSProperties,
  type VNode,
} from 'vue'
import {
  containerClassName,
  containerInlineStyle,
  resolveContainerDirection,
  resolveContainerHasSider,
  type ContainerDirection,
  type ContainerPosition,
  type ContainerSiderPlacement,
} from 'yp-shared'

defineOptions({ name: 'YpContainer' })

const props = withDefaults(
  defineProps<{
    direction?: ContainerDirection
    hasSider?: boolean
    position?: ContainerPosition
    siderPlacement?: ContainerSiderPlacement
    embedded?: boolean
    bordered?: boolean
    maxWidth?: number | string
    tag?: string
  }>(),
  {
    embedded: false,
    bordered: false,
    tag: 'section',
  },
)

const slots = useSlots()

function flatten(nodes: VNode[] | undefined): VNode[] {
  const out: VNode[] = []
  for (const node of nodes ?? []) {
    if (!node || node.type === Comment) continue
    if (node.type === Fragment && Array.isArray(node.children)) {
      out.push(...flatten(node.children as VNode[]))
    } else if (node.type !== Text || String(node.children || '').trim()) {
      out.push(node)
    }
  }
  return out
}

function typeName(vnode: VNode): string {
  const t = vnode.type as { name?: string; __name?: string } | string
  if (typeof t === 'string') return t
  return t?.name || t?.__name || ''
}

const detected = computed(() => {
  const nodes = flatten(slots.default?.() as VNode[] | undefined)
  let headerOrFooter = false
  let sider = false
  for (const n of nodes) {
    const name = typeName(n)
    if (
      name === 'YpContainerHeader' ||
      name === 'YpContainerFooter' ||
      name === 'ContainerHeader' ||
      name === 'ContainerFooter'
    ) {
      headerOrFooter = true
    }
    if (
      name === 'YpContainerAside' ||
      name === 'YpContainerSider' ||
      name === 'ContainerAside' ||
      name === 'ContainerSider'
    ) {
      sider = true
    }
  }
  return { headerOrFooter, sider }
})

const direction = computed(() =>
  resolveContainerDirection(props, detected.value),
)
const hasSider = computed(() =>
  resolveContainerHasSider(props, detected.value.sider),
)

const classes = computed(() =>
  containerClassName(
    props,
    { direction: direction.value, hasSider: hasSider.value },
  ),
)

const mergedStyle = computed(
  () => containerInlineStyle(props) as CSSProperties,
)
</script>
