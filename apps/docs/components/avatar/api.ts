import type { ApiRow } from "../button/api";

export const avatarPropRows: ApiRow[] = [
  {
    name: "size",
    type: `'sm' | 'md' | 'lg' | number | string`,
    defaultValue: "'md'",
    description:
      "尺寸；支持像素数字或 CSS 字符串（如 100px）；兼容 small/medium/large",
    version: "0.1.0",
  },
  {
    name: "shape",
    type: `'circle' | 'square' | 'round'`,
    defaultValue: "'circle'",
    description: "形状；round 映射为圆角方头",
    version: "0.1.0",
  },
  {
    name: "src / image",
    type: "string",
    defaultValue: "—",
    description: "图片地址；image 为 别名",
    version: "0.1.0",
  },
  {
    name: "srcSet",
    type: "string",
    defaultValue: "—",
    description: "原生 srcset",
    version: "0.1.0",
  },
  {
    name: "alt",
    type: "string",
    defaultValue: "—",
    description: "图片 alt；无图时可作文案回退",
    version: "0.1.0",
  },
  {
    name: "fit / objectFit",
    type: `'fill' | 'contain' | 'cover' | 'none' | 'scale-down'`,
    defaultValue: "'cover'",
    description: "图片 object-fit；fit ，objectFit",
    version: "0.1.0",
  },
  {
    name: "gap",
    type: "number",
    defaultValue: "4",
    description: "字符头像左右留白，用于自动缩放",
    version: "0.1.0",
  },
  {
    name: "color / textColor",
    type: "string",
    defaultValue: "—",
    description: "背景色 / 文字色",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "是否描边",
    version: "0.1.0",
  },
  {
    name: "fallbackSrc",
    type: "string",
    defaultValue: "—",
    description: "主图失败后的备用图",
    version: "0.1.0",
  },
  {
    name: "hideOnLoadFailed",
    type: "boolean",
    defaultValue: "false",
    description: "加载失败隐藏图片并回退内容",
    version: "0.1.0",
  },
  {
    name: "lazy",
    type: "boolean",
    defaultValue: "false",
    description: "原生 loading=lazy",
    version: "0.1.0",
  },
  {
    name: "crossOrigin / draggable",
    type: "string / boolean",
    defaultValue: "—",
    description: "透传图片 CORS / 拖拽",
    version: "0.1.0",
  },
];

export const avatarGroupPropRows: ApiRow[] = [
  {
    name: "max / maxCount",
    type: "number",
    defaultValue: "—",
    description: "最多展示数，超出显示 +N；maxCount 为 别名",
    version: "0.1.0",
  },
  {
    name: "gap",
    type: "number",
    defaultValue: "-8",
    description: "头像间距（负值重叠）",
    version: "0.1.0",
  },
  {
    name: "size / shape",
    type: "同 Avatar",
    defaultValue: "—",
    description: "组内默认尺寸与形状，子项未设置时继承",
    version: "0.1.0",
  },
  {
    name: "cascading",
    type: `'left-up' | 'right-up'`,
    defaultValue: "'right-up'",
    description: "层叠方向",
    version: "0.1.0",
  },
];

export const avatarEventRows: ApiRow[] = [
  {
    name: "error",
    type: "(e: Event) => void",
    defaultValue: "—",
    description: "图片加载失败",
    version: "0.1.0",
  },
  {
    name: "load",
    type: "(e: Event) => void",
    defaultValue: "—",
    description: "图片加载成功",
    version: "0.1.0",
  },
];

export const avatarSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "—",
    defaultValue: "—",
    description: "字符 / 自定义内容；图片失败时作为回退",
    version: "0.1.0",
  },
  {
    name: "icon",
    type: "—",
    defaultValue: "—",
    description: "图标头像内容",
    version: "0.1.0",
  },
];
