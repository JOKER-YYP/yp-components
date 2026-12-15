import type { ApiRow } from "../button/api";

export const alertPropRows: ApiRow[] = [
  {
    name: "type / theme / status",
    type: "success | info | warning | danger | error | primary",
    defaultValue: "info",
    description: "类型；error→danger",
    version: "0.1.0",
  },
  {
    name: "title / message",
    type: "string",
    defaultValue: "—",
    description: "标题",
    version: "0.1.0",
  },
  {
    name: "description / content",
    type: "string",
    defaultValue: "—",
    description: "描述；无 title 时 message 可作内容",
    version: "0.1.0",
  },
  {
    name: "closable / showClose / closeBtn",
    type: "boolean | string",
    defaultValue: "false",
    description: "可关闭",
    version: "0.1.0",
  },
  {
    name: "closeText",
    type: "string",
    defaultValue: "—",
    description: "关闭按钮文案",
    version: "0.1.0",
  },
  {
    name: "showIcon",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示图标；banner 默认 true",
    version: "0.1.0",
  },
  {
    name: "icon",
    type: "boolean | string | VNode | ReactNode",
    defaultValue: "按 type",
    description: "false 隐藏；可自定义图标",
    version: "0.1.0",
  },
  {
    name: "effect",
    type: "light | dark",
    defaultValue: "light",
    description: "主题；dark 为实色底",
    version: "0.1.0",
  },
  {
    name: "variant",
    type: "filled | outlined",
    defaultValue: "filled",
    description: "外观；outlined 描边为主",
    version: "0.1.0",
  },
  {
    name: "banner",
    type: "boolean",
    defaultValue: "false",
    description: "通栏样式",
    version: "0.1.0",
  },
  {
    name: "center",
    type: "boolean",
    defaultValue: "false",
    description: "内容居中",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示边框；banner 默认无左右边框",
    version: "0.1.0",
  },
];

export const alertEventRows: ApiRow[] = [
  {
    name: "close",
    type: "() => void",
    defaultValue: "—",
    description: "点击关闭时",
    version: "0.1.0",
  },
  {
    name: "closed / afterClose",
    type: "() => void",
    defaultValue: "—",
    description: "关闭动画结束后",
    version: "0.1.0",
  },
];

export const alertSlotRows: ApiRow[] = [
  {
    name: "default / description / message",
    type: "slot",
    defaultValue: "—",
    description: "描述内容",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "slot",
    defaultValue: "—",
    description: "标题",
    version: "0.1.0",
  },
  {
    name: "icon",
    type: "slot",
    defaultValue: "—",
    description: "自定义图标",
    version: "0.1.0",
  },
  {
    name: "action / operation",
    type: "slot",
    defaultValue: "—",
    description: "操作区",
    version: "0.1.0",
  },
];
