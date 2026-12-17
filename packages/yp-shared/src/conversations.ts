import { cx } from './common'
import type { DropdownMenuOption } from './dropdown'

/**
 * Conversations 会话列表（对齐 Ant Design X Conversations / DeepSeek 侧栏）
 */

export type ConversationKey = string | number

/** 更多菜单内置动作 */
export type ConversationMenuAction =
  | 'rename'
  | 'pin'
  | 'share'
  | 'multiSelect'
  | 'delete'

/** 内置图标名；也可直接传 SVG 字符串 */
export type ConversationMenuIcon = ConversationMenuAction | (string & {})

export interface ConversationItemBase {
  key: ConversationKey
  label?: string
  title?: string
  group?: string
  disabled?: boolean
  /** 是否置顶 */
  pinned?: boolean
  /** 时间文案或时间戳展示 */
  timestamp?: string | number
  icon?: string
}

export interface ConversationMenuOption extends DropdownMenuOption {
  key: ConversationMenuAction | string
  /**
   * 菜单图标：
   * - 内置名：rename / pin / share / multiSelect / delete
   * - SVG 字符串：`<svg>...</svg>`
   * - false：不显示图标
   * - 缺省：按 key 尝试匹配内置图标
   */
  icon?: ConversationMenuIcon | false
}

export type ConversationMenuOptionsInput =
  | ConversationMenuOption[]
  | ((item: ConversationItemBase) => ConversationMenuOption[])

export interface ConversationsBaseProps {
  items?: ConversationItemBase[]
  activeKey?: ConversationKey | null
  defaultActiveKey?: ConversationKey | null
  /** 是否显示新建按钮 @default true */
  creatable?: boolean
  createText?: string
  emptyText?: string
  /**
   * 自定义更多菜单。
   * - 不传：默认 DeepSeek 五项
   * - `[]`：隐藏更多按钮
   * - 数组 / 函数：完全自定义（可混用内置 key 与自定义 key）
   */
  menuOptions?: ConversationMenuOptionsInput
  className?: string
  customClass?: string
}

/** 内置菜单图标（16×16 outline） */
export const CONVERSATION_MENU_ICONS: Record<ConversationMenuAction, string> = {
  rename:
    '<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M10.2 2.9 13.1 5.8M2.5 13.5l1.05-3.85L11.1 1.6a1.5 1.5 0 0 1 2.12 0l1.18 1.18a1.5 1.5 0 0 1 0 2.12L6.35 12.95 2.5 13.5Z" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pin: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M6.4 9.6 3 13M8.2 2.8l5 5-1.7 1.05-.55 2.1-2.1.55L7.8 9.8 6.75 8.1 8.2 2.8Z" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  share:
    '<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M9.2 3.2H13v3.8M13 3.2 7.6 8.6M6.4 3.8H4.2A1.2 1.2 0 0 0 3 5v6.8A1.2 1.2 0 0 0 4.2 13h6.8a1.2 1.2 0 0 0 1.2-1.2V9.4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  multiSelect:
    '<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M3.2 4.4h9.6M3.2 8h9.6M3.2 11.6h6.4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>',
  delete:
    '<svg viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="M3.2 4.4h9.6M6 4.4V3.2h4v1.2M5.2 4.4l.5 8.4h4.6l.5-8.4M6.8 7v4M9.2 7v4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
}

export function getDefaultConversationMenuOptions(
  item?: ConversationItemBase | null,
): ConversationMenuOption[] {
  return [
    { key: 'rename', label: '重命名', icon: 'rename' },
    { key: 'pin', label: item?.pinned ? '取消置顶' : '置顶', icon: 'pin' },
    { key: 'share', label: '分享', icon: 'share' },
    { key: 'multiSelect', label: '多选', icon: 'multiSelect' },
    { key: 'delete', label: '删除', icon: 'delete', danger: true },
  ]
}

/**
 * 按内置 key 组装菜单，或混入自定义项。
 * @example
 * createConversationMenuOptions(['rename', 'delete'])
 * createConversationMenuOptions([
 *   'rename',
 *   { key: 'archive', label: '归档', icon: '<svg>...</svg>' },
 *   'delete',
 * ])
 */
export function createConversationMenuOptions(
  specs: Array<ConversationMenuAction | ConversationMenuOption>,
  item?: ConversationItemBase | null,
): ConversationMenuOption[] {
  const defaults = getDefaultConversationMenuOptions(item)
  const map = new Map(defaults.map((d) => [String(d.key), d]))
  return specs.map((spec) => {
    if (typeof spec === 'string') {
      return map.get(spec) ?? { key: spec, label: spec }
    }
    const base = map.get(String(spec.key))
    return {
      ...base,
      ...spec,
      icon:
        spec.icon !== undefined
          ? spec.icon
          : (base?.icon ?? (spec.key as ConversationMenuIcon)),
    }
  })
}

export function resolveConversationLabel(item: ConversationItemBase): string {
  return String(item.label ?? item.title ?? item.key ?? '')
}

export function resolveConversationsItems(
  props: Pick<ConversationsBaseProps, 'items'>,
): ConversationItemBase[] {
  return props.items ?? []
}

export function resolveConversationsCreateText(
  props: Pick<ConversationsBaseProps, 'createText'>,
): string {
  return props.createText?.trim() || '开启新对话'
}

export function resolveConversationsEmptyText(
  props: Pick<ConversationsBaseProps, 'emptyText'>,
): string {
  return props.emptyText?.trim() || '暂无会话'
}

export function resolveConversationMenuOptions(
  props: Pick<ConversationsBaseProps, 'menuOptions'>,
  item: ConversationItemBase,
): ConversationMenuOption[] {
  const raw = props.menuOptions
  if (typeof raw === 'function') return raw(item) ?? []
  if (Array.isArray(raw)) return raw
  return getDefaultConversationMenuOptions(item)
}

/** 解析菜单项最终展示的 SVG；无图标时返回 null */
export function resolveConversationMenuIconSvg(
  option: ConversationMenuOption,
): string | null {
  if (option.icon === false) return null
  const raw = option.icon != null ? option.icon : option.key
  if (raw == null || raw === '') return null
  const s = String(raw).trim()
  if (!s) return null
  if (s.includes('<svg')) return s
  return CONVERSATION_MENU_ICONS[s as ConversationMenuAction] ?? null
}

export interface ConversationGroup {
  key: string
  label: string
  items: ConversationItemBase[]
}

/** 按 item.group 分组；无 group 时归入空组（不渲染标题） */
export function groupConversationItems(
  items: ConversationItemBase[],
): ConversationGroup[] {
  const order: string[] = []
  const map = new Map<string, ConversationItemBase[]>()
  for (const item of items) {
    const label = item.group?.trim() || ''
    const key = label || '__all__'
    if (!map.has(key)) {
      map.set(key, [])
      order.push(key)
    }
    map.get(key)!.push(item)
  }
  return order.map((key) => ({
    key,
    label: key === '__all__' ? '' : key,
    items: map.get(key) || [],
  }))
}

export function conversationsClassName(
  options?: { className?: string },
  extra?: string,
): string {
  return cx('yp-conversations', options?.className, extra)
}

export function conversationItemClassName(options?: {
  active?: boolean
  disabled?: boolean
  menuOpen?: boolean
}): string {
  return cx(
    'yp-conversations__item',
    options?.active && 'yp-conversations__item--active',
    options?.disabled && 'yp-conversations__item--disabled',
    options?.menuOpen && 'yp-conversations__item--menu-open',
  )
}
