import type { ApiRow } from "../button/api";

export const tooltipPropRows: ApiRow[] = [
  {
    name: "title / content",
    type: "string | ReactNode",
    defaultValue: "—",
    description: "提示内容",
    version: "0.1.0",
  },
  {
    name: "placement",
    type: `'top' | 'bottom' | 'left' | 'right' | …`,
    defaultValue: `'top'`,
    description: "位置；支持 边角与 topLeft 等别名（定位映射到四向）",
    version: "0.1.0",
  },
  {
    name: "trigger",
    type: `'hover' | 'click' | 'focus' | 'contextmenu' | 'manual'`,
    defaultValue: `'hover'`,
    description: "触发方式（并集）",
    version: "0.1.0",
  },
  {
    name: "open / visible / show / v-model",
    type: "boolean",
    defaultValue: "—",
    description: "受控展开",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "禁用提示",
    version: "0.1.0",
  },
  {
    name: "mouseEnterDelay / showAfter / delay",
    type: "number",
    defaultValue: "0",
    description: "显示延迟；秒（<10）自动换算为 ms",
    version: "0.1.0",
  },
  {
    name: "mouseLeaveDelay / hideAfter / duration",
    type: "number",
    defaultValue: "100",
    description: "隐藏延迟（同上换算规则）",
    version: "0.1.0",
  },
  {
    name: "effect / theme",
    type: `'dark' | 'light'`,
    defaultValue: `'dark'`,
    description: "主题",
    version: "0.1.0",
  },
  {
    name: "color",
    type: "string",
    defaultValue: "—",
    description: "自定义背景色",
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
    description: "鼠标可进入气泡",
    version: "0.1.0",
  },
  {
    name: "offset",
    type: "number",
    defaultValue: "8",
    description: "与触发器间距（px）",
    version: "0.1.0",
  },
  {
    name: "popperClass / overlayClassName",
    type: "string",
    defaultValue: "—",
    description: "气泡自定义类名",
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

export const tooltipEventRows: ApiRow[] = [
  {
    name: "openChange / showChange",
    type: "(open: boolean) => void",
    defaultValue: "—",
    description: "展开状态变化",
    version: "0.1.0",
  },
  {
    name: "update:modelValue / update:open / update:visible / update:show",
    type: "(open: boolean) => void",
    defaultValue: "—",
    description: "受控同步",
    version: "0.1.0",
  },
];

export const tooltipSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "—",
    defaultValue: "—",
    description: "触发元素",
    version: "0.1.0",
  },
  {
    name: "title / content",
    type: "—",
    defaultValue: "—",
    description: "自定义提示内容",
    version: "0.1.0",
  },
];
