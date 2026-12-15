import type { ApiRow } from "../button/api";

export const floatButtonPropRows: ApiRow[] = [
  {
    name: "shape",
    type: `'circle' | 'square'`,
    defaultValue: "'circle'",
    description: "形状",
    version: "0.1.0",
  },
  {
    name: "type",
    type: `'default' | 'primary' | ComponentTheme`,
    defaultValue: "'default'",
    description: "类型 / 主题色",
    version: "0.1.0",
  },
  {
    name: "description / content / text",
    type: "string",
    defaultValue: "—",
    description: "描述文案；方形时展示",
    version: "0.1.0",
  },
  {
    name: "tooltip",
    type: "string",
    defaultValue: "—",
    description: "原生 title 提示",
    version: "0.1.0",
  },
  {
    name: "href / target",
    type: "string",
    defaultValue: "—",
    description: "链接模式",
    version: "0.1.0",
  },
  {
    name: "badge",
    type: "number | boolean",
    defaultValue: "—",
    description: "徽标；true 为圆点",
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
    name: "htmlType",
    type: `'button' | 'submit' | 'reset'`,
    defaultValue: "'button'",
    description: "原生 button type",
    version: "0.1.0",
  },
  {
    name: "position",
    type: `'fixed' | 'absolute' | 'relative'`,
    defaultValue: "'fixed'",
    description: "定位方式",
    version: "0.1.0",
  },
  {
    name: "left / right / top / bottom",
    type: "number | string",
    defaultValue: "right/bottom 24/48",
    description: "定位偏移",
    version: "0.1.0",
  },
  {
    name: "width / height",
    type: "number | string",
    defaultValue: "40",
    description: "尺寸",
    version: "0.1.0",
  },
  {
    name: "draggable",
    type: `boolean | 'all' | 'horizontal' | 'vertical'`,
    defaultValue: "false",
    description: "可拖拽；true/all 自由拖，可限制单轴",
    version: "0.1.0",
  },
  {
    name: "magnet / adsorb",
    type: `boolean | 'x' | 'y' | 'xy' | 'both' | 'left' | 'right' | 'top' | 'bottom'`,
    defaultValue: `'x'（开启拖拽时）`,
    description:
      "松手贴边：默认左右；y 上下；xy/both 四边；也可指定单边；false 关闭",
    version: "0.1.0",
  },
  {
    name: "magnetDistance / adsorbOffset / edgeOffset",
    type: "number",
    defaultValue: "16",
    description: "贴边距离（px）",
    version: "0.1.0",
  },
  {
    name: "bounds / xBounds / yBounds",
    type: "number | [x,y] | {left,right,top,bottom}",
    defaultValue: "0",
    description: "拖拽边界内边距，不超出内容区域",
    version: "0.1.0",
  },
];

export const floatButtonGroupPropRows: ApiRow[] = [
  {
    name: "trigger / menuTrigger",
    type: `'click' | 'hover'`,
    defaultValue: "—",
    description: "菜单模式触发；未设则为平铺组",
    version: "0.1.0",
  },
  {
    name: "open / showMenu",
    type: "boolean",
    defaultValue: "—",
    description: "受控展开",
    version: "0.1.0",
  },
  {
    name: "placement",
    type: `'top' | 'bottom' | 'left' | 'right'`,
    defaultValue: "'top'",
    description: "子菜单方向",
    version: "0.1.0",
  },
  {
    name: "shape / type",
    type: "同 FloatButton",
    defaultValue: "'circle' / 'default'",
    description: "子项默认形状与类型",
    version: "0.1.0",
  },
  {
    name: "position / left / right / top / bottom",
    type: "同 FloatButton",
    defaultValue: "fixed + 右下",
    description: "组定位",
    version: "0.1.0",
  },
];

export const floatButtonEventRows: ApiRow[] = [
  {
    name: "click",
    type: "(e) => void",
    defaultValue: "—",
    description: "点击（拖拽后不会误触）",
    version: "0.1.0",
  },
  {
    name: "dragStart / dragEnd",
    type: "(e) / ({ left, top, e })",
    defaultValue: "—",
    description: "拖拽开始 / 结束（含最终坐标）",
    version: "0.1.0",
  },
  {
    name: "update:open / update:showMenu / openChange",
    type: "(open) => void",
    defaultValue: "—",
    description: "组展开变化",
    version: "0.1.0",
  },
];

export const floatButtonSlotRows: ApiRow[] = [
  {
    name: "default / icon",
    type: "slot",
    defaultValue: "—",
    description: "图标内容",
    version: "0.1.0",
  },
  {
    name: "description",
    type: "slot",
    defaultValue: "—",
    description: "描述",
    version: "0.1.0",
  },
  {
    name: "icon（Group）",
    type: "slot",
    defaultValue: "+ / ×",
    description: "菜单触发按钮图标",
    version: "0.1.0",
  },
];
