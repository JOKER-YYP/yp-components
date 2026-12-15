import type { ApiRow } from "../button/api";

export const dropdownPropRows: ApiRow[] = [
  {
    name: "options / items",
    type: "DropdownMenuOption[]",
    defaultValue: "[]",
    description: "菜单项",
    version: "0.1.0",
  },
  {
    name: "trigger",
    type: "hover | click | focus | contextmenu",
    defaultValue: "hover",
    description: "触发方式 默认 hover）",
    version: "0.1.0",
  },
  {
    name: "placement",
    type: "bottom | top | left | right | 边角别名",
    defaultValue: "bottom",
    description: "菜单位置",
    version: "0.1.0",
  },
  {
    name: "open / visible / show / v-model",
    type: "boolean | null",
    defaultValue: "null",
    description: "受控展开",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "禁用",
    version: "0.1.0",
  },
  {
    name: "hideOnClick / hideAfterItemClick",
    type: "boolean",
    defaultValue: "true",
    description: "点击菜单项后是否关闭",
    version: "0.1.0",
  },
  {
    name: "showTimeout / mouseEnterDelay / delay",
    type: "number",
    defaultValue: "150",
    description: "hover 显示延迟（ms；秒级可自动换算）",
    version: "0.1.0",
  },
  {
    name: "hideTimeout / mouseLeaveDelay / duration",
    type: "number",
    defaultValue: "150",
    description: "hover 隐藏延迟（ms）",
    version: "0.1.0",
  },
  {
    name: "maxHeight",
    type: "number | string",
    defaultValue: "—",
    description: "菜单最大高度",
    version: "0.1.0",
  },
  {
    name: "offset",
    type: "number",
    defaultValue: "4",
    description: "与触发器间距",
    version: "0.1.0",
  },
  {
    name: "showArrow / arrow",
    type: "boolean",
    defaultValue: "false",
    description: "是否显示箭头（默认无",
    version: "0.1.0",
  },
  {
    name: "popperClass / overlayClassName",
    type: "string",
    defaultValue: "—",
    description: "菜单自定义 class",
    version: "0.1.0",
  },
];

export const dropdownOptionRows: ApiRow[] = [
  {
    name: "label / content / text",
    type: "string",
    defaultValue: "—",
    description: "文案",
    version: "0.1.0",
  },
  {
    name: "key / value",
    type: "string | number",
    defaultValue: "—",
    description: "唯一标识",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "禁用项",
    version: "0.1.0",
  },
  {
    name: "divided / divider",
    type: "boolean",
    defaultValue: "false",
    description: "上方分割线",
    version: "0.1.0",
  },
  {
    name: "danger / theme / type",
    type: "boolean | default|success|warning|error|danger",
    defaultValue: "default",
    description: "危险项或主题色",
    version: "0.1.0",
  },
];

export const dropdownEventRows: ApiRow[] = [
  {
    name: "select / command",
    type: "(key, option) => void",
    defaultValue: "—",
    description: "选中菜单项",
    version: "0.1.0",
  },
  {
    name: "click",
    type: "(option, { key }) => void",
    defaultValue: "—",
    description: "onClick 风格",
    version: "0.1.0",
  },
  {
    name: "openChange / showChange / update:*",
    type: "(open: boolean) => void",
    defaultValue: "—",
    description: "展开状态变化",
    version: "0.1.0",
  },
];

export const dropdownSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "触发器",
    version: "0.1.0",
  },
  {
    name: "dropdown",
    type: "slot",
    defaultValue: "—",
    description: "自定义菜单内容",
    version: "0.1.0",
  },
  {
    name: "item",
    type: "slot",
    defaultValue: "—",
    description: "自定义菜单项",
    version: "0.1.0",
  },
];
