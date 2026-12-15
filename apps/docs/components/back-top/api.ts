import type { ApiRow } from "../button/api";

export const backTopPropRows: ApiRow[] = [
  {
    name: "visibilityHeight / visibleHeight",
    type: "number | string",
    defaultValue: "200",
    description: "滚动达到此高度才显示；visibleHeight 为 别名，支持 200px",
    version: "0.1.0",
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "300",
    description: "回到顶部动画时长（ms）",
    version: "0.1.0",
  },
  {
    name: "target / container / listenTo",
    type: "string | Element | (() => Element)",
    defaultValue: "window",
    description: "滚动监听容器",
    version: "0.1.0",
  },
  {
    name: "scrollTarget",
    type: "string | Element | (() => Element)",
    defaultValue: "同监听容器",
    description: "点击后实际滚动的目标",
    version: "0.1.0",
  },
  {
    name: "right / bottom",
    type: "number | string",
    defaultValue: "40 / 40",
    description: "距右 / 距底",
    version: "0.1.0",
  },
  {
    name: "offset",
    type: "[right, bottom]",
    defaultValue: "—",
    description: "相对右下角偏移，可被 right/bottom 覆盖",
    version: "0.1.0",
  },
  {
    name: "shape",
    type: `'circle' | 'square'`,
    defaultValue: "'circle'",
    description: "形状",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'sm' | 'md' | 'lg'`,
    defaultValue: "'md'",
    description: "尺寸；兼容 small/medium",
    version: "0.1.0",
  },
  {
    name: "theme",
    type: `'light' | 'primary' | 'dark' | 'default'`,
    defaultValue: "'light'",
    description: "主题",
    version: "0.1.0",
  },
  {
    name: "show",
    type: "boolean",
    defaultValue: "—",
    description: "受控显示",
    version: "0.1.0",
  },
  {
    name: "to",
    type: "string | HTMLElement",
    defaultValue: "'body'",
    description: "Teleport 挂载点；传空字符串可禁用",
    version: "0.1.0",
  },
];

export const backTopEventRows: ApiRow[] = [
  {
    name: "click",
    type: "(e: MouseEvent) => void",
    defaultValue: "—",
    description: "点击按钮",
    version: "0.1.0",
  },
  {
    name: "update:show / show / hide",
    type: "(visible?: boolean) => void",
    defaultValue: "—",
    description: "显示状态变化",
    version: "0.1.0",
  },
];

export const backTopSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "—",
    defaultValue: "↑",
    description: "自定义按钮内容",
    version: "0.1.0",
  },
];
