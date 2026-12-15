import type { ApiRow } from "../button/api";

export const breadcrumbPropRows: ApiRow[] = [
  {
    name: "items / options",
    type: "BreadcrumbItemBase[]",
    defaultValue: "[]",
    description: "面包屑数据。项字段见下表",
    version: "0.1.0",
  },
  {
    name: "separator",
    type: "string | slot",
    defaultValue: "/",
    description: "分隔符；可用 #separator 插槽",
    version: "0.1.0",
  },
  {
    name: "separatorIcon",
    type: "string",
    defaultValue: "—",
    description: "分隔图标（文本或内联 SVG），有值时覆盖 separator",
    version: "0.1.0",
  },
  {
    name: "maxItemWidth",
    type: "string | number",
    defaultValue: "—",
    description: "单项默认最大宽度，超出省略",
    version: "0.1.0",
  },
  {
    name: "maxItems",
    type: "number",
    defaultValue: "—",
    description: "超过后中间折叠为 ···",
    version: "0.1.0",
  },
  {
    name: "itemsBeforeCollapse",
    type: "number",
    defaultValue: "1",
    description: "折叠时头部保留项数",
    version: "0.1.0",
  },
  {
    name: "itemsAfterCollapse",
    type: "number",
    defaultValue: "1",
    description: "折叠时尾部保留项数",
    version: "0.1.0",
  },
];

export const breadcrumbItemPropRows: ApiRow[] = [
  {
    name: "title / content / label",
    type: "string",
    defaultValue: "—",
    description: "文案；label 别名",
    version: "0.1.0",
  },
  {
    name: "href",
    type: "string",
    defaultValue: "—",
    description: "跳转链接",
    version: "0.1.0",
  },
  {
    name: "to",
    type: "string | object",
    defaultValue: "—",
    description: "路由目标",
    version: "0.1.0",
  },
  {
    name: "target",
    type: "string",
    defaultValue: "_self",
    description: "链接打开方式",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "禁用点击",
    version: "0.1.0",
  },
  {
    name: "icon",
    type: "string",
    defaultValue: "—",
    description: "前置图标（文本或内联 SVG）",
    version: "0.1.0",
  },
  {
    name: "maxWidth",
    type: "string | number",
    defaultValue: "—",
    description: "单项最大宽度，优先于 maxItemWidth",
    version: "0.1.0",
  },
  {
    name: "onClick",
    type: "(e) => void",
    defaultValue: "—",
    description: "项点击回调",
    version: "0.1.0",
  },
];

export const breadcrumbSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "自定义内容（未传 items/options 时）",
    version: "0.1.0",
  },
  {
    name: "separator",
    type: "slot",
    defaultValue: "—",
    description: "自定义分隔符",
    version: "0.1.0",
  },
];

export const breadcrumbEventRows: ApiRow[] = [
  {
    name: "click / itemClick",
    type: "(payload) => void",
    defaultValue: "—",
    description: "点击项；payload: { item, index, e }",
    version: "0.1.0",
  },
];
