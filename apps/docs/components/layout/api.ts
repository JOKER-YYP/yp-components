import type { ApiRow } from "../button/api";

export const layoutPropRows: ApiRow[] = [
  {
    name: "direction",
    type: `'horizontal' | 'vertical'`,
    defaultValue: "有 Sider 时 horizontal，否则 vertical",
    description: "子元素排列方向",
    version: "0.1.0",
  },
  {
    name: "hasSider / has-sider",
    type: "boolean",
    defaultValue: "自动检测",
    description: "是否包含侧栏；要求显式设置，本库也可自动检测 Sider",
    version: "0.1.0",
  },
  {
    name: "position",
    type: `'static' | 'absolute'`,
    defaultValue: `'static'`,
    description: "position：absolute 时铺满父容器",
    version: "0.1.0",
  },
  {
    name: "siderPlacement / sider-placement",
    type: `'left' | 'right'`,
    defaultValue: `'left'`,
    description: "侧栏所在侧",
    version: "0.1.0",
  },
  {
    name: "embedded",
    type: "boolean",
    defaultValue: "false",
    description: "embedded：更深背景",
    version: "0.1.0",
  },
];

export const headerPropRows: ApiRow[] = [
  {
    name: "height",
    type: "number | string",
    defaultValue: "56px",
    description: "顶栏高度",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "是否显示底边框",
    version: "0.1.0",
  },
  {
    name: "inverted",
    type: "boolean",
    defaultValue: "false",
    description: "反色背景",
    version: "0.1.0",
  },
  {
    name: "position",
    type: `'static' | 'absolute'`,
    defaultValue: `'static'`,
    description: "定位模式",
    version: "0.1.0",
  },
];

export const footerPropRows: ApiRow[] = [
  {
    name: "height",
    type: "number | string",
    defaultValue: "—",
    description: "底栏高度",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "是否显示顶边框",
    version: "0.1.0",
  },
  {
    name: "inverted",
    type: "boolean",
    defaultValue: "false",
    description: "反色背景",
    version: "0.1.0",
  },
  {
    name: "position",
    type: `'static' | 'absolute'`,
    defaultValue: `'static'`,
    description: "定位模式",
    version: "0.1.0",
  },
];

export const contentPropRows: ApiRow[] = [
  {
    name: "position",
    type: `'static' | 'absolute'`,
    defaultValue: `'static'`,
    description: "定位模式",
    version: "0.1.0",
  },
  {
    name: "embedded",
    type: "boolean",
    defaultValue: "false",
    description: "嵌入式更深背景",
    version: "0.1.0",
  },
];

export const siderPropRows: ApiRow[] = [
  {
    name: "width",
    type: "number | string",
    defaultValue: "200",
    description: "展开宽度",
    version: "0.1.0",
  },
  {
    name: "collapsed",
    type: "boolean",
    defaultValue: "undefined",
    description: "受控折叠状态",
    version: "0.1.0",
  },
  {
    name: "defaultCollapsed / default-collapsed",
    type: "boolean",
    defaultValue: "false",
    description: "非受控默认折叠",
    version: "0.1.0",
  },
  {
    name: "collapsedWidth / collapsed-width",
    type: "number | string",
    defaultValue: "64",
    description: "折叠宽度；为 0 时出现零宽触发器",
    version: "0.1.0",
  },
  {
    name: "collapsible",
    type: "boolean",
    defaultValue: "false",
    description: "是否可折叠并显示触发器",
    version: "0.1.0",
  },
  {
    name: "showTrigger / show-trigger",
    type: `boolean | 'bar' | 'arrow-circle'`,
    defaultValue: "跟随 collapsible",
    description: "触发器显示控制",
    version: "0.1.0",
  },
  {
    name: "theme",
    type: `'light' | 'dark'`,
    defaultValue: `'dark'`,
    description: "侧栏主题",
    version: "0.1.0",
  },
  {
    name: "breakpoint",
    type: `'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'`,
    defaultValue: "undefined",
    description: "响应式断点，低于断点自动折叠",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "边框",
    version: "0.1.0",
  },
  {
    name: "inverted",
    type: "boolean",
    defaultValue: "false",
    description: "反色",
    version: "0.1.0",
  },
  {
    name: "collapseMode / collapse-mode",
    type: `'width' | 'transform'`,
    defaultValue: `'width'`,
    description: "折叠方式",
    version: "0.1.0",
  },
  {
    name: "reverseArrow / reverse-arrow",
    type: "boolean",
    defaultValue: "false",
    description: "右侧展开时反转箭头",
    version: "0.1.0",
  },
];

export const siderEventRows: ApiRow[] = [
  {
    name: "update:collapsed / collapse",
    type: "(collapsed: boolean, type?: clickTrigger | responsive) => void",
    defaultValue: "—",
    description: "折叠状态变化",
    version: "0.1.0",
  },
  {
    name: "breakpoint",
    type: "(broken: boolean) => void",
    defaultValue: "—",
    description: "断点变化回调",
    version: "0.1.0",
  },
];
