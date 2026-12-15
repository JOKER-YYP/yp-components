import type { ApiRow } from "../button/api";

export const dividerPropRows: ApiRow[] = [
  {
    name: "direction",
    type: `'horizontal' | 'vertical'`,
    defaultValue: `'horizontal'`,
    description: "分割线方向（Element direction）",
    version: "0.1.0",
  },
  {
    name: "type / layout / orientation",
    type: `'horizontal' | 'vertical'`,
    defaultValue: `'horizontal'`,
    description:
      "方向别名： type/orientation、TDesign layout；与 direction 同时存在时 direction 优先",
    version: "0.1.0",
  },
  {
    name: "vertical",
    type: "boolean",
    defaultValue: "false",
    description: "垂直分割线语法糖",
    version: "0.1.0",
  },
  {
    name: "contentPosition",
    type: `'left' | 'center' | 'right' | 'start' | 'end'`,
    defaultValue: `'center'`,
    description:
      "水平分割线文案位置（Element content-position）；start/end 同 left/right",
    version: "0.1.0",
  },
  {
    name: "titlePlacement / align",
    type: `'left' | 'center' | 'right' | 'start' | 'end'`,
    defaultValue: `'center'`,
    description: "文案位置别名： title-placement、 titlePlacement",
    version: "0.1.0",
  },
  {
    name: "dashed",
    type: "boolean",
    defaultValue: "false",
    description: "是否虚线",
    version: "0.1.0",
  },
  {
    name: "borderStyle",
    type: `'solid' | 'dashed' | 'dotted' | 'double'`,
    defaultValue: `'solid'`,
    description: "线型（Element border-style）",
    version: "0.1.0",
  },
  {
    name: "variant",
    type: `'solid' | 'dashed' | 'dotted' | 'double'`,
    defaultValue: `'solid'`,
    description:
      "线型别名；与 borderStyle / dashed 同时存在时 borderStyle > variant > dashed",
    version: "0.1.0",
  },
  {
    name: "plain",
    type: "boolean",
    defaultValue: "false",
    description: "文案使用正文弱样式",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'small' | 'medium' | 'large' | number | string`,
    defaultValue: "undefined",
    description: "分割线外边距；水平控制上下，垂直控制左右",
    version: "0.1.0",
  },
  {
    name: "orientationMargin",
    type: "number | string",
    defaultValue: "undefined",
    description: "文案相对端点距离；仅 left/right（或 start/end）生效",
    version: "0.1.0",
  },
  {
    name: "content",
    type: "string",
    defaultValue: "undefined",
    description: "文案字符串；有默认插槽时插槽优先",
    version: "0.1.0",
  },
];

export const dividerSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "分割线中间的文案 / 图标等内容",
    version: "0.1.0",
  },
];
