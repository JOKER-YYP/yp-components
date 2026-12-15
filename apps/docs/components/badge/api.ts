import type { ApiRow } from "../button/api";

export const badgePropRows: ApiRow[] = [
  {
    name: "count / value",
    type: "number | string",
    defaultValue: "—",
    description: "徽标内容；value 为 别名",
    version: "0.1.0",
  },
  {
    name: "max / overflowCount / maxCount",
    type: "number",
    defaultValue: "99",
    description: "封顶数字；三个别名互通",
    version: "0.1.0",
  },
  {
    name: "dot / isDot",
    type: "boolean",
    defaultValue: "false",
    description: "红点；isDot 为 别名",
    version: "0.1.0",
  },
  {
    name: "showZero",
    type: "boolean",
    defaultValue: "false",
    description: "为 0 时是否展示（默认 false；为 true）",
    version: "0.1.0",
  },
  {
    name: "show / hidden",
    type: "boolean",
    defaultValue: "true / false",
    description: "受控显示；hidden≡show=false",
    version: "0.1.0",
  },
  {
    name: "type",
    type: `'primary' | 'success' | 'warning' | 'info' | 'danger' | 'error'`,
    defaultValue: "—",
    description: "徽标类型色；error≡danger",
    version: "0.1.0",
  },
  {
    name: "color",
    type: "string",
    defaultValue: "—",
    description: "自定义徽标颜色",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'small' | 'medium'`,
    defaultValue: `'medium'`,
    description: "徽标尺寸",
    version: "0.1.0",
  },
  {
    name: "shape",
    type: `'circle' | 'round'`,
    defaultValue: `'circle'`,
    description: "形状",
    version: "0.1.0",
  },
  {
    name: "offset",
    type: "[number|string, number|string]",
    defaultValue: "—",
    description: "位置偏移 [x, y]",
    version: "0.1.0",
  },
  {
    name: "processing",
    type: "boolean",
    defaultValue: "false",
    description: "处理中动画",
    version: "0.1.0",
  },
  {
    name: "status",
    type: `'default' | 'processing' | 'success' | 'warning' | 'error'`,
    defaultValue: "—",
    description: "独立状态点模式",
    version: "0.1.0",
  },
  {
    name: "text",
    type: "string",
    defaultValue: "—",
    description: "状态点旁文字",
    version: "0.1.0",
  },
  {
    name: "content",
    type: "string",
    defaultValue: "—",
    description: "被包裹内容；也可用默认插槽",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "string | false | null",
    defaultValue: "—",
    description: "徽标 hover title",
    version: "0.1.0",
  },
];

export const badgeRibbonPropRows: ApiRow[] = [
  {
    name: "text",
    type: "string",
    defaultValue: "—",
    description: "缎带文案",
    version: "0.1.0",
  },
  {
    name: "color",
    type: "string",
    defaultValue: "—",
    description: "缎带颜色",
    version: "0.1.0",
  },
  {
    name: "placement",
    type: `'start' | 'end'`,
    defaultValue: `'end'`,
    description: "位置",
    version: "0.1.0",
  },
];

export const badgeSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "被徽标包裹的内容",
    version: "0.1.0",
  },
  {
    name: "count",
    type: "slot",
    defaultValue: "—",
    description: "自定义徽标内容",
    version: "0.1.0",
  },
];
