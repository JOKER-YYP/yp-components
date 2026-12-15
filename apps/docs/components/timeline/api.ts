import type { ApiRow } from "../button/api";

export const timelinePropRows: ApiRow[] = [
  {
    name: "items",
    type: "TimelineItem[]",
    defaultValue: "[]",
    description: "节点数据（也可声明式 TimelineItem）",
    version: "0.1.0",
  },
  {
    name: "mode",
    type: "left | right | alternate | start | end | same | alternate-reverse",
    defaultValue: "left",
    description: "内容相对轴线位置",
    version: "0.1.0",
  },
  {
    name: "labelAlign / itemPlacement",
    type: "left | right | alternate | …",
    defaultValue: "—",
    description: "labelAlign",
    version: "0.2.0",
  },
  {
    name: "layout / orientation / horizontal",
    type: "vertical | horizontal / boolean",
    defaultValue: "vertical",
    description: "方向",
    version: "0.2.0",
  },
  {
    name: "reverse",
    type: "boolean",
    defaultValue: "false",
    description: "倒序",
    version: "0.2.0",
  },
  {
    name: "theme",
    type: "default | dot",
    defaultValue: "default",
    description: "节点风格",
    version: "0.2.0",
  },
  {
    name: "size",
    type: "sm | md | lg | medium | large",
    defaultValue: "md",
    description: "尺寸",
    version: "0.2.0",
  },
  {
    name: "pending / pendingDot",
    type: "boolean | string / string | slot",
    defaultValue: "false",
    description: "末尾幽灵节点",
    version: "0.1.0",
  },
];

export const timelineItemPropRows: ApiRow[] = [
  {
    name: "content / children",
    type: "string | slot",
    defaultValue: "—",
    description: "内容",
    version: "0.2.0",
  },
  {
    name: "label / title / time / timestamp",
    type: "string | slot",
    defaultValue: "—",
    description: "标签/时间",
    version: "0.2.0",
  },
  {
    name: "color / dotColor / type",
    type: "string / primary|success|warning|error|…",
    defaultValue: "—",
    description: "节点色",
    version: "0.2.0",
  },
  {
    name: "icon / dot",
    type: "string | slot",
    defaultValue: "—",
    description: "自定义节点；#dot / #icon",
    version: "0.2.0",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "加载态节点",
    version: "0.2.0",
  },
  {
    name: "lineType",
    type: "default | dashed",
    defaultValue: "default",
    description: "轴线样式",
    version: "0.2.0",
  },
  {
    name: "hollow / hideTimestamp / center / size",
    type: "boolean / …",
    defaultValue: "false",
    description: "hollow、hide-timestamp、center、size",
    version: "0.2.0",
  },
  {
    name: "labelAlign / placement / position",
    type: "left | right | start | end | …",
    defaultValue: "—",
    description: "单项位置覆盖",
    version: "0.2.0",
  },
];

export const timelineSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "TimelineItem 子节点",
    version: "0.2.0",
  },
  {
    name: "pending / pendingDot",
    type: "slot",
    defaultValue: "—",
    description: "等待态内容与节点",
    version: "0.2.0",
  },
];
