import { cx } from './common'
import type { OverlayPlacement, OverlayPosition } from './overlay'

/**
 * Menu 四库并集：
 * - EP：mode / collapse / uniqueOpened / default-active / default-openeds / menu-trigger / router
 * - Ant：mode / theme / inlineCollapsed / inlineIndent / openKeys / selectedKeys / multiple / items / triggerSubMenuAction
 * - TD：collapsed / expandMutex / expandType / value / expanded / width / logo / operations
 * - Naive：mode / collapsed / accordion / inverted / expanded-keys / value / options / indent
 */

export type MenuMode = 'horizontal' | 'vertical' | 'inline'
export type MenuTheme = 'light' | 'dark'
export type MenuTrigger = 'hover' | 'click'
/** TD expandType：平铺 normal / 浮层 popup */
export type MenuExpandType = 'normal' | 'popup'

/** 菜单项类型：普通项 / 分组 / 分割线 */
export type MenuItemType = 'item' | 'group' | 'divider'

export interface MenuItemBase {
  key?: string
  /** Ant/EP/Naive label；TD content 别名 */
  label?: string
  content?: string
  title?: string
  disabled?: boolean
  /** 图标文案（emoji / 字符）；端侧也可插槽增强 */
  icon?: string
  /** Ant danger */
  danger?: boolean
  /** group | divider | item（默认） */
  type?: MenuItemType
  /** EP index / 路由 path */
  index?: string
  href?: string
  children?: MenuItemBase[]
  /** 分组标题（type=group 时） */
  groupTitle?: string
}

export interface MenuBaseProps {
  mode?: MenuMode
  /** Ant theme；Naive inverted≈dark */
  theme?: MenuTheme
  inverted?: boolean
  /** EP collapse；Ant inlineCollapsed；TD·Naive collapsed */
  collapsed?: boolean
  collapse?: boolean
  inlineCollapsed?: boolean
  /** Naive collapsedWidth；TD width 数组第二项 */
  collapsedWidth?: number
  /**
   * TD width：展开宽度，或 [展开, 折叠]
   * 默认 232px（对齐 TD）
   */
  width?: string | number | Array<string | number>
  /** EP uniqueOpened；Naive accordion；TD expandMutex */
  accordion?: boolean
  uniqueOpened?: boolean
  expandMutex?: boolean
  /**
   * TD expandType：二级展开方式 normal=平铺 / popup=浮层
   * 折叠时 TD 会强制 popup
   */
  expandType?: MenuExpandType
  /** Ant multiple */
  multiple?: boolean
  /** Ant selectable */
  selectable?: boolean
  /** Ant triggerSubMenuAction；EP menu-trigger（horizontal） */
  trigger?: MenuTrigger
  menuTrigger?: MenuTrigger
  triggerSubMenuAction?: MenuTrigger
  /** Ant inlineIndent；Naive indent */
  inlineIndent?: number
  indent?: number
  items?: MenuItemBase[]
  /** Naive options 别名 */
  options?: MenuItemBase[]
  selectedKeys?: string[]
  /** Naive value；EP default-active 对应单值；TD value */
  value?: string | null
  modelValue?: string | null
  defaultSelectedKeys?: string[]
  defaultActive?: string
  defaultValue?: string | null
  openKeys?: string[]
  /** Naive expanded-keys；TD expanded */
  expandedKeys?: string[]
  expanded?: string[]
  defaultOpenKeys?: string[]
  defaultOpeneds?: string[]
  defaultExpandedKeys?: string[]
  defaultExpanded?: string[]
  /** EP router：选中时用 key/index 当 path（端侧接入） */
  router?: boolean
  className?: string
  customClass?: string
}

export interface MenuWidthResolved {
  expanded: string
  collapsed: string
}

export interface MenuSelectInfo {
  key: string
  keyPath: string[]
  selectedKeys: string[]
  item: MenuItemBase
}

export interface MenuOpenChangeInfo {
  openKeys: string[]
  key: string
  open: boolean
}

export function resolveMenuMode(props: Pick<MenuBaseProps, 'mode'>): MenuMode {
  const m = props.mode ?? 'vertical'
  if (m === 'horizontal' || m === 'inline' || m === 'vertical') return m
  return 'vertical'
}

export function resolveMenuTheme(
  props: Pick<MenuBaseProps, 'theme' | 'inverted'>,
): MenuTheme {
  if (props.inverted) return 'dark'
  if (props.theme === 'dark' || props.theme === 'light') return props.theme
  return 'light'
}

const MENU_POPUP_SHADOW =
  '0 3px 14px 2px rgba(0, 0, 0, 0.05), 0 8px 10px 1px rgba(0, 0, 0, 0.06), 0 0 1px rgba(0, 0, 0, 0.1)'

/** Teleport 到 body 的 submenu popup 无法继承 .yp-menu 上的 token */
export function menuThemeCssVars(
  theme: MenuTheme = 'light',
): Record<string, string> {
  const base: Record<string, string> = {
    '--yp-menu-item-height': '36px',
    '--yp-menu-head-height': '64px',
    '--yp-menu-radius': '6px',
    '--yp-menu-shadow': MENU_POPUP_SHADOW,
  }
  if (theme === 'dark') {
    return {
      ...base,
      '--yp-menu-bg': '#242424',
      '--yp-menu-text': 'rgba(255, 255, 255, 0.9)',
      '--yp-menu-text-secondary': 'rgba(255, 255, 255, 0.55)',
      '--yp-menu-text-placeholder': 'rgba(255, 255, 255, 0.35)',
      '--yp-menu-hover-bg': '#383838',
      '--yp-menu-selected-bg': 'var(--yp-color-primary, #0052d9)',
      '--yp-menu-selected-color': '#fff',
      '--yp-menu-border': '#383838',
    }
  }
  return {
    ...base,
    '--yp-menu-bg': '#fff',
    '--yp-menu-text': 'rgba(0, 0, 0, 0.9)',
    '--yp-menu-text-secondary': 'rgba(0, 0, 0, 0.6)',
    '--yp-menu-text-placeholder': 'rgba(0, 0, 0, 0.4)',
    '--yp-menu-hover-bg': '#f3f3f3',
    '--yp-menu-selected-bg': '#ecf2fe',
    '--yp-menu-selected-color': 'var(--yp-color-primary, #0052d9)',
    '--yp-menu-border': '#e7e7e7',
  }
}

/** 菜单浮层：与旧版 popup-wrap（top:0 / 贴触发项）一致，不用 overlay 垂直居中 */
export function computeMenuPopupFixedPosition(
  rect: Pick<DOMRect, 'top' | 'left' | 'right' | 'bottom'>,
  placement: OverlayPlacement,
  gap = 8,
): OverlayPosition {
  switch (placement) {
    case 'bottom':
      return { top: rect.bottom + gap, left: rect.left }
    case 'left':
      return { top: rect.top, left: rect.left - gap }
    case 'right':
      return { top: rect.top, left: rect.right + gap }
    case 'top':
    default:
      return { top: rect.top - gap, left: rect.left }
  }
}

export function resolveMenuCollapsed(
  props: Pick<MenuBaseProps, 'collapsed' | 'collapse' | 'inlineCollapsed'>,
): boolean {
  if (props.collapsed != null) return Boolean(props.collapsed)
  if (props.collapse != null) return Boolean(props.collapse)
  if (props.inlineCollapsed != null) return Boolean(props.inlineCollapsed)
  return false
}

export function resolveMenuAccordion(
  props: Pick<MenuBaseProps, 'accordion' | 'uniqueOpened' | 'expandMutex'>,
): boolean {
  if (props.accordion != null) return Boolean(props.accordion)
  if (props.uniqueOpened != null) return Boolean(props.uniqueOpened)
  if (props.expandMutex != null) return Boolean(props.expandMutex)
  return false
}

export function resolveMenuTrigger(
  props: Pick<
    MenuBaseProps,
    'trigger' | 'menuTrigger' | 'triggerSubMenuAction'
  >,
): MenuTrigger {
  const raw =
    props.trigger ?? props.menuTrigger ?? props.triggerSubMenuAction ?? 'click'
  return raw === 'hover' ? 'hover' : 'click'
}

export function resolveMenuInlineIndent(
  props: Pick<MenuBaseProps, 'inlineIndent' | 'indent'>,
): number {
  if (props.inlineIndent != null) return Number(props.inlineIndent)
  if (props.indent != null) return Number(props.indent)
  return 24
}

export function resolveMenuCollapsedWidth(
  props: Pick<MenuBaseProps, 'collapsedWidth' | 'width'>,
): number {
  const widths = resolveMenuWidth(props)
  const n = Number.parseInt(widths.collapsed, 10)
  return Number.isFinite(n) ? n : 64
}

function toCssSize(v: string | number | undefined, fallback: string): string {
  if (v == null || v === '') return fallback
  return typeof v === 'number' ? `${v}px` : String(v)
}

/** TD width → { expanded, collapsed } */
export function resolveMenuWidth(
  props: Pick<MenuBaseProps, 'width' | 'collapsedWidth'>,
): MenuWidthResolved {
  const fallbackCollapsed = toCssSize(props.collapsedWidth, '64px')
  const w = props.width
  if (Array.isArray(w)) {
    return {
      expanded: toCssSize(w[0], '232px'),
      collapsed: toCssSize(w[1], fallbackCollapsed),
    }
  }
  if (w != null && w !== '') {
    return {
      expanded: toCssSize(w, '232px'),
      collapsed: fallbackCollapsed,
    }
  }
  return { expanded: '232px', collapsed: fallbackCollapsed }
}

export function resolveMenuExpandType(
  props: Pick<MenuBaseProps, 'expandType'>,
): MenuExpandType {
  return props.expandType === 'popup' ? 'popup' : 'normal'
}

export function resolveMenuItems(
  props: Pick<MenuBaseProps, 'items' | 'options'>,
): MenuItemBase[] {
  if (props.items?.length) return props.items
  if (props.options?.length) return props.options
  return []
}

export function resolveMenuItemKey(item: MenuItemBase, fallback = ''): string {
  if (item.key != null && item.key !== '') return String(item.key)
  if (item.index != null && item.index !== '') return String(item.index)
  return fallback
}

export function resolveMenuItemLabel(item: MenuItemBase): string {
  if (item.label != null && item.label !== '') return String(item.label)
  if (item.content != null && item.content !== '') return String(item.content)
  if (item.title != null && item.title !== '') return String(item.title)
  if (item.groupTitle != null && item.groupTitle !== '')
    return String(item.groupTitle)
  return resolveMenuItemKey(item)
}

export function resolveMenuItemType(item: MenuItemBase): MenuItemType {
  if (item.type === 'group' || item.type === 'divider') return item.type
  if (item.type === 'item') return 'item'
  // 兼容：仅有 children 且带 groupTitle 视为 group
  if (item.groupTitle != null) return 'group'
  return 'item'
}

export function isMenuSubmenu(item: MenuItemBase): boolean {
  const t = resolveMenuItemType(item)
  if (t === 'divider' || t === 'group') return false
  return Boolean(item.children?.length)
}

/**
 * 是否浮层子菜单（对齐 TD）：
 * - collapsed → 强制 popup
 * - expandType=popup → popup
 * - horizontal 默认 popup（顶栏）；expandType=normal 时也可平铺
 * - inline → 始终内嵌
 */
export function resolveMenuPopup(
  mode: MenuMode,
  collapsed: boolean,
  expandType: MenuExpandType = 'normal',
): boolean {
  if (collapsed) return true
  if (mode === 'inline') return false
  if (expandType === 'popup') return true
  if (mode === 'horizontal') return true
  return false
}

export function resolveMenuSelectedKeys(
  props: Pick<
    MenuBaseProps,
    | 'selectedKeys'
    | 'value'
    | 'modelValue'
    | 'defaultSelectedKeys'
    | 'defaultActive'
    | 'defaultValue'
  >,
): string[] {
  if (props.selectedKeys?.length) return props.selectedKeys.map(String)
  const single = props.modelValue ?? props.value
  if (single != null && single !== '') return [String(single)]
  if (props.defaultSelectedKeys?.length)
    return props.defaultSelectedKeys.map(String)
  if (props.defaultActive != null && props.defaultActive !== '')
    return [String(props.defaultActive)]
  if (props.defaultValue != null && props.defaultValue !== '')
    return [String(props.defaultValue)]
  return []
}

export function resolveMenuOpenKeys(
  props: Pick<
    MenuBaseProps,
    | 'openKeys'
    | 'expandedKeys'
    | 'expanded'
    | 'defaultOpenKeys'
    | 'defaultOpeneds'
    | 'defaultExpandedKeys'
    | 'defaultExpanded'
  >,
): string[] {
  if (props.openKeys != null) return props.openKeys.map(String)
  if (props.expandedKeys != null) return props.expandedKeys.map(String)
  if (props.expanded != null) return props.expanded.map(String)
  if (props.defaultOpenKeys?.length) return props.defaultOpenKeys.map(String)
  if (props.defaultOpeneds?.length) return props.defaultOpeneds.map(String)
  if (props.defaultExpandedKeys?.length)
    return props.defaultExpandedKeys.map(String)
  if (props.defaultExpanded?.length) return props.defaultExpanded.map(String)
  return []
}

/** 收集某节点下所有子菜单 key（关闭父级时一并收起，对齐 Ant/EP） */
export function collectDescendantSubmenuKeys(item: MenuItemBase): string[] {
  const out: string[] = []
  const walk = (nodes?: MenuItemBase[]) => {
    if (!nodes?.length) return
    for (const node of nodes) {
      const t = resolveMenuItemType(node)
      if (t === 'divider') continue
      if (t === 'group') {
        walk(node.children)
        continue
      }
      if (isMenuSubmenu(node)) {
        const k = resolveMenuItemKey(node)
        if (k) out.push(k)
        walk(node.children)
      }
    }
  }
  walk(item.children)
  return out
}

/** 选中项的父级路径（不含自身），用于自动展开 */
export function resolveMenuParentKeys(
  items: MenuItemBase[],
  selectedKeys: string[],
): string[] {
  const parents = new Set<string>()
  for (const key of selectedKeys) {
    const path = findMenuItemPath(items, key)
    if (!path || path.length < 2) continue
    for (const k of path.slice(0, -1)) parents.add(k)
  }
  return [...parents]
}

/** 合并展开态与选中路径父级（初始化 / 选中时） */
export function mergeMenuOpenWithParents(
  current: string[],
  items: MenuItemBase[],
  selectedKeys: string[],
): string[] {
  const parents = resolveMenuParentKeys(items, selectedKeys)
  if (!parents.length) return current
  const set = new Set(current)
  let changed = false
  for (const k of parents) {
    if (!set.has(k)) {
      set.add(k)
      changed = true
    }
  }
  return changed ? [...set] : current
}

/** 切换子菜单展开；accordion 时同层互斥；关闭时收起子孙 */
export function toggleMenuOpenKeys(
  current: string[],
  key: string,
  accordion: boolean,
  siblingKeys?: string[],
  descendantKeys?: string[],
): string[] {
  const set = new Set(current)
  const opening = !set.has(key)
  if (opening) {
    if (accordion && siblingKeys?.length) {
      for (const k of siblingKeys) set.delete(k)
    }
    set.add(key)
  } else {
    set.delete(key)
    if (descendantKeys?.length) {
      for (const k of descendantKeys) set.delete(k)
    }
  }
  return [...set]
}

export function selectMenuKeys(
  current: string[],
  key: string,
  multiple: boolean,
): string[] {
  if (!multiple) return [key]
  const set = new Set(current)
  if (set.has(key)) set.delete(key)
  else set.add(key)
  return [...set]
}

/** 收集某层兄弟 submenu keys */
export function collectSiblingSubmenuKeys(items: MenuItemBase[]): string[] {
  const keys: string[] = []
  for (const item of items) {
    const t = resolveMenuItemType(item)
    if (t === 'group' && item.children?.length) {
      keys.push(...collectSiblingSubmenuKeys(item.children))
      continue
    }
    if (isMenuSubmenu(item)) {
      const k = resolveMenuItemKey(item)
      if (k) keys.push(k)
    }
  }
  return keys
}

/** 扁平化所有可选项 key（不含 group/divider） */
export function flattenMenuKeys(
  items: MenuItemBase[],
  out: string[] = [],
): string[] {
  for (const item of items) {
    const t = resolveMenuItemType(item)
    if (t === 'divider') continue
    if (t === 'group') {
      if (item.children?.length) flattenMenuKeys(item.children, out)
      continue
    }
    const k = resolveMenuItemKey(item)
    if (k && !item.children?.length) out.push(k)
    if (item.children?.length) flattenMenuKeys(item.children, out)
  }
  return out
}

/** 是否有子孙项被选中（用于父级高亮，对齐 TD） */
export function menuHasSelectedDescendant(
  item: MenuItemBase,
  selectedKeys: string[],
): boolean {
  const set = new Set(selectedKeys.map(String))
  const walk = (nodes?: MenuItemBase[]): boolean => {
    if (!nodes?.length) return false
    for (const node of nodes) {
      const t = resolveMenuItemType(node)
      if (t === 'divider') continue
      if (t === 'group') {
        if (walk(node.children)) return true
        continue
      }
      const k = resolveMenuItemKey(node)
      if (k && set.has(k)) return true
      if (node.children?.length && walk(node.children)) return true
    }
    return false
  }
  return walk(item.children)
}

/**
 * TD 嵌套缩进：一级子项 44px，之后每层 +16
 * level=0 为根项（不额外缩进，走 CSS）
 */
export function resolveMenuItemPaddingLeft(level: number): number | undefined {
  if (level <= 0) return undefined
  return 44 + (level - 1) * 16
}

/** 显式设置展开态（popup hover 用）；关闭时收起子孙 */
export function setMenuOpenKey(
  current: string[],
  key: string,
  open: boolean,
  accordion: boolean,
  siblingKeys?: string[],
  descendantKeys?: string[],
): string[] {
  const set = new Set(current)
  const has = set.has(key)
  if (open === has) return current
  if (open) {
    if (accordion && siblingKeys?.length) {
      for (const k of siblingKeys) set.delete(k)
    }
    set.add(key)
  } else {
    set.delete(key)
    if (descendantKeys?.length) {
      for (const k of descendantKeys) set.delete(k)
    }
  }
  return [...set]
}

export function findMenuItemPath(
  items: MenuItemBase[],
  targetKey: string,
  path: string[] = [],
): string[] | null {
  for (const item of items) {
    const t = resolveMenuItemType(item)
    if (t === 'divider') continue
    if (t === 'group') {
      if (item.children?.length) {
        const found = findMenuItemPath(item.children, targetKey, path)
        if (found) return found
      }
      continue
    }
    const k = resolveMenuItemKey(item)
    const nextPath = k ? [...path, k] : path
    if (k === targetKey) return nextPath
    if (item.children?.length) {
      const found = findMenuItemPath(item.children, targetKey, nextPath)
      if (found) return found
    }
  }
  return null
}

export function menuClassName(
  props?: Partial<MenuBaseProps> & {
    modeResolved?: MenuMode
    themeResolved?: MenuTheme
    collapsedResolved?: boolean
    expandTypeResolved?: MenuExpandType
    popupResolved?: boolean
  },
  extra?: string,
): string {
  const mode = props?.modeResolved ?? resolveMenuMode(props ?? {})
  const theme = props?.themeResolved ?? resolveMenuTheme(props ?? {})
  const collapsed =
    props?.collapsedResolved ?? resolveMenuCollapsed(props ?? {})
  const expandType =
    props?.expandTypeResolved ?? resolveMenuExpandType(props ?? {})
  const popup =
    props?.popupResolved ??
    resolveMenuPopup(mode, collapsed, expandType)
  return cx(
    'yp-menu',
    mode === 'horizontal' ? 'yp-menu--head' : 'yp-menu--side',
    `yp-menu--${mode}`,
    `yp-menu--${theme}`,
    collapsed && 'yp-menu--collapsed',
    popup ? 'yp-menu--expand-popup' : 'yp-menu--expand-normal',
    props?.className || props?.customClass,
    extra,
  )
}

export function menuItemClassName(
  selected?: boolean,
  disabled?: boolean,
  submenu?: boolean,
  danger?: boolean,
  open?: boolean,
): string {
  return cx(
    'yp-menu__item',
    selected && 'yp-menu__item--selected',
    disabled && 'yp-menu__item--disabled',
    submenu && 'yp-menu__item--submenu',
    danger && 'yp-menu__item--danger',
    open && 'yp-menu__item--open',
  )
}

export function menuGroupClassName(extra?: string): string {
  return cx('yp-menu__group', extra)
}

export function menuDividerClassName(extra?: string): string {
  return cx('yp-menu__divider', extra)
}

/** 子菜单高度过渡（对齐 EP CollapseTransition）；收起用 v-if 销毁，避免嵌套残留空行 */
export function menuCollapseBeforeEnter(el: Element): void {
  const node = el as HTMLElement
  node.style.overflow = 'hidden'
  node.style.height = '0'
  node.style.opacity = '1'
}

export function menuCollapseEnter(el: Element): void {
  const node = el as HTMLElement
  void node.offsetHeight
  const h = node.scrollHeight
  node.style.height = h ? `${h}px` : ''
}

export function menuCollapseAfterEnter(el: Element): void {
  const node = el as HTMLElement
  node.style.height = ''
  node.style.overflow = ''
  node.style.opacity = ''
}

export function menuCollapseBeforeLeave(el: Element): void {
  const node = el as HTMLElement
  node.style.overflow = 'hidden'
  node.style.height = `${node.scrollHeight}px`
}

export function menuCollapseLeave(el: Element): void {
  const node = el as HTMLElement
  void node.offsetHeight
  node.style.height = '0'
}

export function menuCollapseAfterLeave(el: Element): void {
  const node = el as HTMLElement
  node.style.height = ''
  node.style.overflow = ''
  node.style.opacity = ''
}
