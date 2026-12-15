import type { ApiRow } from "../button/api";

export const checkboxPropRows: ApiRow[] = [
  {
    name: "modelValue / checked",
    type: "boolean | string | number",
    defaultValue: "—",
    description: "是否选中；可配合 trueValue/falseValue",
    version: "0.1.0",
  },
  {
    name: "value",
    type: "string | number | boolean",
    defaultValue: "—",
    description: "在 Group 中的选项值",
    version: "0.1.0",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "—",
    description: "标签文案；Vue2 Group 中也可作选项值（兼容）",
    version: "0.1.0",
  },
  {
    name: "indeterminate",
    type: "boolean",
    defaultValue: "false",
    description: "半选状态（样式）",
    version: "0.1.0",
  },
  {
    name: "disabled / readonly",
    type: "boolean",
    defaultValue: "false",
    description: "禁用 / 只读",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'sm' | 'md' | 'lg'`,
    defaultValue: `'md'`,
    description: "尺寸",
    version: "0.1.0",
  },
  {
    name: "border / bordered",
    type: "boolean",
    defaultValue: "false",
    description: "带边框样式",
    version: "0.1.0",
  },
  {
    name: "trueValue / checkedValue / trueLabel",
    type: "string | number | boolean",
    defaultValue: "true",
    description: "选中时绑定值",
    version: "0.1.0",
  },
  {
    name: "falseValue / uncheckedValue / falseLabel",
    type: "string | number | boolean",
    defaultValue: "false",
    description: "未选中时绑定值",
    version: "0.1.0",
  },
  {
    name: "checkAll",
    type: "boolean",
    defaultValue: "false",
    description: "标记为全选框",
    version: "0.1.0",
  },
  {
    name: "focusable",
    type: "boolean",
    defaultValue: "true",
    description: "是否可聚焦",
    version: "0.1.0",
  },
  {
    name: "name / id",
    type: "string",
    defaultValue: "—",
    description: "原生属性",
    version: "0.1.0",
  },
];

export const checkboxGroupPropRows: ApiRow[] = [
  {
    name: "modelValue / value",
    type: "Array<string | number | boolean>",
    defaultValue: `[]`,
    description: "选中项列表",
    version: "0.1.0",
  },
  {
    name: "disabled / readonly",
    type: "boolean",
    defaultValue: "false",
    description: "整组禁用 / 只读",
    version: "0.1.0",
  },
  {
    name: "min / max",
    type: "number",
    defaultValue: "—",
    description: "最少 / 最多可选数量",
    version: "0.1.0",
  },
  {
    name: "options",
    type: "Array<string | number | { label, value, disabled? }>",
    defaultValue: "—",
    description: "选项配置",
    version: "0.1.0",
  },
  {
    name: "direction / vertical",
    type: `'horizontal' | 'vertical' / boolean`,
    defaultValue: `'horizontal'`,
    description: "排列方向",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'sm' | 'md' | 'lg'`,
    defaultValue: `'md'`,
    description: "尺寸（下发给子项）",
    version: "0.1.0",
  },
  {
    name: "name",
    type: "string",
    defaultValue: "—",
    description: "原生 name",
    version: "0.1.0",
  },
];

export const checkboxEventRows: ApiRow[] = [
  {
    name: "update:modelValue / update:checked / onChange",
    type: "(checked | value) => void",
    defaultValue: "—",
    description: "选中状态变化",
    version: "0.1.0",
  },
  {
    name: "change",
    type: "(checked: boolean, event?) => void",
    defaultValue: "—",
    description: "状态变化回调",
    version: "0.1.0",
  },
];

export const checkboxGroupEventRows: ApiRow[] = [
  {
    name: "update:modelValue / onChange",
    type: "(value: array, meta?) => void",
    defaultValue: "—",
    description: "选中项变化；meta 含当前项与勾选方向",
    version: "0.1.0",
  },
  {
    name: "change",
    type: "(value: array, meta?) => void",
    defaultValue: "—",
    description: "选中项变化",
    version: "0.1.0",
  },
];

export const checkboxSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot | ReactNode",
    defaultValue: "—",
    description: "标签内容",
    version: "0.1.0",
  },
];
