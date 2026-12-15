import type { ApiRow } from "../button/api";

export const statisticPropRows: ApiRow[] = [
  {
    name: "title / label",
    type: "string | slot",
    defaultValue: "—",
    description: "标题；#title / #label",
    version: "0.1.0",
  },
  {
    name: "value",
    type: "string | number",
    defaultValue: "—",
    description: "数值",
    version: "0.1.0",
  },
  {
    name: "precision / decimalPlaces",
    type: "number",
    defaultValue: "—",
    description: "小数位",
    version: "0.1.0",
  },
  {
    name: "groupSeparator / separator",
    type: "string",
    defaultValue: "','",
    description: "千分位；传空串关闭",
    version: "0.2.0",
  },
  {
    name: "decimalSeparator",
    type: "string",
    defaultValue: "'.'",
    description: "小数点",
    version: "0.2.0",
  },
  {
    name: "formatter / format",
    type: "(value) => string | number",
    defaultValue: "—",
    description: "自定义格式化",
    version: "0.2.0",
  },
  {
    name: "prefix / suffix",
    type: "string | slot",
    defaultValue: "—",
    description: "前后缀；优先级高于 trend",
    version: "0.1.0",
  },
  {
    name: "unit",
    type: "string | slot",
    defaultValue: "—",
    description: "单位",
    version: "0.2.0",
  },
  {
    name: "trend",
    type: "'increase' | 'decrease'",
    defaultValue: "—",
    description: "趋势箭头",
    version: "0.2.0",
  },
  {
    name: "trendPlacement",
    type: "'left' | 'right'",
    defaultValue: "left",
    description: "趋势位置",
    version: "0.2.0",
  },
  {
    name: "color",
    type: "black | blue | red | orange | green | CSSColor",
    defaultValue: "—",
    description: "主题色或任意 CSS 色",
    version: "0.2.0",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "加载态",
    version: "0.1.0",
  },
  {
    name: "valueStyle",
    type: "CSSProperties",
    defaultValue: "—",
    description: "数值区样式",
    version: "0.2.0",
  },
  {
    name: "tabularNums",
    type: "boolean",
    defaultValue: "false",
    description: "等宽数字",
    version: "0.2.0",
  },
  {
    name: "animation / animationStart",
    type: "{ duration?, valueFrom? } / boolean",
    defaultValue: "— / false",
    description: "数值滚动动画",
    version: "0.2.0",
  },
  {
    name: "extra",
    type: "string | slot",
    defaultValue: "—",
    description: "底部额外内容",
    version: "0.2.0",
  },
];

export const statisticSlotRows: ApiRow[] = [
  {
    name: "title / label",
    type: "slot",
    defaultValue: "—",
    description: "标题",
    version: "0.2.0",
  },
  {
    name: "prefix / suffix / unit",
    type: "slot",
    defaultValue: "—",
    description: "前后缀与单位",
    version: "0.2.0",
  },
  {
    name: "extra",
    type: "slot",
    defaultValue: "—",
    description: "底部额外区",
    version: "0.2.0",
  },
];

export const statisticExposeRows: ApiRow[] = [
  {
    name: "displayValue",
    type: "ComputedRef<string>",
    defaultValue: "—",
    description: "当前展示文案",
    version: "0.2.0",
  },
];

export const countdownPropRows: ApiRow[] = [
  {
    name: "title / label",
    type: "string | slot",
    defaultValue: "—",
    description: "标题",
    version: "0.2.0",
  },
  {
    name: "value",
    type: "number | Date | string",
    defaultValue: "—",
    description: "目标时间戳（ms）",
    version: "0.2.0",
  },
  {
    name: "format",
    type: "string",
    defaultValue: "HH:mm:ss",
    description: "格式：DD / HH / mm / ss / SSS；`[literal]` 转义",
    version: "0.2.0",
  },
  {
    name: "prefix / suffix",
    type: "string | slot",
    defaultValue: "—",
    description: "前后缀",
    version: "0.2.0",
  },
  {
    name: "valueStyle",
    type: "CSSProperties",
    defaultValue: "—",
    description: "数值区样式",
    version: "0.2.0",
  },
];

export const countdownEventRows: ApiRow[] = [
  {
    name: "change",
    type: "(remainMs: number) => void",
    defaultValue: "—",
    description: "剩余毫秒变化",
    version: "0.2.0",
  },
  {
    name: "finish",
    type: "() => void",
    defaultValue: "—",
    description: "倒计时结束",
    version: "0.2.0",
  },
];
