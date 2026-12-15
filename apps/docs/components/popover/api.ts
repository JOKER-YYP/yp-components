import type { ApiRow } from "../button/api";

export const popoverPropRows: ApiRow[] = [
  {
    name: "title",
    type: "string | ReactNode",
    defaultValue: "—",
    description: "标题",
    version: "0.1.0",
  },
  {
    name: "content",
    type: "string | ReactNode",
    defaultValue: "—",
    description: "正文（与 title 分离，非 Tooltip 别名）",
    version: "0.1.0",
  },
  {
    name: "placement",
    type: "top | bottom | left | right | *-start/end | Ant camelCase",
    defaultValue: "top",
    description: "位置（含 边角与 别名）",
    version: "0.1.0",
  },
  {
    name: "trigger",
    type: "hover | click | focus | contextmenu | manual",
    defaultValue: "click",
    description: "触发方式（默认 click，便于卡片内操作）",
    version: "0.1.0",
  },
  {
    name: "open / visible / show / v-model",
    type: "boolean | null",
    defaultValue: "null",
    description: "受控展开： open visible show",
    version: "0.1.0",
  },
  {
    name: "defaultOpen / defaultShow",
    type: "boolean",
    defaultValue: "false",
    description: "非受控默认展开",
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
    name: "mouseEnterDelay / showAfter / delay",
    type: "number",
    defaultValue: "0",
    description: "显示延迟（ms；秒级 <10 自动×1000）",
    version: "0.1.0",
  },
  {
    name: "mouseLeaveDelay / hideAfter / duration",
    type: "number",
    defaultValue: "100",
    description: "隐藏延迟（ms）",
    version: "0.1.0",
  },
  {
    name: "showArrow / arrow",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示箭头",
    version: "0.1.0",
  },
  {
    name: "enterable / keepAliveOnHover",
    type: "boolean",
    defaultValue: "true",
    description: "hover 时可移入气泡",
    version: "0.1.0",
  },
  {
    name: "offset",
    type: "number",
    defaultValue: "8",
    description: "与触发器间距",
    version: "0.1.0",
  },
  {
    name: "width",
    type: "number | string",
    defaultValue: "—",
    description: "气泡宽度",
    version: "0.1.0",
  },
  {
    name: "popperClass / overlayClassName",
    type: "string",
    defaultValue: "—",
    description: "浮层自定义 class",
    version: "0.1.0",
  },
  {
    name: "destroyOnHide / destroyTooltipOnHide",
    type: "boolean",
    defaultValue: "false",
    description: "关闭时销毁 DOM",
    version: "0.1.0",
  },
];

export const popoverEventRows: ApiRow[] = [
  {
    name: "update:modelValue / update:open / update:visible / update:show",
    type: "(open: boolean) => void",
    defaultValue: "—",
    description: "展开状态同步",
    version: "0.1.0",
  },
  {
    name: "openChange / showChange",
    type: "(open: boolean) => void",
    defaultValue: "—",
    description: "展开变化回调",
    version: "0.1.0",
  },
];

export const popoverSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "触发器",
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
    name: "content",
    type: "slot",
    defaultValue: "—",
    description: "正文",
    version: "0.1.0",
  },
];
