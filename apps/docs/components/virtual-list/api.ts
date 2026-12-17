import type { ApiRow } from '../button/api'

export const virtualListPropRows: ApiRow[] = [
  { name: 'items', type: 'unknown[]', defaultValue: '[]', description: '数据源', version: '0.1.0' },
  { name: 'itemHeight', type: 'number', defaultValue: '48', description: '定高行高 px', version: '0.1.0' },
  { name: 'overscan', type: 'number', defaultValue: '4', description: '上下额外渲染条数', version: '0.1.0' },
  { name: 'height', type: 'number | string', defaultValue: '—', description: '容器高度', version: '0.1.0' },
  { name: 'itemKey', type: 'string | fn', defaultValue: 'index', description: '行 key', version: '0.1.0' },
]
