import type { ApiRow } from "../button/api";

export const rangeInputPropRows: ApiRow[] = [
  {
    name: "modelValue / value",
    type: "[string, string]",
    defaultValue: `['', '']`,
    description: "范围值",
    version: "0.1.0",
  },
  {
    name: "separator / rangeSeparator",
    type: "string",
    defaultValue: `'至'`,
    description: "分隔符",
    version: "0.1.0",
  },
  {
    name: "placeholder",
    type: "string | [string, string]",
    defaultValue: `['开始', '结束']`,
    description: "占位：统一文案或左右分别指定",
    version: "0.1.0",
  },
  {
    name: "startPlaceholder / endPlaceholder",
    type: "string",
    defaultValue: `'开始' / '结束'`,
    description: "左右占位（兼容旧 API；优先于 placeholder 拆分）",
    version: "0.1.0",
  },
  {
    name: "clearable / allowClear",
    type: "boolean",
    defaultValue: "false",
    description: "可清空；显示整体清空按钮并透传两侧 Input",
    version: "0.1.0",
  },
  {
    name: "showClearIconOnEmpty",
    type: "boolean",
    defaultValue: "false",
    description: "空内容时仍显示清空按钮",
    version: "0.1.0",
  },
  {
    name: "disabled / readonly·readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "禁用 / 只读",
    version: "0.1.0",
  },
  {
    name: "size / status / variant",
    type: "—",
    defaultValue: "—",
    description: "尺寸、校验态、边框变体（透传两侧 Input）",
    version: "0.1.0",
  },
  {
    name: "borderless / bordered / round / block",
    type: "boolean",
    defaultValue: "false / true / false / false",
    description: "无边框/ 有边框 / 圆角/ 通栏宽度",
    version: "0.1.0",
  },
  {
    name: "label / tips / suffix",
    type: "string",
    defaultValue: "—",
    description: "左侧标签、下方提示、后置内容",
    version: "0.1.0",
  },
  {
    name: "inputProps / startInputProps / endInputProps",
    type: "object | [object, object]",
    defaultValue: "—",
    description: "透传两侧 Input",
    version: "0.1.0",
  },
  {
    name: "activeIndex / autofocus",
    type: "number / boolean",
    defaultValue: "— / false",
    description: "高亮侧序号/ 自动聚焦首项",
    version: "0.1.0",
  },
];

export const rangeInputEventRows: ApiRow[] = [
  {
    name: "update:modelValue / update:value / change",
    type: "(value, context?) => void",
    defaultValue: "—",
    description:
      "值变化；context.position: first|second|all，trigger: input|clear",
    version: "0.1.0",
  },
  {
    name: "focus / blur",
    type: "(value, { e, position }) => void",
    defaultValue: "—",
    description: "焦点变化",
    version: "0.1.0",
  },
  {
    name: "clear",
    type: "({ e?, position }) => void",
    defaultValue: "—",
    description: "清空（单侧或整体）",
    version: "0.1.0",
  },
  {
    name: "enter",
    type: "(value, { e, position }) => void",
    defaultValue: "—",
    description: "回车",
    version: "0.1.0",
  },
];

export const rangeInputSlotRows: ApiRow[] = [
  {
    name: "separator",
    type: "—",
    defaultValue: "—",
    description: "自定义分隔内容",
    version: "0.1.0",
  },
  {
    name: "label / tips / suffix",
    type: "—",
    defaultValue: "—",
    description: "标签、提示、后置内容",
    version: "0.1.0",
  },
];
