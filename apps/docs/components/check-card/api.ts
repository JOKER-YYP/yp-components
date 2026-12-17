import type { ApiRow } from '../button/api'

export const checkCardPropRows: ApiRow[] = [
  { name: 'value', type: 'string | number | boolean', defaultValue: '—', description: '选项值（Group 内）', version: '0.1.0' },
  { name: 'title', type: 'string', defaultValue: '—', description: '标题', version: '0.1.0' },
  { name: 'description', type: 'string', defaultValue: '—', description: '描述', version: '0.1.0' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用', version: '0.1.0' },
  { name: 'checked', type: 'boolean', defaultValue: '—', description: '单独使用时的选中', version: '0.1.0' },
]

export const checkCardGroupPropRows: ApiRow[] = [
  { name: 'value', type: 'Value | Value[] | null', defaultValue: '—', description: '选中值，可 v-model', version: '0.1.0' },
  { name: 'multiple', type: 'boolean', defaultValue: 'false', description: '多选', version: '0.1.0' },
  { name: 'gap', type: 'number | string', defaultValue: '12', description: '卡片间距', version: '0.1.0' },
  { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '整组禁用', version: '0.1.0' },
]
