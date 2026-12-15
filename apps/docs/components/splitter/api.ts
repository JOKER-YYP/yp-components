import type { ApiRow } from "../button/api";

export const splitterPropRows: ApiRow[] = [
  {
    name: "layout / direction / orientation",
    type: `'horizontal' | 'vertical'`,
    defaultValue: `'horizontal'`,
    description: "布局方向",
    version: "0.1.0",
  },
  {
    name: "vertical",
    type: "boolean",
    defaultValue: "false",
    description: "true 时等同 vertical",
    version: "0.1.0",
  },
  {
    name: "size / defaultSize",
    type: "number | string",
    defaultValue: `'40%'`,
    description: "双面板首屏尺寸；number∈(0,1] 为比例",
    version: "0.1.0",
  },
  {
    name: "min / max",
    type: "number | string",
    defaultValue: "—",
    description: "双面板尺寸限制（px / % / 比例）",
    version: "0.1.0",
  },
  {
    name: "resizable",
    type: "boolean",
    defaultValue: "true",
    description: "是否可拖拽",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "禁用拖拽",
    version: "0.1.0",
  },
  {
    name: "lazy",
    type: "boolean",
    defaultValue: "false",
    description: "拖拽时延迟更新尺寸",
    version: "0.1.0",
  },
  {
    name: "splitSize / resizeTriggerSize",
    type: "number",
    defaultValue: "4",
    description: "分隔条厚度",
    version: "0.1.0",
  },
  {
    name: "panelSize",
    type: "{ min?, max? }",
    defaultValue: "—",
    description: "各面板共享限制",
    version: "0.1.0",
  },
];

export const splitterPanelPropRows: ApiRow[] = [
  {
    name: "size / defaultSize",
    type: "number | string",
    defaultValue: "—",
    description: "受控 / 默认尺寸（px、%、比例）",
    version: "0.1.0",
  },
  {
    name: "min / max",
    type: "number | string",
    defaultValue: "—",
    description: "最小 / 最大尺寸",
    version: "0.1.0",
  },
  {
    name: "resizable",
    type: "boolean",
    defaultValue: "true",
    description: "该面板是否可拖拽调整",
    version: "0.1.0",
  },
  {
    name: "collapsible",
    type: "boolean | { start?, end? }",
    defaultValue: "false",
    description: "快速折叠",
    version: "0.1.0",
  },
];

export const splitterEventRows: ApiRow[] = [
  {
    name: "resize",
    type: "(sizes, index?) => void",
    defaultValue: "—",
    description: "尺寸变化（拖拽中 / 折叠后）",
    version: "0.1.0",
  },
  {
    name: "resizeStart / resize-start",
    type: "(sizes, index?) => void",
    defaultValue: "—",
    description: "开始拖拽",
    version: "0.1.0",
  },
  {
    name: "resizeEnd / resize-end",
    type: "(sizes, index?) => void",
    defaultValue: "—",
    description: "结束拖拽",
    version: "0.1.0",
  },
  {
    name: "collapse",
    type: "(collapsed, sizes, index?) => void",
    defaultValue: "—",
    description: "折叠状态变化",
    version: "0.1.0",
  },
  {
    name: "update:size",
    type: "(size) => void",
    defaultValue: "—",
    description: "双面板首屏尺寸变化",
    version: "0.1.0",
  },
];

export const splitterMethodRows: ApiRow[] = [
  {
    name: "getSizes",
    type: "() => number[]",
    defaultValue: "—",
    description: "获取各面板像素尺寸",
    version: "0.1.0",
  },
  {
    name: "setSizes",
    type: `(sizes: (number|string|'auto')[]) => void`,
    defaultValue: "—",
    description: "编程设置尺寸",
    version: "0.1.0",
  },
  {
    name: "reset",
    type: "() => void",
    defaultValue: "—",
    description: "重置为初始尺寸",
    version: "0.1.0",
  },
];

export const splitterSlotRows: ApiRow[] = [
  {
    name: "first / second",
    type: "slot",
    defaultValue: "—",
    description: "双面板内容",
    version: "0.1.0",
  },
  {
    name: "1 / 2",
    type: "slot",
    defaultValue: "—",
    description: "双面板插槽别名",
    version: "0.1.0",
  },
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "放置 YpSplitterPanel 子面板",
    version: "0.1.0",
  },
  {
    name: "resize-trigger",
    type: "slot",
    defaultValue: "—",
    description: "自定义分隔条内容",
    version: "0.1.0",
  },
];
