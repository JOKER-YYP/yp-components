import type { ApiRow } from "../button/api";

export const codePropRows: ApiRow[] = [
  {
    name: "code",
    type: "string",
    defaultValue: `''`,
    description: "代码内容；也可用默认插槽 / children",
    version: "0.1.0",
  },
  {
    name: "language / lang",
    type: "string",
    defaultValue: "—",
    description: "语言标识",
    version: "0.1.0",
  },
  {
    name: "inline / block",
    type: "boolean",
    defaultValue: "false / true",
    description: "行内 / 块级；inline 优先",
    version: "0.1.0",
  },
  {
    name: "trim",
    type: "boolean",
    defaultValue: "true",
    description: "是否 trim 首尾空白",
    version: "0.1.0",
  },
  {
    name: "wordWrap",
    type: "boolean",
    defaultValue: "false",
    description: "过长自动换行",
    version: "0.1.0",
  },
  {
    name: "showLineNumbers",
    type: "boolean",
    defaultValue: "false",
    description: "显示行号；inline / wordWrap 时不生效",
    version: "0.1.0",
  },
  {
    name: "uri",
    type: "boolean",
    defaultValue: "false",
    description: "code 是否 URI 编码，需 decode",
    version: "0.1.0",
  },
  {
    name: "hljs / highlighter",
    type: "object / (code, lang) => html",
    defaultValue: "—",
    description: "外置 highlight.js 或自定义高亮（同款不内置 hljs）",
    version: "0.1.0",
  },
  {
    name: "copyable",
    type: "boolean | { text?, tooltips?, onCopy? }",
    defaultValue: "false",
    description: "是否可复制",
    version: "0.1.0",
  },
  {
    name: "showHeader / header",
    type: "boolean / boolean | string",
    defaultValue: "false",
    description: "块级头部（语言 + 复制）； CodeHighlighter",
    version: "0.1.0",
  },
  {
    name: "theme / dark",
    type: "'light' | 'dark' / boolean",
    defaultValue: "'light' / false",
    description: "外观主题；dark 或 theme=\"dark\" 为黑底代码块",
    version: "0.1.0",
  },
  {
    name: "editable",
    type: "boolean",
    defaultValue: "false",
    description: "块级可编辑；配合 v-model:code / onChange；行内模式忽略",
    version: "0.1.0",
  },
];

export const codeEventRows: ApiRow[] = [
  {
    name: "copy",
    type: "(text: string) => void",
    defaultValue: "—",
    description: "复制成功回调",
    version: "0.1.0",
  },
  {
    name: "update:code / change",
    type: "(value: string) => void",
    defaultValue: "—",
    description: "可编辑时内容变化（Vue v-model:code；React onChange）",
    version: "0.1.0",
  },
];

export const codeExposeRows: ApiRow[] = [
  {
    name: "copy",
    type: "() => Promise<void>",
    defaultValue: "—",
    description: "手动触发复制",
    version: "0.1.0",
  },
];

export const codeSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "—",
    defaultValue: "—",
    description: "代码内容（未传 code 时）",
    version: "0.1.0",
  },
];
