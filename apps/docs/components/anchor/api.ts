import type { ApiRow } from "../button/api";

export const anchorPropRows: ApiRow[] = [
  {
    name: "items",
    type: "AnchorItem[]",
    defaultValue: "[]",
    description: "数据项；支持 children 嵌套",
    version: "0.1.0",
  },
  {
    name: "affix",
    type: "boolean",
    defaultValue: "false",
    description: "吸顶（sticky），本库默认关",
    version: "0.1.0",
  },
  {
    name: "offsetTop",
    type: "number",
    defaultValue: "0",
    description: "吸顶 / 激活计算距顶偏移",
    version: "0.1.0",
  },
  {
    name: "targetOffset / offset",
    type: "number",
    defaultValue: "同 offsetTop",
    description: "点击滚动偏移；offset 为 别名",
    version: "0.1.0",
  },
  {
    name: "bounds / bound",
    type: "number",
    defaultValue: "5",
    description: "激活判定边界；bound 为别名",
    version: "0.1.0",
  },
  {
    name: "getContainer / container / listenTo",
    type: "string | Element | (() => Element)",
    defaultValue: "window",
    description: "滚动容器",
    version: "0.1.0",
  },
  {
    name: "direction",
    type: `'vertical' | 'horizontal'`,
    defaultValue: "'vertical'",
    description: "方向",
    version: "0.1.0",
  },
  {
    name: "type",
    type: `'default' | 'rail' | 'underline' | 'block'`,
    defaultValue: "'default'",
    description: "样式：轨道墨条 / 下划线 / 块状",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'sm' | 'md' | 'lg'`,
    defaultValue: "'md'",
    description: "尺寸",
    version: "0.1.0",
  },
  {
    name: "marker / showRail",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示激活指示轨",
    version: "0.1.0",
  },
  {
    name: "showBackground",
    type: "boolean",
    defaultValue: "false",
    description: "块状背景高亮",
    version: "0.1.0",
  },
  {
    name: "replace",
    type: "boolean",
    defaultValue: "false",
    description: "history.replaceState",
    version: "0.1.0",
  },
  {
    name: "ignoreGap",
    type: "boolean",
    defaultValue: "false",
    description: "忽略章节间隙精确贴合",
    version: "0.1.0",
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "300",
    description: "滚动动画时长（ms）",
    version: "0.1.0",
  },
  {
    name: "activeHref",
    type: "string",
    defaultValue: "—",
    description: "受控当前链接",
    version: "0.1.0",
  },
  {
    name: "getCurrentAnchor",
    type: "(activeLink) => string",
    defaultValue: "—",
    description: "自定义高亮链接",
    version: "0.1.0",
  },
];

export const anchorItemRows: ApiRow[] = [
  {
    name: "key",
    type: "string | number",
    defaultValue: "href",
    description: "唯一键",
    version: "0.1.0",
  },
  {
    name: "href",
    type: "string",
    defaultValue: "—",
    description: "锚点链接（含 #id）",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "string",
    defaultValue: "—",
    description: "展示文案",
    version: "0.1.0",
  },
  {
    name: "children",
    type: "AnchorItem[]",
    defaultValue: "—",
    description: "子锚点",
    version: "0.1.0",
  },
  {
    name: "target",
    type: "string",
    defaultValue: "—",
    description: "a.target",
    version: "0.1.0",
  },
  {
    name: "replace",
    type: "boolean",
    defaultValue: "—",
    description: "该项 replace 历史",
    version: "0.1.0",
  },
  {
    name: "targetOffset",
    type: "number",
    defaultValue: "—",
    description: "该项滚动偏移",
    version: "0.1.0",
  },
  {
    name: "customScroll",
    type: "boolean",
    defaultValue: "false",
    description: "不走 JS 平滑滚动",
    version: "0.1.0",
  },
];

export const anchorEventRows: ApiRow[] = [
  {
    name: "change",
    type: "(current, prev) => void",
    defaultValue: "—",
    description: "激活链接变化",
    version: "0.1.0",
  },
  {
    name: "click",
    type: "({ e, href, title }) => void",
    defaultValue: "—",
    description: "点击链接；可 e.preventDefault() 拦截",
    version: "0.1.0",
  },
  {
    name: "update:activeHref",
    type: "(href) => void",
    defaultValue: "—",
    description: "受控同步",
    version: "0.1.0",
  },
];

export const anchorSlotRows: ApiRow[] = [
  {
    name: "cursor",
    type: "slot",
    defaultValue: "—",
    description: "自定义左侧游标",
    version: "0.1.0",
  },
];

export const anchorExposeRows: ApiRow[] = [
  {
    name: "scrollTo",
    type: "(href: string) => void",
    defaultValue: "—",
    description: "/ 手动滚动到指定锚点",
    version: "0.1.0",
  },
];
