import type { ApiRow } from "../button/api";

export const scrollbarPropRows: ApiRow[] = [
  {
    name: "height",
    type: "number | string",
    defaultValue: "—",
    description: "固定高度",
    version: "0.1.0",
  },
  {
    name: "maxHeight",
    type: "number | string",
    defaultValue: "—",
    description: "最大高度，内容超出才滚动",
    version: "0.1.0",
  },
  {
    name: "width / maxWidth",
    type: "number | string",
    defaultValue: "—",
    description: "宽度 / 最大宽度",
    version: "0.1.0",
  },
  {
    name: "native",
    type: "boolean",
    defaultValue: "false",
    description: "使用原生滚动条样式",
    version: "0.1.0",
  },
  {
    name: "always",
    type: "boolean",
    defaultValue: "false",
    description: '始终显示滚动条；等价 trigger="always"',
    version: "0.1.0",
  },
  {
    name: "trigger / visibility",
    type: `'hover' | 'always' | 'none' | 'hide'`,
    defaultValue: `'hover'`,
    description: "显示时机",
    version: "0.1.0",
  },
  {
    name: "xScrollable",
    type: "boolean",
    defaultValue: "true",
    description: "是否允许横向滚动",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "禁用滚动",
    version: "0.1.0",
  },
  {
    name: "noresize / autoresize",
    type: "boolean",
    defaultValue: "false / true",
    description: "是否监听尺寸变化",
    version: "0.1.0",
  },
  {
    name: "minSize / thumbMinSize",
    type: "number",
    defaultValue: "20",
    description: "滑块最小尺寸 px",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `number | 'small' | 'default' | 'large'`,
    defaultValue: `'default'`,
    description: "轨道厚度",
    version: "0.1.0",
  },
  {
    name: "wrapClass / wrapStyle",
    type: "string / CSSProperties",
    defaultValue: "—",
    description: "滚动包裹层 class / style",
    version: "0.1.0",
  },
  {
    name: "viewClass / contentClass / viewStyle / contentStyle",
    type: "string / CSSProperties",
    defaultValue: "—",
    description: "内容层 class / style",
    version: "0.1.0",
  },
  {
    name: "tag / viewTag",
    type: "string",
    defaultValue: `'div'`,
    description: "内容区标签",
    version: "0.1.0",
  },
  {
    name: "yPlacement / xPlacement",
    type: `'left'|'right' / 'top'|'bottom'`,
    defaultValue: `'right' / 'bottom'`,
    description: "轨道位置",
    version: "0.1.0",
  },
  {
    name: "mask",
    type: `boolean | 'top'|'bottom'|'left'|'right' | array`,
    defaultValue: "false",
    description: "边缘渐变遮罩",
    version: "0.1.0",
  },
  {
    name: "distance",
    type: "number",
    defaultValue: "0",
    description: "触发 end-reached 的阈值距离",
    version: "0.1.0",
  },
  {
    name: "tabindex",
    type: "number | string",
    defaultValue: "—",
    description: "包裹层 tabindex",
    version: "0.1.0",
  },
];

export const scrollbarEventRows: ApiRow[] = [
  {
    name: "scroll",
    type: "({ scrollTop, scrollLeft }) => void",
    defaultValue: "—",
    description: "滚动时触发",
    version: "0.1.0",
  },
  {
    name: "endReached / end-reached",
    type: `(direction: 'top'|'bottom'|'left'|'right') => void`,
    defaultValue: "—",
    description: "滚到边缘时触发",
    version: "0.1.0",
  },
];

export const scrollbarMethodRows: ApiRow[] = [
  {
    name: "scrollTo",
    type: "(options | x, y?) => void",
    defaultValue: "—",
    description: "滚动到指定位置；默认 smooth，可传 behavior",
    version: "0.1.0",
  },
  {
    name: "scrollBy",
    type: "(options | x, y?) => void",
    defaultValue: "—",
    description: "相对滚动；默认 smooth",
    version: "0.1.0",
  },
  {
    name: "setScrollTop / setScrollLeft",
    type: `(n, behavior?: 'smooth'|'auto') => void`,
    defaultValue: `'smooth'`,
    description: "设置纵向 / 横向滚动距离，默认平滑过渡",
    version: "0.1.0",
  },
  {
    name: "scrollToEdge",
    type: `(position, behavior?) => void`,
    defaultValue: `'smooth'`,
    description: "滚到某一边，默认平滑过渡",
    version: "0.1.0",
  },
  {
    name: "update",
    type: "() => void",
    defaultValue: "—",
    description: "手动刷新滑块尺寸",
    version: "0.1.0",
  },
  {
    name: "getValues",
    type: "() => PositionValues",
    defaultValue: "—",
    description: "获取滚动度量",
    version: "0.1.0",
  },
  {
    name: "wrapRef",
    type: "HTMLElement",
    defaultValue: "—",
    description: "滚动包裹层引用",
    version: "0.1.0",
  },
];

export const scrollbarSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "可滚动内容",
    version: "0.1.0",
  },
];
