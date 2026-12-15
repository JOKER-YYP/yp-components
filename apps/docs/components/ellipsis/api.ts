import type { ApiRow } from "../button/api";

export const ellipsisPropRows: ApiRow[] = [
  {
    name: "lines / lineClamp",
    type: "number | string",
    defaultValue: "1",
    description: "最大显示行数；lineClamp 为 别名",
    version: "0.1.0",
  },
  {
    name: "truncated",
    type: "boolean",
    defaultValue: "false",
    description: "Text 别名：开启单行省略",
    version: "0.1.0",
  },
  {
    name: "maxWidth",
    type: "number | string",
    defaultValue: "—",
    description: "限制宽度以触发省略",
    version: "0.1.0",
  },
  {
    name: "tooltip / tooltipOnOverflow",
    type: "boolean",
    defaultValue: "true",
    description: "溢出时展示 Tooltip；仅截断且未展开时启用",
    version: "0.1.0",
  },
  {
    name: "tooltipContent",
    type: "string",
    defaultValue: "—",
    description: "自定义 Tooltip 文案，默认取文本内容",
    version: "0.1.0",
  },
  {
    name: "expandable",
    type: `boolean | 'collapsible'`,
    defaultValue: "false",
    description: "显示展开按钮；需配合多行或截断",
    version: "0.1.0",
  },
  {
    name: "collapsible",
    type: "boolean",
    defaultValue: "true",
    description: "展开后是否可收起",
    version: "0.1.0",
  },
  {
    name: "expandTrigger",
    type: `'click'`,
    defaultValue: "—",
    description: "点击文本展开/收起（无按钮）",
    version: "0.1.0",
  },
  {
    name: "expanded / defaultExpanded",
    type: "boolean",
    defaultValue: "false",
    description: "受控 / 默认展开",
    version: "0.1.0",
  },
  {
    name: "symbol / expandText / collapseText",
    type: "string",
    defaultValue: "展开 / 收起",
    description: "展开按钮文案；symbol",
    version: "0.1.0",
  },
  {
    name: "suffix",
    type: "string",
    defaultValue: "—",
    description: "省略内容后的后缀",
    version: "0.1.0",
  },
  {
    name: "content",
    type: "string",
    defaultValue: "—",
    description: "无默认插槽时的文本；亦可作 tooltip 源",
    version: "0.1.0",
  },
];

export const ellipsisEventRows: ApiRow[] = [
  {
    name: "expand",
    type: "(expanded: boolean) => void",
    defaultValue: "—",
    description: "展开状态变化",
    version: "0.1.0",
  },
  {
    name: "update:expanded",
    type: "(expanded: boolean) => void",
    defaultValue: "—",
    description: "受控展开同步",
    version: "0.1.0",
  },
  {
    name: "ellipsis",
    type: "(truncated: boolean) => void",
    defaultValue: "—",
    description: "是否发生截断变化 onEllipsis）",
    version: "0.1.0",
  },
];

export const ellipsisSlotRows: ApiRow[] = [
  {
    name: "default",
    type: "—",
    defaultValue: "—",
    description: "文本内容",
    version: "0.1.0",
  },
  {
    name: "symbol",
    type: "{ expanded }",
    defaultValue: "—",
    description: "自定义展开/收起按钮内容",
    version: "0.1.0",
  },
];

export const ellipsisExposeRows: ApiRow[] = [
  {
    name: "isTruncated",
    type: "boolean",
    defaultValue: "—",
    description: "当前是否截断",
    version: "0.1.0",
  },
  {
    name: "expand / collapse / toggle",
    type: "() => void",
    defaultValue: "—",
    description: "命令式展开控制",
    version: "0.1.0",
  },
];
