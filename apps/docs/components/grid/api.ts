import type { ApiRow } from "../button/api";

export const rowPropRows: ApiRow[] = [
  {
    name: "gutter",
    type: "number | string | object | [h, v]",
    defaultValue: "0",
    description:
      "栅格间隔。支持数字、CSS 长度、响应式对象，或 [水平, 垂直]；垂直间距用 row-gap",
    version: "0.1.0",
  },
  {
    name: "justify",
    type: `'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly'`,
    defaultValue: `'start'`,
    description: "主轴对齐",
    version: "0.1.0",
  },
  {
    name: "align",
    type: `'top' | 'middle' | 'bottom' | 'stretch' | 'start' | 'end' | 'center' | 'baseline'`,
    defaultValue: "undefined",
    description: "交叉轴对齐；start/center/end 分别映射 top/middle/bottom",
    version: "0.1.0",
  },
  {
    name: "wrap",
    type: "boolean",
    defaultValue: "true",
    description: "是否自动换行",
    version: "0.1.0",
  },
  {
    name: "tag",
    type: "string",
    defaultValue: `'div'`,
    description: "自定义根节点标签",
    version: "0.1.0",
  },
];

export const colPropRows: ApiRow[] = [
  {
    name: "span",
    type: "number (0-24)",
    defaultValue: "24（无 flex 时）",
    description: "占据列数；0 隐藏；设置 flex 后不默认 24",
    version: "0.1.0",
  },
  {
    name: "offset",
    type: "number",
    defaultValue: "0",
    description: "左侧间隔列数",
    version: "0.1.0",
  },
  {
    name: "push / pull",
    type: "number",
    defaultValue: "0",
    description: "栅格向右 / 向左移动列数",
    version: "0.1.0",
  },
  {
    name: "order",
    type: "number",
    defaultValue: "0",
    description: "flex order",
    version: "0.1.0",
  },
  {
    name: "flex",
    type: "string | number",
    defaultValue: "undefined",
    description:
      "flex 布局；数字 → `n n auto`，`auto` → `1 1 auto`，带单位字符串 → `0 0 ${flex}`",
    version: "0.1.0",
  },
  {
    name: "xs / sm / md / lg / xl / xxl",
    type: "number | { span?, offset?, push?, pull?, order?, flex? }",
    defaultValue: "undefined",
    description:
      "响应式栅格。断点：xs 默认、sm≥576、md≥768、lg≥992、xl≥1200、xxl≥1600",
    version: "0.1.0",
  },
  {
    name: "tag",
    type: "string",
    defaultValue: `'div'`,
    description: "自定义根节点标签",
    version: "0.1.0",
  },
];

export const gridSlotRows: ApiRow[] = [
  {
    name: "default / children",
    type: "slot / ReactNode",
    defaultValue: "—",
    description: "Row 内放 Col；Col 内放内容",
    version: "0.1.0",
  },
];
