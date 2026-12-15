import type { ApiRow } from "../button/api";

export const transferPropRows: ApiRow[] = [
  {
    name: "modelValue / value / targetKeys",
    type: "TransferKey[] | TransferKey[][]",
    defaultValue: "[]",
    description:
      "两列：目标侧 key 扁平数组；多列（titles≥3）：长度为 N-1 的矩阵，第 i 项对应第 i+1 列；第 0 列=全量 data 中未出现在任一目标列的项",
    version: "0.1.0",
  },
  {
    name: "data / dataSource / options",
    type: "TransferItem[]",
    defaultValue: "[]",
    description: "全量数据",
    version: "0.1.0",
  },
  {
    name: "titles / title / sourceTitle+targetTitle",
    type: "string[]",
    defaultValue: `['源列表','目标列表']`,
    description:
      "各列标题；length≥3 启用多级穿梭（相邻列互传）。两列时仍可用 sourceTitle+targetTitle",
    version: "0.1.0",
  },
  {
    name: "filterable / showSearch / search / sourceFilterable·targetFilterable",
    type: "boolean",
    defaultValue: "false",
    description: "可搜索（分侧）",
    version: "0.1.0",
  },
  {
    name: "filterPlaceholder",
    type: "string",
    defaultValue: `'请输入搜索内容'`,
    description: "搜索框占位",
    version: "0.1.0",
  },
  {
    name: "filterMethod / filterOption / filter",
    type: "(query, item) => boolean",
    defaultValue: "—",
    description: "自定义过滤",
    version: "0.1.0",
  },
  {
    name: "buttonTexts / operations / operation",
    type: "[string, string]",
    defaultValue: `['›','‹']`,
    description: "操作按钮文案",
    version: "0.1.0",
  },
  {
    name: "oneWay / direction",
    type: "boolean / 'left' | 'right' | 'both'",
    defaultValue: "false",
    description: "单向穿梭",
    version: "0.1.0",
  },
  {
    name: "targetOrder / targetSort",
    type: `'original' | 'push' | 'unshift'`,
    defaultValue: `'original'`,
    description: "目标列表排序策略",
    version: "0.1.0",
  },
  {
    name: "showSelectAll / showCheckAll",
    type: "boolean",
    defaultValue: "true",
    description: "是否显示全选",
    version: "0.1.0",
  },
  {
    name: "fieldNames / props / keys",
    type: "{ key?, title?, label?, disabled? }",
    defaultValue: "—",
    description: "字段映射（通用 props keys）",
    version: "0.1.0",
  },
  {
    name: "emptyText / empty / notFoundContent",
    type: "string | string[]",
    defaultValue: `'暂无数据'`,
    description: "空状态文案；数组时按列索引取值",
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

export const transferEventRows: ApiRow[] = [
  {
    name: "update:modelValue / update:targetKeys / update:value",
    type: "(keys: TransferKey[] | TransferKey[][]) => void",
    defaultValue: "—",
    description: "目标 keys 更新（两列扁平 / 多列矩阵）",
    version: "0.1.0",
  },
  {
    name: "change",
    type: "(keys, direction, moveKeys, fromPanel?) => void",
    defaultValue: "—",
    description: "穿梭完成；direction 为 left/right；多列时附带 fromPanel 索引",
    version: "0.1.0",
  },
  {
    name: "selectChange",
    type: "(sourceSelected, targetSelected?) => void",
    defaultValue: "—",
    description:
      "两列：(左勾选, 右勾选)；多列：第一个参数为各列勾选矩阵 TransferKey[][]",
    version: "0.1.0",
  },
  {
    name: "search",
    type: "(direction | panelIndex, query) => void",
    defaultValue: "—",
    description: "搜索关键词变化；两列为 left/right，多列为面板索引",
    version: "0.1.0",
  },
];
