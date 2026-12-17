import type { ApiRow } from '../button/api'

export const markdownPropRows: ApiRow[] = [
  { name: 'content', type: 'string', defaultValue: '—', description: 'Markdown 源文', version: '0.1.0' },
  { name: 'source', type: 'string', defaultValue: '—', description: 'content 别名', version: '0.1.0' },
]
