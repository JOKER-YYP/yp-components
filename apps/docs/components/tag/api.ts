import type { ApiRow } from "../button/api";

export const tagPropRows: ApiRow[] = [
  {
    name: "theme / type",
    type: `'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'error'`,
    defaultValue: `'default'`,
    description: "主题色；type 为 别名；error ≡ danger",
    version: "0.1.0",
  },
  {
    name: "variant / effect",
    type: `'dark' | 'light' | 'outline' | 'solid' | 'light-outline' | 'filled' | 'plain'…`,
    defaultValue: `'light'`,
    description:
      "变体；effect 为 别名；filled≡light，plain/outlined≡outline，dark≈solid",
    version: "0.1.0",
  },
  {
    name: "size",
    type: `'tiny' | 'small' | 'medium' | 'large' | 'sm' | 'md' | 'lg'`,
    defaultValue: `'md'`,
    description: "尺寸（含 tiny）",
    version: "0.1.0",
  },
  {
    name: "shape / round",
    type: `'square' | 'round' | 'mark' / boolean`,
    defaultValue: `'square'`,
    description: "形状；round 布尔为 别名",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示边框；false 无边框",
    version: "0.1.0",
  },
  {
    name: "hit",
    type: "boolean",
    defaultValue: "false",
    description: "高亮描边",
    version: "0.1.0",
  },
  {
    name: "strong",
    type: "boolean",
    defaultValue: "false",
    description: "加粗",
    version: "0.1.0",
  },
  {
    name: "closable",
    type: "boolean",
    defaultValue: "false",
    description: "是否可关闭",
    version: "0.1.0",
  },
  {
    name: "checkable / checked / defaultChecked",
    type: "boolean",
    defaultValue: "false",
    description: "可选中；支持 v-model:checked",
    version: "0.1.0",
  },
  {
    name: "color",
    type: "string | { color?, borderColor?, textColor? }",
    defaultValue: "—",
    description: "自定义颜色；对象为 写法",
    version: "0.1.0",
  },
  {
    name: "maxWidth",
    type: "number | string",
    defaultValue: "—",
    description: "最大宽度，超出省略",
    version: "0.1.0",
  },
  {
    name: "content",
    type: "string",
    defaultValue: "—",
    description: "文本内容；也可用默认插槽",
    version: "0.1.0",
  },
  {
    name: "title",
    type: "string | boolean",
    defaultValue: "—",
    description: "原生 title；有 maxWidth 时默认取文本",
    version: "0.1.0",
  },
  {
    name: "href / target",
    type: "string",
    defaultValue: "—",
    description: "有 href 时渲染为 a",
    version: "0.1.0",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "禁用",
    version: "0.1.0",
  },
];

export const tagSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "标签内容",
    version: "0.1.0",
  },
  {
    name: "icon",
    type: "slot",
    defaultValue: "—",
    description: "左侧图标",
    version: "0.1.0",
  },
  {
    name: "closeIcon",
    type: "slot",
    defaultValue: "—",
    description: "自定义关闭图标",
    version: "0.1.0",
  },
];

export const tagEventRows: ApiRow[] = [
  {
    name: "close",
    type: "(event: MouseEvent) => void",
    defaultValue: "—",
    description: "点击关闭时触发",
    version: "0.1.0",
  },
  {
    name: "click",
    type: "(event: MouseEvent) => void",
    defaultValue: "—",
    description: "点击标签时触发",
    version: "0.1.0",
  },
  {
    name: "update:checked / change",
    type: "(checked: boolean) => void",
    defaultValue: "—",
    description: "可选中标签切换；React 为 onCheckedChange",
    version: "0.1.0",
  },
];
