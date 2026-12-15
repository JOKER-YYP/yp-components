import type { ApiRow } from "../button/api";

export const qrcodePropRows: ApiRow[] = [
  {
    name: "value",
    type: "string | string[]",
    defaultValue: "''",
    description: "扫码内容；支持 string[]",
    version: "0.1.0",
  },
  {
    name: "size",
    type: "number",
    defaultValue: "160",
    description: "边长(px)",
    version: "0.1.0",
  },
  {
    name: "color",
    type: "string",
    defaultValue: "'#000'",
    description: "前景色",
    version: "0.1.0",
  },
  {
    name: "bgColor / backgroundColor",
    type: "string",
    defaultValue: "'#fff'",
    description: "背景色；backgroundColor 为 别名",
    version: "0.1.0",
  },
  {
    name: "errorLevel / level / errorCorrectionLevel",
    type: `'L' | 'M' | 'Q' | 'H'`,
    defaultValue: "'M'",
    description: "纠错等级；level 为 别名，errorCorrectionLevel 为 别名",
    version: "0.1.0",
  },
  {
    name: "boostLevel",
    type: "boolean",
    defaultValue: "true",
    description: "允许按版本抬升纠错等级",
    version: "0.1.0",
  },
  {
    name: "type",
    type: `'canvas' | 'svg'`,
    defaultValue: "'canvas'",
    description: "渲染类型",
    version: "0.1.0",
  },
  {
    name: "icon / iconSrc",
    type: "string",
    defaultValue: "—",
    description: "中心 Logo 图片地址；iconSrc 为 别名",
    version: "0.1.0",
  },
  {
    name: "iconSize",
    type: "number | { width, height }",
    defaultValue: "size*0.25",
    description: "Logo 尺寸",
    version: "0.1.0",
  },
  {
    name: "iconBackgroundColor",
    type: "string",
    defaultValue: "'#fff'",
    description: "Logo 底板色",
    version: "0.1.0",
  },
  {
    name: "iconBorderRadius",
    type: "number",
    defaultValue: "4",
    description: "Logo 底板圆角",
    version: "0.1.0",
  },
  {
    name: "bordered / borderless",
    type: "boolean",
    defaultValue: "true / false",
    description: "是否有边框；borderless 为 反义别名",
    version: "0.1.0",
  },
  {
    name: "marginSize",
    type: "number",
    defaultValue: "1",
    description: "静区模块数",
    version: "0.1.0",
  },
  {
    name: "padding",
    type: "number",
    defaultValue: "0",
    description: "外层内边距 px",
    version: "0.1.0",
  },
  {
    name: "status",
    type: `'active' | 'expired' | 'loading' | 'scanned'`,
    defaultValue: "'active'",
    description: "二维码状态",
    version: "0.1.0",
  },
  {
    name: "statusRender",
    type: "(info) => VNode",
    defaultValue: "—",
    description: "自定义状态渲染；Vue 亦可用 #status 插槽",
    version: "0.1.0",
  },
];

export const qrcodeEventRows: ApiRow[] = [
  {
    name: "refresh",
    type: "() => void",
    defaultValue: "—",
    description: "过期态点击刷新（Vue）；React 为 onRefresh",
    version: "0.1.0",
  },
];

export const qrcodeSlotRows: ApiRow[] = [
  {
    name: "status",
    type: "{ status, onRefresh }",
    defaultValue: "—",
    description: "自定义状态遮罩内容",
    version: "0.1.0",
  },
];

export const qrcodeExposeRows: ApiRow[] = [
  {
    name: "toDataURL",
    type: "(type?, quality?) => string",
    defaultValue: "—",
    description: "导出 DataURL（canvas）或 SVG data URL",
    version: "0.1.0",
  },
  {
    name: "download",
    type: "(fileName?) => void",
    defaultValue: "—",
    description: "触发浏览器下载",
    version: "0.1.0",
  },
];
