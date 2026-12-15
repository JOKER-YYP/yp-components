export interface ApiRow {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
  version: string;
}

export const buttonPropRows: ApiRow[] = [
  {
    name: "theme",
    type: `'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'`,
    defaultValue: `'default'`,
    description: "色板主题",
    version: "0.1.0",
  },
  {
    name: "type",
    type: `'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text' | 'link' | 'dashed'`,
    defaultValue: `—`,
    description:
      "风格类型；与 theme 同时存在时 theme 优先；text/link/dashed 会映射到 variant",
    version: "0.1.0",
  },
  {
    name: "variant",
    type: `'base' | 'solid' | 'outline' | 'dashed' | 'text' | 'link' | 'plain' | 'filled' | 'quaternary'`,
    defaultValue: `'base'`,
    description:
      "按钮形式：填充 / 描边 / 虚线 / 文字 / 链接 / 朴素 / 填充浅色 / 四级按钮",
    version: "0.1.0",
  },
  {
    name: "color",
    type: "string",
    defaultValue: "undefined",
    description:
      "自定义按钮颜色（支持 Hex / 色名 / RGB），自动推导 hover / active",
    version: "0.1.0",
  },
  {
    name: "danger",
    type: "boolean",
    defaultValue: "false",
    description: "危险按钮语法糖；设置后主题为 danger",
    version: "0.1.0",
  },
  {
    name: "shape",
    type: `'rectangle' | 'square' | 'round' | 'circle' | 'default'`,
    defaultValue: `'rectangle'`,
    description: "按钮形状；default 等同 rectangle",
    version: "0.1.0",
  },
  {
    name: "round",
    type: "boolean",
    defaultValue: "false",
    description: "是否圆角按钮（语法糖）",
    version: "0.1.0",
  },
  {
    name: "circle",
    type: "boolean",
    defaultValue: "false",
    description: "是否圆形按钮（语法糖）",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'sm' | 'md' | 'lg' | 'small' | 'medium' | 'large'`,
    defaultValue: `'md'`,
    description: "按钮尺寸",
    version: "0.1.0",
  },
  {
    name: "block",
    type: "boolean",
    defaultValue: "false",
    description: "是否为块级按钮，宽度撑满父容器",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示边框",
    version: "0.1.0",
  },
  {
    name: "dashed",
    type: "boolean",
    defaultValue: "false",
    description: "是否虚线按钮（语法糖，等价 variant=dashed）",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "是否禁用",
    version: "0.1.0",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "是否加载中",
    version: "0.1.0",
  },
  {
    name: "ghost",
    type: "boolean",
    defaultValue: "false",
    description: "是否幽灵按钮（透明背景，适合有色底）",
    version: "0.1.0",
  },
  {
    name: "plain",
    type: "boolean",
    defaultValue: "false",
    description: "是否朴素按钮",
    version: "0.1.0",
  },
  {
    name: "text",
    type: "boolean",
    defaultValue: "false",
    description: "是否文字按钮",
    version: "0.1.0",
  },
  {
    name: "bg",
    type: "boolean",
    defaultValue: "false",
    description: "文字按钮是否常显背景",
    version: "0.1.0",
  },
  {
    name: "link",
    type: "boolean",
    defaultValue: "false",
    description: "是否链接按钮",
    version: "0.1.0",
  },
  {
    name: "secondary",
    type: "boolean",
    defaultValue: "false",
    description: "次要按钮",
    version: "0.1.0",
  },
  {
    name: "quaternary",
    type: "boolean",
    defaultValue: "false",
    description: "四级按钮",
    version: "0.1.0",
  },
  {
    name: "strong",
    type: "boolean",
    defaultValue: "false",
    description: "文字加粗",
    version: "0.1.0",
  },
  {
    name: "iconPlacement / icon-placement",
    type: `'left' | 'right' | 'start' | 'end'`,
    defaultValue: `'left'`,
    description: "图标位置；start/end 分别映射 left/right",
    version: "0.1.0",
  },
  {
    name: "autoInsertSpace / auto-insert-space",
    type: "boolean",
    defaultValue: "false",
    description: "两个汉字之间是否自动插入空格",
    version: "0.1.0",
  },
  {
    name: "focusable",
    type: "boolean",
    defaultValue: "true",
    description: "是否可被聚焦",
    version: "0.1.0",
  },
  {
    name: "keyboard",
    type: "boolean",
    defaultValue: "true",
    description: "是否支持键盘触发（非 button 标签时 Enter/Space）",
    version: "0.1.0",
  },
  {
    name: "autofocus",
    type: "boolean",
    defaultValue: "false",
    description: "原生 autofocus",
    version: "0.1.0",
  },
  {
    name: "tag",
    type: `'button' | 'a' | 'div'`,
    defaultValue: `'button'`,
    description: "自定义渲染标签；存在 href 且未指定 tag 时默认为 a",
    version: "0.1.0",
  },
  {
    name: "href",
    type: "string",
    defaultValue: "undefined",
    description: "链接地址；指定后默认按 a 标签渲染",
    version: "0.1.0",
  },
  {
    name: "target",
    type: "string",
    defaultValue: "undefined",
    description: "a 标签 target，需配合 href",
    version: "0.1.0",
  },
  {
    name: "nativeType / htmlType / attr-type",
    type: `'button' | 'submit' | 'reset'`,
    defaultValue: `'button'`,
    description:
      "原生 button type（Vue nativeType / React htmlType attr-type）",
    version: "0.1.0",
  },
];

export const buttonEventRows: ApiRow[] = [
  {
    name: "click",
    type: "(event: MouseEvent) => void",
    defaultValue: "—",
    description: "点击按钮时触发；禁用或加载中不触发",
    version: "0.1.0",
  },
];

export const buttonSlotRows: ApiRow[] = [
  {
    name: "default / children",
    type: "slot / ReactNode",
    defaultValue: "—",
    description: "按钮内容",
    version: "0.1.0",
  },
  {
    name: "icon",
    type: "slot / ReactNode",
    defaultValue: "—",
    description: "按钮图标（React 使用 icon prop）",
    version: "0.1.0",
  },
  {
    name: "suffix",
    type: "slot / ReactNode",
    defaultValue: "—",
    description: "右侧内容（React 使用 suffix prop）",
    version: "0.1.0",
  },
  {
    name: "loading",
    type: "slot / ReactNode",
    defaultValue: "—",
    description: "自定义加载图标（React 使用 loadingIcon）",
    version: "0.1.0",
  },
];

export const buttonGroupPropRows: ApiRow[] = [
  {
    name: "size",
    type: `'sm' | 'md' | 'lg' | 'small' | 'medium' | 'large' | 'tiny'`,
    defaultValue: "undefined",
    description: "组内按钮统一尺寸；设定后覆盖子按钮 size",
    version: "0.1.0",
  },
  {
    name: "type",
    type: `'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text' | 'link' | 'dashed'`,
    defaultValue: "undefined",
    description: "组内按钮统一类型",
    version: "0.1.0",
  },
  {
    name: "theme",
    type: `'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'`,
    defaultValue: "undefined",
    description: "组内按钮统一主题",
    version: "0.1.0",
  },
  {
    name: "direction",
    type: `'horizontal' | 'vertical'`,
    defaultValue: `'horizontal'`,
    description: "排列方向",
    version: "0.1.0",
  },
  {
    name: "vertical",
    type: "boolean",
    defaultValue: "false",
    description: "是否垂直排列",
    version: "0.1.0",
  },
];

export const buttonGroupSlotRows: ApiRow[] = [
  {
    name: "default / children",
    type: "slot / ReactNode",
    defaultValue: "—",
    description: "按钮组成员，通常为多个 Button",
    version: "0.1.0",
  },
];
