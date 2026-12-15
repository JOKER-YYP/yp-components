import type { ApiRow } from "../button/api";

export const stepsPropRows: ApiRow[] = [
  {
    name: "current / active / v-model:current",
    type: "number | string",
    defaultValue: "0",
    description: "当前步骤（从 0）",
    version: "0.1.0",
  },
  {
    name: "items / options",
    type: "StepItemBase[]",
    defaultValue: "[]",
    description: "步骤数据",
    version: "0.1.0",
  },
  {
    name: "direction / layout / vertical",
    type: "horizontal | vertical / boolean",
    defaultValue: "horizontal",
    description: "方向",
    version: "0.1.0",
  },
  {
    name: "theme / type / progressDot",
    type: "default | dot / boolean",
    defaultValue: "default",
    description: "风格",
    version: "0.1.0",
  },
  {
    name: "separator",
    type: "line | dashed | arrow",
    defaultValue: "line",
    description: "连接样式",
    version: "0.1.0",
  },
  {
    name: "sequence",
    type: "positive | reverse",
    defaultValue: "positive",
    description: "展示顺序",
    version: "0.1.0",
  },
  {
    name: "status / processStatus",
    type: "wait | process | finish | error",
    defaultValue: "process",
    description: "当前步状态",
    version: "0.1.0",
  },
  {
    name: "finishStatus",
    type: "wait | process | finish | error",
    defaultValue: "finish",
    description: "已完成步状态",
    version: "0.1.0",
  },
  {
    name: "size",
    type: "small | medium",
    defaultValue: "medium",
    description: "尺寸",
    version: "0.1.0",
  },
  {
    name: "labelPlacement / titlePlacement / alignCenter",
    type: "horizontal | vertical / boolean",
    defaultValue: "horizontal",
    description: "标题相对图标位置",
    version: "0.1.0",
  },
  {
    name: "readonly",
    type: "boolean",
    defaultValue: "false",
    description: "只读不可点",
    version: "0.1.0",
  },
  {
    name: "simple",
    type: "boolean",
    defaultValue: "false",
    description: "简洁模式（隐藏描述）",
    version: "0.1.0",
  },
  {
    name: "space",
    type: "number | string",
    defaultValue: "—",
    description: "固定步宽",
    version: "0.1.0",
  },
];

export const stepItemPropRows: ApiRow[] = [
  {
    name: "title",
    type: "string",
    defaultValue: "—",
    description: "标题",
    version: "0.1.0",
  },
  {
    name: "description / content",
    type: "string",
    defaultValue: "—",
    description: "描述",
    version: "0.1.0",
  },
  {
    name: "subTitle",
    type: "string",
    defaultValue: "—",
    description: "副标题",
    version: "0.1.0",
  },
  {
    name: "extra",
    type: "string",
    defaultValue: "—",
    description: "额外内容",
    version: "0.1.0",
  },
  {
    name: "status",
    type: "wait | process | finish | error | default",
    defaultValue: "自动",
    description: "单项状态；覆盖 current 推算",
    version: "0.1.0",
  },
  {
    name: "value",
    type: "string | number",
    defaultValue: "—",
    description: "步骤标识",
    version: "0.1.0",
  },
  {
    name: "icon",
    type: "string | false",
    defaultValue: "—",
    description: "自定义图标（文本/SVG）；false 隐藏默认图标",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "禁用点击",
    version: "0.1.0",
  },
];

export const stepsEventRows: ApiRow[] = [
  {
    name: "change / update:current",
    type: "(current, previous, ctx?) => void",
    defaultValue: "—",
    description: "步骤切换；非 readonly 可点",
    version: "0.1.0",
  },
];
