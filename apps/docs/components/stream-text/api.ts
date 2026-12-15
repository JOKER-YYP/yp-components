export const streamTextPropRows = [
  { prop: 'content / text', type: 'string', default: "''", desc: '完整文本' },
  { prop: 'speed / interval', type: 'number', default: '35', desc: '步进间隔（毫秒）' },
  { prop: 'chunk / chunkSize', type: 'number', default: '1', desc: '每步追加字符数' },
  { prop: 'cursor', type: 'boolean | string', default: 'true', desc: '打字光标；false 关闭' },
  { prop: 'active', type: 'boolean', default: 'true', desc: '内容就绪后自动播放' },
  { prop: 'instant', type: 'boolean', default: 'false', desc: '为 true 时立即展示全文' },
  { prop: 'playing', type: 'boolean', default: 'true', desc: 'false 时暂停步进' },
  { prop: 'block', type: 'boolean', default: 'false', desc: '块级 + 保留换行' },
]

export const streamTextEventRows = [
  { event: 'start', payload: '—', desc: '开始吐字' },
  { event: 'typing', payload: 'index: number', desc: '已展示字符数变化' },
  { event: 'finish', payload: '—', desc: '全文展示完成' },
]

export const streamTextExposeRows = [
  { prop: 'start', type: '() => void', desc: '从当前进度继续' },
  { prop: 'pause', type: '() => void', desc: '暂停' },
  { prop: 'resume', type: '() => void', desc: '继续' },
  { prop: 'skip', type: '() => void', desc: '立即展示全文' },
  { prop: 'restart', type: '() => void', desc: '从头播放' },
]