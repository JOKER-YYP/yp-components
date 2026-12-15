import type { ApiRow } from "../button/api";

const typeCol = `'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'secondary' | 'error'`;
const sizeCol = `'large' | 'default' | 'small' | 'lg' | 'md' | 'sm'`;
const ellipsisCol = `boolean | { rows?: number; row?: number; expandable?: boolean; collapsible?: boolean; onExpand?: (expanded: boolean) => void }`;
const copyableCol = `boolean | { text?: string; onCopy?: (text: string) => void }`;
const editableCol = `boolean | { editing?: boolean; text?: string; onChange?: (v: string) => void; onStart?: () => void; onEnd?: (v: string) => void; onCancel?: () => void }`;

export const titlePropRows: ApiRow[] = [
  {
    name: "level",
    type: `1-6 | 'h1'-'h6'`,
    defaultValue: "1",
    description: "标题级别",
    version: "0.1.0",
  },
  {
    name: "type / theme",
    type: typeCol,
    defaultValue: "—",
    description: "文本类型色；theme 为别名；error ≡ danger",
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
    name: "ellipsis",
    type: ellipsisCol,
    defaultValue: "false",
    description: "省略展示；支持多行与展开/收起",
    version: "0.1.0",
  },
  {
    name: "copyable",
    type: copyableCol,
    defaultValue: "false",
    description: "可复制",
    version: "0.1.0",
  },
  {
    name: "editable",
    type: editableCol,
    defaultValue: "false",
    description: "可编辑",
    version: "0.1.0",
  },
  {
    name: "strong / italic / underline / mark / code / keyboard / disabled",
    type: "boolean",
    defaultValue: "false",
    description: "装饰样式；mark 可为颜色字符串",
    version: "0.1.0",
  },
  {
    name: "deleted / delete",
    type: "boolean",
    defaultValue: "false",
    description: "删除线；delete 为别名",
    version: "0.1.0",
  },
];

export const textPropRows: ApiRow[] = [
  {
    name: "type / theme",
    type: typeCol,
    defaultValue: "—",
    description: "文本类型色",
    version: "0.1.0",
  },
  {
    name: "size",
    type: sizeCol,
    defaultValue: "—",
    description: "字号",
    version: "0.1.0",
  },
  {
    name: "content",
    type: "string",
    defaultValue: "—",
    description: "文本内容",
    version: "0.1.0",
  },
  {
    name: "ellipsis",
    type: ellipsisCol,
    defaultValue: "false",
    description: "省略展示",
    version: "0.1.0",
  },
  {
    name: "copyable",
    type: copyableCol,
    defaultValue: "false",
    description: "可复制",
    version: "0.1.0",
  },
  {
    name: "editable",
    type: editableCol,
    defaultValue: "false",
    description: "可编辑",
    version: "0.1.0",
  },
  {
    name: "strong / italic / underline / mark / code / keyboard / disabled / deleted",
    type: "boolean",
    defaultValue: "false",
    description: "装饰样式",
    version: "0.1.0",
  },
];

export const paragraphPropRows: ApiRow[] = [
  {
    name: "type / theme",
    type: typeCol,
    defaultValue: "—",
    description: "文本类型色",
    version: "0.1.0",
  },
  {
    name: "content",
    type: "string",
    defaultValue: "—",
    description: "段落内容",
    version: "0.1.0",
  },
  {
    name: "ellipsis",
    type: ellipsisCol,
    defaultValue: "false",
    description: "省略展示",
    version: "0.1.0",
  },
  {
    name: "copyable / editable",
    type: "boolean | object",
    defaultValue: "false",
    description: "复制 / 编辑",
    version: "0.1.0",
  },
];

export const linkPropRows: ApiRow[] = [
  {
    name: "href",
    type: "string",
    defaultValue: "—",
    description: "链接地址",
    version: "0.1.0",
  },
  {
    name: "target",
    type: "string",
    defaultValue: "—",
    description: "打开方式",
    version: "0.1.0",
  },
  {
    name: "type / theme",
    type: typeCol,
    defaultValue: "—",
    description: "链接色",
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
    name: "underline",
    type: "boolean",
    defaultValue: "true",
    description: "下划线",
    version: "0.1.0",
  },
];
