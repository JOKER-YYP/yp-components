import type { ApiRow } from '../button/api'

export const jsonViewerPropRows: ApiRow[] = [
  { name: 'value / data / source', type: 'unknown | string', defaultValue: '—', description: '对象或 JSON 字符串', version: '0.1.0' },
  { name: 'defaultExpandDepth', type: 'number', defaultValue: '2', description: '默认展开层数', version: '0.1.0' },
  { name: 'defaultExpandAll', type: 'boolean', defaultValue: 'false', description: '全部展开', version: '0.1.0' },
]
