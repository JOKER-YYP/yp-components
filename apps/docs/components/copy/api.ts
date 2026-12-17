import type { ApiRow } from '../button/api'

export const copyPropRows: ApiRow[] = [
  { name: 'text', type: 'string', defaultValue: '—', description: '复制内容', version: '0.1.0' },
  { name: 'label', type: 'string', defaultValue: "'复制'", description: '按钮文案', version: '0.1.0' },
  { name: 'copiedLabel', type: 'string', defaultValue: "'已复制'", description: '成功文案', version: '0.1.0' },
  { name: 'timeout', type: 'number', defaultValue: '2000', description: '状态重置毫秒', version: '0.1.0' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用', version: '0.1.0' },
]

export const copyEventRows: ApiRow[] = [
  { name: 'success', type: '(text) => void', defaultValue: '—', description: '复制成功', version: '0.1.0' },
  { name: 'error', type: '(error) => void', defaultValue: '—', description: '复制失败', version: '0.1.0' },
]
