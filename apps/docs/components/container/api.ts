import type { ApiRow } from "../button/api";

export const containerPropRows: ApiRow[] = [
  {
    name: "direction",
    type: `'vertical' | 'horizontal'`,
    defaultValue: "自动",
    description: "含 Header/Footer 时 vertical，否则 horizontal",
    version: "0.1.0",
  },
  {
    name: "hasSider",
    type: "boolean",
    defaultValue: "自动检测",
    description: "是否包含侧栏",
    version: "0.1.0",
  },
  {
    name: "position",
    type: `'static' | 'absolute'`,
    defaultValue: `'static'`,
    description: "定位模式",
    version: "0.1.0",
  },
  {
    name: "siderPlacement",
    type: `'left' | 'right'`,
    defaultValue: `'left'`,
    description: "侧栏方位",
    version: "0.1.0",
  },
  {
    name: "embedded",
    type: "boolean",
    defaultValue: "false",
    description: "更深背景",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "外边框",
    version: "0.1.0",
  },
  {
    name: "maxWidth",
    type: "number | string",
    defaultValue: "—",
    description: "最大宽度并水平居中",
    version: "0.1.0",
  },
  {
    name: "tag",
    type: "string",
    defaultValue: `'section'`,
    description: "根节点标签",
    version: "0.1.0",
  },
];

export const headerPropRows: ApiRow[] = [
  {
    name: "height",
    type: "number | string",
    defaultValue: `'60px'`,
    description: "顶栏高度",
    version: "0.1.0",
  },
  {
    name: "bordered / inverted / position",
    type: "boolean / boolean / static|absolute",
    defaultValue: "false / false / static",
    description: "边框 / 反色 / 定位",
    version: "0.1.0",
  },
];

export const footerPropRows: ApiRow[] = [
  {
    name: "height",
    type: "number | string",
    defaultValue: `'60px'`,
    description: "底栏高度",
    version: "0.1.0",
  },
  {
    name: "bordered / inverted / position",
    type: "boolean / boolean / static|absolute",
    defaultValue: "false / false / static",
    description: "边框 / 反色 / 定位",
    version: "0.1.0",
  },
];

export const asidePropRows: ApiRow[] = [
  {
    name: "width",
    type: "number | string",
    defaultValue: `'300px'`,
    description: "侧栏宽度（默认 300；常用 200~272）",
    version: "0.1.0",
  },
  {
    name: "collapsed / defaultCollapsed",
    type: "boolean",
    defaultValue: "— / false",
    description: "折叠状态",
    version: "0.1.0",
  },
  {
    name: "collapsedWidth",
    type: "number | string",
    defaultValue: "64",
    description: "折叠宽度",
    version: "0.1.0",
  },
  {
    name: "collapsible / showTrigger",
    type: "boolean",
    defaultValue: "false / 跟随 collapsible",
    description: "可折叠与触发器",
    version: "0.1.0",
  },
  {
    name: "theme / inverted / bordered",
    type: `'light'|'dark' / boolean / boolean`,
    defaultValue: `'light' / false / false`,
    description: "主题与边框",
    version: "0.1.0",
  },
];

export const mainPropRows: ApiRow[] = [
  {
    name: "position / embedded",
    type: `'static'|'absolute' / boolean`,
    defaultValue: `'static' / false`,
    description: "定位 / 嵌入背景",
    version: "0.1.0",
  },
];

export const containerEventRows: ApiRow[] = [
  {
    name: "update:collapsed / collapse",
    type: "(collapsed, type?) => void",
    defaultValue: "—",
    description: "Aside 折叠变化",
    version: "0.1.0",
  },
];

export const containerSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "子容器：Header / Aside / Main / Footer / Container",
    version: "0.1.0",
  },
  {
    name: "trigger（Aside）",
    type: "slot",
    defaultValue: "—",
    description: "自定义折叠触发器",
    version: "0.1.0",
  },
];
