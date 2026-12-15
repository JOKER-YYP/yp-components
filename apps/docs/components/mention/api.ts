import type { ApiRow } from "../button/api";

export const mentionPropRows: ApiRow[] = [
  {
    name: "modelValue / value",
    type: "string",
    defaultValue: "—",
    description: "输入内容",
    version: "0.1.0",
  },
  {
    name: "options",
    type: "MentionOption[] | string[]",
    defaultValue: "[]",
    description: "候选列表；支持 string 简写",
    version: "0.1.0",
  },
  {
    name: "props / keys / fieldNames",
    type: "{ value?, label?, disabled? }",
    defaultValue: `{ value:'value', label:'label', disabled:'disabled' }`,
    description: "字段映射",
    version: "0.1.0",
  },
  {
    name: "prefix",
    type: "string | string[]",
    defaultValue: `'@'`,
    description: "触发字符，长度须为 1",
    version: "0.1.0",
  },
  {
    name: "split / separator",
    type: "string",
    defaultValue: `' '`,
    description: "选中后分隔符",
    version: "0.1.0",
  },
  {
    name: "filterOption / filter",
    type: "false | (pattern, option) => boolean",
    defaultValue: "内置包含匹配",
    description: "过滤逻辑；false 关闭本地过滤（远程搜索）",
    version: "0.1.0",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "下拉加载中",
    version: "0.1.0",
  },
  {
    name: "type",
    type: `'text' | 'textarea'`,
    defaultValue: `'textarea'`,
    description: "输入框类型",
    version: "0.1.0",
  },
  {
    name: "autosize / autoSize",
    type: "boolean | { minRows?, maxRows? }",
    defaultValue: "false",
    description: "多行自适应高度",
    version: "0.1.0",
  },
  {
    name: "placement",
    type: `'top' | 'bottom'`,
    defaultValue: `'bottom'`,
    description: "下拉方位",
    version: "0.1.0",
  },
  {
    name: "whole / checkIsWhole",
    type: "boolean / (pattern, prefix) => boolean",
    defaultValue: "false",
    description:
      "开启后 Backspace 先整串选中 @ 补全内容，再次 Backspace 一并删除；checkIsWhole 可过滤哪些片段参与",
    version: "0.1.0",
  },
  {
    name: "highlight / highlightMentions",
    type: "boolean",
    defaultValue: "false",
    description: "开启后高亮已通过 @ 补全的字符串",
    version: "0.1.0",
  },
  {
    name: "highlightColor",
    type: "string",
    defaultValue: "主色浅透",
    description: "mention 高亮背景色，如 rgba(22,119,255,0.18)",
    version: "0.1.0",
  },
  {
    name: "clearable / allowClear",
    type: "boolean",
    defaultValue: "false",
    description: "可清空",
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
    name: "size / status / placeholder",
    type: "—",
    defaultValue: "—",
    description: "尺寸、校验态、占位",
    version: "0.1.0",
  },
  {
    name: "notFoundContent / empty",
    type: "string",
    defaultValue: `'暂无数据'`,
    description: "无匹配文案",
    version: "0.1.0",
  },
];

export const mentionEventRows: ApiRow[] = [
  {
    name: "update:modelValue / update:value / change",
    type: "(value: string) => void",
    defaultValue: "—",
    description: "内容变化",
    version: "0.1.0",
  },
  {
    name: "search",
    type: "(pattern: string, prefix: string) => void",
    defaultValue: "—",
    description: "触发前缀后搜索",
    version: "0.1.0",
  },
  {
    name: "select",
    type: "(option, prefix) => void",
    defaultValue: "—",
    description: "选中候选项",
    version: "0.1.0",
  },
  {
    name: "focus / blur / clear",
    type: "—",
    defaultValue: "—",
    description: "焦点与清空",
    version: "0.1.0",
  },
  {
    name: "whole-remove",
    type: "(payload: { prefix, value }) => void",
    defaultValue: "—",
    description: "whole 模式下第二次 Backspace 删除整串时触发",
    version: "0.1.0",
  },
];

export const mentionSlotRows: ApiRow[] = [
  {
    name: "label",
    type: "{ item, index }",
    defaultValue: "—",
    description: "自定义候选项文案",
    version: "0.1.0",
  },
];
