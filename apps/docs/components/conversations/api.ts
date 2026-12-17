import type { ApiRow } from '../button/api'

export const conversationsPropRows: ApiRow[] = [
  { name: 'items', type: 'ConversationItemBase[]', defaultValue: '[]', description: '会话列表（可用 group / pinned）', version: '0.1.0' },
  { name: 'activeKey', type: 'string | number | null', defaultValue: '—', description: '当前会话，可 v-model', version: '0.1.0' },
  { name: 'creatable', type: 'boolean', defaultValue: 'true', description: '显示新建按钮', version: '0.1.0' },
  { name: 'createText', type: 'string', defaultValue: "'开启新对话'", description: '新建文案', version: '0.1.0' },
  {
    name: 'menuOptions',
    type: 'ConversationMenuOption[] | ((item) => ConversationMenuOption[])',
    defaultValue: '默认五项',
    description: '更多菜单；传 [] 隐藏；可用 createConversationMenuOptions 组装内置/自定义项',
    version: '0.1.0',
  },
]

export const conversationsMenuOptionRows: ApiRow[] = [
  { name: 'key', type: 'string', defaultValue: '—', description: '动作标识；内置：rename / pin / share / multiSelect / delete', version: '0.1.0' },
  { name: 'label', type: 'string', defaultValue: '—', description: '菜单文案', version: '0.1.0' },
  {
    name: 'icon',
    type: "内置名 | SVG 字符串 | false",
    defaultValue: '按 key 匹配',
    description: '图标：内置名、自定义 SVG，或 false 隐藏',
    version: '0.1.0',
  },
  { name: 'danger', type: 'boolean', defaultValue: 'false', description: '危险样式（如删除）', version: '0.1.0' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用该项', version: '0.1.0' },
]

export const conversationsEventRows: ApiRow[] = [
  { name: 'change', type: '(key, item) => void', defaultValue: '—', description: '选中变化', version: '0.1.0' },
  { name: 'create', type: '() => void', defaultValue: '—', description: '点击新建', version: '0.1.0' },
  { name: 'rename', type: '(item) => void', defaultValue: '—', description: '内置 rename', version: '0.1.0' },
  { name: 'pin', type: '(item) => void', defaultValue: '—', description: '内置 pin', version: '0.1.0' },
  { name: 'share', type: '(item) => void', defaultValue: '—', description: '内置 share', version: '0.1.0' },
  { name: 'multiSelect', type: '(item) => void', defaultValue: '—', description: '内置 multiSelect', version: '0.1.0' },
  { name: 'remove', type: '(item) => void', defaultValue: '—', description: '内置 delete', version: '0.1.0' },
  { name: 'menu', type: '(action, item) => void', defaultValue: '—', description: '任意菜单项（含自定义 key）', version: '0.1.0' },
]

export const conversationsSlotRows: ApiRow[] = [
  { name: 'menu-item', type: '{ option, item }', defaultValue: '—', description: '自定义整行菜单内容', version: '0.1.0' },
  { name: 'menu-icon', type: '{ option, item }', defaultValue: '—', description: '自定义菜单图标（Vue 节点）', version: '0.1.0' },
]
