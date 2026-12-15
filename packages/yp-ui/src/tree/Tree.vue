<template>
  <div
    :class="rootClass"
    :style="rootStyle"
    role="tree"
    @scroll="onScroll"
  >
    <div v-if="!roots.length" class="yp-tree__empty">{{ resolvedEmptyText }}</div>
    <div
      v-else-if="isVirtual"
      class="yp-tree__virtual-spacer"
      :style="{ height: virtualWindow.totalHeight + 'px', position: 'relative' }"
    >
      <div
        class="yp-tree__virtual-inner"
        :style="{ transform: 'translateY(' + virtualWindow.offsetTop + 'px)' }"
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
          <span v-if="isShowLine" class="yp-tree__indent" aria-hidden="true">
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
              class="yp-tree__switcher-icon"
              :class="{
                'yp-tree__switcher-icon--open': expanded.has(node.key),
                'yp-tree__switcher-icon--loading': loadingKeys.has(node.key),
              }"
            />
          </button>
          <span v-else class="yp-tree__switcher yp-tree__switcher--noop">
            <i v-if="isShowLine" class="yp-tree__leaf-icon" />
          </span>
          <span
            v-if="isCheckable"
            class="yp-tree__checkbox"
            @click.stop
            @mousedown.stop
          >
            <Checkbox
              :checked="isChecked(node)"
              :indeterminate="!isCheckStrictly && isIndeterminate(node)"
              :disabled="disabled || node.disabled"
              @change="onCheck(node, $event)"
            />
          </span>
          <span class="yp-tree__title">
            <slot name="title" :node="node" :data="node.raw">{{ node.label }}</slot>
          </span>
        </div>
      </div>
    </div>
    <template v-else>
      <template v-for="item in displayItems">
        <transition
          v-if="isMotionItem(item)"
          :key="renderItemKey(item)"
          :name="'yp-tree-motion-' + item.mode"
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
              <span v-if="isShowLine" class="yp-tree__indent" aria-hidden="true">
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
                  class="yp-tree__switcher-icon"
                  :class="{
                    'yp-tree__switcher-icon--open': expanded.has(node.key),
                    'yp-tree__switcher-icon--loading': loadingKeys.has(node.key),
                  }"
                />
              </button>
              <span v-else class="yp-tree__switcher yp-tree__switcher--noop">
                <i v-if="isShowLine" class="yp-tree__leaf-icon" />
              </span>
              <span
                v-if="isCheckable"
                class="yp-tree__checkbox"
                @click.stop
                @mousedown.stop
              >
                <Checkbox
                  :checked="isChecked(node)"
                  :indeterminate="!isCheckStrictly && isIndeterminate(node)"
                  :disabled="disabled || node.disabled"
                  @change="onCheck(node, $event)"
                />
              </span>
              <span class="yp-tree__title">
                <slot name="title" :node="node" :data="node.raw">{{ node.label }}</slot>
              </span>
            </div>
          </div>
        </transition>
        <div
          v-else
          :key="renderItemKey(item)"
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
          <span v-if="isShowLine" class="yp-tree__indent" aria-hidden="true">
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
              class="yp-tree__switcher-icon"
              :class="{
                'yp-tree__switcher-icon--open': expanded.has(item.key),
                'yp-tree__switcher-icon--loading': loadingKeys.has(item.key),
              }"
            />
          </button>
          <span v-else class="yp-tree__switcher yp-tree__switcher--noop">
            <i v-if="isShowLine" class="yp-tree__leaf-icon" />
          </span>
          <span
            v-if="isCheckable"
            class="yp-tree__checkbox"
            @click.stop
            @mousedown.stop
          >
            <Checkbox
              :checked="isChecked(item)"
              :indeterminate="!isCheckStrictly && isIndeterminate(item)"
              :disabled="disabled || item.disabled"
              @change="onCheck(item, $event)"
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

<script lang="ts">
import Vue from 'vue'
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
  type TreeDataNode,
  type TreeDragDropContext,
  type TreeDropPosition,
  type TreeKey,
  type TreeMotionBlock,
  type TreeRenderItem,
  type NormalizedTreeNode,
} from 'yp-shared'
import Checkbox from '../checkbox'

type KeySet = Set<TreeKey>

export default Vue.extend({
  name: 'YpTree',
  components: { Checkbox },
  props: {
    treeData: { type: Array, default: undefined },
    data: { type: Array, default: undefined },
    options: { type: Array, default: undefined },
    fieldNames: { type: Object, default: undefined },
    props: { type: Object, default: undefined },
    keys: { type: Object, default: undefined },
    labelField: String,
    keyField: String,
    valueField: String,
    childrenField: String,
    disabledField: String,
    checkable: { type: Boolean, default: undefined },
    showCheckbox: { type: Boolean, default: undefined },
    checkStrictly: { type: Boolean, default: undefined },
    cascade: { type: Boolean, default: undefined },
    selectable: { type: Boolean, default: true },
    multiple: Boolean,
    defaultExpandAll: { type: Boolean, default: undefined },
    expandAll: { type: Boolean, default: undefined },
    expandedKeys: Array,
    defaultExpandedKeys: Array,
    selectedKeys: Array,
    defaultSelectedKeys: Array,
    currentNodeKey: [String, Number],
    checkedKeys: Array,
    defaultCheckedKeys: Array,
    accordion: Boolean,
    showLine: { type: Boolean, default: undefined },
    line: { type: Boolean, default: undefined },
    blockNode: Boolean,
    highlightCurrent: { type: Boolean, default: undefined },
    indent: Number,
    expandOnClickNode: { type: Boolean, default: undefined },
    checkOnClickNode: Boolean,
    autoExpandParent: { type: Boolean, default: undefined },
    emptyText: String,
    empty: String,
    pattern: { type: String, default: '' },
    filterNodeMethod: Function,
    filterTreeNode: [Function, Boolean],
    filter: Function,
    disabled: Boolean,
    lazy: Boolean,
    load: Function,
    loadData: Function,
    onLoad: Function,
    loadedKeys: Array,
    defaultLoadedKeys: Array,
    draggable: Boolean,
    allowDrag: Function,
    allowDrop: Function,
    virtual: { type: Boolean, default: undefined },
    virtualScroll: { type: Boolean, default: undefined },
    height: Number,
    rowHeight: Number,
  },
  data() {
    return {
      expanded: new Set() as KeySet,
      selected: new Set() as KeySet,
      checked: new Set() as KeySet,
      loadedKeysInner: new Set() as KeySet,
      loadingKeys: new Set() as KeySet,
      localData: null as TreeDataNode[] | null,
      innerDefaultExpandedDone: false,
      methodFilterPattern: null as string | null,
      dragKey: null as TreeKey | null,
      dropKey: null as TreeKey | null,
      dropPosition: null as TreeDropPosition | null,
      scrollTop: 0,
      motionState: null as ReturnType<typeof createTreeExpandMotion>,
      pendingMotionCount: 0,
      prevExpandedKeys: [] as TreeKey[],
      motionReady: false,
    }
  },
  computed: {
    fieldNamesResolved(): ReturnType<typeof resolveTreeFieldNames> {
      return resolveTreeFieldNames(this as never)
    },
    propRawData(): TreeDataNode[] {
      return resolveTreeData(this as never)
    },
    rawData(): TreeDataNode[] {
      return this.localData ?? this.propRawData
    },
    roots(): NormalizedTreeNode[] {
      return normalizeTreeNodes(this.rawData, this.fieldNamesResolved)
    },
    flat(): FlatTreeNode[] {
      return flattenTreeNodes(this.roots)
    },
    isCheckable(): boolean {
      return resolveTreeCheckable(this as never)
    },
    isCheckStrictly(): boolean {
      return resolveTreeCheckStrictly(this as never)
    },
    isShowLine(): boolean {
      return resolveTreeShowLine(this as never)
    },
    indentPx(): number {
      return resolveTreeIndent(this as never)
    },
    resolvedEmptyText(): string {
      return resolveTreeEmptyText(this as never)
    },
    expandOnClick(): boolean {
      return resolveTreeExpandOnClickNode(this as never)
    },
    checkOnClick(): boolean {
      return resolveTreeCheckOnClickNode(this as never)
    },
    autoExpand(): boolean {
      return resolveTreeAutoExpandParent(this as never)
    },
    highlight(): boolean {
      return resolveTreeHighlightCurrent(this as never)
    },
    filterMethod(): ReturnType<typeof resolveTreeFilterMethod> {
      return resolveTreeFilterMethod({
        filterNodeMethod: this.filterNodeMethod as never,
        filterTreeNode: this.filterTreeNode as never,
        filter: (this.$props as { filter?: unknown }).filter as never,
      })
    },
    hasLoader(): boolean {
      return resolveTreeHasLoader(this as never)
    },
    loadFn(): ReturnType<typeof resolveTreeLoadFn> {
      return resolveTreeLoadFn(this as never)
    },
    isDraggable(): boolean {
      return resolveTreeDraggable(this as never)
    },
    isVirtual(): boolean {
      return resolveTreeVirtual(this as never)
    },
    rowHeightPx(): number {
      return resolveTreeRowHeight(this as never)
    },
    treeHeightPx(): number | undefined {
      return resolveTreeHeight(this as never)
    },
    activePattern(): string {
      return this.methodFilterPattern != null ? this.methodFilterPattern : (this.pattern ?? '')
    },
    filterVisible(): Set<TreeKey> | null {
      return computeTreeFilterVisibleKeys(
        this.roots,
        this.flat,
        this.activePattern,
        this.filterMethod,
      )
    },
    visibleNodes(): FlatTreeNode[] {
      return getVisibleFlatTreeNodes(this.flat, this.expanded, this.filterVisible)
    },
    expandedKeyList(): TreeKey[] {
      return [...this.expanded]
    },
    displayItems(): TreeRenderItem[] {
      if (this.motionState) return this.motionState.items
      return this.visibleNodes
    },
    virtualWindow(): ReturnType<typeof computeTreeVirtualWindow> {
      return computeTreeVirtualWindow({
        scrollTop: this.scrollTop,
        viewportHeight: this.treeHeightPx ?? 300,
        rowCount: this.visibleNodes.length,
        rowHeight: this.rowHeightPx,
      })
    },
    renderNodes(): FlatTreeNode[] {
      if (!this.isVirtual) return this.visibleNodes
      const { start, end } = this.virtualWindow
      return this.visibleNodes.slice(start, end)
    },
    rootClass(): string {
      return treeClassName(undefined, {
        showLine: this.isShowLine,
        blockNode: this.blockNode,
        checkable: this.isCheckable,
        disabled: this.disabled,
        virtual: this.isVirtual,
        draggable: this.isDraggable,
      })
    },
    rootStyle(): Record<string, string> | undefined {
      if (!this.isVirtual || !this.treeHeightPx) return undefined
      return {
        height: `${this.treeHeightPx}px`,
        overflow: 'auto',
      }
    },
  },
  watch: {
    propRawData: {
      deep: true,
      immediate: true,
      handler() {
        this.localData = null
        this.syncLoadedFromData()
        this.initExpanded()
      },
    },
    expandedKeys: {
      immediate: true,
      handler(keys: TreeKey[] | undefined) {
        if (keys) {
          this.expanded = withAutoExpandParents(this.flat, keys, this.autoExpand)
        }
      },
    },
    defaultExpandedKeys: {
      immediate: true,
      handler(keys: TreeKey[] | undefined) {
        if (!this.expandedKeys && keys) {
          this.expanded = withAutoExpandParents(this.flat, keys, this.autoExpand)
        }
      },
    },
    defaultExpandAll() {
      this.innerDefaultExpandedDone = false
      this.initExpanded()
    },
    expandAll() {
      this.innerDefaultExpandedDone = false
      this.initExpanded()
    },
    loadedKeys: {
      immediate: true,
      handler(keys: TreeKey[] | undefined) {
        if (keys) this.loadedKeysInner = new Set(keys)
      },
    },
    selectedKeys: {
      immediate: true,
      handler(keys: TreeKey[] | undefined) {
        if (keys) this.selected = new Set(keys)
      },
    },
    defaultSelectedKeys: {
      immediate: true,
      handler(keys: TreeKey[] | undefined) {
        if (!this.selectedKeys && keys) this.selected = new Set(keys)
      },
    },
    currentNodeKey: {
      immediate: true,
      handler(key: TreeKey | undefined) {
        if (this.selectedKeys) return
        if (key != null) this.selected = new Set([key])
      },
    },
    checkedKeys: {
      immediate: true,
      handler(keys: TreeKey[] | undefined) {
        if (keys) this.checked = new Set(keys)
      },
    },
    defaultCheckedKeys: {
      immediate: true,
      handler(keys: TreeKey[] | undefined) {
        if (!this.checkedKeys && keys) this.checked = new Set(keys)
      },
    },
    filterVisible(vis: Set<TreeKey> | null) {
      if (!vis) return
      const next = new Set(this.expanded)
      for (const key of vis) {
        const node = this.flat.find((n) => n.key === key)
        if (node && (!node.isLeaf || node.children?.length)) next.add(key)
        let p = node?.parentKey ?? null
        while (p != null) {
          next.add(p)
          p = this.flat.find((n) => n.key === p)?.parentKey ?? null
        }
      }
      this.expanded = next
    },
    expandedKeyList(next: TreeKey[], prev?: TreeKey[]) {
      if (!this.motionReady) {
        this.prevExpandedKeys = next
        return
      }
      if (this.isVirtual) {
        this.motionState = null
        this.pendingMotionCount = 0
        this.prevExpandedKeys = next
        return
      }
      if (this.motionState) {
        this.prevExpandedKeys = next
        return
      }
      const prevKeys = prev ?? this.prevExpandedKeys
      const state = createTreeExpandMotion(
        this.flat,
        prevKeys,
        next,
        this.filterVisible,
      )
      this.motionState = state
      this.pendingMotionCount = state?.motionKeys.length ?? 0
      this.prevExpandedKeys = next
    },
  },
  mounted() {
    // defaultExpandAll 等初始展开在 watcher 首跑前可能已完成，挂载后再启用动画
    this.prevExpandedKeys = [...this.expanded]
    this.motionReady = true
  },
  methods: {
    syncLoadedFromData() {
      if (this.loadedKeys) {
        this.loadedKeysInner = new Set(this.loadedKeys as TreeKey[])
        return
      }
      if (this.defaultLoadedKeys) {
        this.loadedKeysInner = new Set(this.defaultLoadedKeys as TreeKey[])
        return
      }
      this.loadedKeysInner = collectLoadedTreeKeys(this.roots)
    },
    initExpanded() {
      if (this.expandedKeys) {
        this.expanded = withAutoExpandParents(
          this.flat,
          this.expandedKeys as TreeKey[],
          this.autoExpand,
        )
        return
      }
      if (this.defaultExpandedKeys) {
        this.expanded = withAutoExpandParents(
          this.flat,
          this.defaultExpandedKeys as TreeKey[],
          this.autoExpand,
        )
        return
      }
      if (!this.innerDefaultExpandedDone && resolveTreeDefaultExpandAll(this as never)) {
        this.expanded = new Set(
          collectExpandableKeys(this.roots, [], { includeUnloadable: this.hasLoader }),
        )
        this.innerDefaultExpandedDone = true
      }
    },
    isExpandable(node: FlatTreeNode) {
      return treeNodeExpandable(node, this.hasLoader, this.loadedKeysInner)
    },
    isChecked(node: NormalizedTreeNode) {
      if (this.isCheckStrictly) return this.checked.has(node.key)
      return isTreeNodeChecked(node, this.checked)
    },
    isIndeterminate(node: NormalizedTreeNode) {
      return isTreeNodeIndeterminate(node, this.checked)
    },
    nodeClass(node: FlatTreeNode) {
      return treeNodeClassName({
        selected: this.highlight && this.selected.has(node.key),
        disabled: this.disabled || node.disabled,
        leaf: !this.isExpandable(node),
        expanded: this.expanded.has(node.key),
        loading: this.loadingKeys.has(node.key),
        dragging: this.dragKey === node.key,
        dropBefore: this.dropKey === node.key && this.dropPosition === 'prev',
        dropAfter: this.dropKey === node.key && this.dropPosition === 'next',
        dropInner: this.dropKey === node.key && this.dropPosition === 'inner',
        last: node.isLast,
        rootFirst: node.depth === 0 && node.parentKey == null && this.flat[0]?.key === node.key,
      })
    },
    nodeStyle(node: FlatTreeNode) {
      const style: Record<string, string> = {}
      if (this.isVirtual) {
        style.height = `${this.rowHeightPx}px`
        style.boxSizing = 'border-box'
      }
      if (!this.isShowLine) {
        style.paddingLeft = `${8 + node.depth * this.indentPx}px`
      }
      return style
    },
    setLocalData(next: TreeDataNode[]) {
      this.localData = next
      this.$emit('update:treeData', next)
      this.$emit('update:data', next)
    },
    async ensureLoaded(node: FlatTreeNode) {
      if (!treeNodeNeedsLoad(node, this.loadedKeysInner, this.hasLoader)) return
      if (this.loadingKeys.has(node.key)) return
      const fn = this.loadFn
      if (!fn) return
      const nextLoading = new Set(this.loadingKeys)
      nextLoading.add(node.key)
      this.loadingKeys = nextLoading
      try {
        const context = { key: node.key, node, data: node.raw }
        const children = (await fn(node.raw, context)) ?? []
        const next = mergeTreeChildrenByKey(
          this.rawData,
          node.key,
          children,
          this.fieldNamesResolved,
        )
        this.setLocalData(next)
        const nextLoaded = new Set(this.loadedKeysInner)
        nextLoaded.add(node.key)
        this.loadedKeysInner = nextLoaded
        this.$emit('update:loadedKeys', [...nextLoaded])
        this.$emit('load', [...nextLoaded], { key: node.key, node, children })
      } finally {
        const loading = new Set(this.loadingKeys)
        loading.delete(node.key)
        this.loadingKeys = loading
      }
    },
    async toggleExpand(key: TreeKey) {
      const willExpand = !this.expanded.has(key)
      const node = this.flat.find((n) => n.key === key)
      if (willExpand && node) {
        await this.ensureLoaded(node)
      }
      const keys = toggleTreeExpandKey(this.expanded, key, {
        accordion: this.accordion,
        flat: this.flat,
      })
      this.expanded = new Set(keys)
      this.$emit('update:expandedKeys', keys)
      const latest = this.flat.find((n) => n.key === key) ?? node
      if (latest) {
        this.$emit('expand', keys, { key, expanded: willExpand, node: latest })
      }
    },
    onCheck(node: NormalizedTreeNode, isCheckedNext: boolean) {
      if (this.disabled || node.disabled) return
      const keys = toggleTreeCheckedKey(
        this.roots,
        this.checked,
        node.key,
        isCheckedNext,
        this.isCheckStrictly,
      )
      this.checked = new Set(keys)
      const half = this.isCheckStrictly
        ? []
        : this.flat.filter((n) => isTreeNodeIndeterminate(n, this.checked)).map((n) => n.key)
      this.$emit('update:checkedKeys', keys)
      this.$emit('check', keys, {
        key: node.key,
        checked: isCheckedNext,
        node,
        halfCheckedKeys: half,
      })
    },
    onSelect(node: NormalizedTreeNode) {
      if (!this.selectable || this.disabled || node.disabled) return
      const keys = toggleTreeSelectedKey(this.selected, node.key, this.multiple)
      this.selected = new Set(keys)
      this.$emit('update:selectedKeys', keys)
      this.$emit('select', keys, {
        key: node.key,
        selected: keys.includes(node.key),
        node,
      })
    },
    onNodeClick(node: FlatTreeNode) {
      if (this.disabled || node.disabled) return
      if (this.isCheckable && this.checkOnClick) {
        this.onCheck(node, !this.isChecked(node))
      }
      if (this.isExpandable(node) && this.expandOnClick) {
        void this.toggleExpand(node.key)
      }
      this.onSelect(node)
    },
    canDrag(node: FlatTreeNode) {
      if (!this.isDraggable || this.disabled || node.disabled) return false
      if (typeof this.allowDrag === 'function') return this.allowDrag(node)
      return true
    },
    onDragStart(node: FlatTreeNode, e: DragEvent) {
      if (!this.canDrag(node)) {
        e.preventDefault()
        return
      }
      this.dragKey = node.key
      e.dataTransfer?.setData('text/plain', String(node.key))
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
    },
    onDragOver(node: FlatTreeNode, e: DragEvent) {
      if (this.dragKey == null || this.dragKey === node.key) return
      e.preventDefault()
      const el = e.currentTarget as HTMLElement
      const rect = el.getBoundingClientRect()
      const pos = resolveTreeDropPosition(e.clientY - rect.top, rect.height, true)
      const dragNode = this.flat.find((n) => n.key === this.dragKey)
      if (!dragNode) return
      if (typeof this.allowDrop === 'function') {
        if (!this.allowDrop({ dragNode, dropNode: node, dropPosition: pos })) {
          this.dropKey = null
          this.dropPosition = null
          return
        }
      }
      this.dropKey = node.key
      this.dropPosition = pos
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move'
    },
    onDragLeave(node: FlatTreeNode) {
      if (this.dropKey === node.key) {
        this.dropKey = null
        this.dropPosition = null
      }
    },
    onDrop(node: FlatTreeNode, e: DragEvent) {
      e.preventDefault()
      const from = this.dragKey
      const pos = this.dropPosition
      if (from == null || pos == null) {
        this.onDragEnd()
        return
      }
      const dragNode = this.flat.find((n) => n.key === from)
      if (!dragNode) {
        this.onDragEnd()
        return
      }
      if (typeof this.allowDrop === 'function') {
        if (!this.allowDrop({ dragNode, dropNode: node, dropPosition: pos })) {
          this.onDragEnd()
          return
        }
      }
      const next = reorderTreeNodes(this.rawData, from, node.key, pos, this.fieldNamesResolved)
      if (next) {
        this.setLocalData(next)
        const context: TreeDragDropContext = {
          dragKey: from,
          dropKey: node.key,
          dropPosition: pos,
          dragNode,
          dropNode: node,
          newData: next,
        }
        this.$emit('drop', context)
      }
      this.onDragEnd()
    },
    onDragEnd() {
      this.dragKey = null
      this.dropKey = null
      this.dropPosition = null
    },
    onScroll(e: Event) {
      if (!this.isVirtual) return
      this.scrollTop = (e.target as HTMLElement).scrollTop
    },
    isMotionItem(item: TreeRenderItem): item is TreeMotionBlock {
      return isTreeMotionBlock(item)
    },
    renderItemKey(item: TreeRenderItem) {
      if (isTreeMotionBlock(item)) return `motion-${item.mode}-${String(item.key)}`
      return String(item.key)
    },
    onMotionEnter(el: Element, mode: 'expand' | 'collapse') {
      treeMotionBlockEnter(el as HTMLElement, mode)
    },
    onMotionDone(el: Element, mode: 'expand' | 'collapse') {
      treeMotionBlockAfterEnter(el as HTMLElement, mode)
      this.pendingMotionCount = Math.max(0, this.pendingMotionCount - 1)
      if (this.pendingMotionCount <= 0) {
        this.motionState = null
      }
    },
    filter(pattern: string) {
      this.methodFilterPattern = pattern ?? ''
    },
    filterNodes(pattern: string) {
      this.methodFilterPattern = pattern ?? ''
    },
    getCheckedKeys() {
      return [...this.checked]
    },
    getHalfCheckedKeys() {
      return this.flat.filter((n) => isTreeNodeIndeterminate(n, this.checked)).map((n) => n.key)
    },
    getSelectedKeys() {
      return [...this.selected]
    },
    getExpandedKeys() {
      return [...this.expanded]
    },
    getLoadedKeys() {
      return [...this.loadedKeysInner]
    },
    getNode(key: TreeKey) {
      return findNormalizedTreeNode(this.roots, key)
    },
    getCheckedNodes() {
      return this.flat.filter((n) =>
        this.isCheckStrictly ? this.checked.has(n.key) : isTreeNodeChecked(n, this.checked),
      )
    },
    setExpandedKeys(keys: TreeKey[]) {
      this.expanded = withAutoExpandParents(this.flat, keys, this.autoExpand)
      this.$emit('update:expandedKeys', [...this.expanded])
    },
    setCheckedKeys(keys: TreeKey[]) {
      this.checked = new Set(keys)
      this.$emit('update:checkedKeys', keys)
    },
    setSelectedKeys(keys: TreeKey[]) {
      this.selected = new Set(keys)
      this.$emit('update:selectedKeys', keys)
    },
  },
})
</script>
