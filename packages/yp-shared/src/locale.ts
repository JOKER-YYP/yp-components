export interface YpLocale {
  locale: string
  Modal?: { okText?: string; cancelText?: string }
  Pagination?: { prev?: string; next?: string; jumpTo?: string; pageSize?: string }
  Empty?: { description?: string }
  DatePicker?: {
    placeholder?: string
    rangePlaceholder?: [string, string]
    today?: string
    now?: string
    confirm?: string
    weekdays?: string[]
    months?: string[]
  }
  TimePicker?: {
    placeholder?: string
    rangePlaceholder?: [string, string]
    now?: string
    confirm?: string
  }
}

export const zhCN: YpLocale = {
  locale: 'zh-CN',
  Modal: { okText: '确定', cancelText: '取消' },
  Pagination: { prev: '上一页', next: '下一页', jumpTo: '跳至', pageSize: '条/页' },
  Empty: { description: '暂无数据' },
  DatePicker: {
    placeholder: '选择日期',
    rangePlaceholder: ['开始日期', '结束日期'],
    today: '今天',
    now: '此刻',
    confirm: '确定',
    weekdays: ['一', '二', '三', '四', '五', '六', '日'],
    months: [
      '一月',
      '二月',
      '三月',
      '四月',
      '五月',
      '六月',
      '七月',
      '八月',
      '九月',
      '十月',
      '十一月',
      '十二月',
    ],
  },
  TimePicker: {
    placeholder: '选择时间',
    rangePlaceholder: ['开始时间', '结束时间'],
    now: '此刻',
    confirm: '确定',
  },
}

export const enUS: YpLocale = {
  locale: 'en-US',
  Modal: { okText: 'OK', cancelText: 'Cancel' },
  Pagination: { prev: 'Previous', next: 'Next', jumpTo: 'Go to', pageSize: '/ page' },
  Empty: { description: 'No data' },
  DatePicker: {
    placeholder: 'Select date',
    rangePlaceholder: ['Start date', 'End date'],
    today: 'Today',
    now: 'Now',
    confirm: 'OK',
    weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
  TimePicker: {
    placeholder: 'Select time',
    rangePlaceholder: ['Start time', 'End time'],
    now: 'Now',
    confirm: 'OK',
  },
}

export type LocaleInput = string | YpLocale | undefined

const localeByCode: Record<string, YpLocale> = {
  'zh-CN': zhCN,
  'en-US': enUS,
}

export function resolveLocale(input?: LocaleInput): YpLocale {
  if (!input) return zhCN
  if (typeof input === 'string') return localeByCode[input] ?? { locale: input }
  return { ...zhCN, ...input, locale: input.locale ?? zhCN.locale }
}

export function mergeLocale(base: YpLocale, patch?: Partial<YpLocale>): YpLocale {
  if (!patch) return base
  return {
    locale: patch.locale ?? base.locale,
    Modal: { ...base.Modal, ...patch.Modal },
    Pagination: { ...base.Pagination, ...patch.Pagination },
    Empty: { ...base.Empty, ...patch.Empty },
    DatePicker: { ...base.DatePicker, ...patch.DatePicker },
    TimePicker: { ...base.TimePicker, ...patch.TimePicker },
  }
}