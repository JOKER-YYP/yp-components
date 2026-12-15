export interface ApiRow {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
  version: string;
}

export const flexPropRows: ApiRow[] = [
  {
    name: "vertical",
    type: "boolean",
    defaultValue: "false",
    description: "主轴是否垂直；使用 flex-direction: column",
    version: "0.1.0",
  },
  {
    name: "orientation",
    type: `'horizontal' | 'vertical'`,
    defaultValue: `'horizontal'`,
    description: "orientation；vertical 时等价 vertical=true",
    version: "0.1.0",
  },
  {
    name: "wrap",
    type: `boolean | 'wrap' | 'nowrap' | 'wrap-reverse'`,
    defaultValue: "false / nowrap",
    description: "是否换行（默认 nowrap；默认 true，可显式打开）",
    version: "0.1.0",
  },
  {
    name: "justify",
    type: `'start' | 'end' | 'center' | 'between' | 'around' | 'evenly' | CSS justify-content`,
    defaultValue: "undefined",
    description:
      "主轴对齐；短名 between/around/evenly 映射到 space-*；亦支持 flex-start 等原值",
    version: "0.1.0",
  },
  {
    name: "align",
    type: `'start' | 'end' | 'center' | 'baseline' | 'stretch' | CSS align-items`,
    defaultValue: "水平 flex-start / 垂直 stretch",
    description: "交叉轴对齐；未设置时 默认行为",
    version: "0.1.0",
  },
  {
    name: "gap",
    type: `'small' | 'middle' | 'medium' | 'large' | number | string | [h, v]`,
    defaultValue: "undefined",
    description: "gap；数组为 [horizontal, vertical]",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'small' | 'medium' | 'large' | number | [h, v]`,
    defaultValue: "undefined",
    description: "size，等价 gap；与 gap 同时存在时 gap 优先",
    version: "0.1.0",
  },
  {
    name: "inline",
    type: "boolean",
    defaultValue: "false",
    description: "是否行内弹性布局",
    version: "0.1.0",
  },
  {
    name: "reverse",
    type: "boolean",
    defaultValue: "false",
    description: "是否反转主轴方向",
    version: "0.1.0",
  },
  {
    name: "flex",
    type: "string | number",
    defaultValue: "undefined",
    description: "flex CSS 简写，作用于容器自身",
    version: "0.1.0",
  },
  {
    name: "component / tag",
    type: "string",
    defaultValue: `'div'`,
    description: "自定义根节点标签",
    version: "0.1.0",
  },
];

export const flexSlotRows: ApiRow[] = [
  {
    name: "default / children",
    type: "slot / ReactNode",
    defaultValue: "—",
    description: "弹性布局子节点（不包裹额外层）",
    version: "0.1.0",
  },
];
