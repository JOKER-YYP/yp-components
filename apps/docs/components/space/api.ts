import type { ApiRow } from "../button/api";

export const spacePropRows: ApiRow[] = [
  {
    name: "direction",
    type: `'horizontal' | 'vertical'`,
    defaultValue: `'horizontal'`,
    description: "排列方向",
    version: "0.1.0",
  },
  {
    name: "orientation / vertical",
    type: `'horizontal' | 'vertical' / boolean`,
    defaultValue: "— / false",
    description: "方向别名： orientation",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'small' | 'medium' | 'large' | 'default' | number | string | [h, v]`,
    defaultValue: `'medium'`,
    description:
      "间距。预设 small=8 / medium=16 / large=24；数组为 [horizontal, vertical]。文档为 [row, col]，请按需对调",
    version: "0.1.0",
  },
  {
    name: "align / alignment",
    type: `'start' | 'end' | 'center' | 'baseline' | 'stretch' | 'flex-start' | 'flex-end'`,
    defaultValue: `'center'（样式默认）`,
    description: "交叉轴对齐",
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
    name: "wrap / breakLine",
    type: "boolean",
    defaultValue: "false",
    description: "是否换行，仅水平有效",
    version: "0.1.0",
  },
  {
    name: "fill",
    type: "boolean",
    defaultValue: "false",
    description: "子项是否填充容器（Element fill）",
    version: "0.1.0",
  },
  {
    name: "fillRatio",
    type: "number",
    defaultValue: "100",
    description: "填充比例（Element fill-ratio）",
    version: "0.1.0",
  },
  {
    name: "inline",
    type: "boolean",
    defaultValue: "true",
    description: "是否行内 flex",
    version: "0.1.0",
  },
  {
    name: "reverse",
    type: "boolean",
    defaultValue: "false",
    description: "是否反向排列",
    version: "0.1.0",
  },
  {
    name: "wrapItem",
    type: "boolean",
    defaultValue: "true",
    description: "是否为每个子节点包一层容器",
    version: "0.1.0",
  },
  {
    name: "separator / spacer / split",
    type: "string",
    defaultValue: "undefined",
    description: "分隔符字符串。也可用 separator 插槽",
    version: "0.1.0",
  },
];

export const spaceSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "间距内的子元素",
    version: "0.1.0",
  },
  {
    name: "separator",
    type: "slot",
    defaultValue: "—",
    description: "自定义分隔符（优先于 separator 字符串）",
    version: "0.1.0",
  },
];

export const spaceCompactPropRows: ApiRow[] = [
  {
    name: "direction / orientation / vertical",
    type: `'horizontal' | 'vertical' / boolean`,
    defaultValue: `'horizontal'`,
    description: "紧凑排列方向",
    version: "0.1.0",
  },
  {
    name: "block",
    type: "boolean",
    defaultValue: "false",
    description: "是否占满父宽度",
    version: "0.1.0",
  },
];
