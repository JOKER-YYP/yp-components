import type { ApiRow } from "../button/api";

export const inputOtpPropRows: ApiRow[] = [
  {
    name: "modelValue / value",
    type: "string | number",
    defaultValue: "—",
    description: "验证码值",
    version: "0.1.0",
  },
  {
    name: "length",
    type: "number",
    defaultValue: "6",
    description: "输入格数量",
    version: "0.1.0",
  },
  {
    name: "mask",
    type: "boolean | string",
    defaultValue: "false",
    description: "遮罩显示；boolean 用 •，string 为自定义字符",
    version: "0.1.0",
  },
  {
    name: "type / variant",
    type: `'outlined' | 'filled' | 'underlined' | 'borderless'`,
    defaultValue: `'outlined'`,
    description: "外观",
    version: "0.1.0",
  },
  {
    name: "separator",
    type: "string | (index) => string",
    defaultValue: "—",
    description: "格子间分隔符；也可用 separator 插槽",
    version: "0.1.0",
  },
  {
    name: "validator / allowInput",
    type: "(char: string) => boolean",
    defaultValue: "() => true",
    description: "单字符校验",
    version: "0.1.0",
  },
  {
    name: "inputmode / inputMode",
    type: "string",
    defaultValue: "—",
    description: "原生 inputmode，如 numeric",
    version: "0.1.0",
  },
  {
    name: "formatter",
    type: "(value: string) => string",
    defaultValue: "—",
    description: "仅格式化展示，不改真实值",
    version: "0.1.0",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: "—",
    description: "空格占位",
    version: "0.1.0",
  },
  {
    name: "gap / block",
    type: "number | string / boolean",
    defaultValue: "— / false",
    description: "间距 / 占满宽度",
    version: "0.1.0",
  },
  {
    name: "autocomplete / autoComplete",
    type: "string",
    defaultValue: "—",
    description: "首格 autocomplete，建议 one-time-code",
    version: "0.1.0",
  },
  {
    name: "size / status",
    type: "—",
    defaultValue: `'md' / —`,
    description: "尺寸与校验态（含 输入类对齐）",
    version: "0.1.0",
  },
  {
    name: "disabled / readonly·readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "禁用 / 只读",
    version: "0.1.0",
  },
];

export const inputOtpEventRows: ApiRow[] = [
  {
    name: "update:modelValue / update:value / change",
    type: "(value: string) => void",
    defaultValue: "—",
    description: "值变化",
    version: "0.1.0",
  },
  {
    name: "finish",
    type: "(value: string) => void",
    defaultValue: "—",
    description: "全部填满时触发",
    version: "0.1.0",
  },
  {
    name: "input",
    type: "(digits: string[]) => void",
    defaultValue: "—",
    description: "每位变化时的字符数组",
    version: "0.1.0",
  },
  {
    name: "focus / blur",
    type: "(e, index) => void",
    defaultValue: "—",
    description: "焦点事件，附带格子索引",
    version: "0.1.0",
  },
];

export const inputOtpSlotRows: ApiRow[] = [
  {
    name: "separator",
    type: "{ index: number }",
    defaultValue: "—",
    description: "自定义格子分隔内容",
    version: "0.1.0",
  },
];
