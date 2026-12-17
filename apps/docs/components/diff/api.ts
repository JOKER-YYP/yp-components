import type { ApiRow } from '../button/api'

export const diffPropRows: ApiRow[] = [
  { name: 'oldValue', type: 'string', defaultValue: "''", description: '旧文本', version: '0.1.0' },
  { name: 'newValue', type: 'string', defaultValue: "''", description: '新文本', version: '0.1.0' },
  { name: 'mode', type: "'unified' | 'split'", defaultValue: "'unified'", description: '统一 / 并排', version: '0.1.0' },
]
