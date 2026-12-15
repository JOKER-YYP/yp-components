import { cx, normalizeSize, type ComponentSize } from './common'

/**
 * Tabs 配置并集：
 * Element Plus Tabs / Ant Design Tabs / TDesign Tabs / Naive UI Tabs
 */

export type TabsType =
  | 'line'
  | 'card'
  | 'border-card'
  | 'segment'
  | 'editable-card'

/** 输入别名：Naive bar→line；TD normal→line；Ant editable-card→card+editable */
export type TabsTypeInput =
  | TabsType
  | 'bar'
  | 'normal'
  | ''
  | 'editable-card'

export type TabsPosition = 'top' | 'right' | 'bottom' | 'left'

export type TabsSizeInput =
  | ComponentSize
  | 'small'
  | 'medium'
  | 'middle'
  | 'large'
  | 'huge'
  | 'default'

export type TabsJustifyContent =
  | 'start'
  | 'end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'

export interface TabItemBase {
  key: string
  label: string
  disabled?: boolean
  /** Ant·EP·Naive closable；TD removable */
  closable?: boolean
  removable?: boolean
  /** 是否允许改名；覆盖 Tabs.renamable */
  renamable?: boolean
  /** Ant forceRender：强制渲染面板 */
  forceRender?: boolean
  /**
   * 隐藏时销毁：
   * Ant destroyOnHidden / destroyInactiveTabPane；TD destroyOnHide
   */
  destroyOnHide?: boolean
  destroyOnHidden?: boolean
  destroyInactiveTabPane?: boolean
}

/** edit 动作：增删改名 */
export type TabsEditAction = 'add' | 'remove' | 'rename'

export interface TabsBaseProps {
  /** Ant activeKey；EP·TD·Naive v-model / value */
  activeKey?: string
  modelValue?: string
  value?: string
  /** Ant defaultActiveKey；TD·Naive defaultValue；EP default-value */
  defaultActiveKey?: string
  defaultValue?: string
  /**
   * 样式类型：
   * Ant line|card|editable-card；EP ''|card|border-card；
   * TD theme normal|card；Naive bar|line|card|segment
   */
  type?: TabsTypeInput
  /** TD theme */
  theme?: 'normal' | 'card' | string
  /** Ant·Naive·TD size；EP 无独立 size */
  size?: TabsSizeInput
  /**
   * 页签位置：
   * EP·Ant tabPosition；TD·Naive placement；Ant tabPlacement
   */
  tabPosition?: TabsPosition
  placement?: TabsPosition | 'start' | 'end'
  tabPlacement?: TabsPosition | 'start' | 'end'
  /** Ant centered */
  centered?: boolean
  /** EP stretch：标签均分宽度 */
  stretch?: boolean
  /** Naive justify-content */
  justifyContent?: TabsJustifyContent
  /** EP·Naive closable；Ant editable-card */
  closable?: boolean
  /** EP·TD·Naive addable */
  addable?: boolean
  /** EP editable = addable + closable */
  editable?: boolean
  /**
   * 允许双击页签标题内联改名；
   * 确认后触发 rename / edit('rename')
   */
  renamable?: boolean
  /** Ant hideAdd */
  hideAdd?: boolean
  /**
   * 切换时销毁隐藏面板：
   * Ant destroyOnHidden；默认 false（懒挂载后保留）
   */
  destroyInactiveTabPane?: boolean
  destroyOnHidden?: boolean
  /** Naive animated；Ant animated（简化为 boolean） */
  animated?: boolean
  /**
   * 溢出时显示左右（或上下）滚动箭头：
   * Naive show-scroll-button；默认 true
   */
  showScrollButton?: boolean
  /** TD disabled：整组禁用 */
  disabled?: boolean
  /**
   * 切换前钩子：
   * EP before-leave；Naive on-before-leave
   */
  beforeLeave?: (
    activeName: string,
    oldActiveName: string,
  ) => boolean | Promise<boolean | void>
  /** 标签项（与 TabPane 二选一 / 并存） */
  items?: TabItemBase[]
  /** Ant tabBarGutter */
  tabBarGutter?: number
  className?: string
  customClass?: string
}

export interface TabsScrollState {
  overflow: boolean
  canPrev: boolean
  canNext: boolean
}

/** 计算导航滚动区是否溢出及箭头可用性 */
export function getTabsScrollState(
  el: HTMLElement | null | undefined,
  vertical: boolean,
): TabsScrollState {
  if (!el) return { overflow: false, canPrev: false, canNext: false }
  if (vertical) {
    const max = el.scrollHeight - el.clientHeight
    const overflow = max > 1
    return {
      overflow,
      canPrev: el.scrollTop > 1,
      canNext: el.scrollTop < max - 1,
    }
  }
  const max = el.scrollWidth - el.clientWidth
  const overflow = max > 1
  return {
    overflow,
    canPrev: el.scrollLeft > 1,
    canNext: el.scrollLeft < max - 1,
  }
}

/** 滚轮在导航区转为横向滚动（纵向 placement 时转为纵向微调） */
export function applyTabsWheelScroll(
  el: HTMLElement,
  e: { deltaX: number; deltaY: number; preventDefault: () => void },
  vertical: boolean,
): boolean {
  if (vertical) {
    const max = el.scrollHeight - el.clientHeight
    if (max <= 1) return false
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
    const next = Math.min(max, Math.max(0, el.scrollTop + delta))
    if (next === el.scrollTop) return false
    e.preventDefault()
    el.scrollTop = next
    return true
  }
  const max = el.scrollWidth - el.clientWidth
  if (max <= 1) return false
  // 鼠标放在中间滚动：竖向滚轮切到横向
  const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
  const next = Math.min(max, Math.max(0, el.scrollLeft + delta))
  if (next === el.scrollLeft) return false
  e.preventDefault()
  el.scrollLeft = next
  return true
}

/** 点击箭头滚动一页（约 75% 可视宽/高） */
export function scrollTabsNavByPage(
  el: HTMLElement,
  direction: 'prev' | 'next',
  vertical: boolean,
): void {
  if (vertical) {
    const step = Math.max(80, Math.floor(el.clientHeight * 0.75))
    el.scrollBy({ top: direction === 'next' ? step : -step, behavior: 'smooth' })
    return
  }
  const step = Math.max(80, Math.floor(el.clientWidth * 0.75))
  el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' })
}

/** 将激活页签滚入可视区 */
export function scrollTabsActiveIntoView(
  scroller: HTMLElement,
  activeEl: HTMLElement | null | undefined,
  vertical: boolean,
): void {
  if (!activeEl) return
  const sRect = scroller.getBoundingClientRect()
  const aRect = activeEl.getBoundingClientRect()
  if (vertical) {
    if (aRect.top < sRect.top) {
      scroller.scrollTop -= sRect.top - aRect.top + 4
    } else if (aRect.bottom > sRect.bottom) {
      scroller.scrollTop += aRect.bottom - sRect.bottom + 4
    }
    return
  }
  if (aRect.left < sRect.left) {
    scroller.scrollLeft -= sRect.left - aRect.left + 4
  } else if (aRect.right > sRect.right) {
    scroller.scrollLeft += aRect.right - sRect.right + 4
  }
}

export function resolveTabsType(
  props: Pick<TabsBaseProps, 'type' | 'theme' | 'editable'>,
): TabsType {
  const raw = props.type ?? props.theme
  if (raw === 'border-card') return 'border-card'
  if (raw === 'segment') return 'segment'
  if (raw === 'card' || raw === 'editable-card') return 'card'
  if (raw === 'bar' || raw === 'line' || raw === 'normal' || raw === '' || raw == null) {
    return 'line'
  }
  if (props.editable) return 'card'
  return 'line'
}

export function resolveTabsPosition(
  props: Pick<TabsBaseProps, 'tabPosition' | 'placement' | 'tabPlacement'>,
): TabsPosition {
  const raw = props.tabPosition ?? props.placement ?? props.tabPlacement ?? 'top'
  if (raw === 'start') return 'left'
  if (raw === 'end') return 'right'
  if (raw === 'left' || raw === 'right' || raw === 'bottom' || raw === 'top') return raw
  return 'top'
}

export function resolveTabsSize(size?: TabsSizeInput): ComponentSize {
  if (size === 'huge') return 'lg'
  return normalizeSize(size)
}

export function resolveTabsActiveKey(
  props: Pick<
    TabsBaseProps,
    | 'activeKey'
    | 'modelValue'
    | 'value'
    | 'defaultActiveKey'
    | 'defaultValue'
    | 'items'
  >,
  fallbackItems: TabItemBase[] = [],
): string {
  const controlled =
    props.modelValue ?? props.activeKey ?? props.value
  if (controlled != null && controlled !== '') return String(controlled)
  const def = props.defaultActiveKey ?? props.defaultValue
  if (def != null && def !== '') return String(def)
  const items = props.items?.length ? props.items : fallbackItems
  return items[0]?.key ?? ''
}

export function resolveTabsClosable(
  props: Pick<TabsBaseProps, 'closable' | 'editable' | 'type'>,
): boolean {
  if (props.editable) return true
  if (props.closable != null) return Boolean(props.closable)
  return props.type === 'editable-card'
}

export function resolveTabsAddable(
  props: Pick<TabsBaseProps, 'addable' | 'editable' | 'hideAdd' | 'type'>,
): boolean {
  if (props.hideAdd) return false
  if (props.editable) return true
  if (props.addable != null) return Boolean(props.addable)
  return props.type === 'editable-card'
}

export function resolveTabsRenamable(
  props: Pick<TabsBaseProps, 'renamable'>,
): boolean {
  return Boolean(props.renamable)
}

export function resolveTabItemRenamable(
  item: Pick<TabItemBase, 'renamable'>,
  tabsRenamable: boolean,
): boolean {
  // 仅在单项显式传入 true/false 时覆盖；缺省继承 Tabs.renamable
  if (typeof item.renamable === 'boolean') return item.renamable
  return tabsRenamable
}

/** 导航项是否实质变化（避免 register 抖动打断双击） */
export function isSameTabItem(
  a: TabItemBase | null | undefined,
  b: TabItemBase | null | undefined,
): boolean {
  if (a === b) return true
  if (!a || !b) return false
  return (
    a.key === b.key &&
    a.label === b.label &&
    Boolean(a.disabled) === Boolean(b.disabled) &&
    a.closable === b.closable &&
    a.removable === b.removable &&
    a.renamable === b.renamable &&
    Boolean(a.forceRender) === Boolean(b.forceRender) &&
    a.destroyOnHide === b.destroyOnHide &&
    a.destroyOnHidden === b.destroyOnHidden &&
    a.destroyInactiveTabPane === b.destroyInactiveTabPane
  )
}

export function resolveTabsDestroyOnHidden(
  props: Pick<TabsBaseProps, 'destroyOnHidden' | 'destroyInactiveTabPane'>,
  item?: Pick<
    TabItemBase,
    'destroyOnHide' | 'destroyOnHidden' | 'destroyInactiveTabPane'
  >,
): boolean {
  if (item?.destroyOnHidden != null) return Boolean(item.destroyOnHidden)
  if (item?.destroyOnHide != null) return Boolean(item.destroyOnHide)
  if (item?.destroyInactiveTabPane != null) {
    return Boolean(item.destroyInactiveTabPane)
  }
  if (props.destroyOnHidden != null) return Boolean(props.destroyOnHidden)
  if (props.destroyInactiveTabPane != null) {
    return Boolean(props.destroyInactiveTabPane)
  }
  return false
}

export function resolveTabItemClosable(
  item: Pick<TabItemBase, 'closable' | 'removable'>,
  tabsClosable: boolean,
): boolean {
  if (typeof item.closable === 'boolean') return item.closable
  if (typeof item.removable === 'boolean') return item.removable
  return tabsClosable
}

export function resolveTabsClassName(
  props: Pick<TabsBaseProps, 'className' | 'customClass'>,
): string | undefined {
  return props.className || props.customClass || undefined
}

export function tabsClassName(
  props?: Partial<TabsBaseProps> & {
    typeResolved?: TabsType
    positionResolved?: TabsPosition
    sizeResolved?: ComponentSize
    closableResolved?: boolean
    addableResolved?: boolean
    renamableResolved?: boolean
  },
  extra?: string,
): string {
  const type = props?.typeResolved ?? resolveTabsType(props ?? {})
  const position =
    props?.positionResolved ?? resolveTabsPosition(props ?? {})
  const size = props?.sizeResolved ?? resolveTabsSize(props?.size)
  const centered = Boolean(props?.centered)
  const stretch = Boolean(props?.stretch)
  const animated = Boolean(props?.animated)
  const disabled = Boolean(props?.disabled)

  return cx(
    'yp-tabs',
    `yp-tabs--${type}`,
    `yp-tabs--${position}`,
    size === 'sm' && 'yp-tabs--sm',
    size === 'lg' && 'yp-tabs--lg',
    centered && 'yp-tabs--centered',
    stretch && 'yp-tabs--stretch',
    animated && 'yp-tabs--animated',
    disabled && 'yp-tabs--disabled',
    props?.closableResolved && 'yp-tabs--closable',
    props?.addableResolved && 'yp-tabs--addable',
    props?.renamableResolved && 'yp-tabs--renamable',
    resolveTabsClassName(props ?? {}),
    extra,
  )
}

export function tabsNavClassName(extra?: string): string {
  return cx('yp-tabs__nav', extra)
}

export function tabsTabClassName(
  active?: boolean,
  disabled?: boolean,
  closable?: boolean,
): string {
  return cx(
    'yp-tabs__tab',
    active && 'yp-tabs__tab--active',
    disabled && 'yp-tabs__tab--disabled',
    closable && 'yp-tabs__tab--closable',
  )
}

export function tabsNavStyle(
  props: Pick<TabsBaseProps, 'tabBarGutter' | 'justifyContent' | 'centered' | 'stretch'>,
): Record<string, string> | undefined {
  const style: Record<string, string> = {}
  if (props.tabBarGutter != null) {
    style.gap = `${props.tabBarGutter}px`
  }
  if (props.stretch) {
    style.justifyContent = 'stretch'
  } else if (props.centered) {
    style.justifyContent = 'center'
  } else if (props.justifyContent) {
    style.justifyContent = props.justifyContent
  }
  return Object.keys(style).length ? style : undefined
}

/** 从 TabPane 风格 props 归一成导航项 */
export function tabItemFromProps(
  raw: Record<string, unknown> | null | undefined,
): TabItemBase | null {
  if (!raw) return null
  const key = String(
    raw.tabKey ?? raw['tab-key'] ?? raw.name ?? raw.value ?? '',
  )
  if (!key) return null
  const boolOrUndef = (v: unknown): boolean | undefined => {
    if (v === '' || v === true) return true
    if (v === false) return false
    return undefined
  }
  return {
    key,
    label: String(raw.label ?? raw.tab ?? key),
    disabled: Boolean(raw.disabled),
    closable: boolOrUndef(raw.closable),
    removable: boolOrUndef(raw.removable),
    renamable: boolOrUndef(raw.renamable),
    forceRender: Boolean(raw.forceRender ?? raw['force-render']),
    destroyOnHide:
      raw.destroyOnHide != null
        ? Boolean(raw.destroyOnHide)
        : raw['destroy-on-hide'] != null
          ? Boolean(raw['destroy-on-hide'])
          : undefined,
    destroyOnHidden:
      raw.destroyOnHidden != null
        ? Boolean(raw.destroyOnHidden)
        : raw['destroy-on-hidden'] != null
          ? Boolean(raw['destroy-on-hidden'])
          : undefined,
  }
}

/**
 * 展平 Vue slot VNode（含 Fragment / v-for），便于收集 TabPane。
 * Fragment 的 children 为数组且自身没有 tab 标识。
 */
export function flattenTabSlotChildren(nodes: unknown): unknown[] {
  const list = Array.isArray(nodes) ? nodes : nodes != null ? [nodes] : []
  const out: unknown[] = []
  for (const node of list) {
    if (node == null || typeof node !== 'object') continue
    const n = node as {
      children?: unknown
      props?: Record<string, unknown> | null
    }
    if (Array.isArray(n.children) && !tabItemFromProps(n.props)) {
      out.push(...flattenTabSlotChildren(n.children))
      continue
    }
    out.push(node)
  }
  return out
}

export type TabsPaneRegister = (item: TabItemBase) => void
export type TabsPaneUnregister = (key: string) => void

/** segment 胶囊指示条位置（相对 nav） */
export function getTabsSegmentThumbStyle(
  nav: HTMLElement | null | undefined,
  activeTab: HTMLElement | null | undefined,
): Record<string, string> {
  if (!nav || !activeTab) {
    return {
      width: '0px',
      transform: 'translateX(0px)',
      opacity: '0',
    }
  }
  const navRect = nav.getBoundingClientRect()
  const tabRect = activeTab.getBoundingClientRect()
  const left = tabRect.left - navRect.left
  const width = tabRect.width
  return {
    width: `${Math.max(0, width)}px`,
    transform: `translateX(${left}px)`,
    opacity: '1',
  }
}

/** 内容区翻页方向：按 tab 顺序比较前后索引 */
export type TabsSlideDirection = 'next' | 'prev'

export function resolveTabsSlideDirection(
  keys: Array<string | number>,
  from: string | number | null | undefined,
  to: string | number | null | undefined,
): TabsSlideDirection {
  const fromKey = from == null ? '' : String(from)
  const toKey = to == null ? '' : String(to)
  if (!fromKey || !toKey || fromKey === toKey) return 'next'
  const list = keys.map(String)
  const fromIndex = list.indexOf(fromKey)
  const toIndex = list.indexOf(toKey)
  if (fromIndex < 0 || toIndex < 0) return 'next'
  return toIndex >= fromIndex ? 'next' : 'prev'
}

export function tabsSlideTransitionName(
  direction: TabsSlideDirection | null | undefined,
): string {
  return direction === 'prev' ? 'yp-tabs-slide-prev' : 'yp-tabs-slide-next'
}

export function tabsSlidePaneClassName(
  direction: TabsSlideDirection | null | undefined,
): string {
  return direction === 'prev'
    ? 'yp-tabs__pane--slide-prev'
    : 'yp-tabs__pane--slide-next'
}
