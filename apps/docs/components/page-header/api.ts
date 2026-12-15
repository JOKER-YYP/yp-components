import type { ApiRow } from "../button/api";

export const pageHeaderPropRows: ApiRow[] = [
  {
    name: "title",
    type: "string",
    defaultValue: "—",
    description: "页面标题；也可配合 content",
    version: "0.1.0",
  },
  {
    name: "content",
    type: "string",
    defaultValue: "—",
    description: "content：主标题；未设 title 时作为标题",
    version: "0.1.0",
  },
  {
    name: "subtitle / subTitle",
    type: "string",
    defaultValue: "—",
    description: "副标题",
    version: "0.1.0",
  },
  {
    name: "extra",
    type: "string",
    defaultValue: "—",
    description: "额外信息文案（可被 #extra 覆盖）",
    version: "0.1.0",
  },
  {
    name: "back",
    type: "boolean",
    defaultValue: "—",
    description: "是否显示返回；false 强制隐藏；true 强制显示",
    version: "0.1.0",
  },
  {
    name: "backIcon",
    type: "boolean | string | null",
    defaultValue: "—",
    description: "返回图标；false 隐藏；字符串为图标文案",
    version: "0.1.0",
  },
  {
    name: "backText",
    type: "string",
    defaultValue: `'返回'`,
    description: "返回旁文案",
    version: "0.1.0",
  },
  {
    name: "ghost",
    type: "boolean",
    defaultValue: "false",
    description: "幽灵模式：透明背景",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "true",
    description: "底部分割线",
    version: "0.1.0",
  },
];

export const pageHeaderEventRows: ApiRow[] = [
  {
    name: "back",
    type: "(e) => void",
    defaultValue: "—",
    description: "点击返回",
    version: "0.1.0",
  },
];

export const pageHeaderSlotRows: ApiRow[] = [
  {
    name: "breadcrumb",
    type: "slot",
    defaultValue: "—",
    description: "面包屑",
    version: "0.1.0",
  },
  {
    name: "back / icon",
    type: "slot",
    defaultValue: "—",
    description: "返回图标",
    version: "0.1.0",
  },
  {
    name: "avatar",
    type: "slot",
    defaultValue: "—",
    description: "标题旁头像",
    version: "0.1.0",
  },
  {
    name: "title / content",
    type: "slot",
    defaultValue: "—",
    description: "标题",
    version: "0.1.0",
  },
  {
    name: "subtitle / tags / extra",
    type: "slot",
    defaultValue: "—",
    description: "副标题 / 标签 / 操作区",
    version: "0.1.0",
  },
  {
    name: "header",
    type: "slot",
    defaultValue: "—",
    description: "顶部附加区",
    version: "0.1.0",
  },
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "主内容区",
    version: "0.1.0",
  },
  {
    name: "footer",
    type: "slot",
    defaultValue: "—",
    description: "页脚",
    version: "0.1.0",
  },
];
