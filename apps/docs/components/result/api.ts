import type { ApiRow } from "../button/api";

export const resultPropRows: ApiRow[] = [
  {
    name: "status / theme / icon(预设)",
    type: "success | error | info | warning | primary | 404 | 403 | 500 | 418 | default",
    defaultValue: "info",
    description: "结果状态；default→info；danger→error",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "string",
    defaultValue: "按状态",
    description: "标题",
    version: "0.1.0",
  },
  {
    name: "subTitle / subtitle / description",
    type: "string",
    defaultValue: "—",
    description: "副标题",
    version: "0.1.0",
  },
  {
    name: "icon",
    type: "预设 | false | string | VNode",
    defaultValue: "按 status",
    description: "自定义图标；false 隐藏；string 可为 URL",
    version: "0.1.0",
  },
  {
    name: "image",
    type: "string | false | VNode",
    defaultValue: "—",
    description: "图片地址 / 节点；优先于预设图标",
    version: "0.1.0",
  },
  {
    name: "showIcon",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示图标",
    version: "0.1.0",
  },
  {
    name: "size",
    type: "sm | md | lg | small | medium | large | huge",
    defaultValue: "md",
    description: "尺寸",
    version: "0.1.0",
  },
];

export const resultSlotRows: ApiRow[] = [
  {
    name: "icon / image",
    type: "slot",
    defaultValue: "—",
    description: "自定义图标 / 插图",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "slot",
    defaultValue: "—",
    description: "自定义标题",
    version: "0.1.0",
  },
  {
    name: "subTitle / subtitle / description",
    type: "slot",
    defaultValue: "—",
    description: "自定义副标题",
    version: "0.1.0",
  },
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "中间内容区",
    version: "0.1.0",
  },
  {
    name: "extra / footer / action",
    type: "slot",
    defaultValue: "—",
    description: "底部操作区",
    version: "0.1.0",
  },
];
