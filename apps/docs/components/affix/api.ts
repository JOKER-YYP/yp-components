import type { ApiRow } from "../button/api";

export const affixPropRows: ApiRow[] = [
  {
    name: "offsetTop / offsetBottom",
    type: "number",
    defaultValue: "0 / —",
    description: "距顶 / 距底触发并固定",
    version: "0.1.0",
  },
  {
    name: "offset / position",
    type: `number / 'top' | 'bottom'`,
    defaultValue: "0 / 'top'",
    description: "偏移与方位",
    version: "0.1.0",
  },
  {
    name: "top / bottom / triggerTop / triggerBottom",
    type: "number",
    defaultValue: "—",
    description: "固定落点与触发距离，互为回退",
    version: "0.1.0",
  },
  {
    name: "target",
    type: "string | Element | (() => Element)",
    defaultValue: "window",
    description: "滚动目标",
    version: "0.1.0",
  },
  {
    name: "container / listenTo",
    type: "string | Element | (() => Element)",
    defaultValue: "—",
    description: "滚动容器别名",
    version: "0.1.0",
  },
  {
    name: "boundary",
    type: "string | Element | (() => Element)",
    defaultValue: "—",
    description: "显式边界容器（限制固钉不超出）",
    version: "0.1.0",
  },
  {
    name: "zIndex",
    type: "number | string",
    defaultValue: "主题 --yp-z-affix",
    description: "固钉层级",
    version: "0.1.0",
  },
  {
    name: "positionType",
    type: `'fixed' | 'absolute'`,
    defaultValue: "'fixed'",
    description: "固定后的 CSS position",
    version: "0.1.0",
  },
];

export const affixEventRows: ApiRow[] = [
  {
    name: "change",
    type: "(fixed: boolean) => void",
    defaultValue: "—",
    description: "固定状态变化",
    version: "0.1.0",
  },
  {
    name: "fixed-change",
    type: "(fixed, { top }) => void",
    defaultValue: "—",
    description: "onFixedChange",
    version: "0.1.0",
  },
  {
    name: "scroll",
    type: "({ scrollTop, fixed }) => void",
    defaultValue: "—",
    description: "滚动时触发",
    version: "0.1.0",
  },
];

export const affixExposeRows: ApiRow[] = [
  {
    name: "update / updatePosition / updateRoot",
    type: "() => void",
    defaultValue: "—",
    description: "手动刷新固钉状态",
    version: "0.1.0",
  },
];
