import type { ApiRow } from "../button/api";

export const dynamicInputPropRows: ApiRow[] = [
  {
    name: "modelValue / value",
    type: "Array",
    defaultValue: "[]",
    description: "动态列表值",
    version: "0.1.0",
  },
  {
    name: "preset",
    type: `'input' | 'pair'`,
    defaultValue: `'input'`,
    description: "内置预设；未使用默认插槽时生效",
    version: "0.1.0",
  },
  {
    name: "min / max",
    type: "number",
    defaultValue: "0 / —",
    description: "最少 / 最多项数",
    version: "0.1.0",
  },
  {
    name: "placeholder / keyPlaceholder / valuePlaceholder",
    type: "string",
    defaultValue: `'请输入' / '键' / '值'`,
    description: "input / pair 占位文案",
    version: "0.1.0",
  },
  {
    name: "showSortButton",
    type: "boolean",
    defaultValue: "false",
    description: "显示上移 / 下移按钮",
    version: "0.1.0",
  },
  {
    name: "createButtonText",
    type: "string",
    defaultValue: `'添加'`,
    description: "添加按钮文案（便捷；亦可用 create-button-default 插槽）",
    version: "0.1.0",
  },
  {
    name: "keyField",
    type: "string",
    defaultValue: "—",
    description: "对象项的 key 字段（列表渲染",
    version: "0.1.0",
  },
  {
    name: "onCreate / onRemove",
    type: "function",
    defaultValue: "—",
    description: "创建时可返回初始项；删除时回调",
    version: "0.1.0",
  },
  {
    name: "disabled / clearable·allowClear / size / status / block",
    type: "—",
    defaultValue: "—",
    description: "禁用、清空、尺寸、校验态、通栏（透传行内 Input）",
    version: "0.1.0",
  },
  {
    name: "itemClass / itemStyle",
    type: "string / object",
    defaultValue: "—",
    description: "每一行的类名 / 样式",
    version: "0.1.0",
  },
];

export const dynamicInputEventRows: ApiRow[] = [
  {
    name: "update:modelValue / update:value / change",
    type: "(value: Array) => void",
    defaultValue: "—",
    description: "列表变化",
    version: "0.1.0",
  },
  {
    name: "create / remove",
    type: "(index: number) => void",
    defaultValue: "—",
    description: "添加 / 删除行",
    version: "0.1.0",
  },
];

export const dynamicInputSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "{ value, index, update }",
    defaultValue: "—",
    description: "自定义行内容",
    version: "0.1.0",
  },
  {
    name: "action",
    type: "{ value, index, remove, move, create }",
    defaultValue: "—",
    description: "自定义操作区（排序 / 删除）",
    version: "0.1.0",
  },
  {
    name: "create-button-default",
    type: "—",
    defaultValue: "—",
    description: "自定义添加按钮内容",
    version: "0.1.0",
  },
];
