import type { ApiRow } from '../button/api'

export const bubblePropRows: ApiRow[] = [
  { name: 'placement', type: "'start' | 'end'", defaultValue: '按 role', description: '左右方向', version: '0.1.0' },
  { name: 'role', type: 'string', defaultValue: '—', description: 'user/ai 等，影响默认方向与样式', version: '0.1.0' },
  { name: 'content', type: 'string', defaultValue: '—', description: '文本内容', version: '0.1.0' },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: '加载点动画', version: '0.1.0' },
  { name: 'typing', type: 'boolean', defaultValue: 'false', description: '打字光标', version: '0.1.0' },
  { name: 'variant', type: 'string', defaultValue: "'filled'", description: 'filled/outlined/shadow/borderless', version: '0.1.0' },
  { name: 'shape', type: 'string', defaultValue: "'default'", description: 'default/round/corner', version: '0.1.0' },
]

export const bubbleListPropRows: ApiRow[] = [
  { name: 'items', type: 'BubbleItemBase[]', defaultValue: '[]', description: '消息列表', version: '0.1.0' },
  { name: 'autoScroll', type: 'boolean', defaultValue: 'true', description: '内容变化滚到底', version: '0.1.0' },
]
