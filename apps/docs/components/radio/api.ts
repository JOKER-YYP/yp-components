import type { ApiRow } from "../button/api";

export const radioPropRows: ApiRow[] = [
  {
    name: "checked",
    type: "boolean",
    defaultValue: "false",
    description: "是否选中（单独使用）",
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
    name: 'button / type="button"',
    type: "boolean / string",
    defaultValue: "false",
    description: "按钮形态；等价 RadioButton",
    version: "0.1.0",
  },
  {
    name: "allowUncheck",
    type: "boolean",
    defaultValue: "false",
    description: "再次点击取消选中",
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

export const radioGroupPropRows: ApiRow[] = [
  {
    name: "modelValue / value",
    type: "string | number | boolean",
    defaultValue: "—",
    description: "当前选中值；Vue2 用 value + input",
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
    name: "optionType / type",
    type: `'default' | 'button'`,
    defaultValue: `'default'`,
    description: "选项样式；type=button 为 别名",
    version: "0.1.0",
  },
  {
    name: "buttonStyle",
    type: `'outline' | 'solid'`,
    defaultValue: `'outline'`,
    description: "按钮实心 / 描边",
    version: "0.1.0",
  },
  {
    name: "fill / textColor",
    type: "string",
    defaultValue: "—",
    description: "按钮激活底色 / 文字色",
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
    name: "direction / vertical / orientation",
    type: `'horizontal' | 'vertical' / boolean`,
    defaultValue: `'horizontal'`,
    description: "排列方向",
    version: "0.1.0",
  },
  {
    name: "block",
    type: "boolean",
    defaultValue: "false",
    description: "按钮组占满父宽",
    version: "0.1.0",
  },
  {
    name: "allowUncheck",
    type: "boolean",
    defaultValue: "false",
    description: "允许取消选中",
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

export const radioEventRows: ApiRow[] = [
  {
    name: "update:checked / onCheckedChange",
    type: "(checked: boolean) => void",
    defaultValue: "—",
    description: "单独 Radio 选中变化",
    version: "0.1.0",
  },
  {
    name: "change / onChange",
    type: "(value?) => void",
    defaultValue: "—",
    description: "选项值变化",
    version: "0.1.0",
  },
];

export const radioGroupEventRows: ApiRow[] = [
  {
    name: "update:modelValue / input / onChange",
    type: "(value?) => void",
    defaultValue: "—",
    description: "选中值更新；Vue2 为 input",
    version: "0.1.0",
  },
  {
    name: "change",
    type: "(value?) => void",
    defaultValue: "—",
    description: "选中值变化",
    version: "0.1.0",
  },
];

export const radioSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot | ReactNode",
    defaultValue: "—",
    description: "标签内容",
    version: "0.1.0",
  },
];
