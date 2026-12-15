import type { ApiRow } from "../button/api";

export const switchPropRows: ApiRow[] = [
  {
    name: "modelValue / value / checked",
    type: "boolean | string | number",
    defaultValue: "false",
    description: "绑定值；应等于 activeValue 或 inactiveValue",
    version: "0.1.0",
  },
  {
    name: "activeValue / checkedValue / trueValue",
    type: "boolean | string | number",
    defaultValue: "true",
    description: "打开时的值；可用 customValue[0]",
    version: "0.1.0",
  },
  {
    name: "inactiveValue / uncheckedValue / falseValue",
    type: "boolean | string | number",
    defaultValue: "false",
    description: "关闭时的值；可用 customValue[1]",
    version: "0.1.0",
  },
  {
    name: "customValue",
    type: "[on, off]",
    defaultValue: "—",
    description: "打开/关闭值元组",
    version: "0.1.0",
  },
  {
    name: "activeText / checkedChildren",
    type: "string",
    defaultValue: "—",
    description: "打开文案；外侧或 inlinePrompt 内侧",
    version: "0.1.0",
  },
  {
    name: "inactiveText / unCheckedChildren",
    type: "string",
    defaultValue: "—",
    description: "关闭文案",
    version: "0.1.0",
  },
  {
    name: "inlinePrompt",
    type: "boolean",
    defaultValue: "false",
    description: "文案显示在轨道内侧",
    version: "0.1.0",
  },
  {
    name: "activeColor / inactiveColor",
    type: "string",
    defaultValue: "—",
    description: "打开 / 关闭底色",
    version: "0.1.0",
  },
  {
    name: "width",
    type: "number | string",
    defaultValue: "—",
    description: "自定义宽度",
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
    name: "disabled / readonly / loading",
    type: "boolean",
    defaultValue: "false",
    description: "禁用 / 只读 / 加载中",
    version: "0.1.0",
  },
  {
    name: "round",
    type: "boolean",
    defaultValue: "true",
    description: "圆角；false 为方角",
    version: "0.1.0",
  },
  {
    name: "beforeChange",
    type: "() => boolean | Promise<boolean>",
    defaultValue: "—",
    description: "切换前钩子；返回 false / reject 则阻止",
    version: "0.1.0",
  },
  {
    name: "name / id / tabindex",
    type: "string | number",
    defaultValue: "—",
    description: "原生属性",
    version: "0.1.0",
  },
];

export const switchEventRows: ApiRow[] = [
  {
    name: "update:modelValue / input / onChange",
    type: "(value) => void",
    defaultValue: "—",
    description: "绑定值更新；Vue2 为 input",
    version: "0.1.0",
  },
  {
    name: "update:checked / onCheckedChange",
    type: "(checked: boolean) => void",
    defaultValue: "—",
    description: "布尔选中态更新",
    version: "0.1.0",
  },
  {
    name: "change",
    type: "(value) => void",
    defaultValue: "—",
    description: "状态改变",
    version: "0.1.0",
  },
];

export const switchSlotRows: ApiRow[] = [
  {
    name: "active / checked",
    type: "slot | ReactNode",
    defaultValue: "—",
    description: "打开侧文案（外侧；React 用 checkedChildren）",
    version: "0.1.0",
  },
  {
    name: "inactive / unchecked",
    type: "slot | ReactNode",
    defaultValue: "—",
    description: "关闭侧文案（外侧；React 用 unCheckedChildren）",
    version: "0.1.0",
  },
  {
    name: "active-action / inactive-action",
    type: "slot",
    defaultValue: "—",
    description: "滑块内自定义内容",
    version: "0.1.0",
  },
];
