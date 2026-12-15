import { cx } from './common'

/**
 * Collapse 能力并集（视觉主对齐 TDesign）
 * - TD：value / expandMutex / borderless / expandIconPlacement / expandOnRowClick / defaultExpandAll / destroyOnCollapse / headerRightContent
 * - Ant：activeKey / accordion / bordered / ghost / size / expandIconPosition|Placement(start|end) / items / collapsible / destroyInactivePanel|destroyOnHidden / forceRender
 * - EP：v-model / accordion / expand-icon-position / beforeCollapse / title / name
 * - Naive：expanded-names / accordion / arrow-placement / display-directive / trigger-areas / on-item-header-click
 */

export type CollapseExpandIconPlacement =
  | 'left'
  | 'right'
  | 'start'
  | 'end'

export type CollapseIconSide = 'left' | 'right'
export type CollapseCollapsible = 'header' | 'icon' | 'disabled'
export type CollapseSize = 'large' | 'medium' | 'small' | 'middle'
export type CollapseKey = string | number
export type CollapseDisplayDirective = 'if' | 'show'
export type CollapseTriggerArea = 'main' | 'arrow' | 'extra'

export interface CollapsePanelBase {
  key?: CollapseKey
  /** EP/Naive name */
  name?: CollapseKey
  /** TD value */
  value?: CollapseKey
  /** TD header；Ant label；EP title */
  header?: string
  title?: string
  label?: string
  content?: string
  disabled?: boolean
  showArrow?: boolean
  /** 面板级展开图标；false 隐藏，优先级高于 Collapse.expandIcon */
  expandIcon?: boolean
  /** Ant extra */
  extra?: string
  /** TD headerRightContent */
  headerRightContent?: string
  forceRender?: boolean
  destroyOnCollapse?: boolean
  collapsible?: CollapseCollapsible
  /** Naive 单项覆盖 */
  displayDirective?: CollapseDisplayDirective
}

export interface CollapseBaseProps {
  accordion?: boolean
  /** TD expandMutex */
  expandMutex?: boolean
  activeKey?: CollapseKey | CollapseKey[]
  modelValue?: CollapseKey | CollapseKey[]
  /** TD value */
  value?: CollapseKey | CollapseKey[]
  /** Naive expanded-names */
  expandedNames?: CollapseKey | CollapseKey[]
  defaultActiveKey?: CollapseKey | CollapseKey[]
  defaultValue?: CollapseKey | CollapseKey[]
  defaultExpandedNames?: CollapseKey | CollapseKey[]
  /** TD defaultExpandAll */
  defaultExpandAll?: boolean
  panels?: CollapsePanelBase[]
  /** Ant items */
  items?: CollapsePanelBase[]
  bordered?: boolean
  /** TD borderless */
  borderless?: boolean
  ghost?: boolean
  expandIcon?: boolean
  expandIconPlacement?: CollapseExpandIconPlacement
  expandIconPosition?: CollapseExpandIconPlacement
  /** Naive arrow-placement */
  arrowPlacement?: CollapseExpandIconPlacement
  /** TD：点击整行标题展开，默认 true */
  expandOnRowClick?: boolean
  /** Naive trigger-areas */
  triggerAreas?: CollapseTriggerArea[]
  collapsible?: CollapseCollapsible
  disabled?: boolean
  size?: CollapseSize
  destroyInactivePanel?: boolean
  /** Ant destroyOnHidden */
  destroyOnHidden?: boolean
  /** Naive display-directive；默认 show（对齐 TD 保留内容） */
  displayDirective?: CollapseDisplayDirective
  /** EP before-collapse；返回 false / reject 则阻止切换 */
  beforeCollapse?: (
    name: CollapseKey,
  ) => boolean | void | Promise<boolean | void>
}

export function resolveCollapsePanels(
  props: Pick<CollapseBaseProps, 'panels' | 'items'>,
): CollapsePanelBase[] {
  if (props.panels != null) return props.panels
  if (props.items != null) return props.items
  return []
}

export function resolveCollapsePanelKey(
  panel: CollapsePanelBase,
  index: number,
): string {
  const raw = panel.key ?? panel.name ?? panel.value ?? index
  return String(raw)
}

export function resolveCollapsePanelHeader(panel: CollapsePanelBase): string {
  return String(panel.header ?? panel.title ?? panel.label ?? '')
}

export function resolveCollapsePanelExtra(panel: CollapsePanelBase): string {
  return String(panel.extra ?? panel.headerRightContent ?? '')
}

export function resolveCollapseAccordion(
  props: Pick<CollapseBaseProps, 'accordion' | 'expandMutex'>,
): boolean {
  if (props.expandMutex != null) return Boolean(props.expandMutex)
  return Boolean(props.accordion)
}

export function resolveCollapseBorderless(
  props: Pick<CollapseBaseProps, 'borderless' | 'bordered' | 'ghost'>,
): boolean {
  if (props.ghost) return true
  if (props.borderless != null) return Boolean(props.borderless)
  if (props.bordered === false) return true
  return false
}

export function normalizeCollapseIconPlacement(
  placement?: CollapseExpandIconPlacement | null,
): CollapseIconSide {
  if (placement === 'right' || placement === 'end') return 'right'
  return 'left'
}

export function resolveCollapseIconPlacement(
  props: Pick<
    CollapseBaseProps,
    'expandIconPlacement' | 'expandIconPosition' | 'arrowPlacement'
  >,
): CollapseIconSide {
  return normalizeCollapseIconPlacement(
    props.expandIconPlacement ??
      props.expandIconPosition ??
      props.arrowPlacement ??
      'left',
  )
}

export function normalizeCollapseSize(
  size?: CollapseSize | null,
): 'large' | 'medium' | 'small' {
  if (size === 'small') return 'small'
  if (size === 'large') return 'large'
  return 'medium'
}

export function resolveCollapseDestroyRoot(
  props: Pick<
    CollapseBaseProps,
    'destroyInactivePanel' | 'destroyOnHidden' | 'displayDirective'
  >,
): boolean {
  if (props.destroyOnHidden) return true
  if (props.destroyInactivePanel) return true
  if (props.displayDirective === 'if') return true
  return false
}

export function resolveCollapsePanelDestroy(
  panel: Pick<CollapsePanelBase, 'destroyOnCollapse' | 'displayDirective'>,
  rootDestroy?: boolean,
): boolean {
  if (panel.destroyOnCollapse) return true
  if (panel.displayDirective === 'if') return true
  if (panel.displayDirective === 'show') return false
  return Boolean(rootDestroy)
}

export function resolveCollapseTriggerAreas(
  props: Pick<CollapseBaseProps, 'triggerAreas' | 'expandOnRowClick' | 'collapsible'>,
): CollapseTriggerArea[] {
  if (props.triggerAreas != null && props.triggerAreas.length) {
    return props.triggerAreas
  }
  if (props.collapsible === 'icon' || props.expandOnRowClick === false) {
    return ['arrow']
  }
  return ['main', 'arrow']
}

export function canCollapseToggleByArea(
  area: CollapseTriggerArea,
  areas: CollapseTriggerArea[],
  collapsible?: CollapseCollapsible,
): boolean {
  if (collapsible === 'disabled') return false
  if (collapsible === 'icon' && area !== 'arrow') return false
  return areas.includes(area)
}

export function resolveCollapseControlledValue(
  props: Pick<
    CollapseBaseProps,
    'modelValue' | 'activeKey' | 'value' | 'expandedNames'
  >,
): CollapseKey | CollapseKey[] | undefined {
  if (props.modelValue != null) return props.modelValue
  if (props.activeKey != null) return props.activeKey
  if (props.value != null) return props.value
  if (props.expandedNames != null) return props.expandedNames
  return undefined
}

export function resolveCollapseDefaultValue(
  props: Pick<
    CollapseBaseProps,
    | 'defaultActiveKey'
    | 'defaultValue'
    | 'defaultExpandedNames'
    | 'defaultExpandAll'
  >,
  panels: CollapsePanelBase[],
): CollapseKey | CollapseKey[] | undefined {
  if (props.defaultExpandAll) {
    return panels.map((p, i) => resolveCollapsePanelKey(p, i))
  }
  if (props.defaultActiveKey != null) return props.defaultActiveKey
  if (props.defaultValue != null) return props.defaultValue
  if (props.defaultExpandedNames != null) return props.defaultExpandedNames
  return undefined
}

export function normalizeCollapseActiveKeys(
  activeKey?: CollapseKey | CollapseKey[] | null,
  accordion?: boolean,
): string[] {
  if (activeKey == null) return []
  if (accordion) {
    if (Array.isArray(activeKey)) {
      return activeKey.length ? [String(activeKey[0])] : []
    }
    return [String(activeKey)]
  }
  return Array.isArray(activeKey)
    ? activeKey.map(String)
    : [String(activeKey)]
}

export function toggleCollapseKey(
  keys: string[],
  key: string,
  accordion?: boolean,
): string[] {
  if (accordion) return keys.includes(key) ? [] : [key]
  return keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]
}

export function formatCollapseEmitValue(
  keys: string[],
  accordion?: boolean,
): string | string[] {
  return accordion ? (keys[0] ?? '') : keys
}

/** TD value 始终为数组 */
export function formatCollapseArrayValue(keys: string[]): string[] {
  return keys
}

export async function runCollapseBeforeCollapse(
  beforeCollapse: CollapseBaseProps['beforeCollapse'],
  name: CollapseKey,
): Promise<boolean> {
  if (!beforeCollapse) return true
  try {
    const result = await beforeCollapse(name)
    return result !== false
  } catch {
    return false
  }
}

export function shouldShowCollapseExpandIcon(
  panel: Pick<CollapsePanelBase, 'showArrow' | 'expandIcon'>,
  rootExpandIcon?: boolean,
): boolean {
  if (panel.showArrow === false) return false
  if (panel.expandIcon != null) return panel.expandIcon !== false
  return rootExpandIcon !== false
}

export function collapseClassName(
  props?: {
    borderless?: boolean
    ghost?: boolean
    size?: CollapseSize
    iconPlacement?: CollapseIconSide
    expandIcon?: boolean
  },
  extra?: string,
): string {
  const size = normalizeCollapseSize(props?.size)
  const hideArrow = props?.expandIcon === false
  return cx(
    'yp-collapse',
    props?.borderless && 'yp-collapse--borderless',
    props?.ghost && 'yp-collapse--ghost',
    size === 'small' && 'yp-collapse--sm',
    size === 'large' && 'yp-collapse--lg',
    props?.iconPlacement === 'right' && 'yp-collapse--icon-right',
    props?.iconPlacement === 'left' && 'yp-collapse--icon-left',
    hideArrow && 'yp-collapse--no-arrow',
    extra,
  )
}

export function collapsePanelClassName(
  active?: boolean,
  disabled?: boolean,
): string {
  return cx(
    'yp-collapse__panel',
    active && 'yp-collapse__panel--active',
    disabled && 'yp-collapse__panel--disabled',
  )
}
