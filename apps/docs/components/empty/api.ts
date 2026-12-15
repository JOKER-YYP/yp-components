import type { ApiRow } from "../button/api";

export const emptyPropRows: ApiRow[] = [
  {
    name: "description",
    type: "string",
    defaultValue: "暂无数据",
    description: "描述文案",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "string",
    defaultValue: "—",
    description: "标题",
    version: "0.1.0",
  },
  {
    name: "image",
    type: "default | simple | false | string | VNode | ReactNode",
    defaultValue: "default",
    description: "插图；string 为图片 URL；false 隐藏",
    version: "0.1.0",
  },
  {
    name: "imageSize",
    type: "number",
    defaultValue: "—",
    description: "插图宽度 px",
    version: "0.1.0",
  },
  {
    name: "imageStyle",
    type: "CSSProperties",
    defaultValue: "—",
    description: "插图样式",
    version: "0.1.0",
  },
  {
    name: "size",
    type: "sm | md | lg | tiny | small | medium | large | huge",
    defaultValue: "md",
    description: "尺寸",
    version: "0.1.0",
  },
  {
    name: "type",
    type: "empty | success | fail | error",
    defaultValue: "empty",
    description: "场景预设；error→fail；自定义请用 image / #image",
    version: "0.1.0",
  },
  {
    name: "showIcon / showImage",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示插图",
    version: "0.1.0",
  },
  {
    name: "showDescription",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示描述",
    version: "0.1.0",
  },
];

export const emptySlotRows: ApiRow[] = [
  {
    name: "default / extra / action / footer",
    type: "slot",
    defaultValue: "—",
    description: "底部操作区",
    version: "0.1.0",
  },
  {
    name: "image / icon",
    type: "slot",
    defaultValue: "—",
    description: "自定义插图",
    version: "0.1.0",
  },
  {
    name: "description",
    type: "slot",
    defaultValue: "—",
    description: "自定义描述",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "slot",
    defaultValue: "—",
    description: "自定义标题",
    version: "0.1.0",
  },
];

export const emptyStaticRows: ApiRow[] = [
  {
    name: "Empty.PRESENTED_IMAGE_DEFAULT",
    type: "'default'",
    defaultValue: "default",
    description: "默认插图常量",
    version: "0.1.0",
  },
  {
    name: "Empty.PRESENTED_IMAGE_SIMPLE",
    type: "'simple'",
    defaultValue: "simple",
    description: "简洁插图常量",
    version: "0.1.0",
  },
];
