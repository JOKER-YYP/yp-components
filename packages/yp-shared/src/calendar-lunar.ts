/**
 * 公历 ↔ 农历、中国节假日 / 二十四节气计算（离线，无第三方依赖）
 * 覆盖公历约 1900-2100；节假日含固定公历日、农历节日及二十四节气。
 */

const LUNAR_INFO = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052b0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x05ac0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04afb, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
  0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,
  0x0d520,
]

const GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
const ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
const ANIMALS = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪']
const CN_MONTH = [
  '正',
  '二',
  '三',
  '四',
  '五',
  '六',
  '七',
  '八',
  '九',
  '十',
  '冬',
  '腊',
]
const CN_DAY = [
  '',
  '初一',
  '初二',
  '初三',
  '初四',
  '初五',
  '初六',
  '初七',
  '初八',
  '初九',
  '初十',
  '十一',
  '十二',
  '十三',
  '十四',
  '十五',
  '十六',
  '十七',
  '十八',
  '十九',
  '二十',
  '廿一',
  '廿二',
  '廿三',
  '廿四',
  '廿五',
  '廿六',
  '廿七',
  '廿八',
  '廿九',
  '三十',
]

/** 公历节日：MM-DD → 名称（法定/常见） */
const SOLAR_HOLIDAYS: Record<string, string> = {
  '01-01': '元旦',
  '02-14': '情人节',
  '03-08': '妇女节',
  '03-12': '植树节',
  '04-01': '愚人节',
  '05-01': '劳动节',
  '05-04': '青年节',
  '06-01': '儿童节',
  '07-01': '建党节',
  '08-01': '建军节',
  '09-10': '教师节',
  '10-01': '国庆节',
  '12-24': '平安夜',
  '12-25': '圣诞节',
}

/** 农历节日：M-D → 名称（月从 1 起，不含闰月标记） */
const LUNAR_HOLIDAYS: Record<string, string> = {
  '1-1': '春节',
  '1-15': '元宵节',
  '2-2': '龙抬头',
  '5-5': '端午节',
  '7-7': '七夕',
  '7-15': '中元节',
  '8-15': '中秋节',
  '9-9': '重阳节',
  '12-8': '腊八',
  '12-23': '小年',
}

/** 二十四节气（从小寒起，每年两节/月） */
export const SOLAR_TERMS = [
  '小寒',
  '大寒',
  '立春',
  '雨水',
  '惊蛰',
  '春分',
  '清明',
  '谷雨',
  '立夏',
  '小满',
  '芒种',
  '夏至',
  '小暑',
  '大暑',
  '立秋',
  '处暑',
  '白露',
  '秋分',
  '寒露',
  '霜降',
  '立冬',
  '小雪',
  '大雪',
  '冬至',
] as const

/**
 * 相对 1900-01-06 02:05 UTC 的分钟偏移（经典农历算法表）
 * 用于估算各节气公历日，精度对日历标注足够
 */
const TERM_INFO = [
  0, 21208, 42467, 63836, 85337, 107014, 128867, 150921, 173149, 195551, 218072,
  240693, 263343, 285989, 308563, 331033, 353350, 375494, 397447, 419210, 440795,
  462224, 483532, 504758,
]

export interface LunarDateInfo {
  /** 农历年（春节起算） */
  year: number
  /** 农历月 1-12 */
  month: number
  /** 农历日 1-30 */
  day: number
  /** 是否闰月 */
  isLeap: boolean
  /** 如「正月」「腊月」 */
  monthName: string
  /** 如「初一」「十五」 */
  dayName: string
  /** 日历格展示：初一显示月份名，其余显示日名 */
  text: string
  /** 生肖 */
  animal: string
  /** 干支年 */
  gzYear: string
}

export interface HolidayInfo {
  name: string
  /** solar | lunar | term */
  type: 'solar' | 'lunar' | 'term'
}

export interface CalendarDayExtra {
  lunar: LunarDateInfo | null
  /** 节日或节气（无则 null） */
  holiday: HolidayInfo | null
  /** 格子副文案：节日/节气优先，否则农历 */
  caption: string
}

function lunarYearDays(y: number): number {
  let sum = 348
  const info = LUNAR_INFO[y - 1900]
  for (let i = 0x8000; i > 0x8; i >>= 1) {
    sum += info & i ? 1 : 0
  }
  return sum + leapDays(y)
}

function leapMonth(y: number): number {
  return LUNAR_INFO[y - 1900] & 0xf
}

function leapDays(y: number): number {
  if (leapMonth(y)) {
    return LUNAR_INFO[y - 1900] & 0x10000 ? 30 : 29
  }
  return 0
}

function monthDays(y: number, m: number): number {
  return LUNAR_INFO[y - 1900] & (0x10000 >> m) ? 30 : 29
}

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

/**
 * 某年第 n 个节气的公历日（1–31）
 * @param termIndex 0=小寒 … 23=冬至
 */
export function getSolarTermDay(year: number, termIndex: number): number {
  const i = ((termIndex % 24) + 24) % 24
  const offDate = new Date(
    31556925974.7 * (year - 1900) +
      TERM_INFO[i] * 60000 +
      Date.UTC(1900, 0, 6, 2, 5),
  )
  return offDate.getUTCDate()
}

/** 某年第 n 个节气的公历 Date（本地 0 时） */
export function getSolarTermDate(year: number, termIndex: number): Date {
  const i = ((termIndex % 24) + 24) % 24
  const month = Math.floor(i / 2) // 0–11
  return new Date(year, month, getSolarTermDay(year, i))
}

/** 清明（节气索引 6） */
export function getQingmingDate(year: number): Date {
  return getSolarTermDate(year, 6)
}

/**
 * 若当天是二十四节气之一则返回名称，否则 null
 */
export function getSolarTerm(date: Date): string | null {
  const y = date.getFullYear()
  if (y < 1900 || y > 2100) return null
  const m = date.getMonth()
  const d = date.getDate()
  const i1 = m * 2
  const i2 = m * 2 + 1
  if (d === getSolarTermDay(y, i1)) return SOLAR_TERMS[i1]
  if (d === getSolarTermDay(y, i2)) return SOLAR_TERMS[i2]
  return null
}

/**
 * 公历转农历
 * @returns null 表示超出支持范围
 */
export function solarToLunar(date: Date): LunarDateInfo | null {
  const y = date.getFullYear()
  const m = date.getMonth() + 1
  const d = date.getDate()
  if (y < 1900 || y > 2100) return null

  // 与 1900-01-31（春节）的偏移天数
  const base = new Date(1900, 0, 31)
  const offset = Math.floor(
    (Date.UTC(y, m - 1, d) - Date.UTC(1900, 0, 31)) / 86400000,
  )
  if (offset < 0) return null

  let offsetDays = offset
  let lunarYear = 1900
  let daysInYear = 0
  for (; lunarYear < 2101 && offsetDays > 0; lunarYear++) {
    daysInYear = lunarYearDays(lunarYear)
    offsetDays -= daysInYear
  }
  if (offsetDays < 0) {
    offsetDays += daysInYear
    lunarYear--
  }

  const leap = leapMonth(lunarYear)
  let isLeap = false
  let lunarMonth = 1
  let daysInMonth = 0
  for (; lunarMonth < 13 && offsetDays > 0; lunarMonth++) {
    if (leap > 0 && lunarMonth === leap + 1 && !isLeap) {
      lunarMonth--
      isLeap = true
      daysInMonth = leapDays(lunarYear)
    } else {
      daysInMonth = monthDays(lunarYear, lunarMonth)
    }
    if (isLeap && lunarMonth === leap + 1) isLeap = false
    offsetDays -= daysInMonth
  }
  if (offsetDays === 0 && leap > 0 && lunarMonth === leap + 1) {
    if (isLeap) {
      isLeap = false
    } else {
      isLeap = true
      lunarMonth--
    }
  }
  if (offsetDays < 0) {
    offsetDays += daysInMonth
    lunarMonth--
  }

  const lunarDay = offsetDays + 1
  const monthName = `${isLeap ? '闰' : ''}${CN_MONTH[lunarMonth - 1]}月`
  const dayName = CN_DAY[lunarDay] ?? String(lunarDay)
  const text = lunarDay === 1 ? monthName : dayName
  const animal = ANIMALS[(lunarYear - 4) % 12]
  const gzYear = `${GAN[(lunarYear - 4) % 10]}${ZHI[(lunarYear - 4) % 12]}`

  // silence unused base (kept for clarity of epoch)
  void base

  return {
    year: lunarYear,
    month: lunarMonth,
    day: lunarDay,
    isLeap,
    monthName,
    dayName,
    text,
    animal,
    gzYear,
  }
}

/**
 * 解析某日节日 / 节气
 * 优先级：农历节日 > 公历节日 > 节气（清明显示为「清明节」）
 */
export function getHoliday(date: Date): HolidayInfo | null {
  const y = date.getFullYear()
  const md = `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`

  const lunar = solarToLunar(date)
  if (lunar && !lunar.isLeap) {
    // 除夕：下一天是春节
    const next = new Date(y, date.getMonth(), date.getDate() + 1)
    const nextLunar = solarToLunar(next)
    if (nextLunar && nextLunar.month === 1 && nextLunar.day === 1 && !nextLunar.isLeap) {
      return { name: '除夕', type: 'lunar' }
    }
    const key = `${lunar.month}-${lunar.day}`
    const lunarName = LUNAR_HOLIDAYS[key]
    if (lunarName) return { name: lunarName, type: 'lunar' }
  }

  const solarName = SOLAR_HOLIDAYS[md]
  if (solarName) return { name: solarName, type: 'solar' }

  const term = getSolarTerm(date)
  if (term) {
    return {
      name: term === '清明' ? '清明节' : term,
      type: 'term',
    }
  }

  return null
}

/** 一次算出农历 + 节日，供日历格子或业务侧复用 */
export function getCalendarDayExtra(date: Date): CalendarDayExtra {
  const lunar = solarToLunar(date)
  const holiday = getHoliday(date)
  const caption = holiday?.name ?? lunar?.text ?? ''
  return { lunar, holiday, caption }
}

/** 批量：便于业务侧自己做标注 */
export function getCalendarDayExtras(dates: Date[]): CalendarDayExtra[] {
  return dates.map(getCalendarDayExtra)
}
