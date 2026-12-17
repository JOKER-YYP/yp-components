import type { ApiRow } from '../button/api'

export const infiniteScrollPropRows: ApiRow[] = [
  { name: 'hasMore', type: 'boolean', defaultValue: 'true', description: '是否还有更多', version: '0.1.0' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: '加载中', version: '0.1.0' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用检测', version: '0.1.0' },
  { name: 'threshold', type: 'number', defaultValue: '80', description: '距底部触发距离 px', version: '0.1.0' },
  { name: 'target', type: 'string | HTMLElement', defaultValue: '自身', description: '滚动容器', version: '0.1.0' },
]

export const infiniteScrollEventRows: ApiRow[] = [
  { name: 'load', type: '() => void', defaultValue: '—', description: '触底加载', version: '0.1.0' },
]
