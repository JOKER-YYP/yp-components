import type { ApiRow } from "../button/api";

export const skeletonPropRows: ApiRow[] = [
  {
    name: "active / animated",
    type: "boolean",
    defaultValue: "true",
    description: "是否开启动画",
    version: "0.1.0",
  },
  {
    name: "animation",
    type: "gradient | flashed | none",
    defaultValue: "由 active 推导",
    description: "动画类型；gradient 扫光，flashed 闪烁",
    version: "0.1.0",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "true",
    description: "为 true 显示骨架，为 false 显示默认插槽内容",
    version: "0.1.0",
  },
  {
    name: "avatar",
    type: "boolean | { shape, size }",
    defaultValue: "false",
    description: "头像占位",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "boolean | { width }",
    defaultValue: "true",
    description: "标题占位",
    version: "0.1.0",
  },
  {
    name: "paragraph",
    type: "boolean | { rows, width }",
    defaultValue: "true",
    description: "段落占位；width 可为数组逐行设置",
    version: "0.1.0",
  },
  {
    name: "rows",
    type: "number",
    defaultValue: "3",
    description: "段落行数；paragraph.rows 简写",
    version: "0.1.0",
  },
  {
    name: "round",
    type: "boolean",
    defaultValue: "false",
    description: "圆角段落/标题",
    version: "0.1.0",
  },
  {
    name: "sharp",
    type: "boolean",
    defaultValue: "false",
    description: "直角",
    version: "0.1.0",
  },
  {
    name: "theme",
    type: "text | avatar | paragraph | avatar-text | tab | article",
    defaultValue: "—",
    description: "快捷预设风格",
    version: "0.1.0",
  },
  {
    name: "rowCol",
    type: "SkeletonRowCol",
    defaultValue: "—",
    description: "自定义行列；数字表示列数，对象可设宽高/类型",
    version: "0.1.0",
  },
  {
    name: "count / repeat",
    type: "number",
    defaultValue: "1",
    description: "重复渲染次数",
    version: "0.1.0",
  },
  {
    name: "throttle",
    type: "number | { leading, trailing, initVal }",
    defaultValue: "0",
    description: "延迟显示/隐藏，避免闪烁；number ≡ leading",
    version: "0.1.0",
  },
  {
    name: "delay",
    type: "number",
    defaultValue: "0",
    description: "延迟显示骨架（ms），等价 throttle.leading",
    version: "0.1.0",
  },
  {
    name: "text / circle / width / height / size",
    type: "boolean | number | string",
    defaultValue: "—",
    description: "单块骨架模式",
    version: "0.1.0",
  },
];

export const skeletonSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "loading=false 时的真实内容",
    version: "0.1.0",
  },
  {
    name: "template",
    type: "slot",
    defaultValue: "—",
    description: "自定义骨架结构，配合 SkeletonItem",
    version: "0.1.0",
  },
];

export const skeletonItemPropRows: ApiRow[] = [
  {
    name: "variant",
    type: "p | text | h1 | h3 | caption | button | image | circle | rect | input",
    defaultValue: "text",
    description: "SkeletonItem 形态；另支持 input",
    version: "0.1.0",
  },
  {
    name: "active / animated / animation",
    type: "boolean | gradient | flashed | none",
    defaultValue: "—",
    description: "独立使用时的动画",
    version: "0.1.0",
  },
  {
    name: "size / shape / width / height / round / circle / block",
    type: "—",
    defaultValue: "—",
    description: "尺寸与形状",
    version: "0.1.0",
  },
];
