import type { ApiRow } from "../button/api";

export const searchPropRows: ApiRow[] = [
  {
    name: "modelValue / value",
    type: "string",
    defaultValue: "—",
    description: "输入内容",
    version: "0.1.0",
  },
  {
    name: "enterButton / searchButton",
    type: "boolean | string",
    defaultValue: "true",
    description:
      "enterButton：false 为图标按钮，true 为「搜索」，string 为自定义文案",
    version: "0.1.0",
  },
  {
    name: "iconPlacement / searchIconPosition",
    type: `'left' | 'right' | 'prefix' | 'suffix'`,
    defaultValue: "图标模式默认 left",
    description: "搜索图标位置；图标搜索默认左侧，亦可设为 right",
    version: "0.1.0",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "搜索中状态",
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
    name: "searchOnClear",
    type: "boolean",
    defaultValue: "false",
    description: "清空时是否触发 search",
    version: "0.1.0",
  },
  {
    name: "size / status / variant",
    type: "—",
    defaultValue: "—",
    description: "尺寸、校验态、边框变体（与 Input 一致）",
    version: "0.1.0",
  },
  {
    name: "round / block / borderless",
    type: "boolean",
    defaultValue: "false",
    description: "圆角/ 占满宽度 / 无边框",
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
    name: "placeholder",
    type: "string",
    defaultValue: `'请输入关键词'`,
    description: "占位文案",
    version: "0.1.0",
  },
];

export const searchEventRows: ApiRow[] = [
  {
    name: "update:modelValue / update:value / change",
    type: "(value: string) => void",
    defaultValue: "—",
    description: "输入变化",
    version: "0.1.0",
  },
  {
    name: "search",
    type: "(value, event?, { source }) => void",
    defaultValue: "—",
    description:
      "点击按钮 / 回车 / 清空（可选）时触发；source: input | button | clear",
    version: "0.1.0",
  },
  {
    name: "focus / blur / clear",
    type: "—",
    defaultValue: "—",
    description: "焦点与清空",
    version: "0.1.0",
  },
];

export const searchSlotRows: ApiRow[] = [
  {
    name: "enterButton",
    type: "—",
    defaultValue: "—",
    description: "自定义搜索按钮内容",
    version: "0.1.0",
  },
  {
    name: "searchIcon",
    type: "—",
    defaultValue: "—",
    description: "自定义图标按钮内图标",
    version: "0.1.0",
  },
  {
    name: "prefix / suffix",
    type: "—",
    defaultValue: "—",
    description: "输入框前后缀",
    version: "0.1.0",
  },
];
