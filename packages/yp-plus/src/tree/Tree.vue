<template>
  <div
    :class="rootClass"
    :style="rootStyle"
    role="tree"
    @scroll="onScroll"
  >
    <div v-if="!roots.length" class="yp-tree__empty">{{ emptyText }}</div>
    <div
      v-else-if="isVirtual"
      class="yp-tree__virtual-spacer"
      :style="{ height: `${virtualWindow.totalHeight}px`, position: 'relative' }"
    >
      <div
        class="yp-tree__virtual-inner"
        :style="{ transform: `translateY(${virtualWindow.offsetTop}px)` }"
      >
        <div
          v-for="node in renderNodes"
          :key="String(node.key)"
          :class="nodeClass(node)"
          :style="nodeStyle(node)"
          role="treeitem"
          :draggable="canDrag(node)"
          :aria-expanded="isExpandable(node) ? expanded.has(node.key) : undefined"
          :aria-selected="selected.has(node.key)"
          :aria-disabled="node.disabled || disabled || undefined"
          @click="onNodeClick(node)"
          @dragstart="onDragStart(node, $event)"
          @dragover="onDragOver(node, $event)"
          @dragleave="onDragLeave(node)"
          @drop="onDrop(node, $event)"
          @dragend="onDragEnd"
        >
          <span v-if="showLine" class="yp-tree__indent" aria-hidden="true">
            <span
              v-for="(last, i) in node.ancestorLast"
              :key="i"
              class="yp-tree__indent-unit"
              :class="{ 'yp-tree__indent-unit--noop': last }"
            />
          </span>
          <button
            v-if="isExpandable(node)"
            type="button"
            class="yp-tree__switcher"
            :class="{ 'yp-tree__switcher--loading': loadingKeys.has(node.key) }"
            :aria-label="expanded.has(node.key) ? 'Collapse' : 'Expand'"
            @click.stop="toggleExpand(node.key)"
          >
            <i
              v-if="!$slots.switcherIcon"
              class="yp-tree__switcher-icon"
              :class="{
                'yp-tree__switcher-icon--open': expanded.has(node.key),
                'yp-tree__switcher-icon--loading': loadingKeys.has(node.key),
              }"
            />
            <slot
              v-else
              name="switcherIcon"
              :node="node"
              :expanded="expanded.has(node.key)"
              :loading="loadingKeys.has(node.key)"
            />
          </button>
          <span v-else class="yp-tree__switcher yp-tree__switcher--noop">
            <i v-if="showLine" class="yp-tree__leaf-icon" />
          </span>
          <span v-if="$slots.icon" class="yp-tree__icon">
            <slot name="icon" :node="node" :data="node.raw" />
          </span>
          <span
            v-if="isCheckable"
            class="yp-tree__checkbox"
            @click.stop
            @mousedown.stop
          >
            <Checkbox
              :model-value="isChecked(node)"
              :indeterminate="!isCheckStrictly && isIndeterminate(node)"
              :disabled="disabled || node.disabled"
              @change="(v) => onCheck(node, v)"
            />
          </span>
          <span class="yp-tree__title">
            <slot name="title" :node="node" :data="node.raw">{{ node.label }}</slot>
          </span>
        </div>
      </div>
    </div>
    <template v-else>
      <template v-for="item in displayItems" :key="renderItemKey(item)">
        <Transition
          v-if="isMotion(item)"
          :name="`yp-tree-motion-${item.mode}`"
          appear
          @enter="(el) => onMotionEnter(el, item.mode)"
          @after-enter="(el) => onMotionDone(el, item.mode)"
        >
          <div class="yp-tree__motion-block">
            <div
              v-for="node in item.nodes"
              :key="String(node.key)"
              :class="nodeClass(node)"
              :style="nodeStyle(node)"
              role="treeitem"
              :draggable="canDrag(node)"
              :aria-expanded="isExpandable(node) ? expanded.has(node.key) : undefined"
              :aria-selected="selected.has(node.key)"
              :aria-disabled="node.disabled || disabled || undefined"
              @click="onNodeClick(node)"
              @dragstart="onDragStart(node, $event)"
              @dragover="onDragOver(node, $event)"
              @dragleave="onDragLeave(node)"
              @drop="onDrop(node, $event)"
              @dragend="onDragEnd"
            >
              <span v-if="showLine" class="yp-tree__indent" aria-hidden="true">
                <span
                  v-for="(last, i) in node.ancestorLast"
                  :key="i"
                  class="yp-tree__indent-unit"
                  :class="{ 'yp-tree__indent-unit--noop': last }"
                />
              </span>
              <button
                v-if="isExpandable(node)"
                type="button"
                class="yp-tree__switcher"
                :class="{ 'yp-tree__switcher--loading': loadingKeys.has(node.key) }"
                :aria-label="expanded.has(node.key) ? 'Collapse' : 'Expand'"
                @click.stop="toggleExpand(node.key)"
              >
                <i
                  v-if="!$slots.switcherIcon"
                  class="yp-tree__switcher-icon"
                  :class="{
                    'yp-tree__switcher-icon--open': expanded.has(node.key),
                    'yp-tree__switcher-icon--loading': loadingKeys.has(node.key),
                  }"
                />
                <slot
                  v-else
                  name="switcherIcon"
                  :node="node"
                  :expanded="expanded.has(node.key)"
                  :loading="loadingKeys.has(node.key)"
                />
              </button>
              <span v-else class="yp-tree__switcher yp-tree__switcher--noop">
                <i v-if="showLine" class="yp-tree__leaf-icon" />
              </span>
              <span v-if="$slots.icon" class="yp-tree__icon">
                <slot name="icon" :node="node" :data="node.raw" />
              </span>
              <span
                v-if="isCheckable"
                class="yp-tree__checkbox"
                @click.stop
                @mousedown.stop
              >
                <Checkbox
                  :model-value="isChecked(node)"
                  :indeterminate="!isCheckStrictly && isIndeterminate(node)"
                  :disabled="disabled || node.disabled"
                  @change="(v) => onCheck(node, v)"
                />
              </span>
              <span class="yp-tree__title">
                <slot name="title" :node="node" :data="node.raw">{{ node.label }}</slot>
              </span>
            </div>
          </div>
        </Transition>
        <div
          v-else
          :class="nodeClass(item)"
          :style="nodeStyle(item)"
          role="treeitem"
          :draggable="canDrag(item)"
          :aria-expanded="isExpandable(item) ? expanded.has(item.key) : undefined"
          :aria-selected="selected.has(item.key)"
          :aria-disabled="item.disabled || disabled || undefined"
          @click="onNodeClick(item)"
          @dragstart="onDragStart(item, $event)"
          @dragover="onDragOver(item, $event)"
          @dragleave="onDragLeave(item)"
          @drop="onDrop(item, $event)"
          @dragend="onDragEnd"
        >
          <span v-if="showLine" class="yp-tree__indent" aria-hidden="true">
            <span
              v-for="(last, i) in item.ancestorLast"
              :key="i"
              class="yp-tree__indent-unit"
              :class="{ 'yp-tree__indent-unit--noop': last }"
            />
          </span>
          <button
            v-if="isExpandable(item)"
            type="button"
            class="yp-tree__switcher"
            :class="{ 'yp-tree__switcher--loading': loadingKeys.has(item.key) }"
            :aria-label="expanded.has(item.key) ? 'Collapse' : 'Expand'"
            @click.stop="toggleExpand(item.key)"
          >
            <i
              v-if="!$slots.switcherIcon"
              class="yp-tree__switcher-icon"
              :class="{
                'yp-tree__switcher-icon--open': expanded.has(item.key),
                'yp-tree__switcher-icon--loading': loadingKeys.has(item.key),
              }"
            />
            <slot
              v-else
              name="switcherIcon"
              :node="item"
              :expanded="expanded.has(item.key)"
              :loading="loadingKeys.has(item.key)"
            />
          </button>
          <span v-else class="yp-tree__switcher yp-tree__switcher--noop">
            <i v-if="showLine" class="yp-tree__leaf-icon" />
          </span>
          <span v-if="$slots.icon" class="yp-tree__icon">
            <slot name="icon" :node="item" :data="item.raw" />
          </span>
          <span
            v-if="isCheckable"
            class="yp-tree__checkbox"
            @click.stop
            @mousedown.stop
          >
            <Checkbox
              :model-value="isChecked(item)"
              :indeterminate="!isCheckStrictly && isIndeterminate(item)"
              :disabled="disabled || item.disabled"
              @change="(v) => onCheck(item, v)"
            />
          </span>
          <span class="yp-tree__title">
            <slot name="title" :node="item" :data="item.raw">{{ item.label }}</slot>
          </span>
        </div>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch, type CSSProperties } from 'vue'
import {
  collectExpandableKeys,
  collectLoadedTreeKeys,
  computeTreeFilterVisibleKeys,
  computeTreeVirtualWindow,
  findNormalizedTreeNode,
  flattenTreeNodes,
  getVisibleFlatTreeNodes,
  isTreeNodeChecked,
  isTreeNodeIndeterminate,
  mergeTreeChildrenByKey,
  normalizeTreeNodes,
  reorderTreeNodes,
  resolveTreeAutoExpandParent,
  resolveTreeCheckOnClickNode,
  resolveTreeCheckStrictly,
  resolveTreeCheckable,
  resolveTreeData,
  resolveTreeDefaultExpandAll,
  resolveTreeDraggable,
  resolveTreeDropPosition,
  resolveTreeEmptyText,
  resolveTreeExpandOnClickNode,
  resolveTreeFieldNames,
  resolveTreeFilterMethod,
  resolveTreeHasLoader,
  resolveTreeHeight,
  resolveTreeHighlightCurrent,
  resolveTreeIndent,
  resolveTreeLoadFn,
  resolveTreeRowHeight,
  resolveTreeShowLine,
  resolveTreeVirtual,
  toggleTreeCheckedKey,
  toggleTreeExpandKey,
  toggleTreeSelectedKey,
  createTreeExpandMotion,
  isTreeMotionBlock,
  treeClassName,
  treeMotionBlockAfterEnter,
  treeMotionBlockEnter,
  treeNodeClassName,
  treeNodeExpandable,
  treeNodeNeedsLoad,
  withAutoExpandParents,
  type FlatTreeNode,
  type TreeBaseProps,
  type TreeDataNode,
  type TreeDragDropContext,
  type TreeDropPosition,
  type TreeKey,
  type TreeMotionBlock,
  type TreeRenderItem,
  type NormalizedTreeNode,
} from 'yp-shared'
import { Checkbox } from '../checkbox'

defineOptions({ name: 'YpTree' })

const props = withDefaults(
  defineProps<
    TreeBaseProps & {
      class?: string
      style?: string | CSSProperties
    }
  >(),
  {
    selectable: true,
    multiple: false,
    accordion: false,
    blockNode: false,
    disabled: false,
    pattern: '',
    lazy: false,
    draggable: false,
  },
)

const emit = defineEmits<{
  'update:expandedKeys': [keys: TreeKey[]]
  'update:selectedKeys': [keys: TreeKey[]]
  'update:checkedKeys': [keys: TreeKey[]]
  'update:loadedKeys': [keys: TreeKey[]]
  'update:treeData': [data: TreeDataNode[]]
  'update:data': [data: TreeDataNode[]]
  expand: [keys: TreeKey[], extra: { key: TreeKey; expanded: boolean; node: NormalizedTreeNode }]
  select: [keys: TreeKey[], extra: { key: TreeKey; selected: boolean; node: NormalizedTreeNode }]
  check: [
    keys: TreeKey[],
    extra: {
      key: TreeKey
      checked: boolean
      node: NormalizedTreeNode
      halfCheckedKeys: TreeKey[]
    },
  ]
  load: [keys: TreeKey[], extra: { key: TreeKey; node: NormalizedTreeNode; children: TreeDataNode[] }]
  drop: [context: TreeDragDropContext]
}>()

const fieldNames = computed(() => resolveTreeFieldNames(props))
/** 内部可变数据（懒加载 / 拖拽后写入） */
const localData = ref<TreeDataNode[] | null>(null)

watch(
  () => resolveTreeData(props),
  (data) => {
    localData.value = null
    void data
  },
  { deep: true },
)

const rawData = computed(() => localData.value ?? resolveTreeData(props))
const roots = computed(() => normalizeTreeNodes(rawData.value, fieldNames.value))
const flat = computed(() => flattenTreeNodes(roots.value))

const isCheckable = computed(() => resolveTreeCheckable(props))
const isCheckStrictly = computed(() => resolveTreeCheckStrictly(props))
const showLine = computed(() => resolveTreeShowLine(props))
const indent = computed(() => resolveTreeIndent(props))
const emptyText = computed(() => resolveTreeEmptyText(props))
const expandOnClickNode = computed(() => resolveTreeExpandOnClickNode(props))
const checkOnClickNode = computed(() => resolveTreeCheckOnClickNode(props))
const autoExpandParent = computed(() => resolveTreeAutoExpandParent(props))
const highlightCurrent = computed(() => resolveTreeHighlightCurrent(props))
const filterMethod = computed(() => resolveTreeFilterMethod(props))
const hasLoader = computed(() => resolveTreeHasLoader(props))
const loadFn = computed(() => resolveTreeLoadFn(props))
const isDraggable = computed(() => resolveTreeDraggable(props))
const isVirtual = computed(() => resolveTreeVirtual(props))
const rowHeight = computed(() => resolveTreeRowHeight(props))
const treeHeight = computed(() => resolveTreeHeight(props))

const expanded = ref<Set<TreeKey>>(new Set())
const selected = ref<Set<TreeKey>>(new Set())
const checked = ref<Set<TreeKey>>(new Set())
const loadedKeys = ref<Set<TreeKey>>(new Set())
const loadingKeys = ref<Set<TreeKey>>(new Set())
const innerDefaultExpandedDone = ref(false)
const methodFilterPattern = ref<string | null>(null)

const dragKey = ref<TreeKey | null>(null)
const dropKey = ref<TreeKey | null>(null)
const dropPosition = ref<TreeDropPosition | null>(null)

const scrollTop = ref(0)

const activePattern = computed(() =>
  methodFilterPattern.value != null ? methodFilterPattern.value : (props.pattern ?? ''),
)

function syncLoadedFromData() {
  if (props.loadedKeys) {
    loadedKeys.value = new Set(props.loadedKeys)
    return
  }
  if (props.defaultLoadedKeys) {
    loadedKeys.value = new Set(props.defaultLoadedKeys)
    return
  }
  loadedKeys.value = collectLoadedTreeKeys(roots.value)
}

function initExpanded() {
  if (props.expandedKeys) {
    expanded.value = withAutoExpandParents(
      flat.value,
      props.expandedKeys,
      autoExpandParent.value,
    )
    return
  }
  if (props.defaultExpandedKeys) {
    expanded.value = withAutoExpandParents(
      flat.value,
      props.defaultExpandedKeys,
      autoExpandParent.value,
    )
    return
  }
  if (!innerDefaultExpandedDone.value && resolveTreeDefaultExpandAll(props)) {
    expanded.value = new Set(
      collectExpandableKeys(roots.value, [], { includeUnloadable: hasLoader.value }),
    )
    innerDefaultExpandedDone.value = true
  }
}

watch(
  () =>
    [
      rawData.value,
      props.expandedKeys,
      props.defaultExpandedKeys,
      props.defaultExpandAll,
      props.expandAll,
    ] as const,
  () => {
    syncLoadedFromData()
    initExpanded()
  },
  { immediate: true, deep: true },
)

watch(
  () => props.loadedKeys,
  (keys) => {
    if (keys) loadedKeys.value = new Set(keys)
  },
)

watch(
  () => props.selectedKeys,
  (keys) => {
    if (keys) selected.value = new Set(keys)
  },
  { immediate: true },
)

watch(
  () => props.defaultSelectedKeys,
  (keys) => {
    if (!props.selectedKeys && keys) selected.value = new Set(keys)
  },
  { immediate: true },
)

watch(
  () => props.currentNodeKey,
  (key) => {
    if (props.selectedKeys) return
    if (key != null) selected.value = new Set([key])
  },
  { immediate: true },
)

watch(
  () => props.checkedKeys,
  (keys) => {
    if (keys) checked.value = new Set(keys)
  },
  { immediate: true },
)

watch(
  () => props.defaultCheckedKeys,
  (keys) => {
    if (!props.checkedKeys && keys) checked.value = new Set(keys)
  },
  { immediate: true },
)

const filterVisible = computed(() =>
  computeTreeFilterVisibleKeys(
    roots.value,
    flat.value,
    activePattern.value,
    filterMethod.value,
  ),
)

watch(filterVisible, (vis) => {
  if (!vis) return
  const next = new Set(expanded.value)
  for (const key of vis) {
    const node = flat.value.find((n) => n.key === key)
    if (node && (!node.isLeaf || node.children?.length)) next.add(key)
    let p = node?.parentKey ?? null
    while (p != null) {
      next.add(p)
      p = flat.value.find((n) => n.key === p)?.parentKey ?? null
    }
  }
  expanded.value = next
})

const visibleNodes = computed(() =>
  getVisibleFlatTreeNodes(flat.value, expanded.value, filterVisible.value),
)

/** Naive 风格：展开/收起（含手风琴双边）整块 MotionBlock */
const motionState = ref<ReturnType<typeof createTreeExpandMotion>>(null)
const pendingMotionCount = ref(0)
const prevExpandedKeys = ref<TreeKey[]>([])
const motionReady = ref(false)

// defaultExpandAll 等初始展开在 watch 注册前就完成，需挂载后再启用动画，
// 否则第一次用户收缩会被「首帧跳过」吃掉
onMounted(() => {
  prevExpandedKeys.value = [...expanded.value]
  motionReady.value = true
})

watch(
  () => [...expanded.value],
  (next, prev) => {
    if (!motionReady.value) {
      prevExpandedKeys.value = next
      return
    }
    if (isVirtual.value) {
      motionState.value = null
      pendingMotionCount.value = 0
      prevExpandedKeys.value = next
      return
    }
    // 动画进行中忽略（避免打断）
    if (motionState.value) {
      prevExpandedKeys.value = next
      return
    }
    const prevKeys = prev ?? prevExpandedKeys.value
    const state = createTreeExpandMotion(
      flat.value,
      prevKeys,
      next,
      filterVisible.value,
    )
    motionState.value = state
    pendingMotionCount.value = state?.motionKeys.length ?? 0
    prevExpandedKeys.value = next
  },
)

const displayItems = computed<TreeRenderItem[]>(() => {
  if (motionState.value) return motionState.value.items
  return visibleNodes.value
})

function isMotion(item: TreeRenderItem): item is TreeMotionBlock {
  return isTreeMotionBlock(item)
}

function renderItemKey(item: TreeRenderItem) {
  if (isTreeMotionBlock(item)) return `motion-${item.mode}-${String(item.key)}`
  return String(item.key)
}

function onMotionEnter(el: Element, mode: 'expand' | 'collapse') {
  treeMotionBlockEnter(el as HTMLElement, mode)
}

function onMotionDone(el: Element, mode: 'expand' | 'collapse') {
  treeMotionBlockAfterEnter(el as HTMLElement, mode)
  pendingMotionCount.value = Math.max(0, pendingMotionCount.value - 1)
  if (pendingMotionCount.value <= 0) {
    motionState.value = null
  }
}

const viewportHeight = computed(() => treeHeight.value ?? 300)

const virtualWindow = computed(() =>
  computeTreeVirtualWindow({
    scrollTop: scrollTop.value,
    viewportHeight: viewportHeight.value,
    rowCount: visibleNodes.value.length,
    rowHeight: rowHeight.value,
  }),
)

const renderNodes = computed(() => {
  if (!isVirtual.value) return visibleNodes.value
  const { start, end } = virtualWindow.value
  return visibleNodes.value.slice(start, end)
})

const rootClass = computed(() =>
  treeClassName(props.class, {
    showLine: showLine.value,
    blockNode: props.blockNode,
    checkable: isCheckable.value,
    disabled: props.disabled,
    virtual: isVirtual.value,
    draggable: isDraggable.value,
  }),
)

const rootStyle = computed(() => {
  const base =
    typeof props.style === 'string'
      ? props.style
      : props.style
        ? { ...props.style }
        : {}
  if (!isVirtual.value || !treeHeight.value) return base
  const fixed = {
    height: `${treeHeight.value}px`,
    overflow: 'auto',
  }
  return typeof base === 'string' ? `${base};height:${treeHeight.value}px;overflow:auto` : { ...base, ...fixed }
})

function isExpandable(node: FlatTreeNode) {
  return treeNodeExpandable(node, hasLoader.value, loadedKeys.value)
}

function isChecked(node: NormalizedTreeNode) {
  if (isCheckStrictly.value) return checked.value.has(node.key)
  return isTreeNodeChecked(node, checked.value)
}

function isIndeterminate(node: NormalizedTreeNode) {
  return isTreeNodeIndeterminate(node, checked.value)
}

function nodeClass(node: FlatTreeNode) {
  return treeNodeClassName({
    selected: highlightCurrent.value && selected.value.has(node.key),
    disabled: props.disabled || node.disabled,
    leaf: !isExpandable(node),
    expanded: expanded.value.has(node.key),
    loading: loadingKeys.value.has(node.key),
    dragging: dragKey.value === node.key,
    dropBefore: dropKey.value === node.key && dropPosition.value === 'prev',
    dropAfter: dropKey.value === node.key && dropPosition.value === 'next',
    dropInner: dropKey.value === node.key && dropPosition.value === 'inner',
    last: node.isLast,
    rootFirst: node.depth === 0 && node.parentKey == null && flat.value[0]?.key === node.key,
  })
}

function nodeStyle(node: FlatTreeNode) {
  const style: CSSProperties = {}
  if (isVirtual.value) {
    style.height = `${rowHeight.value}px`
    style.boxSizing = 'border-box'
  }
  if (!showLine.value) {
    style.paddingLeft = `${8 + node.depth * indent.value}px`
  }
  return style
}

function setLocalData(next: TreeDataNode[]) {
  localData.value = next
  emit('update:treeData', next)
  emit('update:data', next)
}

async function ensureLoaded(node: FlatTreeNode) {
  if (!treeNodeNeedsLoad(node, loadedKeys.value, hasLoader.value)) return
  if (loadingKeys.value.has(node.key)) return
  const fn = loadFn.value
  if (!fn) return

  const nextLoading = new Set(loadingKeys.value)
  nextLoading.add(node.key)
  loadingKeys.value = nextLoading

  try {
    const context = { key: node.key, node, data: node.raw }
    const children = (await fn(node.raw, context)) ?? []
    const next = mergeTreeChildrenByKey(
      rawData.value,
      node.key,
      children,
      fieldNames.value,
    )
    setLocalData(next)
    const nextLoaded = new Set(loadedKeys.value)
    nextLoaded.add(node.key)
    loadedKeys.value = nextLoaded
    emit('update:loadedKeys', [...nextLoaded])
    emit('load', [...nextLoaded], { key: node.key, node, children })
  } finally {
    const loading = new Set(loadingKeys.value)
    loading.delete(node.key)
    loadingKeys.value = loading
  }
}

async function toggleExpand(key: TreeKey) {
  const willExpand = !expanded.value.has(key)
  const node = flat.value.find((n) => n.key === key)
  if (willExpand && node) {
    await ensureLoaded(node)
  }
  const keys = toggleTreeExpandKey(expanded.value, key, {
    accordion: props.accordion,
    flat: flat.value,
  })
  expanded.value = new Set(keys)
  emit('update:expandedKeys', keys)
  const latest = flat.value.find((n) => n.key === key) ?? node
  if (latest) {
    emit('expand', keys, { key, expanded: willExpand, node: latest })
  }
}

function onCheck(node: NormalizedTreeNode, isCheckedNext: boolean) {
  if (props.disabled || node.disabled) return
  const keys = toggleTreeCheckedKey(
    roots.value,
    checked.value,
    node.key,
    isCheckedNext,
    isCheckStrictly.value,
  )
  checked.value = new Set(keys)
  const half = isCheckStrictly.value
    ? []
    : flat.value.filter((n) => isTreeNodeIndeterminate(n, checked.value)).map((n) => n.key)
  emit('update:checkedKeys', keys)
  emit('check', keys, {
    key: node.key,
    checked: isCheckedNext,
    node,
    halfCheckedKeys: half,
  })
}

function onSelect(node: NormalizedTreeNode) {
  if (!props.selectable || props.disabled || node.disabled) return
  const keys = toggleTreeSelectedKey(selected.value, node.key, props.multiple)
  selected.value = new Set(keys)
  emit('update:selectedKeys', keys)
  emit('select', keys, {
    key: node.key,
    selected: keys.includes(node.key),
    node,
  })
}

function onNodeClick(node: FlatTreeNode) {
  if (props.disabled || node.disabled) return
  if (isCheckable.value && checkOnClickNode.value) {
    onCheck(node, !isChecked(node))
  }
  if (isExpandable(node) && expandOnClickNode.value) {
    void toggleExpand(node.key)
  }
  onSelect(node)
}

function canDrag(node: FlatTreeNode) {
  if (!isDraggable.value || props.disabled || node.disabled) return false
  if (typeof props.allowDrag === 'function') return props.allowDrag(node)
  return true
}

function onDragStart(node: FlatTreeNode, e: DragEvent) {
  if (!canDrag(node)) {
    e.preventDefault()
    return
  }
  dragKey.value = node.key
  e.dataTransfer?.setData('text/plain', String(node.key))
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
}

function onDragOver(node: FlatTreeNode, e: DragEvent) {
  if (dragKey.value == null || dragKey.value === node.key) return
  e.preventDefault()
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  const pos = resolveTreeDropPosition(e.clientY - rect.top, rect.height, true)
  const dragNode = flat.value.find((n) => n.key === dragKey.value)
  if (!dragNode) return
  if (typeof props.allowDrop === 'function') {
    if (!props.allowDrop({ dragNode, dropNode: node, dropPosition: pos })) {
      dropKey.value = null
      dropPosition.value = null
      return
    }
  }
  dropKey.value = node.key
  dropPosition.value = pos
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move'
}

function onDragLeave(node: FlatTreeNode) {
  if (dropKey.value === node.key) {
    dropKey.value = null
    dropPosition.value = null
  }
}

function onDrop(node: FlatTreeNode, e: DragEvent) {
  e.preventDefault()
  const from = dragKey.value
  const pos = dropPosition.value
  if (from == null || pos == null) {
    onDragEnd()
    return
  }
  const dragNode = flat.value.find((n) => n.key === from)
  if (!dragNode) {
    onDragEnd()
    return
  }
  if (typeof props.allowDrop === 'function') {
    if (!props.allowDrop({ dragNode, dropNode: node, dropPosition: pos })) {
      onDragEnd()
      return
    }
  }
  const next = reorderTreeNodes(rawData.value, from, node.key, pos, fieldNames.value)
  if (next) {
    setLocalData(next)
    const context: TreeDragDropContext = {
      dragKey: from,
      dropKey: node.key,
      dropPosition: pos,
      dragNode,
      dropNode: node,
      newData: next,
    }
    emit('drop', context)
  }
  onDragEnd()
}

function onDragEnd() {
  dragKey.value = null
  dropKey.value = null
  dropPosition.value = null
}

function onScroll(e: Event) {
  if (!isVirtual.value) return
  scrollTop.value = (e.target as HTMLElement).scrollTop
}

defineExpose({
  filter(pattern: string) {
    methodFilterPattern.value = pattern ?? ''
  },
  getCheckedKeys: () => [...checked.value],
  getHalfCheckedKeys: () =>
    flat.value.filter((n) => isTreeNodeIndeterminate(n, checked.value)).map((n) => n.key),
  getSelectedKeys: () => [...selected.value],
  getExpandedKeys: () => [...expanded.value],
  getLoadedKeys: () => [...loadedKeys.value],
  getNode: (key: TreeKey) => findNormalizedTreeNode(roots.value, key),
  getCheckedNodes: () =>
    flat.value.filter((n) =>
      isCheckStrictly.value ? checked.value.has(n.key) : isTreeNodeChecked(n, checked.value),
    ),
  setExpandedKeys(keys: TreeKey[]) {
    expanded.value = withAutoExpandParents(flat.value, keys, autoExpandParent.value)
    emit('update:expandedKeys', [...expanded.value])
  },
  setCheckedKeys(keys: TreeKey[]) {
    checked.value = new Set(keys)
    emit('update:checkedKeys', keys)
  },
  setSelectedKeys(keys: TreeKey[]) {
    selected.value = new Set(keys)
    emit('update:selectedKeys', keys)
  },
})
</script>
