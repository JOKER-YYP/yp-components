import type { ApiRow } from '../button/api'

export const contextMenuPropRows: ApiRow[] = [
  { name: 'items / options', type: 'ContextMenuItem[]', defaultValue: '[]', description: '菜单项', version: '0.1.0' },
  { name: 'open / visible', type: 'boolean', defaultValue: '—', description: '受控显示', version: '0.1.0' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用右键', version: '0.1.0' },
  { name: 'hideOnClick', type: 'boolean', defaultValue: 'true', description: '点击项后关闭', version: '0.1.0' },
]

export const contextMenuEventRows: ApiRow[] = [
  { name: 'select', type: '(key, option) => void', defaultValue: '—', description: '选中菜单项', version: '0.1.0' },
  { name: 'open', type: '({ x, y }) => void', defaultValue: '—', description: '打开时', version: '0.1.0' },
  { name: 'close', type: '() => void', defaultValue: '—', description: '关闭时', version: '0.1.0' },
]
