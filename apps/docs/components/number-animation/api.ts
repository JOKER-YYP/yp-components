import type { ApiRow } from "../button/api";

export const numberAnimationPropRows: ApiRow[] = [
  {
    name: "from / start / valueFrom",
    type: "number",
    defaultValue: "0",
    description: "起始值",
    version: "0.1.0",
  },
  {
    name: "to / end / value",
    type: "number",
    defaultValue: "0",
    description: "目标值",
    version: "0.1.0",
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "2000",
    description: "动画时长，毫秒",
    version: "0.1.0",
  },
  {
    name: "precision / decimalPlaces / decimals",
    type: "number",
    defaultValue: "0",
    description: "小数位数",
    version: "0.1.0",
  },
  {
    name: "showSeparator",
    type: "boolean",
    defaultValue: "false",
    description: "是否显示千分位",
    version: "0.1.0",
  },
  {
    name: "separator / groupSeparator",
    type: "string",
    defaultValue: `','`,
    description: "千分位字符；传入即开启分隔",
    version: "0.1.0",
  },
  {
    name: "decimal / decimalSeparator",
    type: "string",
    defaultValue: `'.'`,
    description: "小数点字符",
    version: "0.1.0",
  },
  {
    name: "locale",
    type: "string",
    defaultValue: "—",
    description: "本地化，影响 Intl 分隔",
    version: "0.1.0",
  },
  {
    name: "active / animationStart",
    type: "boolean",
    defaultValue: "true",
    description: "是否自动播放",
    version: "0.1.0",
  },
  {
    name: "animation",
    type: "{ valueFrom?, duration? }",
    defaultValue: "—",
    description: "Statistic.animation 对象写法",
    version: "0.1.0",
  },
  {
    name: "prefix / suffix",
    type: "string",
    defaultValue: `''`,
    description: "前后缀文案（CountUp）",
    version: "0.1.0",
  },
  {
    name: "useEasing",
    type: "boolean",
    defaultValue: "true",
    description: "是否缓动；false 为线性（CountUp）",
    version: "0.1.0",
  },
];

export const numberAnimationEventRows: ApiRow[] = [
  {
    name: "finish",
    type: "() => void",
    defaultValue: "—",
    description: "动画结束",
    version: "0.1.0",
  },
  {
    name: "start",
    type: "() => void",
    defaultValue: "—",
    description: "动画开始（CountUp onStart）",
    version: "0.1.0",
  },
];

export const numberAnimationExposeRows: ApiRow[] = [
  {
    name: "play / start",
    type: "() => void",
    defaultValue: "—",
    description: "手动播放",
    version: "0.1.0",
  },
];
