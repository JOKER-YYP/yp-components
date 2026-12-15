import type { ApiRow } from "../button/api";

export const listPropRows: ApiRow[] = [
  {
    name: "dataSource / items",
    type: "ListItemBase[]",
    defaultValue: "[]",
    description: "数据源",
    version: "0.1.0",
  },
  {
    name: "header / footer",
    type: "string | slot",
    defaultValue: "—",
    description: "头尾；支持插槽",
    version: "0.1.0",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "边框",
    version: "0.1.0",
  },
  {
    name: "split / showDivider",
    type: "boolean",
    defaultValue: "true",
    description: "分割线，YP 默认 true）",
    version: "0.1.0",
  },
  {
    name: "stripe",
    type: "boolean",
    defaultValue: "false",
    description: "斑马纹",
    version: "0.2.0",
  },
  {
    name: "size",
    type: "sm | md | lg | small | medium | large",
    defaultValue: "md",
    description: "尺寸",
    version: "0.1.0",
  },
  {
    name: "layout / itemLayout",
    type: "'horizontal' | 'vertical'",
    defaultValue: "horizontal",
    description: "内容排布",
    version: "0.2.0",
  },
  {
    name: "hoverable / clickable",
    type: "boolean",
    defaultValue: "false",
    description: "悬停高亮 / 可点击",
    version: "0.2.0",
  },
  {
    name: "loading / asyncLoading",
    type: "boolean / 'loading' | 'load-more'",
    defaultValue: "false",
    description: "加载中",
    version: "0.2.0",
  },
  {
    name: "empty / emptyText",
    type: "string | slot",
    defaultValue: "暂无数据",
    description: "空态",
    version: "0.2.0",
  },
  {
    name: "rowKey",
    type: "string",
    defaultValue: "—",
    description: "行 key 字段名",
    version: "0.2.0",
  },
];

export const listEventRows: ApiRow[] = [
  {
    name: "load-more",
    type: "() => void",
    defaultValue: "—",
    description: "点击加载更多",
    version: "0.2.0",
  },
  {
    name: "item-click",
    type: "({ item, index, e }) => void",
    defaultValue: "—",
    description: "点击列表项",
    version: "0.2.0",
  },
];

export const listSlotRows: ApiRow[] = [
  {
    name: "header / footer",
    type: "slot",
    defaultValue: "—",
    description: "头尾",
    version: "0.1.0",
  },
  {
    name: "default",
    type: "slot",
    defaultValue: "—",
    description: "声明式 ListItem 子节点",
    version: "0.2.0",
  },
  {
    name: "avatar / title / description",
    type: "slot({ item, index })",
    defaultValue: "—",
    description: "数据驱动时的 meta 插槽",
    version: "0.2.0",
  },
  {
    name: "loading / empty / loadMore / asyncLoading",
    type: "slot",
    defaultValue: "—",
    description: "状态区",
    version: "0.2.0",
  },
];

export const listItemPropRows: ApiRow[] = [
  {
    name: "action / actions",
    type: "string / string[] | slot",
    defaultValue: "—",
    description: "操作区",
    version: "0.2.0",
  },
  {
    name: "extra",
    type: "string | slot",
    defaultValue: "—",
    description: "右侧额外内容",
    version: "0.2.0",
  },
  {
    name: "clickable",
    type: "boolean",
    defaultValue: "false",
    description: "可点击样式",
    version: "0.2.0",
  },
];

export const listItemMetaPropRows: ApiRow[] = [
  {
    name: "title / description",
    type: "string | slot",
    defaultValue: "—",
    description: "标题与描述",
    version: "0.2.0",
  },
  {
    name: "image / avatar",
    type: "string | slot",
    defaultValue: "—",
    description: "头图",
    version: "0.2.0",
  },
];
